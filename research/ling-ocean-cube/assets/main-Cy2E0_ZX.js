(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const ql="187",c0={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},h0={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},jf=0,Ch=1,Qf=2,u0=3,d0=0,br=1,ep=2,gr=3,hi=0,on=1,xt=2,yn=0,li=1,$t=2,Rh=3,Ph=4,qh=5,f0=6,ri=100,tp=101,np=102,ip=103,sp=104,vr=200,rp=201,op=202,ap=203,Yh=204,Zh=205,Ja=206,lp=207,Ka=208,cp=209,hp=210,up=211,dp=212,fp=213,pp=214,ja=0,Qa=1,el=2,Tr=3,tl=4,nl=5,il=6,sl=7,Uo=0,mp=1,gp=2,bi=0,Yl=1,Zl=2,$l=3,Fo=4,Jl=5,Kl=6,jl=7,Ih="attached",vp="detached",Ql=300,Hi=301,Ds=302,io=303,so=304,Ti=1e3,Fn=1001,_o=1002,Ot=1003,$h=1004,p0=1004,xr=1005,m0=1005,Dt=1006,ro=1007,g0=1007,Zn=1008,v0=1008,Sn=1009,Jh=1010,Kh=1011,Ar=1012,ec=1013,Xn=1014,Cn=1015,Kt=1016,tc=1017,nc=1018,ns=1020,jh=35902,Qh=35899,eu=1021,tu=1022,bn=1023,Ai=1026,xi=1027,ic=1028,Oo=1029,is=1030,sc=1031,x0=1032,rc=1033,oo=33776,ao=33777,lo=33778,co=33779,rl=35840,ol=35841,al=35842,ll=35843,cl=36196,hl=37492,ul=37496,dl=37488,fl=37489,yo=37490,pl=37491,ml=37808,gl=37809,vl=37810,xl=37811,_l=37812,yl=37813,Ml=37814,Sl=37815,bl=37816,wl=37817,Tl=37818,Al=37819,El=37820,Cl=37821,Rl=36492,Pl=36494,Il=36495,Dl=36283,Ll=36284,Mo=36285,Nl=36286,xp=2200,_p=2201,yp=2202,So=2300,Ul=2301,Wa=2302,Dh=2303,Ts=2400,As=2401,bo=2402,oc=2500,nu=2501,_0=0,y0=1,M0=2,Mp=3200,S0=3201,b0=3202,w0=3203,Wi=0,Sp=1,zi="",Mn="srgb",wo="srgb-linear",To="linear",wt="srgb",T0="",A0="rg",E0="ga",C0=0,Xa=7680,R0=7681,P0=7682,I0=7683,D0=34055,L0=34056,N0=5386,U0=512,F0=513,O0=514,z0=515,B0=516,k0=517,V0=518,bp=519,wp=512,Tp=513,Ap=514,iu=515,Ep=516,Cp=517,su=518,ru=519,ac=35044,ou=35048,G0=35040,H0=35045,W0=35049,X0=35041,q0=35046,Y0=35050,Z0=35042,$0="100",Lh="300 es",Gn=2e3,Ls=2001,J0={COMPUTE:"compute",RENDER:"render"},K0={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},j0={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},Q0={TEXTURE_COMPARE:"depthTextureCompare"},eg={NONE:0,SHARED:1,FULL:2};function tg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}const ng={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function _r(s,e){return new ng[s](e)}function Rp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ao(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Pp(){const s=Ao("canvas");return s.style.display="block",s}const td={};let ss=null;function ig(s){ss=s}function sg(){return ss}function Eo(...s){const e="THREE."+s.shift();ss?ss("log",e,...s):console.log(e,...s)}function Ip(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function be(...s){s=Ip(s);const e="THREE."+s.shift();if(ss)ss("warn",e,...s);else{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function ke(...s){s=Ip(s);const e="THREE."+s.shift();if(ss)ss("error",e,...s);else{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function ki(...s){const e=s.join(" ");e in td||(td[e]=!0,be(...s))}function rg(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const og={[ja]:ja,[el]:il,[tl]:tl,[Tr]:nl,[Qa]:Qa,[il]:el,[sl]:sl,[nl]:Tr};class di{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let nd=1234567;const Rs=Math.PI/180,Er=180/Math.PI;function $n(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[s&255]+gn[s>>8&255]+gn[s>>16&255]+gn[s>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function qe(s,e,t){return Math.max(e,Math.min(t,s))}function au(s,e){return(s%e+e)%e}function ag(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function lg(s,e,t){return s!==e?(t-s)/(e-s):0}function ho(s,e,t){return(1-t)*s+t*e}function cg(s,e,t,n){return ho(s,e,1-Math.exp(-t*n))}function hg(s,e=1){return e-Math.abs(au(s,e*2)-e)}function ug(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function dg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function fg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function pg(s,e){return s+Math.random()*(e-s)}function mg(s){return s*(.5-Math.random())}function gg(s){s!==void 0&&(nd=s);let e=nd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vg(s){return s*Rs}function xg(s){return s*Er}function _g(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function yg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Dp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Mg(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),u=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*d,l*u,a*c);break;case"YZY":s.set(l*u,a*h,l*d,a*c);break;case"ZXZ":s.set(l*d,l*u,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*h,a*c);break;default:be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function lc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Es(s,e){if(e.constructor===Float32Array)return s;const t=lc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function _n(s,e){if(e.constructor===Float32Array)return s;const t=lc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const Lp={DEG2RAD:Rs,RAD2DEG:Er,generateUUID:$n,clamp:qe,euclideanModulo:au,mapLinear:ag,inverseLerp:lg,lerp:ho,damp:cg,pingpong:hg,smoothstep:ug,smootherstep:dg,randInt:fg,randFloat:pg,randFloatSpread:mg,seededRandom:gg,degToRad:vg,radToDeg:xg,isPowerOfTwo:_g,ceilPowerOfTwo:yg,floorPowerOfTwo:Dp,setQuaternionFromProperEuler:Mg,normalize:_n,denormalize:Es};class Q{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(d!==v||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*v;m<0&&(u=-u,f=-f,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){const x=Math.acos(m),y=Math.sin(x);g=Math.sin(g*x)/y,a=Math.sin(a*x)/y,l=l*g+u*a,c=c*g+f*a,h=h*g+p*a,d=d*g+v*a}else{l=l*g+u*a,c=c*g+f*a,h=h*g+p*a,d=d*g+v*a;const x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*d+l*f-c*u,e[t+1]=l*p+h*u+c*d-a*f,e[t+2]=c*p+h*f+a*u-l*d,e[t+3]=h*p-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(r/2),u=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:be("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class w{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(id.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(id.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=i+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vc.copy(this).projectOnVector(e),this.sub(Vc)}reflect(e){return this.sub(Vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Vc=new w,id=new Vt;class Ke{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],v=i[0],m=i[3],g=i[6],x=i[1],y=i[4],_=i[7],S=i[2],T=i[5],M=i[8];return r[0]=o*v+a*x+l*S,r[3]=o*m+a*y+l*T,r[6]=o*g+a*_+l*M,r[1]=c*v+h*x+d*S,r[4]=c*m+h*y+d*T,r[7]=c*g+h*_+d*M,r[2]=u*v+f*x+p*S,r[5]=u*m+f*y+p*T,r[8]=u*g+f*_+p*M,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=t*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=d*v,e[1]=(i*c-h*n)*v,e[2]=(a*n-i*o)*v,e[3]=u*v,e[4]=(h*t-i*l)*v,e[5]=(i*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ki("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gc.makeScale(e,t)),this}rotate(e){return ki("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gc.makeRotation(-e)),this}translate(e,t){return ki("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Gc=new Ke,sd=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rd=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sg(){const s={enabled:!0,workingColorSpace:wo,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===wt&&(i.r=Vi(i.r),i.g=Vi(i.g),i.b=Vi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(i.r=wr(i.r),i.g=wr(i.g),i.b=wr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===zi?To:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[wo]:{primaries:e,whitePoint:n,transfer:To,toXYZ:sd,fromXYZ:rd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:sd,fromXYZ:rd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),s}const lt=Sg();function Vi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function wr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let qs;class Np{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qs===void 0&&(qs=Ao("canvas")),qs.width=e.width,qs.height=e.height;const i=qs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=qs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ao("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Vi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vi(t[n]/255)*255):t[n]=Vi(t[n]);return{data:t,width:e.width,height:e.height}}else return be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let bg=0;class _i{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=$n(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Hc(i[o].image)):r.push(Hc(i[o]))}else r=Hc(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Hc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Np.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(be("Texture: Unable to serialize Texture."),{})}class wg extends _i{constructor(e=null){ki('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(e),this.isSource=!0}}let Tg=0;const Wc=new w;class zt extends di{constructor(e=zt.DEFAULT_IMAGE,t=zt.DEFAULT_MAPPING,n=Fn,i=Fn,r=Dt,o=Zn,a=bn,l=Sn,c=zt.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=$n(),this.name="",this.source=new _i(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wc).x}get height(){return this.source.getSize(Wc).y}get depth(){return this.source.getSize(Wc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){be(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ql)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ti:e.x=e.x-Math.floor(e.x);break;case Fn:e.x=e.x<0?0:1;break;case _o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ti:e.y=e.y-Math.floor(e.y);break;case Fn:e.y=e.y<0?0:1;break;case _o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=Ql;zt.DEFAULT_ANISOTROPY=1;class Rt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,_=(f+1)/2,S=(g+1)/2,T=(h+u)/4,M=(d+v)/4,b=(p+m)/4;return y>_&&y>S?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=T/n,r=M/n):_>S?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=T/i,r=b/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=M/r,i=b/r),this.set(n,i,r,t),this}let x=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(d-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class lu extends di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new _i(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wt extends lu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class cc extends zt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ag extends Wt{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new cc(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}}class hc extends zt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Eg extends Wt{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new hc(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}}class Ge{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,o,a,l,c,h,d,u,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,d,u,f,p,v,m)}set(e,t,n,i,r,o,a,l,c,h,d,u,f,p,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ge().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,i=1/Ys.setFromMatrixColumn(e,0).length(),r=1/Ys.setFromMatrixColumn(e,1).length(),o=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=o*h,f=o*d,p=a*h,v=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=u-v*c,t[9]=-a*l,t[2]=v-u*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,p=c*h,v=c*d;t[0]=u+v*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,p=c*h,v=c*d;t[0]=u-v*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*h,f=o*d,p=a*h,v=a*d;t[0]=l*h,t[4]=p*c-f,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,f=o*c,p=a*l,v=a*c;t[0]=l*h,t[4]=v-u*d,t[8]=p*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+p,t[10]=u-v*d}else if(e.order==="XZY"){const u=o*l,f=o*c,p=a*l,v=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=o*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cg,e,Rg)}lookAt(e,t,n){const i=this.elements;return kn.subVectors(e,t),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),Ji.crossVectors(n,kn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),Ji.crossVectors(n,kn)),Ji.normalize(),qo.crossVectors(kn,Ji),i[0]=Ji.x,i[4]=qo.x,i[8]=kn.x,i[1]=Ji.y,i[5]=qo.y,i[9]=kn.y,i[2]=Ji.z,i[6]=qo.z,i[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],v=n[6],m=n[10],g=n[14],x=n[3],y=n[7],_=n[11],S=n[15],T=i[0],M=i[4],b=i[8],R=i[12],C=i[1],D=i[5],P=i[9],F=i[13],L=i[2],O=i[6],G=i[10],z=i[14],J=i[3],U=i[7],V=i[11],q=i[15];return r[0]=o*T+a*C+l*L+c*J,r[4]=o*M+a*D+l*O+c*U,r[8]=o*b+a*P+l*G+c*V,r[12]=o*R+a*F+l*z+c*q,r[1]=h*T+d*C+u*L+f*J,r[5]=h*M+d*D+u*O+f*U,r[9]=h*b+d*P+u*G+f*V,r[13]=h*R+d*F+u*z+f*q,r[2]=p*T+v*C+m*L+g*J,r[6]=p*M+v*D+m*O+g*U,r[10]=p*b+v*P+m*G+g*V,r[14]=p*R+v*F+m*z+g*q,r[3]=x*T+y*C+_*L+S*J,r[7]=x*M+y*D+_*O+S*U,r[11]=x*b+y*P+_*G+S*V,r[15]=x*R+y*F+_*z+S*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],v=e[7],m=e[11],g=e[15],x=l*f-c*u,y=a*f-c*d,_=a*u-l*d,S=o*f-c*h,T=o*u-l*h,M=o*d-a*h;return t*(v*x-m*y+g*_)-n*(p*x-m*S+g*T)+i*(p*y-v*S+g*M)-r*(p*_-v*T+m*M)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],v=e[13],m=e[14],g=e[15],x=t*a-n*o,y=t*l-i*o,_=t*c-r*o,S=n*l-i*a,T=n*c-r*a,M=i*c-r*l,b=h*v-d*p,R=h*m-u*p,C=h*g-f*p,D=d*m-u*v,P=d*g-f*v,F=u*g-f*m,L=x*F-y*P+_*D+S*C-T*R+M*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/L;return e[0]=(a*F-l*P+c*D)*O,e[1]=(i*P-n*F-r*D)*O,e[2]=(v*M-m*T+g*S)*O,e[3]=(u*T-d*M-f*S)*O,e[4]=(l*C-o*F-c*R)*O,e[5]=(t*F-i*C+r*R)*O,e[6]=(m*_-p*M-g*y)*O,e[7]=(h*M-u*_+f*y)*O,e[8]=(o*P-a*C+c*b)*O,e[9]=(n*C-t*P-r*b)*O,e[10]=(p*T-v*_+g*x)*O,e[11]=(d*_-h*T-f*x)*O,e[12]=(a*R-o*D-l*b)*O,e[13]=(t*D-n*R+i*b)*O,e[14]=(v*y-p*S-m*x)*O,e[15]=(h*S-d*y+u*x)*O,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,v=o*h,m=o*d,g=a*d,x=l*c,y=l*h,_=l*d,S=n.x,T=n.y,M=n.z;return i[0]=(1-(v+g))*S,i[1]=(f+_)*S,i[2]=(p-y)*S,i[3]=0,i[4]=(f-_)*T,i[5]=(1-(u+g))*T,i[6]=(m+x)*T,i[7]=0,i[8]=(p+y)*M,i[9]=(m-x)*M,i[10]=(1-(u+v))*M,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ys.set(i[0],i[1],i[2]).length();const a=Ys.set(i[4],i[5],i[6]).length(),l=Ys.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Qn.copy(this);const c=1/o,h=1/a,d=1/l;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=d,Qn.elements[9]*=d,Qn.elements[10]*=d,t.setFromRotationMatrix(Qn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=Gn,l=!1){const c=this.elements,h=2*r/(t-e),d=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i);let p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Gn)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ls)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Gn,l=!1){const c=this.elements,h=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i);let p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Gn)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===Ls)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ys=new w,Qn=new Ge,Cg=new w(0,0,0),Rg=new w(1,1,1),Ji=new w,qo=new w,kn=new w,od=new Ge,ad=new Vt;class ui{constructor(e=0,t=0,n=0,i=ui.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return od.makeRotationFromQuaternion(e),this.setFromRotationMatrix(od,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ad.setFromEuler(this),this.setFromQuaternion(ad,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ui.DEFAULT_ORDER="XYZ";class uc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Pg=0;const ld=new w,Zs=new Vt,Ii=new Ge,Yo=new w,Vr=new w,Ig=new w,Dg=new Vt,cd=new w(1,0,0),hd=new w(0,1,0),ud=new w(0,0,1),dd={type:"added"},Lg={type:"removed"},$s={type:"childadded",child:null},Xc={type:"childremoved",child:null};class _t extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_t.DEFAULT_UP.clone();const e=new w,t=new ui,n=new Vt,i=new w(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ge},normalMatrix:{value:new Ke}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=_t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(cd,e)}rotateY(e){return this.rotateOnAxis(hd,e)}rotateZ(e){return this.rotateOnAxis(ud,e)}translateOnAxis(e,t){return ld.copy(e).applyQuaternion(this.quaternion),this.position.add(ld.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cd,e)}translateY(e){return this.translateOnAxis(hd,e)}translateZ(e){return this.translateOnAxis(ud,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yo.copy(e):Yo.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(Vr,Yo,this.up):Ii.lookAt(Yo,Vr,this.up),this.quaternion.setFromRotationMatrix(Ii),i&&(Ii.extractRotation(i.matrixWorld),Zs.setFromRotationMatrix(Ii),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dd),$s.child=e,this.dispatchEvent($s),$s.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lg),Xc.child=e,this.dispatchEvent(Xc),Xc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dd),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,e,Ig),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,Dg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}_t.DEFAULT_UP=new w(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ct extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ng={type:"move"};class qa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ng)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},Zo={h:0,s:0,l:0};function qc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class ${constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=lt.workingColorSpace){if(e=au(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=qc(o,r,e+1/3),this.g=qc(o,r,e),this.b=qc(o,r,e-1/3)}return lt.colorSpaceToWorking(this,i),this}setStyle(e,t=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&be("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:be("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){const n=Up[e.toLowerCase()];return n!==void 0?this.setHex(n,t):be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return lt.workingToColorSpace(vn.copy(this),e),Math.round(qe(vn.r*255,0,255))*65536+Math.round(qe(vn.g*255,0,255))*256+Math.round(qe(vn.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(vn.copy(this),t);const n=vn.r,i=vn.g,r=vn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Mn){lt.workingToColorSpace(vn.copy(this),e);const t=vn.r,n=vn.g,i=vn.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ki),this.setHSL(Ki.h+e,Ki.s+t,Ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ki),e.getHSL(Zo);const n=ho(Ki.h,Zo.h,t),i=ho(Ki.s,Zo.s,t),r=ho(Ki.l,Zo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vn=new $;$.NAMES=Up;class dc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new $(e),this.density=t}clone(){return new dc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class fc{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new $(e),this.near=t,this.far=n}clone(){return new fc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class pc extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ei=new w,Di=new w,Yc=new w,Li=new w,Js=new w,Ks=new w,fd=new w,Zc=new w,$c=new w,Jc=new w,Kc=new Rt,jc=new Rt,Qc=new Rt;class Un{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ei.subVectors(e,t),i.cross(ei);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ei.subVectors(i,t),Di.subVectors(n,t),Yc.subVectors(e,t);const o=ei.dot(ei),a=ei.dot(Di),l=ei.dot(Yc),c=Di.dot(Di),h=Di.dot(Yc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Li.x),l.addScaledVector(o,Li.y),l.addScaledVector(a,Li.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Kc.setScalar(0),jc.setScalar(0),Qc.setScalar(0),Kc.fromBufferAttribute(e,t),jc.fromBufferAttribute(e,n),Qc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Kc,r.x),o.addScaledVector(jc,r.y),o.addScaledVector(Qc,r.z),o}static isFrontFacing(e,t,n,i){return ei.subVectors(n,t),Di.subVectors(e,t),ei.cross(Di).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ei.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Un.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Un.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Un.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Un.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Un.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Js.subVectors(i,n),Ks.subVectors(r,n),Zc.subVectors(e,n);const l=Js.dot(Zc),c=Ks.dot(Zc);if(l<=0&&c<=0)return t.copy(n);$c.subVectors(e,i);const h=Js.dot($c),d=Ks.dot($c);if(h>=0&&d<=h)return t.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Js,o);Jc.subVectors(e,r);const f=Js.dot(Jc),p=Ks.dot(Jc);if(p>=0&&f<=p)return t.copy(r);const v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Ks,a);const m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return fd.subVectors(r,i),a=(d-h)/(d-h+(f-p)),t.copy(i).addScaledVector(fd,a);const g=1/(m+v+u);return o=v*g,a=u*g,t.copy(n).addScaledVector(Js,o).addScaledVector(Ks,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class wn{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$o.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$o.copy(n.boundingBox)),$o.applyMatrix4(e.matrixWorld),this.union($o)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gr),Jo.subVectors(this.max,Gr),js.subVectors(e.a,Gr),Qs.subVectors(e.b,Gr),er.subVectors(e.c,Gr),ji.subVectors(Qs,js),Qi.subVectors(er,Qs),ps.subVectors(js,er);let t=[0,-ji.z,ji.y,0,-Qi.z,Qi.y,0,-ps.z,ps.y,ji.z,0,-ji.x,Qi.z,0,-Qi.x,ps.z,0,-ps.x,-ji.y,ji.x,0,-Qi.y,Qi.x,0,-ps.y,ps.x,0];return!eh(t,js,Qs,er,Jo)||(t=[1,0,0,0,1,0,0,0,1],!eh(t,js,Qs,er,Jo))?!1:(Ko.crossVectors(ji,Qi),t=[Ko.x,Ko.y,Ko.z],eh(t,js,Qs,er,Jo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ni=[new w,new w,new w,new w,new w,new w,new w,new w],ti=new w,$o=new wn,js=new w,Qs=new w,er=new w,ji=new w,Qi=new w,ps=new w,Gr=new w,Jo=new w,Ko=new w,ms=new w;function eh(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ms.fromArray(s,r);const a=i.x*Math.abs(ms.x)+i.y*Math.abs(ms.y)+i.z*Math.abs(ms.z),l=e.dot(ms),c=t.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Bi=Ug();function Ug(){const s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function Ln(s){Math.abs(s)>65504&&be("DataUtils.toHalfFloat(): Value out of range."),s=qe(s,-65504,65504),Bi.floatView[0]=s;const e=Bi.uint32View[0],t=e>>23&511;return Bi.baseTable[t]+((e&8388607)>>Bi.shiftTable[t])}function eo(s){const e=s>>10;return Bi.uint32View[0]=Bi.mantissaTable[Bi.offsetTable[e]+(s&1023)]+Bi.exponentTable[e],Bi.floatView[0]}class Fg{static toHalfFloat(e){return Ln(e)}static fromHalfFloat(e){return eo(e)}}const qt=new w,jo=new Q;let Og=0;class Ye extends di{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Og++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ac,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=e!==void 0?lc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)jo.fromBufferAttribute(this,t),jo.applyMatrix3(e),this.setXY(t,jo.x,jo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Es(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):_n(e,this.array)}}class zg extends Ye{constructor(e,t,n){super(new Int8Array(e),t,n)}}class Bg extends Ye{constructor(e,t,n){super(new Uint8Array(e),t,n)}}class kg extends Ye{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}}class Vg extends Ye{constructor(e,t,n){super(new Int16Array(e),t,n)}}class cu extends Ye{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Gg extends Ye{constructor(e,t,n){super(new Int32Array(e),t,n)}}class hu extends Ye{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Hg extends Ye{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=eo(this.array[e*this.itemSize]);return this.normalized&&(t=Es(t,this.array)),t}setX(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize]=Ln(t),this}getY(e){let t=eo(this.array[e*this.itemSize+1]);return this.normalized&&(t=Es(t,this.array)),t}setY(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+1]=Ln(t),this}getZ(e){let t=eo(this.array[e*this.itemSize+2]);return this.normalized&&(t=Es(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+2]=Ln(t),this}getW(e){let t=eo(this.array[e*this.itemSize+3]);return this.normalized&&(t=Es(t,this.array)),t}setW(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+3]=Ln(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),n=_n(n,this.array)),this.array[e+0]=Ln(t),this.array[e+1]=Ln(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),n=_n(n,this.array),i=_n(i,this.array)),this.array[e+0]=Ln(t),this.array[e+1]=Ln(n),this.array[e+2]=Ln(i),this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),n=_n(n,this.array),i=_n(i,this.array),r=_n(r,this.array)),this.array[e+0]=Ln(t),this.array[e+1]=Ln(n),this.array[e+2]=Ln(i),this.array[e+3]=Ln(r),this}}class ne extends Ye{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Wg=new wn,Hr=new w,th=new w;class dn{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Wg.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hr.subVectors(e,this.center);const t=Hr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Hr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(th.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hr.copy(e.center).add(th)),this.expandByPoint(Hr.copy(e.center).sub(th))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Xg=0;const Yn=new Ge,nh=new _t,tr=new w,Vn=new wn,Wr=new wn,nn=new w;class we extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tg(e)?hu:cu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,n){return Yn.makeTranslation(e,t,n),this.applyMatrix4(Yn),this}scale(e,t,n){return Yn.makeScale(e,t,n),this.applyMatrix4(Yn),this}lookAt(e){return nh.lookAt(e),nh.updateMatrix(),this.applyMatrix4(nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(e){const n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Wr.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(Vn.min,Wr.min),Vn.expandByPoint(nn),nn.addVectors(Vn.max,Wr.max),Vn.expandByPoint(nn)):(Vn.expandByPoint(Wr.min),Vn.expandByPoint(Wr.max))}Vn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)nn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(nn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)nn.fromBufferAttribute(a,c),l&&(tr.fromBufferAttribute(e,c),nn.add(tr)),i=Math.max(i,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ye(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new w,l[R]=new w;const h=new w,d=new w,u=new w,f=new Q,p=new Q,v=new Q,m=new w,g=new w;function x(R,C,D){c[R]=c[C]=c[D]=1,h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,D),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,C),v.fromBufferAttribute(r,D),d.sub(h),u.sub(h),p.sub(f),v.sub(f);const P=1/(p.x*v.y-v.x*p.y);isFinite(P)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(P),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(P),a[R].add(m),a[C].add(m),a[D].add(m),l[R].add(g),l[C].add(g),l[D].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,C=y.length;R<C;++R){const D=y[R],P=D.start,F=D.count;for(let L=P,O=P+F;L<O;L+=3)x(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const _=new w,S=new w,T=new w,M=new w;function b(R){T.fromBufferAttribute(i,R),M.copy(T);const C=a[R];_.copy(C),_.sub(T.multiplyScalar(T.dot(C))).normalize(),S.crossVectors(M,C);const P=S.dot(l[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,P)}for(let R=0,C=n.count;R<C;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ye(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new w,r=new w,o=new w,a=new w,l=new w,c=new w,h=new w,d=new w;if(e)for(let u=0,f=e.count;u<f;u+=3){const p=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let f=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new Ye(u,h,d)}if(this.index===null)return be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new we,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mc{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ac,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=pd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=pd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function pd(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=$n()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const An=new w;class Ns{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?lc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Eo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ye(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ns(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Eo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Es(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):_n(e,this.data.array)}}const ih=new w,qg=new w,Yg=new Ke;class Oi{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=ih.subVectors(n,t).cross(qg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(ih),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Yg.getNormalMatrix(e),i=this.coplanarPoint(ih).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Zg=0;class fn extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=li,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yh,this.blendDst=Zh,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xa,this.stencilZFail=Xa,this.stencilZPass=Xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){be(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Oi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Q().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Q().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class uu extends fn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let nr;const Xr=new w,ir=new w,sr=new w,rr=new Q,qr=new Q,Fp=new Ge,Qo=new w,Yr=new w,ea=new w,md=new Q,sh=new Q,gd=new Q;class Op extends _t{constructor(e=new uu){if(super(),this.isSprite=!0,this.type="Sprite",nr===void 0){nr=new we;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new mc(t,5);nr.setIndex([0,1,2,0,2,3]),nr.setAttribute("position",new Ns(n,3,0,!1)),nr.setAttribute("uv",new Ns(n,2,3,!1))}this.geometry=nr,this.material=e,this.center=new Q(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ir.setFromMatrixScale(this.matrixWorld),Fp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),sr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ir.multiplyScalar(-sr.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;ta(Qo.set(-.5,-.5,0),sr,o,ir,i,r),ta(Yr.set(.5,-.5,0),sr,o,ir,i,r),ta(ea.set(.5,.5,0),sr,o,ir,i,r),md.set(0,0),sh.set(1,0),gd.set(1,1);let a=e.ray.intersectTriangle(Qo,Yr,ea,!1,Xr);if(a===null&&(ta(Yr.set(-.5,.5,0),sr,o,ir,i,r),sh.set(0,1),a=e.ray.intersectTriangle(Qo,ea,Yr,!1,Xr),a===null))return;const l=e.ray.origin.distanceTo(Xr);l<e.near||l>e.far||t.push({distance:l,point:Xr.clone(),uv:Un.getInterpolation(Xr,Qo,Yr,ea,md,sh,gd,new Q),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function ta(s,e,t,n,i,r){rr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(qr.x=r*rr.x-i*rr.y,qr.y=i*rr.x+r*rr.y):qr.copy(rr),s.copy(e),s.x+=qr.x,s.y+=qr.y,s.applyMatrix4(Fp)}const na=new w,vd=new w;class zp extends _t{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);const t=e.levels;for(let n=0,i=t.length;n<i;n++){const r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);const i=this.levels;let r;for(r=0;r<i.length&&!(t<i[r].distance);r++);return i.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){const t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){const i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){const t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){na.setFromMatrixPosition(this.matrixWorld);const i=e.ray.origin.distanceTo(na);this.getObjectForDistance(i).raycast(e,t)}}update(e){const t=this.levels;if(t.length>1){na.setFromMatrixPosition(e.matrixWorld),vd.setFromMatrixPosition(this.matrixWorld);const n=na.distanceTo(vd)/e.zoom;t[0].object.visible=!0;let i,r;for(i=1,r=t.length;i<r;i++){let o=t[i].distance;if(t[i].object.visible&&(o-=o*t[i].hysteresis),n>=o)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)t[i].object.visible=!1}}toJSON(e){const t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.levels=[];const n=this.levels;for(let i=0,r=n.length;i<r;i++){const o=n[i];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}}const Ui=new w,rh=new w,ia=new w,sa=new w;class Ur{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){rh.copy(e).add(t).multiplyScalar(.5),ia.copy(t).sub(e).normalize(),sa.copy(this.origin).sub(rh);const r=e.distanceTo(t)*.5,o=-this.direction.dot(ia),a=sa.dot(this.direction),l=-sa.dot(ia),c=sa.lengthSq(),h=Math.abs(1-o*o);let d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){const v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(rh).addScaledVector(ia,u),f}intersectSphere(e,t){if(e.radius<0)return null;Ui.subVectors(e.center,this.origin);const n=Ui.dot(this.direction),i=Ui.dot(Ui)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,n,i,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,p=t.x-o.x,v=t.y-o.y,m=t.z-o.z,g=n.x-o.x,x=n.y-o.y,y=n.z-o.z,_=Math.abs(l),S=Math.abs(c),T=Math.abs(h);let M,b,R,C,D,P,F,L,O,G,z,J;if(_>=S&&_>=T?(R=l,P=d,O=p,J=g,l>=0?(M=c,b=h,C=u,D=f,F=v,L=m,G=x,z=y):(M=h,b=c,C=f,D=u,F=m,L=v,G=y,z=x)):S>=T?(R=c,P=u,O=v,J=x,c>=0?(M=h,b=l,C=f,D=d,F=m,L=p,G=y,z=g):(M=l,b=h,C=d,D=f,F=p,L=m,G=g,z=y)):(R=h,P=f,O=m,J=y,h>=0?(M=l,b=c,C=d,D=u,F=p,L=v,G=g,z=x):(M=c,b=l,C=u,D=d,F=v,L=p,G=x,z=g)),R===0)return null;const U=M/R,V=b/R,q=1/R,re=C-U*P,Te=D-V*P,Y=F-U*O,ae=L-V*O,de=G-U*J,Ie=z-V*J,le=de*ae-Ie*Y,De=re*Ie-Te*de,mt=Y*Te-ae*re;if(i){if(le<0||De<0||mt<0)return null}else if((le<0||De<0||mt<0)&&(le>0||De>0||mt>0))return null;const He=le+De+mt;if(He===0)return null;const je=q*(le*P+De*O+mt*J);return(He>0?je<0:je>0)?null:this.at(je/He,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class On extends fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Uo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xd=new Ge,gs=new Ur,ra=new dn,_d=new w,oa=new w,aa=new w,la=new w,oh=new w,ca=new w,yd=new w,ha=new w;class Ce extends _t{constructor(e=new we,t=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){ca.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],d=r[l];h!==0&&(oh.fromBufferAttribute(d,e),o?ca.addScaledVector(oh,h):ca.addScaledVector(oh.sub(t),h))}t.add(ca)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(r),gs.copy(e.ray).recast(e.near),!(ra.containsPoint(gs.origin)===!1&&(gs.intersectSphere(ra,_d)===null||gs.origin.distanceToSquared(_d)>(e.far-e.near)**2))&&(xd.copy(r).invert(),gs.copy(e.ray).applyMatrix4(xd),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=o[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,S=y;_<S;_+=3){const T=a.getX(_),M=a.getX(_+1),b=a.getX(_+2);i=ua(this,g,e,n,c,h,d,T,M,b),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){const x=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);i=ua(this,o,e,n,c,h,d,x,y,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=o[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,S=y;_<S;_+=3){const T=_,M=_+1,b=_+2;i=ua(this,g,e,n,c,h,d,T,M,b),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){const x=m,y=m+1,_=m+2;i=ua(this,o,e,n,c,h,d,x,y,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function $g(s,e,t,n,i,r,o,a){let l;if(e.side===on?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===hi,a),l===null)return null;ha.copy(a),ha.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(ha);return c<t.near||c>t.far?null:{distance:c,point:ha.clone(),object:s}}function ua(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,oa),s.getVertexPosition(l,aa),s.getVertexPosition(c,la);const h=$g(s,e,t,n,oa,aa,la,yd);if(h){const d=new w;Un.getBarycoord(yd,oa,aa,la,d),i&&(h.uv=Un.getInterpolatedAttribute(i,a,l,c,d,new Q)),r&&(h.uv1=Un.getInterpolatedAttribute(r,a,l,c,d,new Q)),o&&(h.normal=Un.getInterpolatedAttribute(o,a,l,c,d,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new w,materialIndex:0};Un.getNormal(oa,aa,la,u.normal),h.face=u,h.barycoord=d}return h}const Zr=new Rt,Md=new Rt,Sd=new Rt,Jg=new Rt,bd=new Ge,da=new w,ah=new dn,wd=new Ge,lh=new Ur;class Bp extends Ce{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ih,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,da),this.boundingBox.expandByPoint(da)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new dn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,da),this.boundingSphere.expandByPoint(da)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ah.copy(this.boundingSphere),ah.applyMatrix4(i),e.ray.intersectsSphere(ah)!==!1&&(wd.copy(i).invert(),lh.copy(e.ray).applyMatrix4(wd),!(this.boundingBox!==null&&lh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,lh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Rt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ih?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vp?this.bindMatrixInverse.copy(this.bindMatrix).invert():be("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Md.fromBufferAttribute(i.attributes.skinIndex,e),Sd.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Zr.copy(t),t.set(0,0,0,0)):(Zr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Zr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const o=Sd.getComponent(r);if(o!==0){const a=Md.getComponent(r);bd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Jg.copy(Zr).applyMatrix4(bd),o)}}return t.isVector4&&(t.w=Zr.w),t.applyMatrix4(this.bindMatrixInverse)}}class du extends _t{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Rn extends zt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Ot,h=Ot,d,u){super(null,o,a,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Td=new Ge,Kg=new Ge;class gc{constructor(e=[],t=[]){this.uuid=$n(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){be("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:Kg;Td.multiplyMatrices(a,t[r]),Td.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new gc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Rn(t,e,e,bn,Cn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(be("Skeleton: No bone found with UUID:",r),o=new du),this.bones.push(o),this.boneInverses.push(new Ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Cr extends Ye{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const or=new Ge,Ad=new Ge,fa=[],Ed=new wn,jg=new Ge,$r=new Ce,Jr=new dn;class Us extends Ce{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,jg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,or),Ed.copy(e.boundingBox).applyMatrix4(or),this.boundingBox.union(Ed)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,or),Jr.copy(e.boundingSphere).applyMatrix4(or),this.boundingSphere.union(Jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),e.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,or),Ad.multiplyMatrices(n,or),$r.matrixWorld=Ad,$r.raycast(e,fa);for(let o=0,a=fa.length;o<a;o++){const l=fa[o];l.instanceId=r,l.object=this,t.push(l)}fa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rn(new Float32Array(i*this.count),i,this.count,ic,Cn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const vs=new dn,Qg=new Q(.5,.5),pa=new w;class Fs{constructor(e=new Oi,t=new Oi,n=new Oi,i=new Oi,r=new Oi,o=new Oi){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gn,n=!1){const i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],x=r[12],y=r[13],_=r[14],S=r[15];if(i[0].setComponents(c-o,f-h,g-p,S-x).normalize(),i[1].setComponents(c+o,f+h,g+p,S+x).normalize(),i[2].setComponents(c+a,f+d,g+v,S+y).normalize(),i[3].setComponents(c-a,f-d,g-v,S-y).normalize(),n)i[4].setComponents(l,u,m,_).normalize(),i[5].setComponents(c-l,f-u,g-m,S-_).normalize();else if(i[4].setComponents(c-l,f-u,g-m,S-_).normalize(),t===Gn)i[5].setComponents(c+l,f+u,g+m,S+_).normalize();else if(t===Ls)i[5].setComponents(l,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){vs.center.set(0,0,0);const t=Qg.distanceTo(e.center);return vs.radius=.7071067811865476+t,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(pa.x=i.normal.x>0?e.max.x:e.min.x,pa.y=i.normal.y>0?e.max.y:e.min.y,pa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(pa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Cd=new Ge;class zo{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){const r=t[i];Cd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Fs),n[i].setFromProjectionMatrix(Cd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Fs),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new zo().copy(this)}}function ch(s,e){return s-e}function ev(s,e){return s.z-e.z}function tv(s,e){return e.z-s.z}class nv{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){const r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});const a=r[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}}const Dn=new Ge,iv=new $(1,1,1),sv=new Fs,rv=new zo,ma=new wn,xs=new dn,hh=new w,Rd=new w,Pd=new w,ov=new w,uh=new nv,xn=new Ce,ga=[];function av(s,e,t=0){const n=e.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==e.array.constructor){const i=s.count;for(let r=0;r<i;r++)for(let o=0;o<n;o++)e.setComponent(r+t,o,s.getComponent(r,o))}else e.array.set(s.array,t*n);e.needsUpdate=!0}function mi(s,e){if(s.constructor!==e.constructor){const t=Math.min(s.length,e.length);for(let n=0;n<t;n++)e[n]=s[n]}else{const t=Math.min(s.length,e.length);e.set(new s.constructor(s.buffer,0,t))}}class kp extends Ce{constructor(e,t,n=t*2,i){super(new we,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._previousMatricesTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4),n=new Rn(t,e,e,bn,Cn);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Uint32Array(e*e),n=new Rn(t,e,e,Oo,Xn);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Float32Array(e*e*4).fill(1),n=new Rn(t,e,e,bn,Cn);n.colorSpace=lt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){const t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(const r in e.attributes){const o=e.getAttribute(r),{array:a,itemSize:l,normalized:c}=o,h=new a.constructor(n*l),d=new Ye(h,l,c);t.setAttribute(r,d)}if(e.getIndex()!==null){const r=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new Ye(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){const t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(const n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);const i=e.getAttribute(n),r=t.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){const t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){const t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);const e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;const r=t[n].geometryIndex;this.getMatrixAt(n,Dn),this.getBoundingBoxAt(r,ma).applyMatrix4(Dn),e.union(ma)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);const e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;const r=t[n].geometryIndex;this.getMatrixAt(n,Dn),this.getBoundingSphereAt(r,xs).applyMatrix4(Dn),e.union(xs)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");const n={visible:!0,active:!0,geometryIndex:e};let i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(ch),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));const r=this._matricesTexture;Dn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;const o=this._colorsTexture;return o&&(iv.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);const i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;const o=e.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(ch),l=this._availableGeometryIds.shift(),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);const n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(i&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");const l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(const h in n.attributes){const d=t.getAttribute(h),u=n.getAttribute(h);av(d,u,l);const f=d.itemSize;for(let p=d.count,v=c;p<v;p++){const m=l+p;for(let g=0;g<f;g++)u.setComponent(m,g,0)}u.needsUpdate=!0,u.addUpdateRange(l*f,c*f)}if(i){const h=a.indexStart,d=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let u=0;u<o.count;u++)r.setX(h+u,l+o.getX(u));for(let u=o.count,f=d;u<f;u++)r.setX(h+u,l);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){const t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;const n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0;const n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){const l=i[o],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){const{indexStart:h,vertexStart:d,reservedIndexCount:u}=c,f=r.index,p=f.array,v=e-d;for(let m=h;m<h+u;m++)p[m]=p[m]+v;f.array.copyWithin(t,h,h+u),f.addUpdateRange(t,u),f.needsUpdate=!0,c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){const{vertexStart:h,reservedVertexCount:d}=c,u=r.attributes;for(const f in u){const p=u[f],{array:v,itemSize:m}=p;v.copyWithin(e*m,h*m,(h+d)*m),p.addUpdateRange(e*m,d*m),p.needsUpdate=!0}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;const n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){const r=new wn,o=n.index,a=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;o&&(h=o.getX(h)),r.expandByPoint(hh.fromBufferAttribute(a,h))}i.boundingBox=r}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;const n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){const r=new dn;this.getBoundingBoxAt(e,ma),ma.getCenter(r.center);const o=n.index,a=n.attributes.position;let l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let d=c;o&&(d=o.getX(d)),hh.fromBufferAttribute(a,d),l=Math.max(l,r.center.distanceToSquared(hh))}r.radius=Math.sqrt(l),i.boundingSphere=r}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);const n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);const n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){const t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(ch);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);const i=new Int32Array(e),r=new Int32Array(e);mi(this._multiDrawCounts,i),mi(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r;const o=new Int32Array(e),a=new Int32Array(e),l=new Int32Array(e);mi(this._mergedDrawCounts,o),mi(this._mergedDrawStarts,a),mi(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=o,this._mergedDrawStarts=a,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=e;const c=this._indirectTexture,h=this._matricesTexture,d=this._colorsTexture;c.dispose(),this._initIndirectTexture(),mi(c.image.data,this._indirectTexture.image.data),h.dispose(),this._initMatricesTexture(),mi(h.image.data,this._matricesTexture.image.data),d&&(d.dispose(),this._initColorsTexture(),mi(d.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){const n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);const r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new we,this._initializeGeometry(r));const o=this.geometry;r.index&&mi(r.index.array,o.index.array);for(const a in r.attributes)mi(r.attributes[a].array,o.attributes[a].array);this._visibilityChanged=!0}raycast(e,t){const n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,o=this.geometry;xn.material=this.material,xn.geometry.index=o.index,xn.geometry.attributes=o.attributes,xn.geometry.boundingBox===null&&(xn.geometry.boundingBox=new wn),xn.geometry.boundingSphere===null&&(xn.geometry.boundingSphere=new dn);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;const c=n[a].geometryIndex,h=i[c];xn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,xn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,xn.geometry.boundingBox),this.getBoundingSphereAt(c,xn.geometry.boundingSphere),xn.raycast(e,ga);for(let d=0,u=ga.length;d<u;d++){const f=ga[d];f.object=this,f.batchId=a,t.push(f)}ga.length=0}xn.material=null,xn.geometry.index=null,xn.geometry.attributes={},xn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}_updateDrawParameters(e,t,n,i="multiDraw"){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const r=t.getIndex();let o=r===null?1:r.array.BYTES_PER_ELEMENT,a=1;n.wireframe&&(a=2,o=t.attributes.position.count>65535?4:2);const l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,d=this._mergedDrawStarts,u=this._mergedDrawCounts,f=this._mergedDrawInstanceCounts,p=this._geometryInfo,v=this.perObjectFrustumCulled,m=this._indirectTexture,g=m.image.data,x=e.isArrayCamera?rv:sv;v&&(e.isArrayCamera?x.setFromArrayCamera(e):(Dn.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),x.setFromProjectionMatrix(Dn,e.coordinateSystem,e.reversedDepth)));let y=0,_=0;if(this.sortObjects){Dn.copy(this.matrixWorld).invert(),Rd.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Dn),Pd.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(Dn);for(let M=0,b=l.length;M<b;M++)if(l[M].visible&&l[M].active){const R=l[M].geometryIndex;this.getMatrixAt(M,Dn),this.getBoundingSphereAt(R,xs).applyMatrix4(Dn);let C=!1;if(v&&(C=!x.intersectsSphere(xs)),!C){const D=p[R],P=ov.subVectors(xs.center,Rd).dot(Pd);uh.push(D.start,D.count,P,M)}}const S=uh.list,T=this.customSort;T===null?S.sort(n.transparent?tv:ev):T.call(this,S,e);for(let M=0,b=S.length;M<b;M++){const R=S[M],C=R.start*o*a,D=R.count*a;i==="merged"?_>0&&d[_-1]===C&&u[_-1]===D?f[_-1]++:(d[_]=C,u[_]=D,f[_]=1,_++):(c[y]=C,h[y]=D),g[y]=R.index,y++}uh.reset()}else for(let S=0,T=l.length;S<T;S++)if(l[S].visible&&l[S].active){const M=l[S].geometryIndex;let b=!1;if(v&&(this.getMatrixAt(S,Dn),this.getBoundingSphereAt(M,xs).applyMatrix4(Dn),b=!x.intersectsSphere(xs)),!b){const R=p[M],C=R.start*o*a,D=R.count*a;i==="merged"?_>0&&d[_-1]===C&&u[_-1]===D?f[_-1]++:(d[_]=C,u[_]=D,f[_]=1,_++):(c[y]=C,h[y]=D),g[y]=S,y++}}m.needsUpdate=!0,this._multiDrawCount=y,this._mergedDrawCount=_,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(e,t,n,i,r){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,i,r)}onBeforeShadow(e,t,n,i,r,o){e.isWebGPURenderer!==!0&&this._updateDrawParameters(i,r,o)}}class In extends fn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Fl=new w,Ol=new w,Id=new Ge,Kr=new Ur,va=new dn,dh=new w,Dd=new w;class rs extends _t{constructor(e=new we,t=new In){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Fl.fromBufferAttribute(t,i-1),Ol.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Fl.distanceTo(Ol);e.setAttribute("lineDistance",new ne(n,1))}else be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(i),va.radius+=r,e.ray.intersectsSphere(va)===!1)return;Id.copy(i).invert(),Kr.copy(e.ray).applyMatrix4(Id);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=f,m=p-1;v<m;v+=c){const g=h.getX(v),x=h.getX(v+1),y=xa(this,e,Kr,l,g,x,v);y&&t.push(y)}if(this.isLineLoop){const v=h.getX(p-1),m=h.getX(f),g=xa(this,e,Kr,l,v,m,p-1);g&&t.push(g)}}else{const f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=f,m=p-1;v<m;v+=c){const g=xa(this,e,Kr,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){const v=xa(this,e,Kr,l,p-1,f,p-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function xa(s,e,t,n,i,r,o){const a=s.geometry.attributes.position;if(Fl.fromBufferAttribute(a,i),Ol.fromBufferAttribute(a,r),t.distanceSqToSegment(Fl,Ol,dh,Dd)>n)return;dh.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(dh);if(!(c<e.near||c>e.far))return{distance:c,point:Dd.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const Ld=new w,Nd=new w;class Ci extends rs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Ld.fromBufferAttribute(t,i),Nd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ld.distanceTo(Nd);e.setAttribute("lineDistance",new ne(n,1))}else be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Vp extends rs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class vc extends fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ud=new Ge,Nh=new Ur,_a=new dn,ya=new w;class Gi extends _t{constructor(e=new we,t=new vc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(i),_a.radius+=r,e.ray.intersectsSphere(_a)===!1)return;Ud.copy(i).invert(),Nh.copy(e.ray).applyMatrix4(Ud);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=u,v=f;p<v;p++){const m=c.getX(p);ya.fromBufferAttribute(d,m),Fd(ya,m,l,i,e,t,this)}}else{const u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=u,v=f;p<v;p++)ya.fromBufferAttribute(d,p),Fd(ya,p,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Fd(s,e,t,n,i,r,o){const a=Nh.distanceSqToPoint(s);if(a<t){const l=new w;Nh.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Gp extends zt{constructor(e,t,n,i,r=Dt,o=Dt,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const h=this;function d(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d))}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}}class lv extends Gp{constructor(e,t,n,i,r,o,a,l){super({},e,t,n,i,r,o,a,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}}class cv extends zt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Ot,this.minFilter=Ot,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new _i(Object.assign({},e.image)),this}}class xc extends zt{constructor(e=[],t,n,i,r,o,a,l,c,h,d,u){super(null,o,a,l,c,h,i,r,d,u),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}class hv extends xc{constructor(e,t,n,i,r,o){super(e,t,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=Fn,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class uv extends xc{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,Hi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}}class Bo extends zt{constructor(e=[],t=Hi,n,i,r,o,a,l,c,h){super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class dv extends zt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fv extends zt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;const h=e?e.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){const e=this.image?this.image.parentNode:null;e!==null&&"onpaint"in e&&(e.onpaint=null),super.dispose()}}class Xi extends zt{constructor(e,t,n=Xn,i,r,o,a=Ot,l=Ot,c,h=Ai,d=1){if(h!==Ai&&h!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _i(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class fu extends Xi{constructor(e,t=Xn,n=Hi,i,r,o=Ot,a=Ot,l,c=Ai){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,i,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class pu extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ci extends we{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(d,2));function p(v,m,g,x,y,_,S,T,M,b,R){const C=_/M,D=S/b,P=_/2,F=S/2,L=T/2,O=M+1,G=b+1;let z=0,J=0;const U=new w;for(let V=0;V<G;V++){const q=V*D-F;for(let re=0;re<O;re++){const Te=re*C-P;U[v]=Te*x,U[m]=q*y,U[g]=L,c.push(U.x,U.y,U.z),U[v]=0,U[m]=0,U[g]=T>0?1:-1,h.push(U.x,U.y,U.z),d.push(re/M),d.push(1-V/b),z+=1}}for(let V=0;V<b;V++)for(let q=0;q<M;q++){const re=u+q+O*V,Te=u+q+O*(V+1),Y=u+(q+1)+O*(V+1),ae=u+(q+1)+O*V;l.push(re,Te,ae),l.push(Te,Y,ae),J+=6}a.addGroup(f,J,R),f+=J,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class _c extends we{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,p=n*2+r,v=i+1,m=new w,g=new w;for(let x=0;x<=p;x++){let y=0,_=0,S=0,T=0;if(x<=n){const R=x/n,C=R*Math.PI/2;_=-h-e*Math.cos(C),S=e*Math.sin(C),T=-e*Math.cos(C),y=R*d}else if(x<=n+r){const R=(x-n)/r;_=-h+R*t,S=e,T=0,y=d+R*u}else{const R=(x-n-r)/n,C=R*Math.PI/2;_=h+e*Math.sin(C),S=e*Math.cos(C),T=e*Math.sin(C),y=d+u+R*d}const M=Math.max(0,Math.min(1,y/f));let b=0;x===0?b=.5/i:x===p&&(b=-.5/i);for(let R=0;R<=i;R++){const C=R/i,D=C*Math.PI*2,P=Math.sin(D),F=Math.cos(D);g.x=-S*F,g.y=_,g.z=S*P,a.push(g.x,g.y,g.z),m.set(-S*F,T,S*P),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+b,M)}if(x>0){const R=(x-1)*v;for(let C=0;C<i;C++){const D=R+C,P=R+C+1,F=x*v+C,L=x*v+C+1;o.push(D,P,F),o.push(P,L,F)}}}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _c(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class ks extends we{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new w,h=new Q;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ks(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Jn extends we{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],u=[],f=[];let p=0;const v=[],m=n/2;let g=0;x(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(f,2));function x(){const _=new w,S=new w;let T=0;const M=(t-e)/n;for(let b=0;b<=r;b++){const R=[],C=b/r,D=C*(t-e)+e;for(let P=0;P<=i;P++){const F=P/i,L=F*l+a,O=Math.sin(L),G=Math.cos(L);S.x=D*O,S.y=-C*n+m,S.z=D*G,d.push(S.x,S.y,S.z),_.set(O,M,G).normalize(),u.push(_.x,_.y,_.z),f.push(F,1-C),R.push(p++)}v.push(R)}for(let b=0;b<i;b++)for(let R=0;R<r;R++){const C=v[R][b],D=v[R+1][b],P=v[R+1][b+1],F=v[R][b+1];(e>0||R!==0)&&(h.push(C,D,F),T+=3),(t>0||R!==r-1)&&(h.push(D,P,F),T+=3)}c.addGroup(g,T,0),g+=T}function y(_){const S=p,T=new Q,M=new w;let b=0;const R=_===!0?e:t,C=_===!0?1:-1;for(let P=1;P<=i;P++)d.push(0,m*C,0),u.push(0,C,0),f.push(.5,.5),p++;const D=p;for(let P=0;P<=i;P++){const L=P/i*l+a,O=Math.cos(L),G=Math.sin(L);M.x=R*G,M.y=m*C,M.z=R*O,d.push(M.x,M.y,M.z),u.push(0,C,0),T.x=O*.5+.5,T.y=G*.5*C+.5,f.push(T.x,T.y),p++}for(let P=0;P<i;P++){const F=S+P,L=D+P;_===!0?h.push(L,L+1,F):h.push(L+1,L,F),b+=3}c.addGroup(g,b,_===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wn extends Jn{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Wn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ls extends we{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const y=new w,_=new w,S=new w;for(let T=0;T<t.length;T+=3)f(t[T+0],y),f(t[T+1],_),f(t[T+2],S),l(y,_,S,x)}function l(x,y,_,S){const T=S+1,M=[];for(let b=0;b<=T;b++){M[b]=[];const R=x.clone().lerp(_,b/T),C=y.clone().lerp(_,b/T),D=T-b;for(let P=0;P<=D;P++)P===0&&b===T?M[b][P]=R:M[b][P]=R.clone().lerp(C,P/D)}for(let b=0;b<T;b++)for(let R=0;R<2*(T-b)-1;R++){const C=Math.floor(R/2);R%2===0?(u(M[b][C+1]),u(M[b+1][C]),u(M[b][C])):(u(M[b][C+1]),u(M[b+1][C+1]),u(M[b+1][C]))}}function c(x){const y=new w;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(x),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){const x=new w;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const _=m(x)/2/Math.PI+.5,S=g(x)/Math.PI+.5;o.push(_,1-S)}p(),d()}function d(){for(let x=0;x<o.length;x+=6){const y=o[x+0],_=o[x+2],S=o[x+4],T=Math.max(y,_,S),M=Math.min(y,_,S);T>.9&&M<.1&&(y<.2&&(o[x+0]+=1),_<.2&&(o[x+2]+=1),S<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,y){const _=x*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function p(){const x=new w,y=new w,_=new w,S=new w,T=new Q,M=new Q,b=new Q;for(let R=0,C=0;R<r.length;R+=9,C+=6){x.set(r[R+0],r[R+1],r[R+2]),y.set(r[R+3],r[R+4],r[R+5]),_.set(r[R+6],r[R+7],r[R+8]),T.set(o[C+0],o[C+1]),M.set(o[C+2],o[C+3]),b.set(o[C+4],o[C+5]),S.copy(x).add(y).add(_).divideScalar(3);const D=m(S);v(T,C+0,x,D),v(M,C+2,y,D),v(b,C+4,_,D)}}function v(x,y,_,S){S<0&&x.x===1&&(o[y]=x.x-1),_.x===0&&_.z===0&&(o[y]=S/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ls(e.vertices,e.indices,e.radius,e.detail)}}class yc extends ls{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new yc(e.radius,e.detail)}}const Ma=new w,Sa=new w,fh=new w,ba=new Un;class Hp extends we{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const i=Math.pow(10,4),r=Math.cos(Rs*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u=new Map,f=[];for(let p=0;p<l;p+=3){o?(c[0]=o.getX(p),c[1]=o.getX(p+1),c[2]=o.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);const{a:v,b:m,c:g}=ba;if(v.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),g.fromBufferAttribute(a,c[2]),ba.getNormal(fh),d[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,d[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,d[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let x=0;x<3;x++){const y=(x+1)%3,_=d[x],S=d[y],T=ba[h[x]],M=ba[h[y]],b=`${_}_${S}`,R=`${S}_${_}`,C=u.get(R);C?(fh.dot(C.normal)<=r&&(f.push(T.x,T.y,T.z),f.push(M.x,M.y,M.z)),u.set(R,null)):u.has(b)||u.set(b,{index0:c[x],index1:c[y],normal:fh.clone()})}}for(const p of u.values())if(p){const{index0:v,index1:m}=p;Ma.fromBufferAttribute(a,v),Sa.fromBufferAttribute(a,m),f.push(Ma.x,Ma.y,Ma.z),f.push(Sa.x,Sa.y,Sa.z)}this.setAttribute("position",new ne(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class fi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){be("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],u=n[i+1]-h,f=(o-h)/u;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new Q:new w);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new w,i=[],r=[],o=[],a=new w,l=new Ge;for(let f=0;f<=e;f++){const p=f/e;i[f]=this.getTangentAt(p,new w)}r[0]=new w,o[0]=new w;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(qe(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(qe(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Mc extends fi{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Q){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Wp extends Mc{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function mu(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,i(o,a,u,f)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Od=new w,zd=new w,ph=new mu,mh=new mu,gh=new mu;class Vs extends fi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new w){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(zd.subVectors(i[0],i[1]).add(i[0]),c=zd);const d=i[a%r],u=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Od.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Od),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),ph.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,v,m),mh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,v,m),gh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(ph.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),mh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),gh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(ph.calc(l),mh.calc(l),gh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new w().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Bd(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function pv(s,e){const t=1-s;return t*t*e}function mv(s,e){return 2*(1-s)*s*e}function gv(s,e){return s*s*e}function uo(s,e,t,n){return pv(s,e)+mv(s,t)+gv(s,n)}function vv(s,e){const t=1-s;return t*t*t*e}function xv(s,e){const t=1-s;return 3*t*t*s*e}function _v(s,e){return 3*(1-s)*s*s*e}function yv(s,e){return s*s*s*e}function fo(s,e,t,n,i){return vv(s,e)+xv(s,t)+_v(s,n)+yv(s,i)}class gu extends fi{constructor(e=new Q,t=new Q,n=new Q,i=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Q){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fo(e,i.x,r.x,o.x,a.x),fo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Xp extends fi{constructor(e=new w,t=new w,n=new w,i=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new w){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fo(e,i.x,r.x,o.x,a.x),fo(e,i.y,r.y,o.y,a.y),fo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class vu extends fi{constructor(e=new Q,t=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Q){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zl extends fi{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xu extends fi{constructor(e=new Q,t=new Q,n=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Q){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(uo(e,i.x,r.x,o.x),uo(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _u extends fi{constructor(e=new w,t=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new w){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(uo(e,i.x,r.x,o.x),uo(e,i.y,r.y,o.y),uo(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yu extends fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Q){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Bd(a,l.x,c.x,h.x,d.x),Bd(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new Q().fromArray(i))}return this}}var Bl=Object.freeze({__proto__:null,ArcCurve:Wp,CatmullRomCurve3:Vs,CubicBezierCurve:gu,CubicBezierCurve3:Xp,EllipseCurve:Mc,LineCurve:vu,LineCurve3:zl,QuadraticBezierCurve:xu,QuadraticBezierCurve3:_u,SplineCurve:yu});class Mu extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bl[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Bl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Co extends Mu{constructor(e){super(),this.type="Path",this.currentPoint=new Q,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new vu(this.currentPoint.clone(),new Q(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new xu(this.currentPoint.clone(),new Q(e,t),new Q(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new gu(this.currentPoint.clone(),new Q(e,t),new Q(n,i),new Q(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new yu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){const c=new Mc(e,t,n,i,r,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ei extends Co{constructor(e){super(e),this.uuid=$n(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Co().fromJSON(i))}return this}}function Mv(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=qp(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Av(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let h=a,d=l;for(let u=t;u<i;u+=t){const f=s[u],p=s[u+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Ro(r,o,t,a,l,c,0),o}function qp(s,e,t,n,i){let r;if(i===Ov(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=kd(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=kd(o/n|0,s[o],s[o+1],r);return r&&Rr(r,r.next)&&(Io(r),r=r.next),r}function Os(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Rr(t,t.next)||Ft(t.prev,t,t.next)===0)){if(Io(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ro(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Iv(s,n,i,r);let a=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?bv(s,n,i,r):Sv(s)){e.push(l.i,s.i,c.i),Io(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=wv(Os(s),e),Ro(s,e,t,n,i,r,2)):o===2&&Tv(s,e,t,n,i,r):Ro(Os(s),e,t,n,i,r,1);break}}}function Sv(s){const e=s.prev,t=s,n=s.next;if(Ft(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(i,r,o),d=Math.min(a,l,c),u=Math.max(i,r,o),f=Math.max(a,l,c);let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&to(i,a,r,l,o,c,p.x,p.y)&&Ft(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function bv(s,e,t,n){const i=s.prev,r=s,o=s.next;if(Ft(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,d=r.y,u=o.y,f=Math.min(a,l,c),p=Math.min(h,d,u),v=Math.max(a,l,c),m=Math.max(h,d,u),g=Uh(f,p,e,t,n),x=Uh(v,m,e,t,n);let y=s.prevZ,_=s.nextZ;for(;y&&y.z>=g&&_&&_.z<=x;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&to(a,h,l,d,c,u,y.x,y.y)&&Ft(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=v&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&to(a,h,l,d,c,u,_.x,_.y)&&Ft(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=g;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&to(a,h,l,d,c,u,y.x,y.y)&&Ft(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=x;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&to(a,h,l,d,c,u,_.x,_.y)&&Ft(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function wv(s,e){let t=s;do{const n=t.prev,i=t.next.next;!Rr(n,i)&&Zp(n,t,t.next,i)&&Po(n,i)&&Po(i,n)&&(e.push(n.i,t.i,i.i),Io(t),Io(t.next),t=s=i),t=t.next}while(t!==s);return Os(t)}function Tv(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Nv(o,a)){let l=$p(o,a);o=Os(o,o.next),l=Os(l,l.next),Ro(o,e,t,n,i,r,0),Ro(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Av(s,e,t,n){const i=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=qp(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Lv(c))}i.sort(Ev);for(let r=0;r<i.length;r++)t=Cv(i[r],t);return t}function Ev(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Cv(s,e){const t=Rv(s,e);if(!t)return e;const n=$p(t,s);return Os(n,n.next),Os(t,t.next)}function Rv(s,e){let t=e;const n=s.x,i=s.y;let r=-1/0,o;if(Rr(s,t))return t;do{if(Rr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Yp(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){const d=Math.abs(i-t.y)/(n-t.x);Po(t,s)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&Pv(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function Pv(s,e){return Ft(s.prev,s,e.prev)<0&&Ft(e.next,s,s.next)<0}function Iv(s,e,t,n){let i=s;do i.z===0&&(i.z=Uh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Dv(i)}function Dv(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function Uh(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Lv(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Yp(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function to(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&Yp(s,e,t,n,i,r,o,a)}function Nv(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Uv(s,e)&&(Po(s,e)&&Po(e,s)&&Fv(s,e)&&(Ft(s.prev,s,e.prev)||Ft(s,e.prev,e))||Rr(s,e)&&Ft(s.prev,s,s.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Rr(s,e){return s.x===e.x&&s.y===e.y}function Zp(s,e,t,n){const i=Ta(Ft(s,e,t)),r=Ta(Ft(s,e,n)),o=Ta(Ft(t,n,s)),a=Ta(Ft(t,n,e));return!!(i!==r&&o!==a||i===0&&wa(s,t,e)||r===0&&wa(s,n,e)||o===0&&wa(t,s,n)||a===0&&wa(t,e,n))}function wa(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Ta(s){return s>0?1:s<0?-1:0}function Uv(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Zp(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Po(s,e){return Ft(s.prev,s,s.next)<0?Ft(s,e,s.next)>=0&&Ft(s,s.prev,e)>=0:Ft(s,e,s.prev)<0||Ft(s,s.next,e)<0}function Fv(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function $p(s,e){const t=Fh(s.i,s.x,s.y),n=Fh(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function kd(s,e,t,n){const i=Fh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Io(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Fh(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ov(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class zv{static triangulate(e,t,n=2){return Mv(e,t,n)}}class ai{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return ai.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];Vd(e),Gd(n,e);let o=e.length;t.forEach(Vd);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Gd(n,t[l]);const a=zv.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Vd(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Gd(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class qi extends we{constructor(e=new Ei([new Q(.5,.5),new Q(-.5,.5),new Q(-.5,-.5),new Q(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new ne(i,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Bv;let y,_=!1,S,T,M,b;if(g){y=g.getSpacedPoints(h),_=!0,u=!1;const se=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,se),T=new w,M=new w,b=new w}u||(m=0,f=0,p=0,v=0);const R=a.extractPoints(c);let C=R.shape;const D=R.holes;if(!ai.isClockWise(C)){C=C.reverse();for(let se=0,me=D.length;se<me;se++){const fe=D[se];ai.isClockWise(fe)&&(D[se]=fe.reverse())}}function F(se){const fe=10000000000000001e-36;let Pe=se[0];for(let _e=1;_e<=se.length;_e++){const Ze=_e%se.length,Fe=se[Ze],nt=Fe.x-Pe.x,ot=Fe.y-Pe.y,ut=nt*nt+ot*ot,k=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(Pe.x),Math.abs(Pe.y)),Nt=fe*k*k;if(ut<=Nt){se.splice(Ze,1),_e--;continue}Pe=Fe}}F(C),D.forEach(F);const L=D.length,O=C;for(let se=0;se<L;se++){const me=D[se];C=C.concat(me)}function G(se,me,fe){return me||ke("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(me,fe)}const z=C.length;function J(se,me,fe){let Pe,_e,Ze;const Fe=se.x-me.x,nt=se.y-me.y,ot=fe.x-se.x,ut=fe.y-se.y,k=Fe*Fe+nt*nt,Nt=Fe*ut-nt*ot;if(Math.abs(Nt)>Number.EPSILON){const et=Math.sqrt(k),St=Math.sqrt(ot*ot+ut*ut),ge=me.x-nt/et,Et=me.y+Fe/et,ze=fe.x-ut/St,Xe=fe.y+ot/St,I=((ze-ge)*ut-(Xe-Et)*ot)/(Fe*ut-nt*ot);Pe=ge+Fe*I-se.x,_e=Et+nt*I-se.y;const A=Pe*Pe+_e*_e;if(A<=2)return new Q(Pe,_e);Ze=Math.sqrt(A/2)}else{let et=!1;Fe>Number.EPSILON?ot>Number.EPSILON&&(et=!0):Fe<-Number.EPSILON?ot<-Number.EPSILON&&(et=!0):Math.sign(nt)===Math.sign(ut)&&(et=!0),et?(Pe=-nt,_e=Fe,Ze=Math.sqrt(k)):(Pe=Fe,_e=nt,Ze=Math.sqrt(k/2))}return new Q(Pe/Ze,_e/Ze)}const U=[];for(let se=0,me=O.length,fe=me-1,Pe=se+1;se<me;se++,fe++,Pe++)fe===me&&(fe=0),Pe===me&&(Pe=0),U[se]=J(O[se],O[fe],O[Pe]);const V=[];let q,re=U.concat();for(let se=0,me=L;se<me;se++){const fe=D[se];q=[];for(let Pe=0,_e=fe.length,Ze=_e-1,Fe=Pe+1;Pe<_e;Pe++,Ze++,Fe++)Ze===_e&&(Ze=0),Fe===_e&&(Fe=0),q[Pe]=J(fe[Pe],fe[Ze],fe[Fe]);V.push(q),re=re.concat(q)}let Te;if(m===0)Te=ai.triangulateShape(O,D);else{const se=[],me=[];for(let fe=0;fe<m;fe++){const Pe=fe/m,_e=f*Math.cos(Pe*Math.PI/2),Ze=p*Math.sin(Pe*Math.PI/2)+v;for(let Fe=0,nt=O.length;Fe<nt;Fe++){const ot=G(O[Fe],U[Fe],Ze);De(ot.x,ot.y,-_e),Pe===0&&se.push(ot)}for(let Fe=0,nt=L;Fe<nt;Fe++){const ot=D[Fe];q=V[Fe];const ut=[];for(let k=0,Nt=ot.length;k<Nt;k++){const et=G(ot[k],q[k],Ze);De(et.x,et.y,-_e),Pe===0&&ut.push(et)}Pe===0&&me.push(ut)}}Te=ai.triangulateShape(se,me)}const Y=Te.length,ae=p+v;for(let se=0;se<z;se++){const me=u?G(C[se],re[se],ae):C[se];_?(M.copy(S.normals[0]).multiplyScalar(me.x),T.copy(S.binormals[0]).multiplyScalar(me.y),b.copy(y[0]).add(M).add(T),De(b.x,b.y,b.z)):De(me.x,me.y,0)}for(let se=1;se<=h;se++)for(let me=0;me<z;me++){const fe=u?G(C[me],re[me],ae):C[me];_?(M.copy(S.normals[se]).multiplyScalar(fe.x),T.copy(S.binormals[se]).multiplyScalar(fe.y),b.copy(y[se]).add(M).add(T),De(b.x,b.y,b.z)):De(fe.x,fe.y,d/h*se)}for(let se=m-1;se>=0;se--){const me=se/m,fe=f*Math.cos(me*Math.PI/2),Pe=p*Math.sin(me*Math.PI/2)+v;for(let _e=0,Ze=O.length;_e<Ze;_e++){const Fe=G(O[_e],U[_e],Pe);De(Fe.x,Fe.y,d+fe)}for(let _e=0,Ze=D.length;_e<Ze;_e++){const Fe=D[_e];q=V[_e];for(let nt=0,ot=Fe.length;nt<ot;nt++){const ut=G(Fe[nt],q[nt],Pe);_?De(ut.x,ut.y+y[h-1].y,y[h-1].x+fe):De(ut.x,ut.y,d+fe)}}}de(),Ie();function de(){const se=i.length/3;if(u){let me=0,fe=z*me;for(let Pe=0;Pe<Y;Pe++){const _e=Te[Pe];mt(_e[2]+fe,_e[1]+fe,_e[0]+fe)}me=h+m*2,fe=z*me;for(let Pe=0;Pe<Y;Pe++){const _e=Te[Pe];mt(_e[0]+fe,_e[1]+fe,_e[2]+fe)}}else{for(let me=0;me<Y;me++){const fe=Te[me];mt(fe[2],fe[1],fe[0])}for(let me=0;me<Y;me++){const fe=Te[me];mt(fe[0]+z*h,fe[1]+z*h,fe[2]+z*h)}}n.addGroup(se,i.length/3-se,0)}function Ie(){const se=i.length/3;let me=0;le(O,me),me+=O.length;for(let fe=0,Pe=D.length;fe<Pe;fe++){const _e=D[fe];le(_e,me),me+=_e.length}n.addGroup(se,i.length/3-se,1)}function le(se,me){let fe=se.length;for(;--fe>=0;){const Pe=fe;let _e=fe-1;_e<0&&(_e=se.length-1);for(let Ze=0,Fe=h+m*2;Ze<Fe;Ze++){const nt=z*Ze,ot=z*(Ze+1),ut=me+Pe+nt,k=me+_e+nt,Nt=me+_e+ot,et=me+Pe+ot;He(ut,k,Nt,et)}}}function De(se,me,fe){l.push(se),l.push(me),l.push(fe)}function mt(se,me,fe){je(se),je(me),je(fe);const Pe=i.length/3,_e=x.generateTopUV(n,i,Pe-3,Pe-2,Pe-1);tt(_e[0]),tt(_e[1]),tt(_e[2])}function He(se,me,fe,Pe){je(se),je(me),je(Pe),je(me),je(fe),je(Pe);const _e=i.length/3,Ze=x.generateSideWallUV(n,i,_e-6,_e-3,_e-2,_e-1);tt(Ze[0]),tt(Ze[1]),tt(Ze[3]),tt(Ze[1]),tt(Ze[2]),tt(Ze[3])}function je(se){i.push(l[se*3+0]),i.push(l[se*3+1]),i.push(l[se*3+2])}function tt(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return kv(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Bl[i.type]().fromJSON(i)),new qi(n,e.options)}}const Bv={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new Q(r,o),new Q(a,l),new Q(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[i*3],f=e[i*3+1],p=e[i*3+2],v=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Q(o,1-l),new Q(c,1-d),new Q(u,1-p),new Q(v,1-g)]:[new Q(a,1-l),new Q(h,1-d),new Q(f,1-p),new Q(m,1-g)]}};function kv(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Fr extends ls{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Fr(e.radius,e.detail)}}class Sc extends we{constructor(e=[new Q(0,-.5),new Q(.5,0),new Q(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=qe(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/t,d=new w,u=new Q,f=new w,p=new w,v=new w;let m=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,f.x=g*1,f.y=-m,f.z=g*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let x=0;x<=t;x++){const y=n+x*h*i,_=Math.sin(y),S=Math.cos(y);for(let T=0;T<=e.length-1;T++){d.x=e[T].x*_,d.y=e[T].y,d.z=e[T].x*S,o.push(d.x,d.y,d.z),u.x=x/t,u.y=T/(e.length-1),a.push(u.x,u.y);const M=l[3*T+0]*_,b=l[3*T+1],R=l[3*T+0]*S;c.push(M,b,R)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){const _=y+x*e.length,S=_,T=_+e.length,M=_+e.length+1,b=_+1;r.push(S,T,b),r.push(M,b,T)}this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sc(e.points,e.segments,e.phiStart,e.phiLength)}}class ko extends ls{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ko(e.radius,e.detail)}}class pi extends we{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=e/a,u=t/l,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){const x=g*u-o;for(let y=0;y<c;y++){const _=y*d-r;p.push(_,-x,0),v.push(0,0,1),m.push(y/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){const y=x+c*g,_=x+c*(g+1),S=x+1+c*(g+1),T=x+1+c*g;f.push(y,_,T),f.push(_,S,T)}this.setIndex(f),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Or extends we{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let d=e;const u=(t-e)/i,f=new w,p=new Q;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const g=r+m/n*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}d+=u}for(let v=0;v<i;v++){const m=v*(n+1);for(let g=0;g<n;g++){const x=g+m,y=x,_=x+n+1,S=x+n+2,T=x+1;a.push(y,_,T),a.push(_,S,T)}}this.setIndex(a),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Or(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class bc extends we{constructor(e=new Ei([new Q(0,.5),new Q(-.5,-.5),new Q(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ne(i,3)),this.setAttribute("normal",new ne(r,3)),this.setAttribute("uv",new ne(o,2));function c(h){const d=i.length/3,u=h.extractPoints(t);let f=u.shape;const p=u.holes;ai.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){const x=p[m];ai.isClockWise(x)===!0&&(p[m]=x.reverse())}const v=ai.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){const x=p[m];f=f.concat(x)}for(let m=0,g=f.length;m<g;m++){const x=f[m];i.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let m=0,g=v.length;m<g;m++){const x=v[m],y=x[0]+d,_=x[1]+d,S=x[2]+d;n.push(y,_,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Vv(t,e)}static fromJSON(e,t){const n=[];for(let i=0,r=e.shapes.length;i<r;i++){const o=t[e.shapes[i]];n.push(o)}return new bc(n,e.curveSegments)}}function Vv(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){const i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}class Yt extends we{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],d=new w,u=new w,f=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const x=[],y=g/n,_=o+y*a,S=e*Math.cos(_),T=Math.sqrt(e*e-S*S);let M=0;g===0&&o===0?M=.5/t:g===n&&l===Math.PI&&(M=-.5/t);for(let b=0;b<=t;b++){const R=b/t,C=i+R*r;d.x=-T*Math.cos(C),d.y=S,d.z=T*Math.sin(C),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(R+M,1-y),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){const y=h[g][x+1],_=h[g][x],S=h[g+1][x],T=h[g+1][x+1];(g!==0||o>0)&&f.push(y,_,T),(g!==n-1||l<Math.PI)&&f.push(_,S,T)}this.setIndex(f),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class wc extends ls{constructor(e=1,t=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new wc(e.radius,e.detail)}}class Ri extends we{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],d=[],u=new w,f=new w,p=new w;for(let v=0;v<=n;v++){const m=o+v/n*a;for(let g=0;g<=i;g++){const x=g/i*r;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/i),d.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=i;m++){const g=(i+1)*v+m-1,x=(i+1)*(v-1)+m-1,y=(i+1)*(v-1)+m,_=(i+1)*v+m;l.push(g,x,_),l.push(x,y,_)}this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ri(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Tc extends we{constructor(e=1,t=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);const a=[],l=[],c=[],h=[],d=new w,u=new w,f=new w,p=new w,v=new w,m=new w,g=new w;for(let y=0;y<=n;++y){const _=y/n*r*Math.PI*2;x(_,r,o,e,f),x(_+.01,r,o,e,p),m.subVectors(p,f),g.addVectors(p,f),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let S=0;S<=i;++S){const T=S/i*Math.PI*2,M=-t*Math.cos(T),b=t*Math.sin(T);d.x=f.x+(M*g.x+b*v.x),d.y=f.y+(M*g.y+b*v.y),d.z=f.z+(M*g.z+b*v.z),l.push(d.x,d.y,d.z),u.subVectors(d,f).normalize(),c.push(u.x,u.y,u.z),h.push(y/n),h.push(S/i)}}for(let y=1;y<=n;y++)for(let _=1;_<=i;_++){const S=(i+1)*(y-1)+(_-1),T=(i+1)*y+(_-1),M=(i+1)*y+_,b=(i+1)*(y-1)+_;a.push(S,T,b),a.push(T,M,b)}this.setIndex(a),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2));function x(y,_,S,T,M){const b=Math.cos(y),R=Math.sin(y),C=S/_*y,D=Math.cos(C);M.x=T*(2+D)*.5*b,M.y=T*(2+D)*R*.5,M.z=T*Math.sin(C)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tc(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}class yi extends we{constructor(e=new _u(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new w,l=new w,c=new Q;let h=new w;const d=[],u=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(f,2));function v(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),x(),g()}function m(y){h=e.getPointAt(y/t,h);const _=o.normals[y],S=o.binormals[y];for(let T=0;T<=i;T++){const M=T/i*Math.PI*2,b=Math.sin(M),R=-Math.cos(M);l.x=R*_.x+b*S.x,l.y=R*_.y+b*S.y,l.z=R*_.z+b*S.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let y=1;y<=t;y++)for(let _=1;_<=i;_++){const S=(i+1)*(y-1)+(_-1),T=(i+1)*y+(_-1),M=(i+1)*y+_,b=(i+1)*(y-1)+_;p.push(S,T,b),p.push(T,M,b)}}function x(){for(let y=0;y<=t;y++)for(let _=0;_<=i;_++)c.x=y/t,c.y=_/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new yi(new Bl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Jp extends we{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],n=new Set,i=new w,r=new w;if(e.index!==null){const o=e.attributes.position,a=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){const d=l[c],u=d.start,f=d.count;for(let p=u,v=u+f;p<v;p+=3)for(let m=0;m<3;m++){const g=a.getX(p+m),x=a.getX(p+(m+1)%3);i.fromBufferAttribute(o,g),r.fromBufferAttribute(o,x),Hd(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{const o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){const h=3*a+c,d=3*a+(c+1)%3;i.fromBufferAttribute(o,h),r.fromBufferAttribute(o,d),Hd(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new ne(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function Hd(s,e,t){const n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var Wd=Object.freeze({__proto__:null,BoxGeometry:ci,CapsuleGeometry:_c,CircleGeometry:ks,ConeGeometry:Wn,CylinderGeometry:Jn,DodecahedronGeometry:yc,EdgesGeometry:Hp,ExtrudeGeometry:qi,IcosahedronGeometry:Fr,LatheGeometry:Sc,OctahedronGeometry:ko,PlaneGeometry:pi,PolyhedronGeometry:ls,RingGeometry:Or,ShapeGeometry:bc,SphereGeometry:Yt,TetrahedronGeometry:wc,TorusGeometry:Ri,TorusKnotGeometry:Tc,TubeGeometry:yi,WireframeGeometry:Jp});class Kp extends fn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new $(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}function Pr(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];if(Xd(i))i.isRenderTargetTexture?(be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Xd(i[0])){const r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function En(s){const e={};for(let t=0;t<s.length;t++){const n=Pr(s[t]);for(const i in n)e[i]=n[i]}return e}function Xd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Gv(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function jp(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const oi={clone:Pr,merge:En};var Hv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ht extends fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hv,this.fragmentShader=Wv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pr(e.uniforms),this.uniformsGroups=Gv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new $().setHex(i.value);break;case"v2":this.uniforms[n].value=new Q().fromArray(i.value);break;case"v3":this.uniforms[n].value=new w().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Rt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Ac extends ht{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class $e extends fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wi,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Gs extends $e{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Q(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new $(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ki('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ki('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Qp extends fn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new $(16777215),this.specular=new $(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wi,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Uo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class em extends fn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new $(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wi,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Su extends fn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wi,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class tm extends fn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wi,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Uo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class bu extends fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class wu extends fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class nm extends fn{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new $(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wi,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}}class im extends In{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}function ii(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function yr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function sm(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Oh(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function rm(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}function Xv(s,e,t,n,i=30){const r=s.clone();r.name=e;const o=[];for(let l=0;l<r.tracks.length;++l){const c=r.tracks[l],h=c.getValueSize(),d=[],u=[];for(let f=0;f<c.times.length;++f){const p=c.times[f]*i;if(!(p<t||p>=n)){d.push(c.times[f]);for(let v=0;v<h;++v)u.push(c.values[f*h+v])}}d.length!==0&&(c.times=ii(d,c.times.constructor),c.values=ii(u,c.values.constructor),o.push(c))}r.tracks=o;let a=1/0;for(let l=0;l<r.tracks.length;++l)a>r.tracks[l].times[0]&&(a=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*a);return r.resetDuration(),r}function qv(s,e=0,t=s,n=30){n<=0&&(n=30);const i=t.tracks.length,r=e/n;for(let o=0;o<i;++o){const a=t.tracks[o],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;const c=s.tracks.find(function(g){return g.name===a.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0;const d=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=d/3);let u=0;const f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=f/3);const p=a.times.length-1;let v;if(r<=a.times[0]){const g=h,x=d-h;v=a.values.slice(g,x)}else if(r>=a.times[p]){const g=p*d+h,x=g+d-h;v=a.values.slice(g,x)}else{const g=a.createInterpolant();g.evaluate(r),v=g.resultBuffer.slice()}l==="quaternion"&&new Vt().fromArray(v).normalize().conjugate().toArray(v);const m=c.times.length;for(let g=0;g<m;++g){const x=g*f+u;if(l==="quaternion")Vt.multiplyQuaternionsFlat(c.values,x,v,0,c.values,x);else{const y=f-u*2;for(let _=0;_<y;++_)c.values[x+_]-=v[_]}}}return s.blendMode=nu,s}class Yv{static convertArray(e,t){return ii(e,t)}static isTypedArray(e){return Rp(e)}static hasTangents(e){return yr(e)}static getKeyframeOrder(e){return sm(e)}static sortedArray(e,t,n){return Oh(e,t,n)}static flattenJSON(e,t,n,i){rm(e,t,n,i)}static subclip(e,t,n,i,r=30){return Xv(e,t,n,i,r)}static makeClipAdditive(e,t=0,n=e,i=30){return qv(e,t,n,i)}}class zr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class om extends zr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ts,endingEnd:Ts}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case As:r=e,a=2*t-n;break;case bo:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case As:o=e,l=2*n-t;break;case bo:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),v=p*p,m=v*p,g=-u*m+2*u*v-u*p,x=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*p+1,y=(-1-f)*m+(1.5+f)*v+.5*p,_=f*m-f*v;for(let S=0;S!==a;++S)r[S]=g*o[h+S]+x*o[c+S]+y*o[l+S]+_*o[d+S];return r}}class Tu extends zr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}}class am extends zr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class lm extends zr{interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){const p=(n-t)/(i-t),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}const u=a*2,f=e-1;for(let p=0;p!==a;++p){const v=o[c+p],m=o[l+p],g=f*u+p*2,x=d[g],y=d[g+1],_=e*u+p*2,S=h[_],T=h[_+1],M=$v(n,t,x,S,i);r[p]=cm(M,v,y,T,m)}return r}}function cm(s,e,t,n,i){const r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Zv(s,e,t,n,i){const r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function $v(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){const a=cm(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;const l=Zv(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class Kn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ii(t,this.TimeBufferType),this.values=ii(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ii(e.times,Array),values:ii(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),yr(e.settings)&&(n.settings={inTangents:ii(e.settings.inTangents,Array),outTangents:ii(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new am(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new om(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new lm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case So:t=this.InterpolantFactoryMethodDiscrete;break;case Ul:t=this.InterpolantFactoryMethodLinear;break;case Wa:t=this.InterpolantFactoryMethodSmooth;break;case Dh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return be("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return So;case this.InterpolantFactoryMethodLinear:return Ul;case this.InterpolantFactoryMethodSmooth:return Wa;case this.InterpolantFactoryMethodBezier:return Dh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;yr(this.settings)&&(qd(this.settings.inTangents,e),qd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;yr(this.settings)&&(Yd(this.settings.inTangents,e),Yd(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(ke("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){ke("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ke("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Rp(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){ke("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Wa,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{const d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){const v=t[d+p];if(v!==t[u+p]||v!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,yr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}}function qd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Yd(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=Ul;class Hs extends Kn{constructor(e,t,n){super(e,t,n)}}Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=So;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;class Au extends Kn{constructor(e,t,n,i){super(e,t,n,i)}}Au.prototype.ValueTypeName="color";class Ec extends Kn{constructor(e,t,n,i){super(e,t,n,i)}}Ec.prototype.ValueTypeName="number";class hm extends zr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let h=c+a;c!==h;c+=4)Vt.slerpFlat(r,0,o,c-a,o,c,l);return r}}class Cc extends Kn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new hm(this.times,this.values,this.getValueSize(),e)}}Cc.prototype.ValueTypeName="quaternion";Cc.prototype.InterpolantFactoryMethodSmooth=void 0;class Ws extends Kn{constructor(e,t,n){super(e,t,n)}}Ws.prototype.ValueTypeName="string";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=So;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;class Eu extends Kn{constructor(e,t,n,i){super(e,t,n,i)}}Eu.prototype.ValueTypeName="vector";class Do{constructor(e="",t=-1,n=[],i=oc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=$n(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Kv(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Kn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=sm(l);l=Oh(l,1,h),c=Oh(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ec(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(r);if(h&&h.length>1){const d=h[1];let u=i[d];u||(i[d]=u=[]),u.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Jv(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ec;case"vector":case"vector2":case"vector3":case"vector4":return Eu;case"color":return Au;case"quaternion":return Cc;case"bool":case"boolean":return Hs;case"string":return Ws}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Kv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Jv(s.type);if(s.times===void 0){const n=[],i=[];rm(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),yr(s.settings)&&(t.settings={inTangents:ii(s.settings.inTangents,Float32Array),outTangents:ii(s.settings.outTangents,Float32Array)}),t}const Mi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Zd(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Zd(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Zd(s){try{const e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Cu{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const um=new Cu;class Bn{constructor(e){this.manager=e!==void 0?e:um,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Bn.DEFAULT_MATERIAL_NAME="__DEFAULT";const Fi={};class jv extends Error{constructor(e,t){super(e),this.response=t}}class Yi extends Bn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Mi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Fi[e]!==void 0){Fi[e].push({onLoad:t,onProgress:n,onError:i});return}Fi[e]=[],Fi[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&be("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Fi[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,p=f!==0;let v=0;const m=new ReadableStream({start(g){x();function x(){d.read().then(({done:y,value:_})=>{if(y)g.close();else{v+=_.byteLength;const S=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:f});for(let T=0,M=h.length;T<M;T++){const b=h[T];b.onProgress&&b.onProgress(S)}g.enqueue(_),x()}},y=>{g.error(y)})}}});return new Response(m)}else throw new jv(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Mi.add(`file:${e}`,c);const h=Fi[e];delete Fi[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Fi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Fi[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Qv extends Bn{constructor(e){super(e)}load(e,t,n,i){const r=this,o=new Yi(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(l){i?i(l):ke(l),r.manager.itemError(e)}},n,i)}parse(e){const t=[];for(let n=0;n<e.length;n++){const i=Do.parse(e[n]);t.push(i)}return t}}class ex extends Bn{constructor(e){super(e)}load(e,t,n,i){const r=this,o=[],a=new xc,l=new Yi(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(d){l.load(e[d],function(u){const f=r.parse(u,!0);o[d]={width:f.width,height:f.height,format:f.format,mipmaps:f.mipmaps},c+=1,c===6&&(f.mipmapCount===1&&(a.minFilter=Dt),a.image=o,a.format=f.format,a.needsUpdate=!0,t&&t(a))},n,i)}if(Array.isArray(e))for(let d=0,u=e.length;d<u;++d)h(d);else l.load(e,function(d){const u=r.parse(d,!0);if(u.isCubemap){const f=u.mipmaps.length/u.mipmapCount;for(let p=0;p<f;p++){o[p]={mipmaps:[]};for(let v=0;v<u.mipmapCount;v++)o[p].mipmaps.push(u.mipmaps[p*u.mipmapCount+v]),o[p].format=u.format,o[p].width=u.width,o[p].height=u.height}a.image=o}else a.image.width=u.width,a.image.height=u.height,a.mipmaps=u.mipmaps;u.mipmapCount===1&&(a.minFilter=Dt),a.format=u.format,a.needsUpdate=!0,t&&t(a)},n,i);return a}}const ar=new WeakMap;class Lo extends Bn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Mi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=ar.get(o);d===void 0&&(d=[],ar.set(o,d)),d.push({onLoad:t,onError:i})}return o}const a=Ao("img");function l(){h(),t&&t(this);const d=ar.get(this)||[];for(let u=0;u<d.length;u++){const f=d[u];f.onLoad&&f.onLoad(this)}ar.delete(this),r.manager.itemEnd(e)}function c(d){h(),i&&i(d),Mi.remove(`image:${e}`);const u=ar.get(this)||[];for(let f=0;f<u.length;f++){const p=u[f];p.onError&&p.onError(d)}ar.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Mi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class tx extends Bn{constructor(e){super(e)}load(e,t,n,i){const r=new Bo;r.colorSpace=Mn;const o=new Lo(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function l(c){o.load(e[c],function(h){r.images[c]=h,a++,a===6&&(r.needsUpdate=!0,t&&t(r))},void 0,i)}for(let c=0;c<e.length;++c)l(c);return r}}class nx extends Bn{constructor(e){super(e)}load(e,t,n,i){const r=this,o=new Rn,a=new Yi(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(l){let c;try{c=r.parse(l)}catch(h){i!==void 0?i(h):ke(h);return}r._applyTexData(o,c),t&&t(o,c)},n,i),o}createDataTexture(e){const t=new Rn;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:Fn,e.wrapT=t.wrapT!==void 0?t.wrapT:Fn,e.magFilter=t.magFilter!==void 0?t.magFilter:Dt,e.minFilter=t.minFilter!==void 0?t.minFilter:Dt,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Zn),t.mipmapCount===1&&(e.minFilter=Dt),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}}class ix extends Bn{constructor(e){super(e)}load(e,t,n,i){const r=new zt,o=new Lo(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class cs extends _t{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Ru extends cs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const vh=new Ge,$d=new w,Jd=new w;class Rc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;$d.setFromMatrixPosition(e.matrixWorld),t.position.copy($d),Jd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){vh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(vh,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Ls||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(vh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Aa=new w,Ea=new Vt,gi=new w;class Pc extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Aa,Ea,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ea,gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Aa,Ea,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ea,gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const es=new w,Kd=new Q,jd=new Q;class hn extends Pc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Er*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,Kd,jd),t.subVectors(jd,Kd)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Rs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class sx extends Rc{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Er*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class dm extends cs{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new sx}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class rx extends Rc{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0}}class qn extends cs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new rx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Vo extends Pc{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ox extends Rc{constructor(){super(new Vo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Mr extends cs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new ox}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Pu extends cs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class fm extends cs{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){const t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}}class Iu{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new w)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){const n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.282095),t.addScaledVector(o[1],.488603*i),t.addScaledVector(o[2],.488603*r),t.addScaledVector(o[3],.488603*n),t.addScaledVector(o[4],1.092548*(n*i)),t.addScaledVector(o[5],1.092548*(i*r)),t.addScaledVector(o[6],.315392*(3*r*r-1)),t.addScaledVector(o[7],1.092548*(n*r)),t.addScaledVector(o[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){const n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.886227),t.addScaledVector(o[1],2*.511664*i),t.addScaledVector(o[2],2*.511664*r),t.addScaledVector(o[3],2*.511664*n),t.addScaledVector(o[4],2*.429043*n*i),t.addScaledVector(o[5],2*.429043*i*r),t.addScaledVector(o[6],.743125*r*r-.247708),t.addScaledVector(o[7],2*.429043*n*r),t.addScaledVector(o[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){const n=e.x,i=e.y,r=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-i*i)}}class pm extends cs{constructor(e=new Iu,t=1){super(void 0,t),this.isLightProbe=!0,this.type="LightProbe",this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}toJSON(e){const t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}}const Qd={};class Ic extends Bn{constructor(e){super(e),this.textures={}}load(e,t,n,i){const r=this,o=new Yi(r.manager);o.setPriority(r.priority),o.setCache(r.cache),o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(l){i?i(l):ke(l),r.manager.itemError(e)}},n,i)}parse(e){const t=this.createMaterialFromType(e.type);return t.fromJSON(e,this.textures),t}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return Ic.createMaterialFromType(e)}static createMaterialFromType(e){const n={ShadowMaterial:Kp,SpriteMaterial:uu,RawShaderMaterial:Ac,ShaderMaterial:ht,PointsMaterial:vc,MeshPhysicalMaterial:Gs,MeshStandardMaterial:$e,MeshPhongMaterial:Qp,MeshToonMaterial:em,MeshNormalMaterial:Su,MeshLambertMaterial:tm,MeshDepthMaterial:bu,MeshDistanceMaterial:wu,MeshBasicMaterial:On,MeshMatcapMaterial:nm,LineDashedMaterial:im,LineBasicMaterial:In,Material:fn,...Qd}[e];let i;return n===void 0?(ki(`MaterialLoader: Unknown material type "${e}". Use .registerMaterial() before starting the deserialization process.`),i=new fn):i=new n,i}static registerMaterial(e,t){Qd[e]=t}}class zh{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class mm extends we{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class gm extends Bn{constructor(e){super(e)}load(e,t,n,i){const r=this,o=new Yi(r.manager);o.setPriority(r.priority),o.setCache(r.cache),o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(l){i?i(l):ke(l),r.manager.itemError(e)}},n,i)}parse(e){const t={},n={};function i(f,p){if(t[p]!==void 0)return t[p];const m=f.interleavedBuffers[p],g=r(f,m.buffer),x=_r(m.type,g),y=new mc(x,m.stride);return y.uuid=m.uuid,m.usage!==void 0&&y.setUsage(m.usage),t[p]=y,y}function r(f,p){if(n[p]!==void 0)return n[p];const m=f.arrayBuffers[p],g=new Uint32Array(m).buffer;return n[p]=g,g}const o=e.isInstancedBufferGeometry?new mm:new we,a=e.data.index;if(a!==void 0){const f=_r(a.type,a.array);o.setIndex(new Ye(f,1))}const l=e.data.attributes;for(const f in l){const p=l[f];let v;if(p.isInterleavedBufferAttribute){const m=i(e.data,p.data);v=new Ns(m,p.itemSize,p.offset,p.normalized)}else{const m=_r(p.type,p.array),g=p.isInstancedBufferAttribute?Cr:Ye;v=new g(m,p.itemSize,p.normalized)}p.name!==void 0&&(v.name=p.name),p.usage!==void 0&&v.setUsage(p.usage),p.gpuType!==void 0&&(v.gpuType=p.gpuType),o.setAttribute(f,v)}const c=e.data.morphAttributes;if(c)for(const f in c){const p=c[f],v=[];for(let m=0,g=p.length;m<g;m++){const x=p[m];let y;if(x.isInterleavedBufferAttribute){const _=i(e.data,x.data);y=new Ns(_,x.itemSize,x.offset,x.normalized)}else{const _=_r(x.type,x.array);y=new Ye(_,x.itemSize,x.normalized)}x.name!==void 0&&(y.name=x.name),x.usage!==void 0&&y.setUsage(x.usage),x.gpuType!==void 0&&(y.gpuType=x.gpuType),v.push(y)}o.morphAttributes[f]=v}e.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);const d=e.data.groups||e.data.drawcalls||e.data.offsets;if(d!==void 0)for(let f=0,p=d.length;f!==p;++f){const v=d[f];o.addGroup(v.start,v.count,v.materialIndex)}const u=e.data.boundingSphere;return u!==void 0&&(o.boundingSphere=new dn().fromJSON(u)),e.name&&(o.name=e.name),e.userData&&(o.userData=e.userData),o}}const xh={};class ax extends Bn{constructor(e){super(e)}load(e,t,n,i){const r=this,o=this.path===""?zh.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||o;const a=new Yi(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(d){i!==void 0&&i(d),ke("ObjectLoader: Can't parse "+e+".",d.message);return}const h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),ke("ObjectLoader: Can't load "+e);return}r.parse(c,t)},n,i)}async loadAsync(e,t){const n=this,i=this.path===""?zh.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;const r=new Yi(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);const o=await r.loadAsync(e,t);let a;try{a=JSON.parse(o)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+e+". "+c.message)}const l=a.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(a)}parse(e,t){const n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),o=this.parseImages(e.images,function(){t!==void 0&&t(c)}),a=this.parseTextures(e.textures,o),l=this.parseMaterials(e.materials,a),c=this.parseObject(e.object,r,l,a,n),h=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),t!==void 0){let d=!1;for(const u in o)if(o[u].data instanceof HTMLImageElement){d=!0;break}d===!1&&t(c)}return c}async parseAsync(e){const t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),o=this.parseTextures(e.textures,r),a=this.parseMaterials(e.materials,o),l=this.parseObject(e.object,i,a,o,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(e,t){xh[e]=t}parseShapes(e){const t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){const r=new Ei().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){const n={},i={};if(t.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),e!==void 0)for(let r=0,o=e.length;r<o;r++){const a=new gc().fromJSON(e[r],i);n[a.uuid]=a}return n}parseGeometries(e,t){const n={};if(e!==void 0){const i=new gm;for(let r=0,o=e.length;r<o;r++){let a;const l=e[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(l);break;default:l.type in Wd?a=Wd[l.type].fromJSON(l,t):l.type in xh?a=xh[l.type].fromJSON(l,t):be(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}a.uuid=l.uuid,l.name!==void 0&&(a.name=l.name),l.userData!==void 0&&(a.userData=l.userData),n[l.uuid]=a}}return n}parseMaterials(e,t){const n={},i={};if(e!==void 0){const r=new Ic;r.setTextures(t);for(let o=0,a=e.length;o<a;o++){const l=e[o];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(e){const t={};if(e!==void 0)for(let n=0;n<e.length;n++){const i=e[n],r=Do.parse(i);t[r.uuid]=r}return t}parseImages(e,t){const n=this,i={};let r;function o(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function a(l){if(typeof l=="string"){const c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return o(h)}else return l.data?{data:_r(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){const l=new Cu(t);r=new Lo(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=e.length;c<h;c++){const d=e[c],u=d.url;if(Array.isArray(u)){const f=[];for(let p=0,v=u.length;p<v;p++){const m=u[p],g=a(m);g!==null&&(g instanceof HTMLImageElement?f.push(g):f.push(new Rn(g.data,g.width,g.height)))}i[d.uuid]=new _i(f)}else{const f=a(d.url);i[d.uuid]=new _i(f)}}}return i}async parseImagesAsync(e){const t=this,n={};let i;async function r(o){if(typeof o=="string"){const a=o,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:t.resourcePath+a;return await i.loadAsync(l)}else return o.data?{data:_r(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){i=new Lo(this.manager),i.setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin);for(let o=0,a=e.length;o<a;o++){const l=e[o],c=l.url;if(Array.isArray(c)){const h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d],p=await r(f);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new Rn(p.data,p.width,p.height)))}n[l.uuid]=new _i(h)}else{const h=await r(l.url);n[l.uuid]=new _i(h)}}}return n}parseTextures(e,t){function n(r,o){return typeof r=="number"?r:(be("ObjectLoader.parseTexture: Constant should be in numeric form.",r),o[r])}const i={};if(e!==void 0)for(let r=0,o=e.length;r<o;r++){const a=e[r];a.image===void 0&&be('ObjectLoader: No "image" specified for',a.uuid),t[a.image]===void 0&&be("ObjectLoader: Undefined image",a.image);const l=t[a.image],c=l.data;let h;Array.isArray(c)?(h=new Bo,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new Rn:h=new zt,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=a.uuid,a.name!==void 0&&(h.name=a.name),a.mapping!==void 0&&(h.mapping=n(a.mapping,lx)),a.channel!==void 0&&(h.channel=a.channel),a.offset!==void 0&&h.offset.fromArray(a.offset),a.repeat!==void 0&&h.repeat.fromArray(a.repeat),a.center!==void 0&&h.center.fromArray(a.center),a.rotation!==void 0&&(h.rotation=a.rotation),a.wrap!==void 0&&(h.wrapS=n(a.wrap[0],ef),h.wrapT=n(a.wrap[1],ef)),a.format!==void 0&&(h.format=a.format),a.internalFormat!==void 0&&(h.internalFormat=a.internalFormat),a.type!==void 0&&(h.type=a.type),a.colorSpace!==void 0&&(h.colorSpace=a.colorSpace),a.minFilter!==void 0&&(h.minFilter=n(a.minFilter,tf)),a.magFilter!==void 0&&(h.magFilter=n(a.magFilter,tf)),a.anisotropy!==void 0&&(h.anisotropy=a.anisotropy),a.flipY!==void 0&&(h.flipY=a.flipY),a.generateMipmaps!==void 0&&(h.generateMipmaps=a.generateMipmaps),a.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=a.mipmapsAutoUpdate),a.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(h.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(h.compareFunction=a.compareFunction),a.normalized!==void 0&&(h.normalized=a.normalized),a.userData!==void 0&&(h.userData=a.userData),i[a.uuid]=h}return i}parseObject(e,t,n,i,r){let o;function a(u){return t[u]===void 0&&be("ObjectLoader: Undefined geometry",u),t[u]}function l(u){if(u!==void 0){if(Array.isArray(u)){const f=[];for(let p=0,v=u.length;p<v;p++){const m=u[p];n[m]===void 0&&be("ObjectLoader: Undefined material",m),f.push(n[m])}return f}return n[u]===void 0&&be("ObjectLoader: Undefined material",u),n[u]}}function c(u){return i[u]===void 0&&be("ObjectLoader: Undefined texture",u),i[u]}let h,d;switch(e.type){case"Scene":o=new pc,e.background!==void 0&&(Number.isInteger(e.background)?o.background=new $(e.background):o.background=c(e.background)),e.environment!==void 0&&(o.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?o.fog=new fc(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(o.fog=new dc(e.fog.color,e.fog.density)),e.fog.name!==""&&(o.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(o.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(o.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&o.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":o=new hn(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(o.focus=e.focus),e.zoom!==void 0&&(o.zoom=e.zoom),e.filmGauge!==void 0&&(o.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(o.filmOffset=e.filmOffset),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"OrthographicCamera":o=new Vo(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(o.zoom=e.zoom),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"AmbientLight":o=new Pu(e.color,e.intensity);break;case"DirectionalLight":o=new Mr(e.color,e.intensity),o.target=e.target||"";break;case"PointLight":o=new qn(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":o=new fm(e.color,e.intensity,e.width,e.height);break;case"SpotLight":o=new dm(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),o.target=e.target||"",e.map!==void 0&&(o.map=c(e.map));break;case"HemisphereLight":o=new Ru(e.color,e.groundColor,e.intensity);break;case"LightProbe":const u=new Iu().fromArray(e.sh);o=new pm(u,e.intensity);break;case"SkinnedMesh":h=a(e.geometry),d=l(e.material),o=new Bp(h,d),e.bindMode!==void 0&&(o.bindMode=e.bindMode),e.bindMatrix!==void 0&&o.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(o.skeleton=e.skeleton);break;case"Mesh":h=a(e.geometry),d=l(e.material),o=new Ce(h,d);break;case"InstancedMesh":h=a(e.geometry),d=l(e.material);const f=e.count,p=e.instanceMatrix,v=e.instanceColor;o=new Us(h,d,f),o.instanceMatrix=new Cr(new Float32Array(p.array),16),v!==void 0&&(o.instanceColor=new Cr(new Float32Array(v.array),v.itemSize));break;case"BatchedMesh":h=a(e.geometry),d=l(e.material),o=new kp(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,d),o.geometry=h,o.perObjectFrustumCulled=e.perObjectFrustumCulled,o.sortObjects=e.sortObjects,o._drawRanges=e.drawRanges,o._reservedRanges=e.reservedRanges,o._geometryInfo=e.geometryInfo.map(m=>{let g=null,x=null;return m.boundingBox!==void 0&&(g=new wn().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(x=new dn().fromJSON(m.boundingSphere)),{...m,boundingBox:g,boundingSphere:x}}),o._instanceInfo=e.instanceInfo,o._availableInstanceIds=e.availableInstanceIds,o._availableGeometryIds=e.availableGeometryIds,o._nextIndexStart=e.nextIndexStart,o._nextVertexStart=e.nextVertexStart,o._geometryCount=e.geometryCount,o._maxInstanceCount=e.maxInstanceCount,o._maxVertexCount=e.maxVertexCount,o._maxIndexCount=e.maxIndexCount,o._geometryInitialized=e.geometryInitialized,o._matricesTexture=c(e.matricesTexture.uuid),o._indirectTexture=c(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(o._colorsTexture=c(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(o.boundingSphere=new dn().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(o.boundingBox=new wn().fromJSON(e.boundingBox));break;case"LOD":o=new zp;break;case"Line":o=new rs(a(e.geometry),l(e.material));break;case"LineLoop":o=new Vp(a(e.geometry),l(e.material));break;case"LineSegments":o=new Ci(a(e.geometry),l(e.material));break;case"PointCloud":case"Points":o=new Gi(a(e.geometry),l(e.material));break;case"Sprite":o=new Op(l(e.material)),e.center!==void 0&&o.center.fromArray(e.center);break;case"Group":o=new ct;break;case"Bone":o=new du;break;default:o=new _t}if(o.uuid=e.uuid,e.name!==void 0&&(o.name=e.name),e.pivot!==void 0&&(o.pivot=new w().fromArray(e.pivot)),e.matrix!==void 0?(o.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=e.matrixAutoUpdate),o.matrixAutoUpdate&&(o.matrix.decompose(o.position,o.quaternion,o.scale),o.pivot!==null&&o.position.copy(o.pivot).applyMatrix4(o.matrix).sub(o.pivot))):(e.position!==void 0&&o.position.fromArray(e.position),e.rotation!==void 0&&o.rotation.fromArray(e.rotation),e.quaternion!==void 0&&o.quaternion.fromArray(e.quaternion),e.scale!==void 0&&o.scale.fromArray(e.scale)),e.up!==void 0&&o.up.fromArray(e.up),e.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(o.castShadow=e.castShadow),e.receiveShadow!==void 0&&(o.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(o.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(o.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(o.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(o.shadow.radius=e.shadow.radius),e.shadow.blurSamples!==void 0&&(o.shadow.blurSamples=e.shadow.blurSamples),e.shadow.focus!==void 0&&(o.shadow.focus=e.shadow.focus),e.shadow.aspect!==void 0&&(o.shadow.aspect=e.shadow.aspect),e.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.mapType!==void 0&&(o.shadow.mapType=e.shadow.mapType),e.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(o.visible=e.visible),e.frustumCulled!==void 0&&(o.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(o.renderOrder=e.renderOrder),e.static!==void 0&&(o.static=e.static),e.userData!==void 0&&(o.userData=e.userData),e.layers!==void 0&&(o.layers.mask=e.layers),e.children!==void 0){const u=e.children;for(let f=0;f<u.length;f++)o.add(this.parseObject(u[f],t,n,i,r))}if(e.animations!==void 0){const u=e.animations;for(let f=0;f<u.length;f++){const p=u[f];o.animations.push(r[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(o.autoUpdate=e.autoUpdate);const u=e.levels;for(let f=0;f<u.length;f++){const p=u[f],v=o.getObjectByProperty("uuid",p.object);v!==void 0&&o.addLevel(v,p.distance,p.hysteresis)}}return o}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){const i=t[n.skeleton];i===void 0?be("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){const n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new _t}})}}const lx={UVMapping:Ql,CubeReflectionMapping:Hi,CubeRefractionMapping:Ds,EquirectangularReflectionMapping:io,EquirectangularRefractionMapping:so},ef={RepeatWrapping:Ti,ClampToEdgeWrapping:Fn,MirroredRepeatWrapping:_o},tf={NearestFilter:Ot,NearestMipmapNearestFilter:$h,NearestMipmapLinearFilter:xr,LinearFilter:Dt,LinearMipmapNearestFilter:ro,LinearMipmapLinearFilter:Zn},_h=new WeakMap;class cx extends Bn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&be("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&be("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Mi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{_h.has(o)===!0?(i&&i(_h.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}const a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Mi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),_h.set(l,c),Mi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Mi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}let Ca;class Du{static getContext(){return Ca===void 0&&(Ca=new(window.AudioContext||window.webkitAudioContext)),Ca}static setContext(e){Ca=e}}class hx extends Bn{constructor(e){super(e)}load(e,t,n,i){const r=this,o=new Yi(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){try{const c=l.slice(0),h=Du.getContext(),d=e+"#decode";r.manager.itemStart(d),h.decodeAudioData(c,function(u){t(u),r.manager.itemEnd(d)}).catch(function(u){a(u),r.manager.itemEnd(d)})}catch(c){a(c)}},n,i);function a(l){i?i(l):ke(l),r.manager.itemError(e)}}}const nf=new Ge,sf=new Ge,_s=new Ge;class ux{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new hn,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new hn,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){const t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,_s.copy(e.projectionMatrix);const i=t.eyeSep/2,r=i*t.near/t.focus,o=t.near*Math.tan(Rs*t.fov*.5)/t.zoom;let a,l;sf.elements[12]=-i,nf.elements[12]=i,a=-o*t.aspect+r,l=o*t.aspect+r,_s.elements[0]=2*t.near/(l-a),_s.elements[8]=(l+a)/(l-a),this.cameraL.projectionMatrix.copy(_s),a=-o*t.aspect-r,l=o*t.aspect-r,_s.elements[0]=2*t.near/(l-a),_s.elements[8]=(l+a)/(l-a),this.cameraR.projectionMatrix.copy(_s)}this.cameraL.matrix.copy(e.matrixWorld).multiply(sf),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(e.matrixWorld).multiply(nf),this.cameraR.matrixWorldNeedsUpdate=!0}}const lr=-90,cr=1;class kl extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new hn(lr,cr,e,t);i.layers=this.layers,this.add(i);const r=new hn(lr,cr,e,t);r.layers=this.layers,this.add(r);const o=new hn(lr,cr,e,t);o.layers=this.layers,this.add(o);const a=new hn(lr,cr,e,t);a.layers=this.layers,this.add(a);const l=new hn(lr,cr,e,t);l.layers=this.layers,this.add(l);const c=new hn(lr,cr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ls)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class vm extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Lu{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=dx.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function dx(){this._document.hidden===!1&&this.reset()}const ys=new w,yh=new Vt,fx=new w,Ms=new w,Ss=new w;class px extends _t{constructor(){super(),this.type="AudioListener",this.context=Du.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Lu}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();const t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(ys,yh,fx),Ms.set(0,0,-1).applyQuaternion(yh),Ss.set(0,1,0).applyQuaternion(yh),t.positionX){const n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(ys.x,n),t.positionY.linearRampToValueAtTime(ys.y,n),t.positionZ.linearRampToValueAtTime(ys.z,n),t.forwardX.linearRampToValueAtTime(Ms.x,n),t.forwardY.linearRampToValueAtTime(Ms.y,n),t.forwardZ.linearRampToValueAtTime(Ms.z,n),t.upX.linearRampToValueAtTime(Ss.x,n),t.upY.linearRampToValueAtTime(Ss.y,n),t.upZ.linearRampToValueAtTime(Ss.z,n)}else t.setPosition(ys.x,ys.y,ys.z),t.setOrientation(Ms.x,Ms.y,Ms.z,Ss.x,Ss.y,Ss.z)}}class xm extends _t{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){be("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){be("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;const t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){be("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){be("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){be("Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(be("Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){be("Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(be("Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}}const bs=new w,rf=new Vt,mx=new w,ws=new w;class gx extends xm{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(bs,rf,mx),ws.set(0,0,1).applyQuaternion(rf);const t=this.panner;if(t.positionX){const n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(bs.x,n),t.positionY.linearRampToValueAtTime(bs.y,n),t.positionZ.linearRampToValueAtTime(bs.z,n),t.orientationX.linearRampToValueAtTime(ws.x,n),t.orientationY.linearRampToValueAtTime(ws.y,n),t.orientationZ.linearRampToValueAtTime(ws.z,n)}else t.setPosition(bs.x,bs.y,bs.z),t.setOrientation(ws.x,ws.y,ws.z)}}class vx{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0;const t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}}class _m{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,r=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Vt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){const o=this._workIndex*r;Vt.multiplyQuaternionsFlat(e,o,e,t,e,n),Vt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){const o=1-i;for(let a=0;a!==r;++a){const l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const Nu="\\[\\]\\.:\\/",xx=new RegExp("["+Nu+"]","g"),Uu="[^"+Nu+"]",_x="[^"+Nu.replace("\\.","")+"]",yx=/((?:WC+[\/:])*)/.source.replace("WC",Uu),Mx=/(WCOD+)?/.source.replace("WCOD",_x),Sx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uu),bx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uu),wx=new RegExp("^"+yx+Mx+Sx+bx+"$"),Tx=["material","materials","bones","map"];class Ax{constructor(e,t,n){const i=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class vt{constructor(e,t,n){this.path=t,this.parsedPath=n||vt.parseTrackName(t),this.node=vt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new vt.Composite(e,t,n):new vt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xx,"")}static parseTrackName(e){const t=wx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Tx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=vt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){be("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;ke("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}vt.Composite=Ax;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Ex{constructor(){this.isAnimationObjectGroup=!0,this.uuid=$n(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;const e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};const t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){const e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,o=r.length;let a,l=e.length,c=this.nCachedObjects_;for(let h=0,d=arguments.length;h!==d;++h){const u=arguments[h],f=u.uuid;let p=t[f];if(p===void 0){p=l++,t[f]=p,e.push(u);for(let v=0,m=o;v!==m;++v)r[v].push(new vt(u,n[v],i[v]))}else if(p<c){a=e[p];const v=--c,m=e[v];t[m.uuid]=p,e[p]=m,t[f]=v,e[v]=u;for(let g=0,x=o;g!==x;++g){const y=r[g],_=y[v];let S=y[p];y[p]=_,S===void 0&&(S=new vt(u,n[g],i[g])),y[v]=S}}else e[p]!==a&&ke("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){const e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length;let r=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){const l=arguments[o],c=l.uuid,h=t[c];if(h!==void 0&&h>=r){const d=r++,u=e[d];t[u.uuid]=h,e[h]=u,t[c]=d,e[d]=l;for(let f=0,p=i;f!==p;++f){const v=n[f],m=v[d],g=v[h];v[h]=m,v[d]=g}}}this.nCachedObjects_=r}uncache(){const e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length;let r=this.nCachedObjects_,o=e.length;for(let a=0,l=arguments.length;a!==l;++a){const c=arguments[a],h=c.uuid,d=t[h];if(d!==void 0)if(delete t[h],d<r){const u=--r,f=e[u],p=--o,v=e[p];d!==u&&(t[f.uuid]=d),e[d]=f,u!==p&&(t[v.uuid]=u),e[u]=v,e.pop();for(let m=0,g=i;m!==g;++m){const x=n[m],y=x[u],_=x[p];x[d]=y,x[u]=_,x.pop()}}else{const u=--o,f=e[u];d!==u&&(t[f.uuid]=d),e[d]=f,e.pop();for(let p=0,v=i;p!==v;++p){const m=n[p];m[d]=m[u],m.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){const n=this._bindingsIndicesByPath;let i=n[e];const r=this._bindings;if(i!==void 0)return r[i];const o=this._paths,a=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,d=new Array(c);i=r.length,n[e]=i,o.push(e),a.push(t),r.push(d);for(let u=h,f=l.length;u!==f;++u){const p=l[u];d[u]=new vt(p,e,t)}return d}unsubscribe_(e){const t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){const i=this._paths,r=this._parsedPaths,o=this._bindings,a=o.length-1,l=o[a],c=i[a];t[c]=n,o[n]=l,o.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}}class ym{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const r=t.tracks,o=r.length,a=new Array(o),l={endingStart:Ts,endingEnd:Ts};for(let c=0;c!==o;++c){const h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=_p,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,r=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case nu:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case oc:default:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,r=this._loopCount;const o=n===yp;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===xp){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=As,i.endingEnd=As):(e?i.endingStart=this.zeroSlopeAtStart?As:Ts:i.endingStart=bo,t?i.endingEnd=this.zeroSlopeAtEnd?As:Ts:i.endingEnd=bo)}_scheduleFading(e,t,n){const i=this._mixer,r=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}}const Cx=new Float32Array(1);class Rx extends di{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let d=0;d!==r;++d){const u=i[d],f=u.name;let p=h[f];if(p!==void 0)++p.referenceCount,o[d]=p;else{if(p=o[d],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}const v=t&&t._propertyBindings[d].binding.parsedPath;p=new _m(vt.create(n,f,v),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),o[d]=p}a[d].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,r=this._actionsByClip;let o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const d=a.actionByRoot,u=(e._localRoot||this._root).uuid;delete d[u],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,r=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Tu(new Float32Array(2),new Float32Array(2),1,Cx),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const i=t||this._root,r=i.uuid;let o=typeof e=="string"?Do.findByName(i,e):e;const a=o!==null?o.uuid:e,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=oc),l!==void 0){const d=l.actionByRoot[r];if(d!==void 0&&d.blendMode===n)return d;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const h=new ym(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){const n=t||this._root,i=n.uuid,r=typeof e=="string"?Do.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const h=c._cacheIndex,d=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=h,t[h]=d,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}class Px extends lu{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){const o=new hc(null,e,t,n);o.isRenderTargetTexture=!0,o.renderTarget=this,this.textures[r]=o}this._setTextureOptions(i)}}class Fu{constructor(e){this.value=e}clone(){return new Fu(this.value.clone===void 0?this.value:this.value.clone())}}let Ix=0;class Dx extends di{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:Ix++}),this.name="",this.usage=ac,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){const t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;const t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){const r=t[n];Array.isArray(r)?this.uniforms.push(r.map(o=>o.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}}class Lx extends mc{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}class Nx{constructor(e,t,n,i,r,o=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=o,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}}const of=new Ge;class Mm{constructor(e,t,n=0,i=1/0){this.ray=new Ur(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new uc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return of.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(of),this}intersectObject(e,t=!0,n=[]){return Bh(e,this,n,t),n.sort(af),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Bh(e[i],this,n,t);return n.sort(af),n}}function af(s,e){return s.distance-e.distance}function Bh(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)Bh(r[o],e,t,!0)}}class Ux{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,be("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class Sm{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Fx{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}}class Ox{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){const r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}}const lf=new Q;class bm{constructor(e=new Q(1/0,1/0),t=new Q(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=lf.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,lf).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const cf=new w,Ra=new w,hr=new w,ur=new w,Mh=new w,zx=new w,Bx=new w;class kx{constructor(e=new w,t=new w){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){cf.subVectors(e,this.start),Ra.subVectors(this.end,this.start);const n=Ra.dot(Ra);if(n===0)return 0;let r=Ra.dot(cf)/n;return t&&(r=qe(r,0,1)),r}closestPointToPoint(e,t,n){const i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=zx,n=Bx){const i=10000000000000001e-32;let r,o;const a=this.start,l=e.start,c=this.end,h=e.end;hr.subVectors(c,a),ur.subVectors(h,l),Mh.subVectors(a,l);const d=hr.dot(hr),u=ur.dot(ur),f=ur.dot(Mh);if(d<=i&&u<=i)return t.copy(a),n.copy(l),t.distanceToSquared(n);if(d<=i)r=0,o=f/u,o=qe(o,0,1);else{const p=hr.dot(Mh);if(u<=i)o=0,r=qe(-p/d,0,1);else{const v=hr.dot(ur),m=d*u-v*v;m!==0?r=qe((v*f-p*u)/m,0,1):r=0,o=(v*r+f)/u,o<0?(o=0,r=qe(-p/d,0,1)):o>1&&(o=1,r=qe((v-p)/d,0,1))}}return t.copy(a).addScaledVector(hr,r),n.copy(l).addScaledVector(ur,o),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}const hf=new w;class Vx extends _t{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";const n=new we,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,l=32;o<l;o++,a++){const c=o/l*Math.PI*2,h=a/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new ne(i,3));const r=new In({fog:!1,toneMapped:!1});this.cone=new Ci(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;const e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),hf.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(hf),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}}const ts=new w,Pa=new Ge,Sh=new Ge;class Gx extends Ci{constructor(e){const t=wm(e),n=new we,i=[],r=[];for(let c=0;c<t.length;c++){const h=t[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new ne(i,3)),n.setAttribute("color",new ne(r,3));const o=new In({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;const a=new $(255),l=new $(65280);this.setColors(a,l)}updateMatrixWorld(e){const t=this.bones,n=this.geometry,i=n.getAttribute("position");Sh.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<t.length;r++){const a=t[r];a.parent&&a.parent.isBone&&(Pa.multiplyMatrices(Sh,a.matrixWorld),ts.setFromMatrixPosition(Pa),i.setXYZ(o,ts.x,ts.y,ts.z),Pa.multiplyMatrices(Sh,a.parent.matrixWorld),ts.setFromMatrixPosition(Pa),i.setXYZ(o+1,ts.x,ts.y,ts.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){const i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,e.r,e.g,e.b),i.setXYZ(r+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}function wm(s){const e=[];s.isBone===!0&&e.push(s);for(let t=0;t<s.children.length;t++)e.push(...wm(s.children[t]));return e}class Hx extends Ce{constructor(e,t,n){const i=new Yt(t,4,2),r=new On({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}}const Wx=new w,uf=new $,df=new $;class Xx extends _t{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";const i=new ko(t);i.rotateY(Math.PI*.5),this.material=new On({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);const r=i.getAttribute("position"),o=new Float32Array(r.count*3);i.setAttribute("color",new Ye(o,3)),this.add(new Ce(i,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){const e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{const t=e.geometry.getAttribute("color");uf.copy(this.light.color),df.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){const r=n<i/2?uf:df;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),e.lookAt(Wx.setFromMatrixPosition(this.light.matrixWorld).negate())}}class qx extends Ci{constructor(e=10,t=10,n=4473924,i=8947848){n=new $(n),i=new $(i);const r=t/2,o=e/t,a=e/2,l=[],c=[];for(let u=0,f=0,p=-a;u<=t;u++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);const v=u===r?n:i;v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3}const h=new we;h.setAttribute("position",new ne(l,3)),h.setAttribute("color",new ne(c,3));const d=new In({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class Yx extends Ci{constructor(e=10,t=16,n=8,i=64,r=4473924,o=8947848){r=new $(r),o=new $(o);const a=[],l=[];if(t>1)for(let d=0;d<t;d++){const u=d/t*(Math.PI*2),f=Math.sin(u)*e,p=Math.cos(u)*e;a.push(0,0,0),a.push(f,0,p);const v=d&1?r:o;l.push(v.r,v.g,v.b),l.push(v.r,v.g,v.b)}for(let d=0;d<n;d++){const u=d&1?r:o,f=e-e/n*d;for(let p=0;p<i;p++){let v=p/i*(Math.PI*2),m=Math.sin(v)*f,g=Math.cos(v)*f;a.push(m,0,g),l.push(u.r,u.g,u.b),v=(p+1)/i*(Math.PI*2),m=Math.sin(v)*f,g=Math.cos(v)*f,a.push(m,0,g),l.push(u.r,u.g,u.b)}}const c=new we;c.setAttribute("position",new ne(a,3)),c.setAttribute("color",new ne(l,3));const h=new In({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}const ff=new w,Ia=new w,pf=new w;class Zx extends _t{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new we;i.setAttribute("position",new ne([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));const r=new In({fog:!1,toneMapped:!1});this.lightPlane=new rs(i,r),this.add(this.lightPlane),i=new we,i.setAttribute("position",new ne([0,0,0,0,0,1],3)),this.targetLine=new rs(i,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),ff.setFromMatrixPosition(this.light.matrixWorld),Ia.setFromMatrixPosition(this.light.target.matrixWorld),pf.subVectors(Ia,ff),this.lightPlane.lookAt(Ia),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Ia),this.targetLine.scale.z=pf.length()}}const Da=new w,Bt=new Pc;class $x extends Ci{constructor(e){const t=new we,n=new In({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(p,v){l(p),l(v)}function l(p){i.push(0,0,0),r.push(0,0,0),o[p]===void 0&&(o[p]=[]),o[p].push(i.length/3-1)}t.setAttribute("position",new ne(i,3)),t.setAttribute("color",new ne(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();const c=new $(16755200),h=new $(16711680),d=new $(43775),u=new $(16777215),f=new $(3355443);this.setColors(c,h,d,u,f)}setColors(e,t,n,i,r){const a=this.geometry.getAttribute("color");return a.setXYZ(0,e.r,e.g,e.b),a.setXYZ(1,e.r,e.g,e.b),a.setXYZ(2,e.r,e.g,e.b),a.setXYZ(3,e.r,e.g,e.b),a.setXYZ(4,e.r,e.g,e.b),a.setXYZ(5,e.r,e.g,e.b),a.setXYZ(6,e.r,e.g,e.b),a.setXYZ(7,e.r,e.g,e.b),a.setXYZ(8,e.r,e.g,e.b),a.setXYZ(9,e.r,e.g,e.b),a.setXYZ(10,e.r,e.g,e.b),a.setXYZ(11,e.r,e.g,e.b),a.setXYZ(12,e.r,e.g,e.b),a.setXYZ(13,e.r,e.g,e.b),a.setXYZ(14,e.r,e.g,e.b),a.setXYZ(15,e.r,e.g,e.b),a.setXYZ(16,e.r,e.g,e.b),a.setXYZ(17,e.r,e.g,e.b),a.setXYZ(18,e.r,e.g,e.b),a.setXYZ(19,e.r,e.g,e.b),a.setXYZ(20,e.r,e.g,e.b),a.setXYZ(21,e.r,e.g,e.b),a.setXYZ(22,e.r,e.g,e.b),a.setXYZ(23,e.r,e.g,e.b),a.setXYZ(24,t.r,t.g,t.b),a.setXYZ(25,t.r,t.g,t.b),a.setXYZ(26,t.r,t.g,t.b),a.setXYZ(27,t.r,t.g,t.b),a.setXYZ(28,t.r,t.g,t.b),a.setXYZ(29,t.r,t.g,t.b),a.setXYZ(30,t.r,t.g,t.b),a.setXYZ(31,t.r,t.g,t.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,r.r,r.g,r.b),a.setXYZ(41,r.r,r.g,r.b),a.setXYZ(42,r.r,r.g,r.b),a.setXYZ(43,r.r,r.g,r.b),a.setXYZ(44,r.r,r.g,r.b),a.setXYZ(45,r.r,r.g,r.b),a.setXYZ(46,r.r,r.g,r.b),a.setXYZ(47,r.r,r.g,r.b),a.setXYZ(48,r.r,r.g,r.b),a.setXYZ(49,r.r,r.g,r.b),a.needsUpdate=!0,this}update(){const e=this.geometry,t=this.pointMap,n=1,i=1;let r,o;if(Bt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,o=0;else if(this.camera.coordinateSystem===Gn)r=-1,o=1;else if(this.camera.coordinateSystem===Ls)r=0,o=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Gt("c",t,e,Bt,0,0,r),Gt("t",t,e,Bt,0,0,o),Gt("n1",t,e,Bt,-n,-i,r),Gt("n2",t,e,Bt,n,-i,r),Gt("n3",t,e,Bt,-n,i,r),Gt("n4",t,e,Bt,n,i,r),Gt("f1",t,e,Bt,-n,-i,o),Gt("f2",t,e,Bt,n,-i,o),Gt("f3",t,e,Bt,-n,i,o),Gt("f4",t,e,Bt,n,i,o),Gt("u1",t,e,Bt,n*.7,i*1.1,r),Gt("u2",t,e,Bt,-n*.7,i*1.1,r),Gt("u3",t,e,Bt,0,i*2,r),Gt("cf1",t,e,Bt,-n,0,o),Gt("cf2",t,e,Bt,n,0,o),Gt("cf3",t,e,Bt,0,-i,o),Gt("cf4",t,e,Bt,0,i,o),Gt("cn1",t,e,Bt,-n,0,r),Gt("cn2",t,e,Bt,n,0,r),Gt("cn3",t,e,Bt,0,-i,r),Gt("cn4",t,e,Bt,0,i,r),e.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}function Gt(s,e,t,n,i,r,o){Da.set(i,r,o).unproject(n);const a=e[s];if(a!==void 0){const l=t.getAttribute("position");for(let c=0,h=a.length;c<h;c++)l.setXYZ(a[c],Da.x,Da.y,Da.z)}}const La=new wn;class Jx extends Ci{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new we;r.setIndex(new Ye(n,1)),r.setAttribute("position",new Ye(i,3)),super(r,new In({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&La.setFromObject(this.object),La.isEmpty())return;const e=La.min,t=La.max,n=this.geometry.attributes.position,i=n.array;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=e.x,i[4]=t.y,i[5]=t.z,i[6]=e.x,i[7]=e.y,i[8]=t.z,i[9]=t.x,i[10]=e.y,i[11]=t.z,i[12]=t.x,i[13]=t.y,i[14]=e.z,i[15]=e.x,i[16]=t.y,i[17]=e.z,i[18]=e.x,i[19]=e.y,i[20]=e.z,i[21]=t.x,i[22]=e.y,i[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class Kx extends Ci{constructor(e,t=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new we;r.setIndex(new Ye(n,1)),r.setAttribute("position",new ne(i,3)),super(r,new In({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){const t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class jx extends rs{constructor(e,t=1,n=16776960){const i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new we;o.setAttribute("position",new ne(r,3)),o.computeBoundingSphere(),super(o,new In({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;const a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new we;l.setAttribute("position",new ne(a,3)),l.computeBoundingSphere(),this.add(new Ce(l,new On({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}}const mf=new w;let Na,bh;class Qx extends _t{constructor(e=new w(0,0,1),t=new w(0,0,0),n=1,i=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",Na===void 0&&(Na=new we,Na.setAttribute("position",new ne([0,0,0,0,1,0],3)),bh=new Wn(.5,1,5,1),bh.translate(0,-.5,0)),this.position.copy(t),this.line=new rs(Na,new In({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Ce(bh,new On({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{mf.set(e.z,0,-e.x).normalize();const t=Math.acos(e.y);this.quaternion.setFromAxisAngle(mf,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class e_ extends Ci{constructor(e=1){const t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new we;i.setAttribute("position",new ne(t,3)),i.setAttribute("color",new ne(n,3));const r=new In({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(e,t,n){const i=new $,r=this.geometry.attributes.color.array;return i.set(e),i.toArray(r,0),i.toArray(r,3),i.set(t),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class t_{constructor(){this.type="ShapePath",this.color=new $,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new Co,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,o){return this.currentPath.bezierCurveTo(e,t,n,i,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1;const d=c.length;for(let u=0,f=d-1;u<d;f=u++){const p=c[u],v=c[f];p.y>l.y!=v.y>l.y&&l.x<(v.x-p.x)*(l.y-p.y)/(v.y-p.y)+p.x&&(h=!h)}return h}function t(l,c){const h=c.getCenter(new Q);if(e(h,l))return h;const d=h.y,u=[],f=l.length;for(let p=0;p<f;p++){const v=l[p],m=l[(p+1)%f];if(v.y>d!=m.y>d){const g=v.x+(d-v.y)*(m.x-v.x)/(m.y-v.y);u.push(g)}}return u.length>1&&(u.sort((p,v)=>p-v),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(be('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");const i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(const l of this.subPaths){const c=l.getPoints();if(c.length<3)continue;const h=ai.area(c);if(h===0)continue;const d=new bm;for(let u=0;u<c.length;u++)d.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:t(c,d),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){const c=r[l];let h=0;for(let d=l-1;d>=0;d--){const u=r[d];if(u.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}i(c.winding)===i(h)&&(c.exclude=!0)}for(const l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");const o=[],a=new Map;for(const l of r){if(l.exclude||l.role!=="outer")continue;const c=new Ei;c.curves=l.subPath.curves,o.push(c),a.set(l,c)}for(const l of r){if(l.exclude||l.role!=="hole")continue;const c=a.get(l.container);if(!c)continue;const h=new Co;h.curves=l.subPath.curves,c.holes.push(h)}return o}}class n_ extends di{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function i_(s,e){const t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function s_(s,e){const t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function r_(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function kh(s,e,t,n){const i=o_(n);switch(t){case eu:return s*e;case ic:return s*e/i.components*i.byteLength;case Oo:return s*e/i.components*i.byteLength;case is:return s*e*2/i.components*i.byteLength;case sc:return s*e*2/i.components*i.byteLength;case tu:return s*e*3/i.components*i.byteLength;case bn:return s*e*4/i.components*i.byteLength;case rc:return s*e*4/i.components*i.byteLength;case oo:case ao:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case lo:case co:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ol:case ll:return Math.max(s,16)*Math.max(e,8)/4;case rl:case al:return Math.max(s,8)*Math.max(e,8)/2;case cl:case hl:case dl:case fl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ul:case yo:case pl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case vl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case xl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case _l:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case yl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case bl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case wl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Al:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case El:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Rl:case Pl:case Il:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Dl:case Ll:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Mo:case Nl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function o_(s){switch(s){case Sn:case Jh:return{byteLength:1,components:1};case Ar:case Kh:case Kt:return{byteLength:2,components:1};case tc:case nc:return{byteLength:2,components:4};case Xn:case ec:case Cn:return{byteLength:4,components:1};case jh:case Qh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}class a_{static contain(e,t){return i_(e,t)}static cover(e,t){return s_(e,t)}static fill(e){return r_(e)}static getByteLength(e,t,n,i){return kh(e,t,n,i)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ql}}));typeof window<"u"&&(window.__THREE__?be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ql);function Tm(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function l_(s){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){const p=d[u],v=d[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){const v=d[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var c_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,u_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m_=`#ifdef USE_AOMAP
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
#endif`,g_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v_=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,x_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,__=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M_=`float G_BlinnPhong_Implicit( ) {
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
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,S_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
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
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,b_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,w_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,T_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,A_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,R_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,P_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,I_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,D_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,L_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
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
#endif`,N_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z_="gl_FragColor = linearToOutputTexel( gl_FragColor );",B_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,V_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,G_=`#ifdef USE_ENVMAP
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
#endif`,H_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,X_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,J_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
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
#include <lightprobes_pars_fragment>`,ey=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ty=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ry=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,oy=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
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
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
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
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ay=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ly=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hy=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,uy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,py=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,my=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xy=`#if defined( USE_POINTS_UV )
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
#endif`,_y=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,My=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sy=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,by=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wy=`#ifdef USE_MORPHTARGETS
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
#endif`,Ty=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ay=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ey=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Cy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Py=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Iy=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Dy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ly=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ny=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Oy=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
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
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,zy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,By=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ky=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Xy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,qy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif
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
#endif`,Yy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Zy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$y=`#ifdef USE_SKINNING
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
#endif`,Jy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ky=`#ifdef USE_SKINNING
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
#endif`,jy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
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
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n1=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,i1=`#ifdef USE_TRANSMISSION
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
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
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
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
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
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,a1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const l1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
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
}`,m1=`#if DEPTH_PACKING == 3200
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
}`,g1=`#define DISTANCE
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
}`,v1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y1=`uniform float scale;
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
}`,M1=`uniform vec3 diffuse;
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
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,S1=`#include <common>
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
}`,b1=`uniform vec3 diffuse;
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
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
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
}`,w1=`#define LAMBERT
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
}`,T1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,A1=`#define MATCAP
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
}`,E1=`#define MATCAP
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
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,C1=`#define NORMAL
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
}`,R1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,P1=`#define PHONG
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
}`,I1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D1=`#define STANDARD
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
}`,L1=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,N1=`#define TOON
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
}`,U1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F1=`uniform float size;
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
}`,O1=`uniform vec3 diffuse;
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
}`,z1=`#include <common>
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
}`,B1=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,k1=`uniform float rotation;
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
}`,V1=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:c_,alphahash_pars_fragment:h_,alphamap_fragment:u_,alphamap_pars_fragment:d_,alphatest_fragment:f_,alphatest_pars_fragment:p_,aomap_fragment:m_,aomap_pars_fragment:g_,batching_pars_vertex:v_,batching_vertex:x_,begin_vertex:__,beginnormal_vertex:y_,bsdfs:M_,iridescence_fragment:S_,bumpmap_pars_fragment:b_,clipping_planes_fragment:w_,clipping_planes_pars_fragment:T_,clipping_planes_pars_vertex:A_,clipping_planes_vertex:E_,color_fragment:C_,color_pars_fragment:R_,color_pars_vertex:P_,color_vertex:I_,common:D_,defaultnormal_vertex:L_,displacementmap_pars_vertex:N_,displacementmap_vertex:U_,emissivemap_fragment:F_,emissivemap_pars_fragment:O_,colorspace_fragment:z_,colorspace_pars_fragment:B_,envmap_fragment:k_,envmap_common_pars_fragment:V_,envmap_pars_fragment:G_,envmap_pars_vertex:H_,envmap_physical_pars_fragment:ey,envmap_vertex:W_,fog_vertex:X_,fog_pars_vertex:q_,fog_fragment:Y_,fog_pars_fragment:Z_,gradientmap_pars_fragment:$_,lightmap_pars_fragment:J_,lights_lambert_fragment:K_,lights_lambert_pars_fragment:j_,lights_pars_begin:Q_,lights_toon_fragment:ty,lights_toon_pars_fragment:ny,lights_phong_fragment:iy,lights_phong_pars_fragment:sy,lights_physical_fragment:ry,lights_physical_pars_fragment:oy,lights_fragment_begin:ay,lights_fragment_maps:ly,lights_fragment_end:cy,lightprobes_pars_fragment:hy,logdepthbuf_fragment:uy,logdepthbuf_pars_fragment:dy,logdepthbuf_pars_vertex:fy,logdepthbuf_vertex:py,map_fragment:my,map_pars_fragment:gy,map_particle_fragment:vy,map_particle_pars_fragment:xy,metalnessmap_fragment:_y,metalnessmap_pars_fragment:yy,morphinstance_vertex:My,morphcolor_vertex:Sy,morphnormal_vertex:by,morphtarget_pars_vertex:wy,morphtarget_vertex:Ty,normal_fragment_begin:Ay,normal_fragment_maps:Ey,normal_pars_fragment:Cy,normal_pars_vertex:Ry,normal_vertex:Py,normalmap_pars_fragment:Iy,clearcoat_normal_fragment_begin:Dy,clearcoat_normal_fragment_maps:Ly,clearcoat_pars_fragment:Ny,iridescence_pars_fragment:Uy,opaque_fragment:Fy,packing:Oy,premultiplied_alpha_fragment:zy,project_vertex:By,dithering_fragment:ky,dithering_pars_fragment:Vy,roughnessmap_fragment:Gy,roughnessmap_pars_fragment:Hy,shadowmap_pars_fragment:Wy,shadowmap_pars_vertex:Xy,shadowmap_vertex:qy,shadowmask_pars_fragment:Yy,skinbase_vertex:Zy,skinning_pars_vertex:$y,skinning_vertex:Jy,skinnormal_vertex:Ky,specularmap_fragment:jy,specularmap_pars_fragment:Qy,tonemapping_fragment:e1,tonemapping_pars_fragment:t1,transmission_fragment:n1,transmission_pars_fragment:i1,uv_pars_fragment:s1,uv_pars_vertex:r1,uv_vertex:o1,worldpos_vertex:a1,background_vert:l1,background_frag:c1,backgroundCube_vert:h1,backgroundCube_frag:u1,cube_vert:d1,cube_frag:f1,depth_vert:p1,depth_frag:m1,distance_vert:g1,distance_frag:v1,equirect_vert:x1,equirect_frag:_1,linedashed_vert:y1,linedashed_frag:M1,meshbasic_vert:S1,meshbasic_frag:b1,meshlambert_vert:w1,meshlambert_frag:T1,meshmatcap_vert:A1,meshmatcap_frag:E1,meshnormal_vert:C1,meshnormal_frag:R1,meshphong_vert:P1,meshphong_frag:I1,meshphysical_vert:D1,meshphysical_frag:L1,meshtoon_vert:N1,meshtoon_frag:U1,points_vert:F1,points_frag:O1,shadow_vert:z1,shadow_frag:B1,sprite_vert:k1,sprite_frag:V1},Ae={common:{diffuse:{value:new $(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new $(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},si={basic:{uniforms:En([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:En([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new $(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:En([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new $(0)},specular:{value:new $(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:En([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new $(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:En([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new $(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:En([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:En([Ae.points,Ae.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:En([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:En([Ae.common,Ae.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:En([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:En([Ae.sprite,Ae.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:En([Ae.common,Ae.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:En([Ae.lights,Ae.fog,{color:{value:new $(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};si.physical={uniforms:En([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new $(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new $(0)},specularColor:{value:new $(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const Ua={r:0,b:0,g:0},G1=new Ge,Am=new Ke;Am.set(-1,0,0,0,1,0,0,0,1);function H1(s,e,t,n,i,r){const o=new $(0);let a=i===!0?0:1,l,c,h=null,d=0,u=null;function f(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){const _=x.backgroundBlurriness>0;y=e.get(y,_)}return y}function p(x){let y=!1;const _=f(x);_===null?m(o,a):_&&_.isColor&&(m(_,1),y=!0);const S=s.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(x,y){const _=f(y);_&&_.isCubeTexture?(c===void 0&&(c=new Ce(new ci(1,1,1),new ht({name:"BackgroundCubeMaterial",uniforms:Pr(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,T,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(G1.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Am),c.material.toneMapped=lt.getTransfer(_.colorSpace)!==wt,(h!==_||d!==_.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ce(new pi(2,2),new ht({name:"BackgroundMaterial",uniforms:Pr(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=lt.getTransfer(_.colorSpace)!==wt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,y){x.getRGB(Ua,jp(s)),t.buffers.color.setClear(Ua.r,Ua.g,Ua.b,y,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),a=y,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(o,a)},render:p,addToRenderList:v,dispose:g}}function W1(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,o=!1;function a(D,P,F,L,O){let G=!1;const z=d(D,L,F,P);r!==z&&(r=z,c(r.object)),G=f(D,L,F,O),G&&p(D,L,F,O),O!==null&&e.update(O,s.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,_(D,P,F,L),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function d(D,P,F,L){const O=L.wireframe===!0;let G=n[P.id];G===void 0&&(G={},n[P.id]=G);const z=D.isInstancedMesh===!0?D.id:0;let J=G[z];J===void 0&&(J={},G[z]=J);let U=J[F.id];U===void 0&&(U={},J[F.id]=U);let V=U[O];return V===void 0&&(V=u(l()),U[O]=V),V}function u(D){const P=[],F=[],L=[];for(let O=0;O<t;O++)P[O]=0,F[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:L,object:D,attributes:{},index:null}}function f(D,P,F,L){const O=r.attributes,G=P.attributes;let z=0;const J=F.getAttributes();for(const U in J)if(J[U].location>=0){const q=O[U];let re=G[U];if(re===void 0&&(U==="instanceMatrix"&&D.instanceMatrix&&(re=D.instanceMatrix),U==="instanceColor"&&D.instanceColor&&(re=D.instanceColor)),q===void 0||q.attribute!==re||re&&q.data!==re.data)return!0;z++}return r.attributesNum!==z||r.index!==L}function p(D,P,F,L){const O={},G=P.attributes;let z=0;const J=F.getAttributes();for(const U in J)if(J[U].location>=0){let q=G[U];q===void 0&&(U==="instanceMatrix"&&D.instanceMatrix&&(q=D.instanceMatrix),U==="instanceColor"&&D.instanceColor&&(q=D.instanceColor));const re={};re.attribute=q,q&&q.data&&(re.data=q.data),O[U]=re,z++}r.attributes=O,r.attributesNum=z,r.index=L}function v(){const D=r.newAttributes;for(let P=0,F=D.length;P<F;P++)D[P]=0}function m(D){g(D,0)}function g(D,P){const F=r.newAttributes,L=r.enabledAttributes,O=r.attributeDivisors;F[D]=1,L[D]===0&&(s.enableVertexAttribArray(D),L[D]=1),O[D]!==P&&(s.vertexAttribDivisor(D,P),O[D]=P)}function x(){const D=r.newAttributes,P=r.enabledAttributes;for(let F=0,L=P.length;F<L;F++)P[F]!==D[F]&&(s.disableVertexAttribArray(F),P[F]=0)}function y(D,P,F,L,O,G,z){z===!0?s.vertexAttribIPointer(D,P,F,O,G):s.vertexAttribPointer(D,P,F,L,O,G)}function _(D,P,F,L){v();const O=L.attributes,G=F.getAttributes(),z=P.defaultAttributeValues;for(const J in G){const U=G[J];if(U.location>=0){let V=O[J];if(V===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(V=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(V=D.instanceColor)),V!==void 0){const q=V.normalized,re=V.itemSize,Te=e.get(V);if(Te===void 0)continue;const Y=Te.buffer,ae=Te.type,de=Te.bytesPerElement,Ie=ae===s.INT||ae===s.UNSIGNED_INT||V.gpuType===ec;if(V.isInterleavedBufferAttribute){const le=V.data,De=le.isInterleavedBuffer===!0?le.stride:le.itemSize,mt=V.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let He=0;He<U.locationSize;He++)g(U.location+He,le.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let He=0;He<U.locationSize;He++)m(U.location+He);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let He=0;He<U.locationSize;He++)y(U.location+He,re/U.locationSize,ae,q,De*de,(mt+re/U.locationSize*He)*de,Ie)}else{if(V.isInstancedBufferAttribute){for(let le=0;le<U.locationSize;le++)g(U.location+le,V.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let le=0;le<U.locationSize;le++)m(U.location+le);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let le=0;le<U.locationSize;le++)y(U.location+le,re/U.locationSize,ae,q,re*de,re/U.locationSize*le*de,Ie)}}else if(z!==void 0){const q=z[J];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(U.location,q);break;case 3:s.vertexAttrib3fv(U.location,q);break;case 4:s.vertexAttrib4fv(U.location,q);break;default:s.vertexAttrib1fv(U.location,q)}}}}x()}function S(){R();for(const D in n){const P=n[D];for(const F in P){const L=P[F];for(const O in L){const G=L[O];for(const z in G)h(G[z].object),delete G[z];delete L[O]}}delete n[D]}}function T(D){if(n[D.id]===void 0)return;const P=n[D.id];for(const F in P){const L=P[F];for(const O in L){const G=L[O];for(const z in G)h(G[z].object),delete G[z];delete L[O]}}delete n[D.id]}function M(D){for(const P in n){const F=n[P];for(const L in F){const O=F[L];if(O[D.id]===void 0)continue;const G=O[D.id];for(const z in G)h(G[z].object),delete G[z];delete O[D.id]}}}function b(D){for(const P in n){const F=n[P],L=D.isInstancedMesh===!0?D.id:0,O=F[L];if(O!==void 0){for(const G in O){const z=O[G];for(const J in z)h(z[J].object),delete z[J];delete O[G]}delete F[L],Object.keys(F).length===0&&delete n[P]}}}function R(){C(),o=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function X1(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function q1(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(M){return!(M!==bn&&n.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){const b=M===Kt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Sn&&M!==Cn&&!b&&n.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(be("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,maxSamples:S,samples:T}}function Y1(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new Oi,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{const x=r?0:n,y=x*4;let _=g.clippingState||null;l.value=_,_=h(p,u,y,f);for(let S=0;S!==y;++S)_[S]=t[S];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,p){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const g=f+v*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,_=f;y!==v;++y,_+=4)o.copy(d[y]).applyMatrix4(x,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}class Dc extends Wt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Bo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ci(5,5,5),r=new ht({name:"CubemapFromEquirect",uniforms:Pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:yn});r.uniforms.tEquirect.value=t;const o=new Ce(i,r),a=t.minFilter;return t.minFilter===Zn&&(t.minFilter=Dt),new kl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const gf=256,Z1=3,$1=20,Em=256,Cm=16,J1=3,K1=new w,j1=new $;class Ir{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new kl(1,10,null),this._boxMesh=new Ce(new ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){const{size:o=256,position:a=K1}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(j1));const m=new kl(n,i,h);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gf,Dp(e))}_fromTexture(e,t){e.mapping===Hi||e.mapping===Ds?this._setSize(e.image.length===0?gf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=vf(e,!1,!1),n=Math.log2(e)-Z1;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Hi||e.mapping===Ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Q1(),this._integrationMaterial=eM());const t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Cm);for(let o=0;o<=n;o++){const a=Ir.lodToRoughness(o,n);if(o>n-J1)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(Em*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=tM());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}}function vf(s,e,t){return new Dc(s,{minFilter:Zn,generateMipmaps:e,type:Kt,colorSpace:wo,depthBuffer:t})}function Go(s,e,t){return new ht({name:s,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:on,blending:yn,depthTest:!1,depthWrite:!1})}function Q1(){return Go("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Em}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function eM(){return Go("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function tM(){return Go("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function xf(){return Go("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function _f(){return Go("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function nM(s){let e=new WeakMap,t=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===io||f===so)if(e.has(u)){const p=e.get(u).texture;return a(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const v=new Dc(p.height);return v.fromEquirectangularTexture(s,u),e.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,p=f===io||f===so,v=f===Hi||f===Ds;if(p||v){let m=t.get(u);const g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Ir(s)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const x=u.image;return p&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new Ir(s)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===io?u.mapping=Hi:f===so&&(u.mapping=Ds),u}function l(u){let f=0;const p=6;for(let v=0;v<p;v++)u[v]!==void 0&&f++;return f===p}function c(u){const f=u.target;f.removeEventListener("dispose",c);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function iM(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&ki("WebGLRenderer: "+n+" extension not supported."),i}}}function sM(s,e,t,n){const i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);const v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return i[v.id]!==void 0||(v.addEventListener("dispose",a),i[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(p){const v=p.attributes;for(const m in v)e.update(v[m],s.ARRAY_BUFFER)}function d(p){const v=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const x=v!==null?v.array.length:m.array.length/3-1,y=m.count>=65535?hu:cu,_=new y(Math.ceil(x/3)*6,1),S=_.array;if(v!==null){const M=v.array;g=v.version;for(let b=0,R=0;b<x;b+=3){const C=M[b+0],D=M[b+1],P=M[b+2];S[R++]=C,S[R++]=D,S[R++]=D,S[R++]=P,S[R++]=P,S[R++]=C}}else{g=m.version;for(let M=0,b=0;M<x;M+=3){const R=M+0,C=M+1,D=M+2;S[b++]=R,S[b++]=C,S[b++]=C,S[b++]=D,S[b++]=D,S[b++]=R}}_.version=g;const T=r.get(p);T&&e.remove(T),r.set(p,_)}function u(p){const v=r.get(p);if(v){const m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(const p in i){const v=i[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function rM(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*o),t.update(u,n,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*o,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m];t.update(v,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function oM(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:ke("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function aM(s,e,t){const n=new WeakMap,i=new Rt;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let C=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",C)};var f=C;u!==void 0&&u.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let _=0;p===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let S=a.attributes.position.count*_,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const M=new Float32Array(S*T*4*d),b=new cc(M,S,T,d);b.type=Cn,b.needsUpdate=!0;const R=_*4;for(let D=0;D<d;D++){const P=g[D],F=x[D],L=y[D],O=S*T*4*D;for(let G=0;G<P.count;G++){const z=G*R;p===!0&&(i.fromBufferAttribute(P,G),M[O+z+0]=i.x,M[O+z+1]=i.y,M[O+z+2]=i.z,M[O+z+3]=0),v===!0&&(i.fromBufferAttribute(F,G),M[O+z+4]=i.x,M[O+z+5]=i.y,M[O+z+6]=i.z,M[O+z+7]=0),m===!0&&(i.fromBufferAttribute(L,G),M[O+z+8]=i.x,M[O+z+9]=i.y,M[O+z+10]=i.z,M[O+z+11]=L.itemSize===4?i.w:1)}}u={count:d,texture:b,size:new Q(S,T)},n.set(a,u),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];const v=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function lM(s,e,t,n,i){let r=new WeakMap;function o(c){const h=i.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}const cM={[Yl]:"LINEAR_TONE_MAPPING",[Zl]:"REINHARD_TONE_MAPPING",[$l]:"CINEON_TONE_MAPPING",[Fo]:"ACES_FILMIC_TONE_MAPPING",[Kl]:"AGX_TONE_MAPPING",[jl]:"NEUTRAL_TONE_MAPPING",[Jl]:"CUSTOM_TONE_MAPPING"};function hM(s,e,t,n,i,r){const o=new Wt(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const h=new we;h.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ne([0,2,0,0,2,0],2));const d=new Ac({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Ce(h,d),f=new Vo(-1,1,1,-1,0,1);let p=null,v=null,m=!1,g,x=null,y=[],_=!1;this.setSize=function(S,T){o.setSize(S,T),a!==null&&a.setSize(S,T),l!==null&&l.setSize(S,T);for(let M=0;M<y.length;M++){const b=y[M];b.setSize&&b.setSize(S,T)}},this.setEffects=function(S){y=S,_=y.length>0&&y[0].isRenderPass===!0;const T=o.width,M=o.height;y.length>0&&a===null&&(a=new Wt(T,M,{type:Kt,depthBuffer:!1,stencilBuffer:!1}),l=new Wt(T,M,{type:Kt,depthBuffer:!1,stencilBuffer:!1}));const b=i===!0&&y.some(R=>R.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new Xi(T,M),r===!0&&(c.format=xi,c.type=ns)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let R=0;R<y.length;R++){const C=y[R];C.setSize&&C.setSize(T,M),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(S,T){if(m||S.toneMapping===bi&&y.length===0)return!1;if(x=T,T!==null){const M=T.width,b=T.height;(o.width!==M||o.height!==b)&&this.setSize(M,b)}return _===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=bi,!0},this.hasRenderPass=function(){return _},this.end=function(S,T){S.toneMapping=g,m=!0;let M=o,b=a;for(let R=0;R<y.length;R++){const C=y[R];C.enabled!==!1&&(C.render(S,b,M,T),C.needsSwap!==!1&&(M=b,b=b===a?l:a))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,d.defines={},lt.getTransfer(p)===wt&&(d.defines.SRGB_TRANSFER="");const R=cM[v];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=M.texture,S.setRenderTarget(x),S.render(u,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const Rm=new zt,Pm=new Xi(1,1),Im=new fu(1),Dm=new cc,Lm=new hc,Nm=new Bo,yf=[],Mf=[],Sf=new Float32Array(16),bf=new Float32Array(9),wf=new Float32Array(4);function Br(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=yf[i];if(r===void 0&&(r=new Float32Array(i),yf[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function jt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Qt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Lc(s,e){let t=Mf[e];t===void 0&&(t=new Int32Array(e),Mf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function uM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function dM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2fv(this.addr,e),Qt(t,e)}}function fM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;s.uniform3fv(this.addr,e),Qt(t,e)}}function pM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4fv(this.addr,e),Qt(t,e)}}function mM(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;wf.set(n),s.uniformMatrix2fv(this.addr,!1,wf),Qt(t,n)}}function gM(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;bf.set(n),s.uniformMatrix3fv(this.addr,!1,bf),Qt(t,n)}}function vM(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;Sf.set(n),s.uniformMatrix4fv(this.addr,!1,Sf),Qt(t,n)}}function xM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function _M(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2iv(this.addr,e),Qt(t,e)}}function yM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;s.uniform3iv(this.addr,e),Qt(t,e)}}function MM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4iv(this.addr,e),Qt(t,e)}}function SM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function bM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2uiv(this.addr,e),Qt(t,e)}}function wM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;s.uniform3uiv(this.addr,e),Qt(t,e)}}function TM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4uiv(this.addr,e),Qt(t,e)}}function Nc(s){return s.version===0&&(s.compareFunction=ru,s.needsUpdate=!0),s}function AM(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Nc(Pm):r=Rm,t.setTexture2D(e||r,i)}function EM(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Lm,i)}function CM(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Nc(Im):r=Nm,t.setTextureCube(e||r,i)}function RM(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Dm,i)}function PM(s){switch(s){case 5126:return uM;case 35664:return dM;case 35665:return fM;case 35666:return pM;case 35674:return mM;case 35675:return gM;case 35676:return vM;case 5124:case 35670:return xM;case 35667:case 35671:return _M;case 35668:case 35672:return yM;case 35669:case 35673:return MM;case 5125:return SM;case 36294:return bM;case 36295:return wM;case 36296:return TM;case 35678:case 36198:case 36298:case 36306:case 35682:return AM;case 35679:case 36299:case 36307:return EM;case 35680:case 36300:case 36308:case 36293:return CM;case 36289:case 36303:case 36311:case 36292:return RM}}function IM(s,e){s.uniform1fv(this.addr,e)}function DM(s,e){const t=Br(e,this.size,2);s.uniform2fv(this.addr,t)}function LM(s,e){const t=Br(e,this.size,3);s.uniform3fv(this.addr,t)}function NM(s,e){const t=Br(e,this.size,4);s.uniform4fv(this.addr,t)}function UM(s,e){const t=Br(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function FM(s,e){const t=Br(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function OM(s,e){const t=Br(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function zM(s,e){s.uniform1iv(this.addr,e)}function BM(s,e){s.uniform2iv(this.addr,e)}function kM(s,e){s.uniform3iv(this.addr,e)}function VM(s,e){s.uniform4iv(this.addr,e)}function GM(s,e){s.uniform1uiv(this.addr,e)}function HM(s,e){s.uniform2uiv(this.addr,e)}function WM(s,e){s.uniform3uiv(this.addr,e)}function XM(s,e){s.uniform4uiv(this.addr,e)}function qM(s,e,t){const n=this.cache,i=e.length,r=Lc(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),Qt(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Nc(Pm):o=Rm;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function YM(s,e,t){const n=this.cache,i=e.length,r=Lc(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Lm,r[o])}function ZM(s,e,t){const n=this.cache,i=e.length,r=Lc(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),Qt(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Nc(Im):o=Nm;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function $M(s,e,t){const n=this.cache,i=e.length,r=Lc(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Dm,r[o])}function JM(s){switch(s){case 5126:return IM;case 35664:return DM;case 35665:return LM;case 35666:return NM;case 35674:return UM;case 35675:return FM;case 35676:return OM;case 5124:case 35670:return zM;case 35667:case 35671:return BM;case 35668:case 35672:return kM;case 35669:case 35673:return VM;case 5125:return GM;case 36294:return HM;case 36295:return WM;case 36296:return XM;case 35678:case 36198:case 36298:case 36306:case 35682:return qM;case 35679:case 36299:case 36307:return YM;case 35680:case 36300:case 36308:case 36293:return ZM;case 36289:case 36303:case 36311:case 36292:return $M}}class KM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=PM(t.type)}}class jM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=JM(t.type)}}class QM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const wh=/(\w+)(\])?(\[|\.)?/g;function Tf(s,e){s.seq.push(e),s.map[e.id]=e}function eS(s,e,t){const n=s.name,i=n.length;for(wh.lastIndex=0;;){const r=wh.exec(n),o=wh.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Tf(t,c===void 0?new KM(a,s,e):new jM(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new QM(a),Tf(t,d)),t=d}}}class Ya{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);eS(a,l,this)}const i=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Af(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const tS=37297;let nS=0;function iS(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Ef=new Ke;function sS(s){lt._getMatrix(Ef,lt.workingColorSpace,s);const e=`mat3( ${Ef.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(s)){case To:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return be("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Cf(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+iS(s.getShaderSource(e),a)}else return r}function rS(s,e){const t=sS(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const oS={[Yl]:"Linear",[Zl]:"Reinhard",[$l]:"Cineon",[Fo]:"ACESFilmic",[Kl]:"AgX",[jl]:"Neutral",[Jl]:"Custom"};function aS(s,e){const t=oS[e];return t===void 0?(be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Fa=new w;function lS(){lt.getLuminanceCoefficients(Fa);const s=Fa.x.toFixed(4),e=Fa.y.toFixed(4),t=Fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cS(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function hS(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function uS(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function no(s){return s!==""}function Rf(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Pf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vh(s){return s.replace(dS,fS)}function fS(s,e){const t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Vh(t)}const pS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function If(s){return s.replace(pS,mS)}function mS(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Df(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const gS={[br]:"SHADOWMAP_TYPE_PCF",[gr]:"SHADOWMAP_TYPE_VSM"};function vS(s){return gS[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const xS={[Ds]:"ENVMAP_MODE_REFRACTION"};function _S(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":xS[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const yS={[Uo]:"ENVMAP_BLENDING_MULTIPLY",[mp]:"ENVMAP_BLENDING_MIX",[gp]:"ENVMAP_BLENDING_ADD"};function MS(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":yS[s.combine]||"ENVMAP_BLENDING_NONE"}function SS(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=vS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_S(t),d=MS(t),u=cS(t),f=hS(r),p=i.createProgram();let v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(no).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(no).join(`
`),m.length>0&&(m+=`
`)):(v=[Df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),m=[Df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?st.tonemapping_pars_fragment:"",t.toneMapping!==bi?aS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,rS("linearToOutputTexel",t.outputColorSpace),lS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(no).join(`
`)),o=Vh(o),o=Rf(o,t),o=Pf(o,t),a=Vh(a),a=Rf(a,t),a=Pf(a,t),o=If(o),a=If(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=g+v+o,y=g+m+a,_=Af(i,i.VERTEX_SHADER,x),S=Af(i,i.FRAGMENT_SHADER,y);i.attachShader(p,_),i.attachShader(p,S),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function T(C){if(s.debug.checkShaderErrors){const D=i.getProgramInfoLog(p)||"",P=i.getShaderInfoLog(_)||"",F=i.getShaderInfoLog(S)||"",L=D.trim(),O=P.trim(),G=F.trim();let z=!0,J=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,_,S);else{const U=Cf(i,_,"vertex"),V=Cf(i,S,"fragment");ke("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+U+`
`+V)}else L!==""?be("WebGLProgram: Program Info Log:",L):(O===""||G==="")&&(J=!1);J&&(C.diagnostics={runnable:z,programLog:L,vertexShader:{log:O,prefix:v},fragmentShader:{log:G,prefix:m}})}i.deleteShader(_),i.deleteShader(S),M=new Ya(i,p),b=uS(i,p)}let M;this.getUniforms=function(){return M===void 0&&T(this),M};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(p,tS)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nS++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=S,this}let bS=0;class wS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new TS(e),t.set(e,n)),n}}class TS{constructor(e){this.id=bS++,this.code=e,this.usedTimes=0}}function AS(s){return s===is||s===yo||s===Mo}function ES(s,e,t,n,i,r){const o=new uc,a=new wS,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,b,R,C,D,P){const F=C.fog,L=D.geometry,O=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?C.environment:null,G=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,z=e.get(M.envMap||O,G),J=u[M.type];let U=n.precision;M.precision!==null&&(U=n.getMaxPrecision(M.precision),U!==M.precision&&be("WebGLProgram.getParameters:",M.precision,"not supported, using",U,"instead."));const V=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,q=V!==void 0?V.length:0;let re=0;L.morphAttributes.position!==void 0&&(re=1),L.morphAttributes.normal!==void 0&&(re=2),L.morphAttributes.color!==void 0&&(re=3);let Te,Y,ae,de;if(J){const Ee=si[J];Te=Ee.vertexShader,Y=Ee.fragmentShader}else{Te=M.vertexShader,Y=M.fragmentShader;const Ee=a.getVertexShaderStage(M),Tt=a.getFragmentShaderStage(M);a.update(M,Ee,Tt),ae=Ee.id,de=Tt.id}const Ie=s.getRenderTarget(),le=s.state.buffers.depth.getReversed(),De=D.isInstancedMesh===!0,mt=D.isBatchedMesh===!0,He=!!M.map,je=!!M.matcap,tt=!!z,se=tt&&z.isPMREMTexture===!0,me=!!M.aoMap,fe=!!M.lightMap,Pe=!!M.bumpMap&&M.wireframe===!1,_e=!!M.normalMap,Ze=!!M.displacementMap,Fe=!!M.emissiveMap,nt=!!M.metalnessMap,ot=!!M.roughnessMap,ut=M.anisotropy>0,k=M.clearcoat>0,Nt=M.diffuseRoughness>0,et=M.dispersion>0,St=M.retroreflectivity>0,ge=M.iridescence>0,Et=M.sheen>0,ze=M.transmission>0,Xe=ut&&!!M.anisotropyMap,I=k&&!!M.clearcoatMap,A=k&&!!M.clearcoatNormalMap,H=k&&!!M.clearcoatRoughnessMap,oe=Nt&&!!M.diffuseRoughnessMap,ie=ge&&!!M.iridescenceMap,he=ge&&!!M.iridescenceThicknessMap,ve=Et&&!!M.sheenColorMap,K=Et&&!!M.sheenRoughnessMap,ee=!!M.specularMap,ue=!!M.specularColorMap,N=!!M.specularIntensityMap,te=ze&&!!M.transmissionMap,j=ze&&!!M.thicknessMap,ye=!!M.gradientMap,pe=!!M.alphaMap,xe=M.alphaTest>0,Ve=!!M.alphaHash,at=!!M.extensions;let ce=bi;M.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(ce=s.toneMapping);const We=se?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,it={shaderID:J,shaderType:M.type,shaderName:M.name,vertexShader:Te,fragmentShader:Y,defines:M.defines,customVertexShaderID:ae,customFragmentShaderID:de,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:U,batching:mt,batchingColor:mt&&D._colorsTexture!==null,instancing:De,instancingColor:De&&D.instanceColor!==null,instancingMorph:De&&D.morphTexture!==null,outputColorSpace:Ie===null?s.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:He,matcap:je,envMap:tt,envMapMode:tt&&z.mapping,envMapPMREM:se,envMapMaxLod:se?We.length-1:null,envMapSize:se?We[0].width:null,aoMap:me,lightMap:fe,bumpMap:Pe,normalMap:_e,displacementMap:Ze,emissiveMap:Fe,normalMapObjectSpace:_e&&M.normalMapType===Sp,normalMapTangentSpace:_e&&M.normalMapType===Wi,packedNormalMap:_e&&M.normalMapType===Wi&&AS(M.normalMap.format),metalnessMap:nt,roughnessMap:ot,anisotropy:ut,anisotropyMap:Xe,clearcoat:k,clearcoatMap:I,clearcoatNormalMap:A,clearcoatRoughnessMap:H,diffuseRoughness:Nt,diffuseRoughnessMap:oe,dispersion:et,retroreflection:St,iridescence:ge,iridescenceMap:ie,iridescenceThicknessMap:he,sheen:Et,sheenColorMap:ve,sheenRoughnessMap:K,specularMap:ee,specularColorMap:ue,specularIntensityMap:N,transmission:ze,transmissionMap:te,thicknessMap:j,gradientMap:ye,opaque:M.transparent===!1&&M.blending===li&&M.alphaToCoverage===!1,alphaMap:pe,alphaTest:xe,alphaHash:Ve,combine:M.combine,mapUv:He&&f(M.map.channel),aoMapUv:me&&f(M.aoMap.channel),lightMapUv:fe&&f(M.lightMap.channel),bumpMapUv:Pe&&f(M.bumpMap.channel),normalMapUv:_e&&f(M.normalMap.channel),displacementMapUv:Ze&&f(M.displacementMap.channel),emissiveMapUv:Fe&&f(M.emissiveMap.channel),metalnessMapUv:nt&&f(M.metalnessMap.channel),roughnessMapUv:ot&&f(M.roughnessMap.channel),anisotropyMapUv:Xe&&f(M.anisotropyMap.channel),clearcoatMapUv:I&&f(M.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&f(M.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&f(M.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(M.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(M.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(M.sheenRoughnessMap.channel),specularMapUv:ee&&f(M.specularMap.channel),specularColorMapUv:ue&&f(M.specularColorMap.channel),specularIntensityMapUv:N&&f(M.specularIntensityMap.channel),transmissionMapUv:te&&f(M.transmissionMap.channel),thicknessMapUv:j&&f(M.thicknessMap.channel),alphaMapUv:pe&&f(M.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(_e||ut),vertexNormals:!!L.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(He||pe),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||L.attributes.normal===void 0&&_e===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:le,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:re,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:P.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:ce,decodeVideoTexture:He&&M.map.isVideoTexture===!0&&lt.getTransfer(M.map.colorSpace)===wt,decodeVideoTextureEmissive:Fe&&M.emissiveMap.isVideoTexture===!0&&lt.getTransfer(M.emissiveMap.colorSpace)===wt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===xt,flipSided:M.side===on,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:at&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&M.extensions.multiDraw===!0||mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function v(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const R in M.defines)b.push(R),b.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(m(b,M),g(b,M),b.push(s.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function m(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapPMREM),M.push(b.envMapMaxLod),M.push(b.envMapSize),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.diffuseRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.numSunLights),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numSunLightShadows),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.numLightProbeGrids),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function g(M,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function x(M){const b=u[M.type];let R;if(b){const C=si[b];R=oi.clone(C.uniforms)}else R=M.uniforms;return R}function y(M,b){let R=h.get(b);return R!==void 0?++R.usedTimes:(R=new SS(s,b,M,i),c.push(R),h.set(b,R)),R}function _(M){if(--M.usedTimes===0){const b=c.indexOf(M);c[b]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function S(M){a.remove(M)}function T(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:y,releaseProgram:_,releaseShaderCache:S,programs:c,dispose:T}}function CS(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function RS(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Lf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Nf(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,v,m,g){let x=s[e];return x===void 0?(x={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},s[e]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=p,x.materialVariant=o(u),x.groupOrder=v,x.renderOrder=u.renderOrder,x.z=m,x.group=g),e++,x}function l(u,f,p,v,m,g,x){x.reversedDepth===!0&&(m=-m);const y=a(u,f,p,v,m,g);p.transmission>0?n.push(y):p.transparent===!0?i.push(y):t.push(y)}function c(u,f,p,v,m,g){const x=a(u,f,p,v,m,g);p.transmission>0?n.unshift(x):p.transparent===!0?i.unshift(x):t.unshift(x)}function h(u,f){t.length>1&&t.sort(u||RS),n.length>1&&n.sort(f||Lf),i.length>1&&i.sort(f||Lf)}function d(){for(let u=e,f=s.length;u<f;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function PS(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Nf,s.set(n,[o])):i>=r.length?(o=new Nf,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function IS(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new w,color:new $};break;case"SpotLight":t={position:new w,direction:new w,color:new $,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new $,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new $,groundColor:new $};break;case"RectAreaLight":t={color:new $,position:new w,halfWidth:new w,halfHeight:new w};break}return s[e.id]=t,t}}}function DS(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let LS=0;function NS(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function US(s){const e=new IS,t=DS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new w);const i=new w,r=new Ge,o=new Ge;function a(c){let h=0,d=0,u=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let f=0,p=0,v=0,m=0,g=0,x=0,y=0,_=0,S=0,T=0,M=0,b=0,R=0,C=0;c.sort(NS);for(let P=0,F=c.length;P<F;P++){const L=c[P],O=L.color,G=L.intensity,z=L.distance;let J=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===is?J=L.shadow.map.texture:J=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=O.r*G,d+=O.g*G,u+=O.b*G;else if(L.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(L.sh.coefficients[U],G);C++}else if(L.isSunLight){const U=e.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const V=L.shadow,q=t.get(L);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=J;const re=V.getViewportCount();for(let Te=0;Te<re;Te++)n.sunShadowMatrix[v+Te]=V.getMatrix(Te),n.sunShadowCascade[v+Te]=V._cascadeData[Te];v+=re,p++}n.sun[f]=U,f++}else if(L.isDirectionalLight){const U=e.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const V=L.shadow,q=t.get(L);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=J,n.directionalShadowMatrix[m]=L.shadow.matrix,S++}n.directional[m]=U,m++}else if(L.isSpotLight){const U=e.get(L);U.position.setFromMatrixPosition(L.matrixWorld),U.color.copy(O).multiplyScalar(G),U.distance=z,U.coneCos=Math.cos(L.angle),U.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),U.decay=L.decay,n.spot[x]=U;const V=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,V.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[x]=V.matrix,L.castShadow){const q=t.get(L);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=J,M++}x++}else if(L.isRectAreaLight){const U=e.get(L);U.color.copy(O).multiplyScalar(G),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),n.rectArea[y]=U,y++}else if(L.isPointLight){const U=e.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),U.distance=L.distance,U.decay=L.decay,L.castShadow){const V=L.shadow,q=t.get(L);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,q.shadowCameraNear=V.camera.near,q.shadowCameraFar=V.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=L.shadow.matrix,T++}n.point[g]=U,g++}else if(L.isHemisphereLight){const U=e.get(L);U.skyColor.copy(L.color).multiplyScalar(G),U.groundColor.copy(L.groundColor).multiplyScalar(G),n.hemi[_]=U,_++}}y>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const D=n.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==y||D.hemiLength!==_||D.numSunShadows!==p||D.numDirectionalShadows!==S||D.numPointShadows!==T||D.numSpotShadows!==M||D.numSpotMaps!==b||D.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=x,n.rectArea.length=y,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,D.sunLength=f,D.directionalLength=m,D.pointLength=g,D.spotLength=x,D.rectAreaLength=y,D.hemiLength=_,D.numSunShadows=p,D.numDirectionalShadows=S,D.numPointShadows=T,D.numSpotShadows=M,D.numSpotMaps=b,D.numLightProbes=C,n.version=LS++)}function l(c,h){let d=0,u=0,f=0,p=0,v=0,m=0;const g=h.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){const _=c[x];if(_.isSunLight){const S=n.sun[d];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(g),d++}else if(_.isDirectionalLight){const S=n.directional[u];S.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),u++}else if(_.isSpotLight){const S=n.spot[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),p++}else if(_.isRectAreaLight){const S=n.rectArea[v];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){const S=n.point[f];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){const S=n.hemi[m];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Uf(s){const e=new US(s),t=[],n=[],i=[];function r(d){h.camera=d,t.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function FS(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Uf(s),e.set(i,[a])):r>=o.length?(a=new Uf(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const OS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,BS=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],kS=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],Ff=new Ge,jr=new w,Th=new w;function VS(s,e,t){let n=new Fs;const i=new Q,r=new Q,o=new Rt,a=new bu,l=new wu,c={},h=t.maxTextureSize,d={[hi]:on,[on]:hi,[xt]:xt},u=new ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:OS,fragmentShader:zS}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new we;p.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ce(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=br;let g=this.type;this.render=function(T,M,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===ep&&(be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=br);const R=s.getRenderTarget(),C=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),P=s.state;P.setBlending(yn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const F=g!==this.type;F&&M.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(O=>O.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,O=T.length;L<O;L++){const G=T[L],z=G.shadow;if(z===void 0){be("WebGLShadowMap:",G,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);const J=z.getFrameExtents();i.multiply(J),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/J.x),i.x=r.x*J.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/J.y),i.y=r.y*J.y,z.mapSize.y=r.y));const U=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=U,z.map===null||F===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===gr){if(G.isPointLight){be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Wt(i.x,i.y,{format:is,type:Kt,minFilter:Dt,magFilter:Dt,generateMipmaps:!1}),z.map.texture.name=G.name+".shadowMap",z.map.depthTexture=new Xi(i.x,i.y,Cn),z.map.depthTexture.name=G.name+".shadowMapDepth",z.map.depthTexture.format=Ai,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ot,z.map.depthTexture.magFilter=Ot}else G.isPointLight?(z.map=new Dc(i.x),z.map.depthTexture=new fu(i.x,Xn)):(z.map=new Wt(i.x,i.y),z.map.depthTexture=new Xi(i.x,i.y,Xn)),z.map.depthTexture.name=G.name+".shadowMap",z.map.depthTexture.format=Ai,this.type===br?(z.map.depthTexture.compareFunction=U?su:iu,z.map.depthTexture.minFilter=Dt,z.map.depthTexture.magFilter=Dt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ot,z.map.depthTexture.magFilter=Ot);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);const V=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();G.isPointLight!==!0&&z.updateMatrices(G,b);const q=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let re=0;re<V;re++){const Te=z.getCamera(re);if(G.isPointLight){const Y=z.camera,ae=z.matrix,de=G.distance||Y.far;de!==Y.far&&(Y.far=de,Y.updateProjectionMatrix()),jr.setFromMatrixPosition(G.matrixWorld),Y.position.copy(jr),Th.copy(Y.position),Th.add(BS[re]),Y.up.copy(kS[re]),Y.lookAt(Th),Y.updateMatrixWorld(),ae.makeTranslation(-jr.x,-jr.y,-jr.z),Ff.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Ff,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,re),s.clear();else{re===0&&(s.setRenderTarget(z.map),s.clear());const Y=z.getViewport(re);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),P.viewport(o)}n=z.getFrustum(re),_(M,b,Te,G,q,this.type)}z.isPointLightShadow!==!0&&this.type===gr&&x(z,b),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(R,C,D)};function x(T,M){const b=e.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Wt(i.x,i.y,{format:is,type:Kt}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(M,null,b,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(M,null,b,f,v,null)}function y(T,M,b,R){let C=null;const D=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)C=D;else if(C=b.isPointLight===!0?l:a,s.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const P=C.uuid,F=M.uuid;let L=c[P];L===void 0&&(L={},c[P]=L);let O=L[F];O===void 0&&(O=C.clone(),L[F]=O,M.addEventListener("dispose",S)),C=O}if(C.visible=M.visible,C.wireframe=M.wireframe,R===gr?C.side=M.shadowSide!==null?M.shadowSide:M.side:C.side=M.shadowSide!==null?M.shadowSide:d[M.side],C.alphaMap=M.alphaMap,C.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,C.map=M.map,C.clipShadows=M.clipShadows,C.clippingPlanes=M.clippingPlanes,C.clipIntersection=M.clipIntersection,C.displacementMap=M.displacementMap,C.displacementScale=M.displacementScale,C.displacementBias=M.displacementBias,C.wireframeLinewidth=M.wireframeLinewidth,C.linewidth=M.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const P=s.properties.get(C);P.light=b}return C}function _(T,M,b,R,C,D){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===gr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);const L=e.update(T),O=T.material;if(Array.isArray(O)){const G=L.groups;for(let z=0,J=G.length;z<J;z++){const U=G[z],V=O[U.materialIndex];if(V&&V.visible){const q=y(T,V,R,D);T.onBeforeShadow(s,T,M,b,L,q,U),s.renderBufferDirect(b,null,L,q,T,U),T.onAfterShadow(s,T,M,b,L,q,U)}}}else if(O.visible){const G=y(T,O,R,D);T.onBeforeShadow(s,T,M,b,L,G,null),s.renderBufferDirect(b,null,L,G,T,null),T.onAfterShadow(s,T,M,b,L,G,null)}}const F=T.children;for(let L=0,O=F.length;L<O;L++)_(F[L],M,b,R,C,D)}function S(T){T.target.removeEventListener("dispose",S);for(const b in c){const R=c[b],C=T.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function GS(s,e){function t(){let N=!1;const te=new Rt;let j=null;const ye=new Rt(0,0,0,0);return{setMask:function(pe){j!==pe&&!N&&(s.colorMask(pe,pe,pe,pe),j=pe)},setLocked:function(pe){N=pe},setClear:function(pe,xe,Ve,at,ce){ce===!0&&(pe*=at,xe*=at,Ve*=at),te.set(pe,xe,Ve,at),ye.equals(te)===!1&&(s.clearColor(pe,xe,Ve,at),ye.copy(te))},reset:function(){N=!1,j=null,ye.set(-1,0,0,0)}}}function n(){let N=!1,te=!1,j=null,ye=null,pe=null;return{setReversed:function(xe){if(te!==xe){const Ve=e.get("EXT_clip_control");xe?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),te=xe;const at=pe;pe=null,this.setClear(at)}},getReversed:function(){return te},setTest:function(xe){xe?le(s.DEPTH_TEST):De(s.DEPTH_TEST)},setMask:function(xe){j!==xe&&!N&&(s.depthMask(xe),j=xe)},setFunc:function(xe){if(te&&(xe=og[xe]),ye!==xe){switch(xe){case ja:s.depthFunc(s.NEVER);break;case Qa:s.depthFunc(s.ALWAYS);break;case el:s.depthFunc(s.LESS);break;case Tr:s.depthFunc(s.LEQUAL);break;case tl:s.depthFunc(s.EQUAL);break;case nl:s.depthFunc(s.GEQUAL);break;case il:s.depthFunc(s.GREATER);break;case sl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ye=xe}},setLocked:function(xe){N=xe},setClear:function(xe){pe!==xe&&(pe=xe,te&&(xe=1-xe),s.clearDepth(xe))},reset:function(){N=!1,j=null,ye=null,pe=null,te=!1}}}function i(){let N=!1,te=null,j=null,ye=null,pe=null,xe=null,Ve=null,at=null,ce=null;return{setTest:function(We){N||(We?le(s.STENCIL_TEST):De(s.STENCIL_TEST))},setMask:function(We){te!==We&&!N&&(s.stencilMask(We),te=We)},setFunc:function(We,it,Ee){(j!==We||ye!==it||pe!==Ee)&&(s.stencilFunc(We,it,Ee),j=We,ye=it,pe=Ee)},setOp:function(We,it,Ee){(xe!==We||Ve!==it||at!==Ee)&&(s.stencilOp(We,it,Ee),xe=We,Ve=it,at=Ee)},setLocked:function(We){N=We},setClear:function(We){ce!==We&&(s.clearStencil(We),ce=We)},reset:function(){N=!1,te=null,j=null,ye=null,pe=null,xe=null,Ve=null,at=null,ce=null}}}const r=new t,o=new n,a=new i;let l={};const c=new WeakMap;let h={},d={},u={},f=new WeakMap,p=[],v=null,m=!1,g=null,x=null,y=null,_=null,S=null,T=null,M=null,b=new $(0,0,0),R=0,C=!1,D=null,P=null,F=null,L=null,O=null;const G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,J=0;const U=s.getParameter(s.VERSION);U.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(U)[1]),z=J>=1):U.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),z=J>=2);let V=null,q={};const re=s.getParameter(s.SCISSOR_BOX),Te=s.getParameter(s.VIEWPORT),Y=new Rt().fromArray(re),ae=new Rt().fromArray(Te);function de(N,te,j,ye){const pe=new Uint8Array(4),xe=s.createTexture();s.bindTexture(N,xe),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ve=0;Ve<j;Ve++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(te,0,s.RGBA,1,1,ye,0,s.RGBA,s.UNSIGNED_BYTE,pe):s.texImage2D(te+Ve,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pe);return xe}const Ie={};Ie[s.TEXTURE_2D]=de(s.TEXTURE_2D,s.TEXTURE_2D,1),Ie[s.TEXTURE_CUBE_MAP]=de(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[s.TEXTURE_2D_ARRAY]=de(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ie[s.TEXTURE_3D]=de(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(s.DEPTH_TEST),o.setFunc(Tr),Pe(!1),_e(Ch),le(s.CULL_FACE),me(yn);function le(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function De(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function mt(N,te){return u[N]!==te?(s.bindFramebuffer(N,te),u[N]=te,N===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=te),N===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=te),!0):!1}function He(N,te){let j=p,ye=!1;if(N){j=f.get(te),j===void 0&&(j=[],f.set(te,j));const pe=N.textures;if(j.length!==pe.length||j[0]!==s.COLOR_ATTACHMENT0){for(let xe=0,Ve=pe.length;xe<Ve;xe++)j[xe]=s.COLOR_ATTACHMENT0+xe;j.length=pe.length,ye=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,ye=!0);ye&&s.drawBuffers(j)}function je(N){return v!==N?(s.useProgram(N),v=N,!0):!1}const tt={[ri]:s.FUNC_ADD,[tp]:s.FUNC_SUBTRACT,[np]:s.FUNC_REVERSE_SUBTRACT};tt[ip]=s.MIN,tt[sp]=s.MAX;const se={[vr]:s.ZERO,[rp]:s.ONE,[op]:s.SRC_COLOR,[Yh]:s.SRC_ALPHA,[hp]:s.SRC_ALPHA_SATURATE,[Ka]:s.DST_COLOR,[Ja]:s.DST_ALPHA,[ap]:s.ONE_MINUS_SRC_COLOR,[Zh]:s.ONE_MINUS_SRC_ALPHA,[cp]:s.ONE_MINUS_DST_COLOR,[lp]:s.ONE_MINUS_DST_ALPHA,[up]:s.CONSTANT_COLOR,[dp]:s.ONE_MINUS_CONSTANT_COLOR,[fp]:s.CONSTANT_ALPHA,[pp]:s.ONE_MINUS_CONSTANT_ALPHA};function me(N,te,j,ye,pe,xe,Ve,at,ce,We){if(N===yn){m===!0&&(De(s.BLEND),m=!1);return}if(m===!1&&(le(s.BLEND),m=!0),N!==qh){if(N!==g||We!==C){if((x!==ri||S!==ri)&&(s.blendEquation(s.FUNC_ADD),x=ri,S=ri),We)switch(N){case li:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $t:s.blendFunc(s.ONE,s.ONE);break;case Rh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ph:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ke("WebGLState: Invalid blending: ",N);break}else switch(N){case li:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $t:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Rh:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ph:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",N);break}y=null,_=null,T=null,M=null,b.set(0,0,0),R=0,g=N,C=We}return}pe=pe||te,xe=xe||j,Ve=Ve||ye,(te!==x||pe!==S)&&(s.blendEquationSeparate(tt[te],tt[pe]),x=te,S=pe),(j!==y||ye!==_||xe!==T||Ve!==M)&&(s.blendFuncSeparate(se[j],se[ye],se[xe],se[Ve]),y=j,_=ye,T=xe,M=Ve),(at.equals(b)===!1||ce!==R)&&(s.blendColor(at.r,at.g,at.b,ce),b.copy(at),R=ce),g=N,C=!1}function fe(N,te){N.side===xt?De(s.CULL_FACE):le(s.CULL_FACE);let j=N.side===on;te&&(j=!j),Pe(j),N.blending===li&&N.transparent===!1?me(yn):me(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const ye=N.stencilWrite;a.setTest(ye),ye&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Fe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?le(s.SAMPLE_ALPHA_TO_COVERAGE):De(s.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(N){D!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),D=N)}function _e(N){N!==jf?(le(s.CULL_FACE),N!==P&&(N===Ch?s.cullFace(s.BACK):N===Qf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):De(s.CULL_FACE),P=N}function Ze(N){N!==F&&(z&&s.lineWidth(N),F=N)}function Fe(N,te,j){N?(le(s.POLYGON_OFFSET_FILL),(L!==te||O!==j)&&(L=te,O=j,o.getReversed()&&(te=-te,j=-j),s.polygonOffset(te,j))):De(s.POLYGON_OFFSET_FILL)}function nt(N){N?le(s.SCISSOR_TEST):De(s.SCISSOR_TEST)}function ot(N){N===void 0&&(N=s.TEXTURE0+G-1),V!==N&&(s.activeTexture(N),V=N)}function ut(N,te,j){j===void 0&&(V===null?j=s.TEXTURE0+G-1:j=V);let ye=q[j];ye===void 0&&(ye={type:void 0,texture:void 0},q[j]=ye),(ye.type!==N||ye.texture!==te)&&(V!==j&&(s.activeTexture(j),V=j),s.bindTexture(N,te||Ie[N]),ye.type=N,ye.texture=te)}function k(){const N=q[V];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Nt(){try{s.compressedTexImage2D(...arguments)}catch(N){ke("WebGLState:",N)}}function et(){try{s.compressedTexImage3D(...arguments)}catch(N){ke("WebGLState:",N)}}function St(){try{s.texSubImage2D(...arguments)}catch(N){ke("WebGLState:",N)}}function ge(){try{s.texSubImage3D(...arguments)}catch(N){ke("WebGLState:",N)}}function Et(){try{s.compressedTexSubImage2D(...arguments)}catch(N){ke("WebGLState:",N)}}function ze(){try{s.compressedTexSubImage3D(...arguments)}catch(N){ke("WebGLState:",N)}}function Xe(){try{s.texStorage2D(...arguments)}catch(N){ke("WebGLState:",N)}}function I(){try{s.texStorage3D(...arguments)}catch(N){ke("WebGLState:",N)}}function A(){try{s.texImage2D(...arguments)}catch(N){ke("WebGLState:",N)}}function H(){try{s.texImage3D(...arguments)}catch(N){ke("WebGLState:",N)}}function oe(N){return d[N]!==void 0?d[N]:s.getParameter(N)}function ie(N,te){d[N]!==te&&(s.pixelStorei(N,te),d[N]=te)}function he(N){Y.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),Y.copy(N))}function ve(N){ae.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),ae.copy(N))}function K(N,te){let j=c.get(te);j===void 0&&(j=new WeakMap,c.set(te,j));let ye=j.get(N);ye===void 0&&(ye=s.getUniformBlockIndex(te,N.name),s.uniformBlockBinding(te,ye,ye),j.set(N,ye))}function ee(N,te,j){const pe=c.get(te).get(N);l[pe]!==j&&(s.bindBufferBase(s.UNIFORM_BUFFER,pe,j),l[pe]=j)}function ue(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},V=null,q={},u={},l={},f=new WeakMap,p=[],v=null,m=!1,g=null,x=null,y=null,_=null,S=null,T=null,M=null,b=new $(0,0,0),R=0,C=!1,D=null,P=null,F=null,L=null,O=null,Y.set(0,0,s.canvas.width,s.canvas.height),ae.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:le,disable:De,bindFramebuffer:mt,drawBuffers:He,useProgram:je,setBlending:me,setMaterial:fe,setFlipSided:Pe,setCullFace:_e,setLineWidth:Ze,setPolygonOffset:Fe,setScissorTest:nt,activeTexture:ot,bindTexture:ut,unbindTexture:k,compressedTexImage2D:Nt,compressedTexImage3D:et,texImage2D:A,texImage3D:H,pixelStorei:ie,getParameter:oe,updateUBOMapping:K,uniformBlockBinding:ee,texStorage2D:Xe,texStorage3D:I,texSubImage2D:St,texSubImage3D:ge,compressedTexSubImage2D:Et,compressedTexSubImage3D:ze,scissor:he,viewport:ve,reset:ue}}function HS(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Q,h=new WeakMap,d=new Set;let u;const f=new WeakMap,p=new Set,v=new FinalizationRegistry(I=>p.delete(I));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,A){return m?new OffscreenCanvas(I,A):Ao("canvas")}function x(I,A,H){let oe=1;const ie=Xe(I);if((ie.width>H||ie.height>H)&&(oe=H/Math.max(ie.width,ie.height)),oe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const he=Math.floor(oe*ie.width),ve=Math.floor(oe*ie.height);u===void 0&&(u=g(he,ve));const K=A?g(he,ve):u;return K.width=he,K.height=ve,K.getContext("2d").drawImage(I,0,0,he,ve),be("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+he+"x"+ve+")."),K}else return"data"in I&&be("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),I;return I}function y(I){return I.generateMipmaps}function _(I){s.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(I,A,H,oe,ie,he=!1){if(I!==null){if(s[I]!==void 0)return s[I];be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ve;oe&&(ve=e.get("EXT_texture_norm16"),ve||be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=A;if(A===s.RED&&(H===s.FLOAT&&(K=s.R32F),H===s.HALF_FLOAT&&(K=s.R16F),H===s.UNSIGNED_BYTE&&(K=s.R8),H===s.UNSIGNED_SHORT&&ve&&(K=ve.R16_EXT),H===s.SHORT&&ve&&(K=ve.R16_SNORM_EXT)),A===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.R8UI),H===s.UNSIGNED_SHORT&&(K=s.R16UI),H===s.UNSIGNED_INT&&(K=s.R32UI),H===s.BYTE&&(K=s.R8I),H===s.SHORT&&(K=s.R16I),H===s.INT&&(K=s.R32I)),A===s.RG&&(H===s.FLOAT&&(K=s.RG32F),H===s.HALF_FLOAT&&(K=s.RG16F),H===s.UNSIGNED_BYTE&&(K=s.RG8),H===s.UNSIGNED_SHORT&&ve&&(K=ve.RG16_EXT),H===s.SHORT&&ve&&(K=ve.RG16_SNORM_EXT)),A===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.RG8UI),H===s.UNSIGNED_SHORT&&(K=s.RG16UI),H===s.UNSIGNED_INT&&(K=s.RG32UI),H===s.BYTE&&(K=s.RG8I),H===s.SHORT&&(K=s.RG16I),H===s.INT&&(K=s.RG32I)),A===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.RGB8UI),H===s.UNSIGNED_SHORT&&(K=s.RGB16UI),H===s.UNSIGNED_INT&&(K=s.RGB32UI),H===s.BYTE&&(K=s.RGB8I),H===s.SHORT&&(K=s.RGB16I),H===s.INT&&(K=s.RGB32I)),A===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),H===s.UNSIGNED_INT&&(K=s.RGBA32UI),H===s.BYTE&&(K=s.RGBA8I),H===s.SHORT&&(K=s.RGBA16I),H===s.INT&&(K=s.RGBA32I)),A===s.RGB&&(H===s.UNSIGNED_SHORT&&ve&&(K=ve.RGB16_EXT),H===s.SHORT&&ve&&(K=ve.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),A===s.RGBA){const ee=he?To:lt.getTransfer(ie);H===s.FLOAT&&(K=s.RGBA32F),H===s.HALF_FLOAT&&(K=s.RGBA16F),H===s.UNSIGNED_BYTE&&(K=ee===wt?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&ve&&(K=ve.RGBA16_EXT),H===s.SHORT&&ve&&(K=ve.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function M(I,A){let H;return I?A===null||A===Xn||A===ns?H=s.DEPTH24_STENCIL8:A===Cn?H=s.DEPTH32F_STENCIL8:A===Ar&&(H=s.DEPTH24_STENCIL8,be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Xn||A===ns?H=s.DEPTH_COMPONENT24:A===Cn?H=s.DEPTH_COMPONENT32F:A===Ar&&(H=s.DEPTH_COMPONENT16),H}function b(I,A){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ot&&I.minFilter!==Dt?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function R(I){const A=new WeakRef(I);n.get(I).__ref=A,p.add(A),v.register(I,A,A)}function C(I){const A=n.get(I).__ref;A!==void 0&&(p.delete(A),v.unregister(A))}function D(I){F(I.target)}function P(I){L(I.target)}function F(I){I.removeEventListener("dispose",D),C(I),G(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&d.delete(I)}function L(I){I.removeEventListener("dispose",P),C(I),J(I)}function O(){for(const I of p){const A=I.deref();A!==void 0&&(A.isRenderTarget===!0?L(A):F(A))}p.clear(),d.clear()}function G(I){const A=n.get(I);if(A.__webglInit===void 0)return;const H=I.source,oe=f.get(H);if(oe){const ie=oe[A.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&z(I),Object.keys(oe).length===0&&f.delete(H)}n.remove(I)}function z(I){const A=n.get(I);s.deleteTexture(A.__webglTexture);const H=I.source,oe=f.get(H);delete oe[A.__cacheKey],o.memory.textures--}function J(I){const A=n.get(I);A.__depthDisposeCallback&&A.__depthDisposeCallback();const H=I.depthTexture;if(H&&H.renderTarget===I&&F(H),I.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(A.__webglFramebuffer[ie]))for(let he=0;he<A.__webglFramebuffer[ie].length;he++)s.deleteFramebuffer(A.__webglFramebuffer[ie][he]);else s.deleteFramebuffer(A.__webglFramebuffer[ie]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[ie])}else{if(Array.isArray(A.__webglFramebuffer))for(let ie=0;ie<A.__webglFramebuffer.length;ie++)s.deleteFramebuffer(A.__webglFramebuffer[ie]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ie=0;ie<A.__webglColorRenderbuffer.length;ie++)A.__webglColorRenderbuffer[ie]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[ie]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const oe=I.textures;for(let ie=0,he=oe.length;ie<he;ie++){const ve=n.get(oe[ie]);ve.__webglTexture&&(s.deleteTexture(ve.__webglTexture),o.memory.textures--),n.remove(oe[ie])}n.remove(I)}let U=0;function V(){U=0}function q(){return U}function re(I){U=I}function Te(){const I=U;return I>=i.maxTextures&&be("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+i.maxTextures),U+=1,I}function Y(I){const A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.mipmapsAutoUpdate),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function ae(I,A){const H=n.get(I);if(I.isVideoTexture&&Et(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){const oe=I.image;if(oe===null)be("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)be("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(H,I,A);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+A)}function de(I,A){const H=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){fe(H,I,A);return}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+A)}function Ie(I,A){const H=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){fe(H,I,A);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+A)}function le(I,A){const H=n.get(I);if(I.version>0&&H.__version!==I.version){Pe(H,I,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+A)}const De={[Ti]:s.REPEAT,[Fn]:s.CLAMP_TO_EDGE,[_o]:s.MIRRORED_REPEAT},mt={[Ot]:s.NEAREST,[$h]:s.NEAREST_MIPMAP_NEAREST,[xr]:s.NEAREST_MIPMAP_LINEAR,[Dt]:s.LINEAR,[ro]:s.LINEAR_MIPMAP_NEAREST,[Zn]:s.LINEAR_MIPMAP_LINEAR},He={[wp]:s.NEVER,[ru]:s.ALWAYS,[Tp]:s.LESS,[iu]:s.LEQUAL,[Ap]:s.EQUAL,[su]:s.GEQUAL,[Ep]:s.GREATER,[Cp]:s.NOTEQUAL};function je(I,A){if(A.type===Cn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Dt||A.magFilter===ro||A.magFilter===xr||A.magFilter===Zn||A.minFilter===Dt||A.minFilter===ro||A.minFilter===xr||A.minFilter===Zn)&&be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,De[A.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,De[A.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,De[A.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,mt[A.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,mt[A.minFilter]),A.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,He[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ot||A.minFilter!==xr&&A.minFilter!==Zn||A.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function tt(I,A){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",D),R(A));const oe=A.source;let ie=f.get(oe);ie===void 0&&(ie={},f.set(oe,ie));const he=Y(A);if(he!==I.__cacheKey){ie[he]===void 0&&(ie[he]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ie[he].usedTimes++;const ve=ie[I.__cacheKey];ve!==void 0&&(ie[I.__cacheKey].usedTimes--,ve.usedTimes===0&&z(A)),I.__cacheKey=he,I.__webglTexture=ie[he].texture}return H}function se(I,A,H){return Math.floor(Math.floor(I/H)/A)}function me(I,A,H,oe){const he=I.updateRanges;if(he.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,H,oe,A.data);else{he.sort((N,te)=>N.start-te.start);let ve=0;for(let N=1;N<he.length;N++){const te=he[ve],j=he[N],ye=te.start+te.count,pe=se(j.start,A.width,4),xe=se(te.start,A.width,4);j.start<=ye+1&&pe===xe&&se(j.start+j.count-1,A.width,4)===pe?te.count=Math.max(te.count,j.start+j.count-te.start):(++ve,he[ve]=j)}he.length=ve+1;const K=t.getParameter(s.UNPACK_ROW_LENGTH),ee=t.getParameter(s.UNPACK_SKIP_PIXELS),ue=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let N=0,te=he.length;N<te;N++){const j=he[N],ye=Math.floor(j.start/4),pe=Math.ceil(j.count/4),xe=ye%A.width,Ve=Math.floor(ye/A.width),at=pe,ce=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ve),t.texSubImage2D(s.TEXTURE_2D,0,xe,Ve,at,ce,H,oe,A.data)}I.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,K),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(s.UNPACK_SKIP_ROWS,ue)}}function fe(I,A,H){let oe=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(oe=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(oe=s.TEXTURE_3D);const ie=tt(I,A),he=A.source;t.bindTexture(oe,I.__webglTexture,s.TEXTURE0+H);const ve=n.get(he);if(he.version!==ve.__version||ie===!0){if(t.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const ce=lt.getPrimaries(lt.workingColorSpace),We=A.colorSpace===zi?null:lt.getPrimaries(A.colorSpace),it=A.colorSpace===zi||ce===We?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment);let ee=x(A.image,!1,i.maxTextureSize);ee=ze(A,ee);const ue=r.convert(A.format,A.colorSpace),N=r.convert(A.type);let te=T(A.internalFormat,ue,N,A.normalized,A.colorSpace,A.isVideoTexture);je(oe,A);let j;const ye=A.mipmaps,pe=A.isVideoTexture!==!0,xe=ve.__version===void 0||ie===!0,Ve=he.dataReady,at=b(A,ee);if(A.isDepthTexture)te=M(A.format===xi,A.type),xe&&(pe?t.texStorage2D(s.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(s.TEXTURE_2D,0,te,ee.width,ee.height,0,ue,N,null));else if(A.isDataTexture)if(ye.length>0){pe&&xe&&t.texStorage2D(s.TEXTURE_2D,at,te,ye[0].width,ye[0].height);for(let ce=0,We=ye.length;ce<We;ce++)j=ye[ce],pe?Ve&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,j.width,j.height,ue,N,j.data):t.texImage2D(s.TEXTURE_2D,ce,te,j.width,j.height,0,ue,N,j.data);A.generateMipmaps=!1}else pe?(xe&&t.texStorage2D(s.TEXTURE_2D,at,te,ee.width,ee.height),Ve&&me(A,ee,ue,N)):t.texImage2D(s.TEXTURE_2D,0,te,ee.width,ee.height,0,ue,N,ee.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){pe&&xe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,at,te,ye[0].width,ye[0].height,ee.depth);for(let ce=0,We=ye.length;ce<We;ce++)if(j=ye[ce],A.format!==bn)if(ue!==null)if(pe){if(Ve)if(A.layerUpdates.size>0){const it=kh(j.width,j.height,A.format,A.type);for(const Ee of A.layerUpdates){const Tt=j.data.subarray(Ee*it/j.data.BYTES_PER_ELEMENT,(Ee+1)*it/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,Ee,j.width,j.height,1,ue,Tt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,j.width,j.height,ee.depth,ue,j.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ce,te,j.width,j.height,ee.depth,0,j.data,0,0);else be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Ve&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,j.width,j.height,ee.depth,ue,N,j.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ce,te,j.width,j.height,ee.depth,0,ue,N,j.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{pe&&xe&&t.texStorage2D(s.TEXTURE_2D,at,te,ye[0].width,ye[0].height);for(let ce=0,We=ye.length;ce<We;ce++)j=ye[ce],A.format!==bn?ue!==null?pe?Ve&&t.compressedTexSubImage2D(s.TEXTURE_2D,ce,0,0,j.width,j.height,ue,j.data):t.compressedTexImage2D(s.TEXTURE_2D,ce,te,j.width,j.height,0,j.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Ve&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,j.width,j.height,ue,N,j.data):t.texImage2D(s.TEXTURE_2D,ce,te,j.width,j.height,0,ue,N,j.data)}else if(A.isDataArrayTexture)if(pe){if(xe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,at,te,ee.width,ee.height,ee.depth),Ve)if(A.layerUpdates.size>0){const ce=kh(ee.width,ee.height,A.format,A.type);for(const We of A.layerUpdates){const it=ee.data.subarray(We*ce/ee.data.BYTES_PER_ELEMENT,(We+1)*ce/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,We,ee.width,ee.height,1,ue,N,it)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ue,N,ee.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,ue,N,ee.data);else if(A.isData3DTexture)pe?(xe&&t.texStorage3D(s.TEXTURE_3D,at,te,ee.width,ee.height,ee.depth),Ve&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ue,N,ee.data)):t.texImage3D(s.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,ue,N,ee.data);else if(A.isFramebufferTexture){if(xe)if(pe)t.texStorage2D(s.TEXTURE_2D,at,te,ee.width,ee.height);else{let ce=ee.width,We=ee.height;for(let it=0;it<at;it++)t.texImage2D(s.TEXTURE_2D,it,te,ce,We,0,ue,N,null),ce>>=1,We>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in s){const ce=s.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),ee.parentNode!==ce){ce.appendChild(ee),d.add(A),ce.onpaint=We=>{const it=We.changedElements;for(const Ee of d)it.includes(Ee.image)&&(Ee.needsUpdate=!0)},ce.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ee);else{const it=s.RGBA,Ee=s.RGBA,Tt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,it,Ee,Tt,ee)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ye.length>0){if(pe&&xe){const ce=Xe(ye[0]);t.texStorage2D(s.TEXTURE_2D,at,te,ce.width,ce.height)}for(let ce=0,We=ye.length;ce<We;ce++)j=ye[ce],pe?Ve&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,ue,N,j):t.texImage2D(s.TEXTURE_2D,ce,te,ue,N,j);A.generateMipmaps=!1}else if(pe){if(xe){const ce=Xe(ee);t.texStorage2D(s.TEXTURE_2D,at,te,ce.width,ce.height)}Ve&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ue,N,ee)}else t.texImage2D(s.TEXTURE_2D,0,te,ue,N,ee);y(A)&&A.mipmapsAutoUpdate===!0&&_(oe),ve.__version=he.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Pe(I,A,H){if(A.image.length!==6)return;const oe=tt(I,A),ie=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+H);const he=n.get(ie);if(ie.version!==he.__version||oe===!0){t.activeTexture(s.TEXTURE0+H);const ve=lt.getPrimaries(lt.workingColorSpace),K=A.colorSpace===zi?null:lt.getPrimaries(A.colorSpace),ee=A.colorSpace===zi||ve===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const ue=A.isCompressedTexture||A.image[0].isCompressedTexture,N=A.image[0]&&A.image[0].isDataTexture,te=[];for(let Ee=0;Ee<6;Ee++)!ue&&!N?te[Ee]=x(A.image[Ee],!0,i.maxCubemapSize):te[Ee]=N?A.image[Ee].image:A.image[Ee],te[Ee]=ze(A,te[Ee]);const j=te[0],ye=r.convert(A.format,A.colorSpace),pe=r.convert(A.type);let xe=T(A.internalFormat,ye,pe,A.normalized,A.colorSpace);const Ve=A.isVideoTexture!==!0,at=he.__version===void 0||oe===!0,ce=ie.dataReady;let We=b(A,j);je(s.TEXTURE_CUBE_MAP,A);let it;if(A.isDepthTexture){if(xe=M(A.format===xi,A.type),at)if(Ve)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,xe,j.width,j.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,xe,j.width,j.height,0,ye,pe,null)}else if(ue){Ve&&at&&t.texStorage2D(s.TEXTURE_CUBE_MAP,We,xe,j.width,j.height);for(let Ee=0;Ee<6;Ee++){it=te[Ee].mipmaps;for(let Tt=0;Tt<it.length;Tt++){const en=it[Tt];A.format!==bn?ye!==null?Ve?ce&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Tt,0,0,en.width,en.height,ye,en.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Tt,xe,en.width,en.height,0,en.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Tt,0,0,en.width,en.height,ye,pe,en.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Tt,xe,en.width,en.height,0,ye,pe,en.data)}}}else{if(it=A.mipmaps,Ve&&at){it.length>0&&We++;const Ee=Xe(te[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,We,xe,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(N){Ve?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,te[Ee].width,te[Ee].height,ye,pe,te[Ee].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,xe,te[Ee].width,te[Ee].height,0,ye,pe,te[Ee].data);for(let Tt=0;Tt<it.length;Tt++){const Zi=it[Tt].image[Ee].image;Ve?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Tt+1,0,0,Zi.width,Zi.height,ye,pe,Zi.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Tt+1,xe,Zi.width,Zi.height,0,ye,pe,Zi.data)}}else{Ve?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ye,pe,te[Ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,xe,ye,pe,te[Ee]);for(let Tt=0;Tt<it.length;Tt++){const en=it[Tt];Ve?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Tt+1,0,0,ye,pe,en.image[Ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Tt+1,xe,ye,pe,en.image[Ee])}}}y(A)&&A.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),he.__version=ie.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function _e(I,A,H,oe,ie,he){const ve=r.convert(H.format,H.colorSpace),K=r.convert(H.type),ee=T(H.internalFormat,ve,K,H.normalized,H.colorSpace),ue=n.get(A),N=n.get(H);if(N.__renderTarget=A,!ue.__hasExternalTextures){const te=Math.max(1,A.width>>he),j=Math.max(1,A.height>>he);ie===s.TEXTURE_3D||ie===s.TEXTURE_2D_ARRAY?t.texImage3D(ie,he,ee,te,j,A.depth,0,ve,K,null):t.texImage2D(ie,he,ee,te,j,0,ve,K,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),ge(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,oe,ie,N.__webglTexture,0,St(A)):(ie===s.TEXTURE_2D||ie>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,oe,ie,N.__webglTexture,he),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ze(I,A,H){if(s.bindRenderbuffer(s.RENDERBUFFER,I),A.depthBuffer){const oe=A.depthTexture,ie=oe&&oe.isDepthTexture?oe.type:null,he=M(A.stencilBuffer,ie),ve=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ge(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,St(A),he,A.width,A.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,St(A),he,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,he,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,I)}else{const oe=A.textures;for(let ie=0;ie<oe.length;ie++){const he=oe[ie],ve=r.convert(he.format,he.colorSpace),K=r.convert(he.type),ee=T(he.internalFormat,ve,K,he.normalized,he.colorSpace);ge(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,St(A),ee,A.width,A.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,St(A),ee,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,ee,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Fe(I,A,H){const oe=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=n.get(A.depthTexture);ie.__renderTarget=A;const he=oe?A.depthTexture.image[0]:A.depthTexture.image;(!ie.__webglTexture||he.width!==A.width||he.height!==A.height)&&(he.width=A.width,he.height=A.height,A.depthTexture.needsUpdate=!0),oe?le(A.depthTexture,0):ae(A.depthTexture,0);const ve=ie.__webglTexture,K=St(A),ee=oe?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,ue=A.depthTexture.format===xi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ai)ge(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ue,ee,ve,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,ue,ee,ve,0);else if(A.depthTexture.format===xi)ge(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ue,ee,ve,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,ue,ee,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nt(I){const A=n.get(I),H=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){const oe=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),oe){const ie=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,oe.removeEventListener("dispose",ie)};oe.addEventListener("dispose",ie),A.__depthDisposeCallback=ie}A.__boundDepthTexture=oe}if(I.depthTexture&&!A.__autoAllocateDepthBuffer)if(H)for(let oe=0;oe<6;oe++)Fe(A.__webglFramebuffer[oe],I,oe);else I.texture.mipmaps.length>0?Fe(A.__webglFramebuffer[0],I,0):Fe(A.__webglFramebuffer,I,0);else if(H){A.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[oe]),A.__webglDepthbuffer[oe]===void 0)A.__webglDepthbuffer[oe]=s.createRenderbuffer(),Ze(A.__webglDepthbuffer[oe],I,!1);else{const ie=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=A.__webglDepthbuffer[oe];s.bindRenderbuffer(s.RENDERBUFFER,he),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,he)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),Ze(A.__webglDepthbuffer,I,!1);else{const ie=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,he),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,he)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ot(I,A,H){const oe=n.get(I);A!==void 0&&_e(oe.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&nt(I)}function ut(I){const A=I.texture,H=n.get(I),oe=n.get(A);I.addEventListener("dispose",P),R(I);const ie=I.textures,he=I.isWebGLCubeRenderTarget===!0,ve=ie.length>1;if(ve||(oe.__webglTexture===void 0&&(oe.__webglTexture=s.createTexture()),oe.__version=A.version,o.memory.textures++),he){H.__webglFramebuffer=[];for(let K=0;K<6;K++)if(A.mipmaps.length>0){H.__webglFramebuffer[K]=[];for(let ee=0;ee<A.mipmaps.length;ee++)H.__webglFramebuffer[K][ee]=s.createFramebuffer()}else H.__webglFramebuffer[K]=s.createFramebuffer()}else{if(A.mipmaps.length>0){H.__webglFramebuffer=[];for(let K=0;K<A.mipmaps.length;K++)H.__webglFramebuffer[K]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(ve)for(let K=0,ee=ie.length;K<ee;K++){const ue=n.get(ie[K]);ue.__webglTexture===void 0&&(ue.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&ge(I)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let K=0;K<ie.length;K++){const ee=ie[K];H.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[K]);const ue=r.convert(ee.format,ee.colorSpace),N=r.convert(ee.type),te=T(ee.internalFormat,ue,N,ee.normalized,ee.colorSpace,I.isXRRenderTarget===!0),j=St(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,j,te,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,H.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),Ze(H.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(he){t.bindTexture(s.TEXTURE_CUBE_MAP,oe.__webglTexture),je(s.TEXTURE_CUBE_MAP,A);for(let K=0;K<6;K++)if(A.mipmaps.length>0)for(let ee=0;ee<A.mipmaps.length;ee++)_e(H.__webglFramebuffer[K][ee],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ee);else _e(H.__webglFramebuffer[K],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);y(A)?_(s.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let K=0,ee=ie.length;K<ee;K++){const ue=ie[K],N=n.get(ue);let te=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(te=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(te,N.__webglTexture),je(te,ue),_e(H.__webglFramebuffer,I,ue,s.COLOR_ATTACHMENT0+K,te,0),y(ue)&&_(te)}t.unbindTexture()}else{let K=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(K=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(K,oe.__webglTexture),je(K,A),A.mipmaps.length>0)for(let ee=0;ee<A.mipmaps.length;ee++)_e(H.__webglFramebuffer[ee],I,A,s.COLOR_ATTACHMENT0,K,ee);else _e(H.__webglFramebuffer,I,A,s.COLOR_ATTACHMENT0,K,0);y(A)?_(K):A.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&nt(I)}function k(I){const A=I.textures;for(let H=0,oe=A.length;H<oe;H++){const ie=A[H];if(y(ie)&&ie.mipmapsAutoUpdate===!0){const he=S(I),ve=n.get(ie).__webglTexture;t.bindTexture(he,ve),_(he),t.unbindTexture()}}}const Nt=[];function et(I){if(I.samples>0){if(ge(I)===!1){const A=I.textures,H=I.width,oe=I.height;let ie=s.COLOR_BUFFER_BIT;const he=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=n.get(I),K=A.length>1;if(K)for(let ue=0;ue<A.length;ue++)t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let ue=0;ue<A.length;ue++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ie|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ie|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ve.__webglColorRenderbuffer[ue]);const N=n.get(A[ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,N,0)}s.blitFramebuffer(0,0,H,oe,0,0,H,oe,ie,s.NEAREST),l===!0&&(Nt.length=0,Nt.push(s.COLOR_ATTACHMENT0+ue),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Nt.push(he),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Nt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let ue=0;ue<A.length;ue++){t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,ve.__webglColorRenderbuffer[ue]);const N=n.get(A[ue]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.TEXTURE_2D,N,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){const A=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function St(I){return Math.min(i.maxSamples,I.samples)}function ge(I){const A=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Et(I){const A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function ze(I,A){const H=I.colorSpace,oe=I.format,ie=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==wo&&H!==zi&&(lt.getTransfer(H)===wt?(oe!==bn||ie!==Sn)&&be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",H)),A}function Xe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Te,this.resetTextureUnits=V,this.getTextureUnits=q,this.setTextureUnits=re,this.setTexture2D=ae,this.setTexture2DArray=de,this.setTexture3D=Ie,this.setTextureCube=le,this.rebindTextures=ot,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ge,this.dispose=O}function Um(s,e){function t(n,i=zi){let r;const o=lt.getTransfer(i);if(n===Sn)return s.UNSIGNED_BYTE;if(n===tc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===nc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===jh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Qh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jh)return s.BYTE;if(n===Kh)return s.SHORT;if(n===Ar)return s.UNSIGNED_SHORT;if(n===ec)return s.INT;if(n===Xn)return s.UNSIGNED_INT;if(n===Cn)return s.FLOAT;if(n===Kt)return s.HALF_FLOAT;if(n===eu)return s.ALPHA;if(n===tu)return s.RGB;if(n===bn)return s.RGBA;if(n===Ai)return s.DEPTH_COMPONENT;if(n===xi)return s.DEPTH_STENCIL;if(n===ic)return s.RED;if(n===Oo)return s.RED_INTEGER;if(n===is)return s.RG;if(n===sc)return s.RG_INTEGER;if(n===rc)return s.RGBA_INTEGER;if(n===oo||n===ao||n===lo||n===co)if(o===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rl||n===ol||n===al||n===ll)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===hl||n===ul||n===dl||n===fl||n===yo||n===pl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cl||n===hl)return o===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ul)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dl)return r.COMPRESSED_R11_EAC;if(n===fl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===yo)return r.COMPRESSED_RG11_EAC;if(n===pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ml||n===gl||n===vl||n===xl||n===_l||n===yl||n===Ml||n===Sl||n===bl||n===wl||n===Tl||n===Al||n===El||n===Cl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ml)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_l)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Al)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===El)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rl||n===Pl||n===Il)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Rl)return o===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dl||n===Ll||n===Mo||n===Nl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const WS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,XS=`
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

}`;class qS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new pu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ht({vertexShader:WS,fragmentShader:XS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ce(new pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class YS extends di{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null;const v=typeof XRWebGLBinding<"u",m=new qS,g={},x=t.getContextAttributes();let y=null,_=null;const S=[],T=[],M=new Q;let b=null,R=null;const C=new hn;C.viewport=new Rt;const D=new hn;D.viewport=new Rt;const P=[C,D],F=new vm;let L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ae=S[Y];return ae===void 0&&(ae=new qa,S[Y]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(Y){let ae=S[Y];return ae===void 0&&(ae=new qa,S[Y]=ae),ae.getGripSpace()},this.getHand=function(Y){let ae=S[Y];return ae===void 0&&(ae=new qa,S[Y]=ae),ae.getHandSpace()};function G(Y){const ae=T.indexOf(Y.inputSource);if(ae===-1)return;const de=S[ae];de!==void 0&&(de.update(Y.inputSource,Y.frame,c||o),de.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",J);for(let Y=0;Y<S.length;Y++){const ae=T[Y];ae!==null&&(T[Y]=null,S[Y].disconnect(ae))}L=null,O=null,m.reset();for(const Y in g)delete g[Y];if(e.setRenderTarget(y),f=null,u=null,d=null,i=null,_=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(M.width,M.height,!1),R!==null){const Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",z),i.addEventListener("inputsourceschange",J),x.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(M),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Ie=null,le=null;x.depth&&(le=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=x.stencil?xi:Ai,Ie=x.stencil?ns:Xn);const De={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(De),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Wt(u.textureWidth,u.textureHeight,{format:bn,type:Sn,depthTexture:new Xi(u.textureWidth,u.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const de={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,de),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Wt(f.framebufferWidth,f.framebufferHeight,{format:bn,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Te.setContext(i),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(Y){for(let ae=0;ae<Y.removed.length;ae++){const de=Y.removed[ae],Ie=T.indexOf(de);Ie>=0&&(T[Ie]=null,S[Ie].disconnect(de))}for(let ae=0;ae<Y.added.length;ae++){const de=Y.added[ae];let Ie=T.indexOf(de);if(Ie===-1){for(let De=0;De<S.length;De++)if(De>=T.length){T.push(de),Ie=De;break}else if(T[De]===null){T[De]=de,Ie=De;break}if(Ie===-1)break}const le=S[Ie];le&&le.connect(de)}}function U(Y,ae){ae===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ae.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let ae=Y.near,de=Y.far;m.texture!==null&&(m.depthNear>0&&(ae=m.depthNear),m.depthFar>0&&(de=m.depthFar)),F.near=D.near=C.near=ae,F.far=D.far=C.far=de,(L!==F.near||O!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),L=F.near,O=F.far),F.layers.mask=Y.layers.mask|6,C.layers.mask=F.layers.mask&-5,D.layers.mask=F.layers.mask&-3;const Ie=Y.parent,le=F.cameras;U(F,Ie);for(let De=0;De<le.length;De++)U(le[De],Ie);F.projectionMatrix.copy(C.projectionMatrix),F.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),V(Y,F,Ie)};function V(Y,ae,de){de===null?Y.matrix.copy(ae.matrixWorld):(Y.matrix.copy(de.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ae.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ae.projectionMatrix),Y.projectionMatrixInverse.copy(ae.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Er*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(Y){return g[Y]};let q=null;function re(Y,ae){if(h=ae.getViewerPose(c||o),p=ae,h!==null){const de=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Ie=!1;de.length!==F.cameras.length&&(F.cameras.length=0,Ie=!0);for(let He=0;He<de.length;He++){const je=de[He];let tt=null;if(f!==null)tt=f.getViewport(je);else{const me=d.getViewSubImage(u,je);tt=me.viewport,He===0&&(e.setRenderTargetTextures(_,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(_))}let se=P[He];se===void 0&&(se=new hn,se.layers.enable(He),se.viewport=new Rt,P[He]=se),se.matrix.fromArray(je.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(je.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(tt.x,tt.y,tt.width,tt.height),He===0&&(F.matrix.copy(se.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ie===!0&&F.cameras.push(se)}const le=i.enabledFeatures;if(le&&le.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const He=d.getDepthInformation(de[0]);He&&He.isValid&&He.texture&&m.init(He,i.renderState)}if(le&&le.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let He=0;He<de.length;He++){const je=de[He].camera;if(je){let tt=g[je];tt||(tt=new pu,g[je]=tt);const se=d.getCameraImage(je);tt.sourceTexture=se}}}}for(let de=0;de<S.length;de++){const Ie=T[de],le=S[de];Ie!==null&&le!==void 0&&le.update(Ie,ae,c||o)}q&&q(Y,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),p=null}const Te=new Tm;Te.setAnimationLoop(re),this.setAnimationLoop=function(Y){q=Y},this.dispose=function(){}}}const ZS=new Ge,Fm=new Ke;Fm.set(-1,0,0,0,1,0,0,0,1);function $S(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,jp(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,x,y,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,x,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===on&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===on&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const x=e.get(g),y=x.envMap,_=x.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(ZS.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Fm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=y*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===on&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const x=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function JS(s,e,t,n){let i={},r={};function o(x,y){const _=y.program;n.uniformBlockBinding(x,_,i[x.id])}function a(x,y){let _=i[x.id];_===void 0&&(p(x),_=l(x),i[x.id]=_,x.addEventListener("dispose",m));const S=y.program;n.updateUBOMapping(x,S);const T=e.render.frame;r[x.id]!==T&&(c(x),r[x.id]=T)}function l(x){const y=s.createBuffer(),_=x.__size,S=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,_,S),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function c(x){const y=i[x.id],_=x.uniforms,S=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let T=0,M=_.length;T<M;T++){const b=_[T];if(Array.isArray(b))for(let R=0,C=b.length;R<C;R++)h(b[R],T,R,S);else h(b,T,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(x,y,_,S){if(u(x,y,_,S)===!0){const T=x.__offset,M=x.value;if(Array.isArray(M)){let b=0;for(let R=0;R<M.length;R++){const C=M[R],D=v(C,!0);d(C,x.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(M,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,x.__data)}}function d(x,y,_){typeof x=="number"||typeof x=="boolean"?y[_]=x:x.isMatrix3?(y[_]=x.elements[0],y[_+1]=x.elements[1],y[_+2]=x.elements[2],y[_+3]=0,y[_+4]=x.elements[3],y[_+5]=x.elements[4],y[_+6]=x.elements[5],y[_+7]=0,y[_+8]=x.elements[6],y[_+9]=x.elements[7],y[_+10]=x.elements[8],y[_+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-_),_):x.toArray(y,_)}function u(x,y,_,S){const T=x.value,M=y+"_"+_;if(Array.isArray(T)){S[M]===void 0&&(S[M]=[]);const b=S[M];let R=!1;for(let C=0;C<T.length;C++)f(T[C],b,C)===!0&&(R=!0);return R}return f(T,S,M)}function f(x,y,_){if(y[_]===void 0)return typeof x=="number"||typeof x=="boolean"?y[_]=x:ArrayBuffer.isView(x)?y[_]=x.slice():y[_]=x.clone(),!0;{const S=y[_];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return y[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function p(x){const y=x.uniforms;let _=0;const S=16;for(let M=0,b=y.length;M<b;M++){const R=Array.isArray(y[M])?y[M]:[y[M]];for(let C=0,D=R.length;C<D;C++){const P=R[C],F=Array.isArray(P.value)?P.value:[P.value],L=Array.isArray(y[M])||Array.isArray(P.value);let O=_;for(let z=0,J=F.length;z<J;z++){const U=F[z],V=v(U,L),q=_%S,re=q%V.boundary,Te=q+re;_+=re,Te!==0&&S-Te<V.storage&&(_+=S-Te),z===0&&(O=_),_+=V.storage}const G=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new G((_-O)/Float32Array.BYTES_PER_ELEMENT),P.__offset=O}}const T=_%S;return T>0&&(_+=S-T),x.__size=_,x.__cache={},this}function v(x,y){const _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):be("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(x){const y=x.target;y.removeEventListener("dispose",m),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function g(){for(const x in i)s.deleteBuffer(i[x]);i={},r={}}return{bind:o,update:a,dispose:g}}const KS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let vi=null;function jS(){return vi===null&&(vi=new Rn(KS,16,16,is,Kt),vi.name="DFG_LUT",vi.minFilter=Dt,vi.magFilter=Dt,vi.wrapS=Fn,vi.wrapT=Fn,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}class Om{constructor(e={}){const{canvas:t=Pp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Sn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const v=f,m=new Set([rc,sc,Oo]),g=new Set([Sn,Xn,Ar,ns,tc,nc]),x=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]};let S=null,T=null;const M=[],b=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let D=!1,P=null,F=null,L=null,O=null;this._outputColorSpace=Mn;let G=0,z=0,J=null,U=-1,V=null;const q=new Rt,re=new Rt;let Te=null;const Y=new $(0);let ae=0,de=t.width,Ie=t.height,le=1,De=null,mt=null;const He=new Rt(0,0,de,Ie),je=new Rt(0,0,de,Ie);let tt=!1;const se=new Fs,me=new zo;let fe=!1,Pe=!1;const _e=new Ge,Ze=new w,Fe=new Rt,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ot=!1;function ut(){return J===null?le:1}let k=n;function Nt(E,B){return t.getContext(E,B)}let et,St,ge,Et,ze,Xe,I,A,H,oe,ie,he,ve,K,ee,ue,N,te,j,ye,pe,xe,Ve;try{const E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ql}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),k===null){const B="webgl2";if(k=Nt(B,E),k===null)throw Nt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(E){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),ke("WebGLRenderer: "+E.message),E}function at(){et=new iM(k),et.init(),pe=new Um(k,et),St=new q1(k,et,e,pe),ge=new GS(k,et),St.reversedDepthBuffer&&u&&ge.buffers.depth.setReversed(!0),F=k.createFramebuffer(),L=k.createFramebuffer(),O=k.createFramebuffer(),Et=new oM(k),ze=new CS,Xe=new HS(k,et,ge,ze,St,pe,Et),I=new nM(C),A=new l_(k),xe=new W1(k,A),H=new sM(k,A,Et,xe),oe=new lM(k,H,A,xe,Et),te=new aM(k,St,Xe),ee=new Y1(ze),ie=new ES(C,I,et,St,xe,ee),he=new $S(C,ze),ve=new PS,K=new FS(et),N=new H1(C,I,ge,oe,p,l),ue=new VS(C,oe,St),Ve=new JS(k,Et,St,ge),j=new X1(k,et,Et),ye=new rM(k,et,Et),Et.programs=ie.programs,C.capabilities=St,C.extensions=et,C.properties=ze,C.renderLists=ve,C.shadowMap=ue,C.state=ge,C.info=Et}v!==Sn&&(R=new hM(v,t.width,t.height,a,i,r));const ce=new YS(C,k);this.xr=ce,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const E=et.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=et.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(E){E!==void 0&&(le=E,this.setSize(de,Ie,!1))},this.getSize=function(E){return E.set(de,Ie)},this.setSize=function(E,B,Z=!0){if(ce.isPresenting){be("WebGLRenderer: Can't change size while VR device is presenting.");return}de=E,Ie=B,t.width=Math.floor(E*le),t.height=Math.floor(B*le),Z===!0&&(t.style.width=E+"px",t.style.height=B+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(de*le,Ie*le).floor()},this.setDrawingBufferSize=function(E,B,Z){de=E,Ie=B,le=Z,t.width=Math.floor(E*Z),t.height=Math.floor(B*Z),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(v===Sn){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(q)},this.getViewport=function(E){return E.copy(He)},this.setViewport=function(E,B,Z,W){E.isVector4?He.set(E.x,E.y,E.z,E.w):He.set(E,B,Z,W),ge.viewport(q.copy(He).multiplyScalar(ut()).round())},this.getScissor=function(E){return E.copy(je)},this.setScissor=function(E,B,Z,W){E.isVector4?je.set(E.x,E.y,E.z,E.w):je.set(E,B,Z,W),ge.scissor(re.copy(je).multiplyScalar(ut()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(E){ge.setScissorTest(tt=E)},this.setOpaqueSort=function(E){De=E},this.setTransparentSort=function(E){mt=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,Z=!0){let W=0;if(E){let X=!1;if(J!==null){const Se=J.texture.format;X=m.has(Se)}if(X){const Se=J.texture.type,Le=g.has(Se),Me=N.getClearColor(),Re=N.getClearAlpha(),Oe=Me.r,Je=Me.g,dt=Me.b;Le?(x[0]=Oe,x[1]=Je,x[2]=dt,x[3]=Re,k.clearBufferuiv(k.COLOR,0,x)):(y[0]=Oe,y[1]=Je,y[2]=dt,y[3]=Re,k.clearBufferiv(k.COLOR,0,y))}else W|=k.COLOR_BUFFER_BIT}B&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),P=E},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),N.dispose(),ve.dispose(),K.dispose(),Xe.dispose(),ze.dispose(),I.dispose(),oe.dispose(),H.dispose(),xe.dispose(),Ve.dispose(),ie.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Xu),ce.removeEventListener("sessionend",qu),us.stop()};function We(E){E.preventDefault(),Eo("WebGLRenderer: Context Lost."),D=!0}function it(){Eo("WebGLRenderer: Context Restored."),D=!1;const E=Et.autoReset,B=ue.enabled,Z=ue.autoUpdate,W=ue.needsUpdate,X=ue.type;at(),Et.autoReset=E,ue.enabled=B,ue.autoUpdate=Z,ue.needsUpdate=W,ue.type=X}function Ee(E){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Tt(E){const B=E.target;B.removeEventListener("dispose",Tt),en(B)}function en(E){Zi(E),ze.remove(E)}function Zi(E){const B=ze.get(E).programs;B!==void 0&&(B.forEach(function(Z){ie.releaseProgram(Z)}),E.isShaderMaterial&&ie.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,Z,W,X,Se){B===null&&(B=nt);const Le=X.isMesh&&X.matrixWorld.determinantAffine()<0,Me=o0(E,B,Z,W,X);ge.setMaterial(W,Le);let Re=Z.index,Oe=1;if(W.wireframe===!0){if(Re=H.getWireframeAttribute(Z),Re===void 0)return;Oe=2}const Je=Z.drawRange,dt=Z.attributes.position;let Ne=Je.start*Oe,ft=(Je.start+Je.count)*Oe;Se!==null&&(Ne=Math.max(Ne,Se.start*Oe),ft=Math.min(ft,(Se.start+Se.count)*Oe)),Re!==null?(Ne=Math.max(Ne,0),ft=Math.min(ft,Re.count)):dt!=null&&(Ne=Math.max(Ne,0),ft=Math.min(ft,dt.count));const Xt=ft-Ne;if(Xt<0||Xt===1/0)return;xe.setup(X,W,Me,Z,Re);let It,Ct=j;if(Re!==null&&(It=A.get(Re),Ct=ye,Ct.setIndex(It)),X.isMesh)W.wireframe===!0?(ge.setLineWidth(W.wireframeLinewidth*ut()),Ct.setMode(k.LINES)):Ct.setMode(k.TRIANGLES);else if(X.isLine){let pn=W.linewidth;pn===void 0&&(pn=1),ge.setLineWidth(pn*ut()),X.isLineSegments?Ct.setMode(k.LINES):X.isLineLoop?Ct.setMode(k.LINE_LOOP):Ct.setMode(k.LINE_STRIP)}else X.isPoints?Ct.setMode(k.POINTS):X.isSprite&&Ct.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(et.get("WEBGL_multi_draw"))Ct.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const pn=X._multiDrawStarts,Ue=X._multiDrawCounts,Tn=X._multiDrawCount,bt=Re?A.get(Re).bytesPerElement:1,ds=ze.get(W).currentProgram.getUniforms();for(let mn=0;mn<Tn;mn++)ds.setValue(k,"_gl_DrawID",mn),Ct.render(pn[mn]/bt,Ue[mn])}else if(X.isInstancedMesh)Ct.renderInstances(Ne,Xt,X.count);else if(Z.isInstancedBufferGeometry){const pn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ue=Math.min(Z.instanceCount,pn);Ct.renderInstances(Ne,Xt,Ue)}else Ct.render(Ne,Xt)};function Wu(E,B,Z,W){P!==null&&E.isNodeMaterial&&P.setObject(W,E),fe===!0&&ee.setState(E,Z,!1),E.transparent===!0&&E.side===xt&&E.forceSinglePass===!1?(E.side=on,E.needsUpdate=!0,kr(E,B,W),E.side=hi,E.needsUpdate=!0,kr(E,B,W),E.side=xt):kr(E,B,W)}this.compile=function(E,B,Z=null){Z===null&&(Z=E),P!==null&&P.renderStart(E,B,Z),T=K.get(Z),T.init(B),b.push(T),Z.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),E!==Z&&E.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),T.setupLights(),P!==null&&P.updateLights(T.state.lightsArray),Pe=this.localClippingEnabled,fe=ee.init(this.clippingPlanes,Pe),fe===!0&&ee.setGlobalState(this.clippingPlanes,B),P!==null&&ue.render(T.state.shadowsArray,Z,B);const W=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const Se=X.material;if(Se)if(Array.isArray(Se))for(let Le=0;Le<Se.length;Le++){const Me=Se[Le];Wu(Me,Z,B,X),W.add(Me)}else Wu(Se,Z,B,X),W.add(Se)}),T=b.pop(),P!==null&&P.renderEnd(),W},this.compileAsync=function(E,B,Z=null){const W=this.compile(E,B,Z);return new Promise(X=>{function Se(){if(W.forEach(function(Le){const Re=ze.get(Le).currentProgram;(Re===void 0||Re.isReady())&&W.delete(Le)}),W.size===0){X(E);return}setTimeout(Se,10)}et.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Bc=null;function s0(E){Bc&&Bc(E)}function Xu(){us.stop()}function qu(){us.start()}const us=new Tm;us.setAnimationLoop(s0),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(E){Bc=E,ce.setAnimationLoop(E),E===null?us.stop():us.start()},ce.addEventListener("sessionstart",Xu),ce.addEventListener("sessionend",qu),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;P!==null&&P.renderStart(E,B);const Z=ce.enabled===!0&&ce.isPresenting===!0,W=R!==null&&(J===null||Z)&&R.begin(C,J);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(B),B=ce.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,B,J),T=K.get(E,b.length),T.init(B),T.state.textureUnits=Xe.getTextureUnits(),b.push(T),_e.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?me.setFromArrayCamera(B):se.setFromProjectionMatrix(_e,Gn,B.reversedDepth),Pe=this.localClippingEnabled,fe=ee.init(this.clippingPlanes,Pe),S=ve.get(E,M.length),S.init(),M.push(S),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){const Le=C.xr.getDepthSensingMesh();Le!==null&&kc(Le,B,-1/0,C.sortObjects)}kc(E,B,0,C.sortObjects),S.finish(),P!==null&&P.updateLights(T.state.lightsArray),C.sortObjects===!0&&S.sort(De,mt),ot=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,ot&&N.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),fe===!0&&ee.beginShadows();const X=T.state.shadowsArray;if(ue.render(X,E,B),fe===!0&&ee.endShadows(),(W&&R.hasRenderPass())===!1){const Le=S.opaque,Me=S.transmissive;if(T.setupLights(),B.isArrayCamera){const Re=B.cameras;if(Me.length>0)for(let Oe=0,Je=Re.length;Oe<Je;Oe++){const dt=Re[Oe];Zu(Le,Me,E,dt)}ot&&N.render(E);for(let Oe=0,Je=Re.length;Oe<Je;Oe++){const dt=Re[Oe];Yu(S,E,dt,dt.viewport)}}else Me.length>0&&Zu(Le,Me,E,B),ot&&N.render(E),Yu(S,E,B)}J!==null&&z===0&&(Xe.updateMultisampleRenderTarget(J),Xe.updateRenderTargetMipmap(J)),W&&R.end(C),E.isScene===!0&&E.onAfterRender(C,E,B),xe.resetDefaultState(),U=-1,V=null,b.pop(),b.length>0?(T=b[b.length-1],Xe.setTextureUnits(T.state.textureUnits),fe===!0&&ee.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,M.pop(),M.length>0?S=M[M.length-1]:S=null,P!==null&&P.renderEnd()};function kc(E,B,Z,W){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){const Le=B.isArrayCamera?me:se;if(!E.frustumCulled||E.intersectsFrustum(Le)){W&&Fe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(_e);const Me=oe.update(E),Re=E.material;Re.visible&&S.push(E,Me,Re,Z,Fe.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){const Le=B.isArrayCamera?me:se;if(!E.frustumCulled||E.intersectsFrustum(Le)){const Me=oe.update(E),Re=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Fe.copy(E.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Fe.copy(Me.boundingSphere.center)),Fe.applyMatrix4(E.matrixWorld).applyMatrix4(_e)),Array.isArray(Re)){const Oe=Me.groups;for(let Je=0,dt=Oe.length;Je<dt;Je++){const Ne=Oe[Je],ft=Re[Ne.materialIndex];ft&&ft.visible&&S.push(E,Me,ft,Z,Fe.z,Ne,B)}}else Re.visible&&S.push(E,Me,Re,Z,Fe.z,null,B)}}}const Se=E.children;for(let Le=0,Me=Se.length;Le<Me;Le++)kc(Se[Le],B,Z,W)}function Yu(E,B,Z,W){const{opaque:X,transmissive:Se,transparent:Le}=E;T.setupLightsView(Z),fe===!0&&ee.setGlobalState(C.clippingPlanes,Z),W&&ge.viewport(q.copy(W)),X.length>0&&Wo(X,B,Z),Se.length>0&&Wo(Se,B,Z),Le.length>0&&Wo(Le,B,Z),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Zu(E,B,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[W.id]===void 0){const Ne=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[W.id]=new Wt(1,1,{generateMipmaps:!0,type:Ne?Kt:Sn,minFilter:Zn,samples:Math.max(4,St.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}const Se=T.state.transmissionRenderTarget[W.id],Le=W.viewport||q;Se.setSize(Le.z*C.transmissionResolutionScale,Le.w*C.transmissionResolutionScale);const Me=C.getRenderTarget(),Re=C.getActiveCubeFace(),Oe=C.getActiveMipmapLevel();C.setRenderTarget(Se),C.getClearColor(Y),ae=C.getClearAlpha(),ae<1&&C.setClearColor(16777215,.5),C.clear(),ot&&N.render(Z);const Je=C.toneMapping;C.toneMapping=bi;const dt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),T.setupLightsView(W),fe===!0&&ee.setGlobalState(C.clippingPlanes,W),Wo(E,Z,W),Xe.updateMultisampleRenderTarget(Se),Xe.updateRenderTargetMipmap(Se),et.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let ft=0,Xt=B.length;ft<Xt;ft++){const It=B[ft],{object:Ct,geometry:pn,material:Ue,group:Tn}=It;if(Ue.side===xt&&Ct.layers.test(W.layers)){const bt=Ue.side;Ue.side=on,Ue.needsUpdate=!0,$u(Ct,Z,W,pn,Ue,Tn),Ue.side=bt,Ue.needsUpdate=!0,Ne=!0}}Ne===!0&&(Xe.updateMultisampleRenderTarget(Se),Xe.updateRenderTargetMipmap(Se))}C.setRenderTarget(Me,Re,Oe),C.setClearColor(Y,ae),dt!==void 0&&(W.viewport=dt),C.toneMapping=Je}function Wo(E,B,Z){const W=B.isScene===!0?B.overrideMaterial:null;for(let X=0,Se=E.length;X<Se;X++){const Le=E[X],{object:Me,geometry:Re,group:Oe}=Le;let Je=Le.material;Je.allowOverride===!0&&W!==null&&(Je=W),Me.layers.test(Z.layers)&&$u(Me,B,Z,Re,Je,Oe)}}function $u(E,B,Z,W,X,Se){P!==null&&X.isNodeMaterial&&P.setObject(E,X),E.onBeforeRender(C,B,Z,W,X,Se),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(C,B,Z,W,E,Se),X.transparent===!0&&X.side===xt&&X.forceSinglePass===!1?(X.side=on,X.needsUpdate=!0,C.renderBufferDirect(Z,B,W,X,E,Se),X.side=hi,X.needsUpdate=!0,C.renderBufferDirect(Z,B,W,X,E,Se),X.side=xt):C.renderBufferDirect(Z,B,W,X,E,Se),E.onAfterRender(C,B,Z,W,X,Se)}function Ju(E){let B=0;for(const Z of E)Z.texture!==null&&B++;return B}function kr(E,B,Z){B.isScene!==!0&&(B=nt);const W=ze.get(E),X=T.state.lights,Se=T.state.shadowsArray,Le=X.state.version,Me=ie.getParameters(E,X.state,Se,B,Z,T.state.lightProbeGridArray),Re=ie.getProgramCacheKey(Me);let Oe=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;const Je=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;W.envMap=I.get(E.envMap||W.environment,Je),W.envMapRotation=W.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Oe===void 0&&(E.addEventListener("dispose",Tt),Oe=new Map,W.programs=Oe,W.programVariants=new Map);let dt=Oe.get(Re);if(dt!==void 0){if(W.currentProgram===dt&&W.lightsStateVersion===Le)return ju(E,Me),dt}else Me.uniforms=ie.getUniforms(E),P!==null&&E.isNodeMaterial&&P.build(E,Z,Me),E.onBeforeCompile(Me,C),dt=ie.acquireProgram(Me,Re),Oe.set(Re,dt),W.uniforms=Me.uniforms;const Ne=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ne.clippingPlanes=ee.uniform),ju(E,Me),W.needsLights=l0(E),W.lightsStateVersion=Le,W.needsLights&&(Ne.ambientLightColor.value=X.state.ambient,Ne.lightProbe.value=X.state.probe,Ne.sunLights.value=X.state.sun,Ne.sunLightShadows.value=X.state.sunShadow,Ne.directionalLights.value=X.state.directional,Ne.directionalLightShadows.value=X.state.directionalShadow,Ne.spotLights.value=X.state.spot,Ne.spotLightShadows.value=X.state.spotShadow,Ne.rectAreaLights.value=X.state.rectArea,Ne.ltc_1.value=X.state.rectAreaLTC1,Ne.ltc_2.value=X.state.rectAreaLTC2,Ne.pointLights.value=X.state.point,Ne.pointLightShadows.value=X.state.pointShadow,Ne.hemisphereLights.value=X.state.hemi,Ne.sunShadowMatrix.value=X.state.sunShadowMatrix,Ne.sunShadowCascade.value=X.state.sunShadowCascade,Ne.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ne.spotLightMatrix.value=X.state.spotLightMatrix,Ne.spotLightMap.value=X.state.spotLightMap,Ne.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=Ju(T.state.lightProbeGridArray),W.currentProgram=dt,W.uniformsList=null,dt}function r0(E,B,Z,W,X){const Se=ze.get(E),Le=Se.currentProgram.id+","+W+","+X;let Me=Se.programVariants.get(Le);return Me===void 0?(Me=kr(E,B,Z),Se.programVariants.set(Le,Me)):(Se.currentProgram=Me,Se.uniformsList=null,Se.outputColorSpace=W,Se.toneMapping=X),Me}function Ku(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=Ya.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function ju(E,B){const Z=ze.get(E);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function o0(E,B,Z,W,X){B.isScene!==!0&&(B=nt),Xe.resetTextureUnits();const Se=B.fog,Le=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,Me=J===null?C.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:lt.workingColorSpace,Re=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Oe=I.get(W.envMap||Le,Re),Je=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,dt=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ne=!!Z.morphAttributes.position,ft=!!Z.morphAttributes.normal,Xt=!!Z.morphAttributes.color;let It=bi;W.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(It=C.toneMapping);const Ct=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,pn=Ct!==void 0?Ct.length:0,Ue=ze.get(W),Tn=T.state.lights;if(fe===!0&&(Pe===!0||E!==V)){const Ut=E===V&&W.id===U;ee.setState(W,E,Ut)}let bt=!1,ds=!1;W.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==Tn.state.version||X.isBatchedMesh&&Ue.batching===!1||!X.isBatchedMesh&&Ue.batching===!0||X.isBatchedMesh&&Ue.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ue.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ue.instancing===!1||!X.isInstancedMesh&&Ue.instancing===!0||X.isSkinnedMesh&&Ue.skinning===!1||!X.isSkinnedMesh&&Ue.skinning===!0||X.isInstancedMesh&&Ue.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ue.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ue.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ue.instancingMorph===!1&&X.morphTexture!==null||Ue.envMap!==Oe||W.fog===!0&&Ue.fog!==Se||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ee.numPlanes||Ue.numIntersection!==ee.numIntersection)||Ue.vertexAlphas!==Je||Ue.vertexTangents!==dt||Ue.morphTargets!==Ne||Ue.morphNormals!==ft||Ue.morphColors!==Xt||Ue.morphTargetsCount!==pn||Ue.numLightProbeGrids!==Ju(T.state.lightProbeGridArray)?bt=!0:(Ue.outputColorSpace!==Me||Ue.toneMapping!==It)&&(ds=!0):(bt=!0,Ue.__version=W.version);let mn=Ue.currentProgram;(bt===!0||ds===!0)&&(mn=ds===!0?r0(W,B,X,Me,It):kr(W,B,X),P&&W.isNodeMaterial&&P.onUpdateProgram(W,mn,Ue));let Xo=!1,$i=!1,fs=!1;const gt=mn.getUniforms(),cn=Ue.uniforms;if(ge.useProgram(mn.program)&&(Xo=!0,$i=!0,fs=!0),W.id!==U&&(U=W.id,$i=!0),Xo||V!==E){ge.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),gt.setValue(k,"projectionMatrix",E.projectionMatrix),gt.setValue(k,"viewMatrix",E.matrixWorldInverse);const tn=gt.map.cameraPosition;tn!==void 0&&tn.setValue(k,Ze.setFromMatrixPosition(E.matrixWorld)),St.logarithmicDepthBuffer&&gt.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&gt.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),V!==E&&(V=E,$i=!0,fs=!0)}if(Ue.needsLights&&(Tn.state.sunShadowMap.length>0&&gt.setValue(k,"sunShadowMap",Tn.state.sunShadowMap,Xe),Tn.state.directionalShadowMap.length>0&&gt.setValue(k,"directionalShadowMap",Tn.state.directionalShadowMap,Xe),Tn.state.spotShadowMap.length>0&&gt.setValue(k,"spotShadowMap",Tn.state.spotShadowMap,Xe),Tn.state.pointShadowMap.length>0&&gt.setValue(k,"pointShadowMap",Tn.state.pointShadowMap,Xe)),X.isSkinnedMesh){gt.setOptional(k,X,"bindMatrix"),gt.setOptional(k,X,"bindMatrixInverse");const Ut=X.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),gt.setValue(k,"boneTexture",Ut.boneTexture,Xe))}X.isBatchedMesh&&(gt.setOptional(k,X,"batchingTexture"),gt.setValue(k,"batchingTexture",X._matricesTexture,Xe),gt.setOptional(k,X,"batchingIdTexture"),gt.setValue(k,"batchingIdTexture",X._indirectTexture,Xe),gt.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&gt.setValue(k,"batchingColorTexture",X._colorsTexture,Xe));const jn=Z.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&te.update(X,Z,mn),($i||Ue.receiveShadow!==X.receiveShadow)&&(Ue.receiveShadow=X.receiveShadow,gt.setValue(k,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(cn.envMapIntensity.value=B.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=jS()),$i){if(gt.setValue(k,"toneMappingExposure",C.toneMappingExposure),Ue.needsLights&&a0(cn,fs),Se&&W.fog===!0&&he.refreshFogUniforms(cn,Se),he.refreshMaterialUniforms(cn,W,le,Ie,T.state.transmissionRenderTarget[E.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){const Ut=_;let tn=0;for(const Pi of T.state.lightProbeGridArray)Pi.texture!==null&&(Ut.textures[tn]=Pi.texture,Ut.min[tn]=Pi.boundingBox.min,Ut.max[tn]=Pi.boundingBox.max,Ut.resolution[tn]=Pi.resolution,tn++);for(const Pi in Ut)Ut[Pi].length=tn;cn.probesSH.value=Ut.textures,cn.probesMin.value=Ut.min,cn.probesMax.value=Ut.max,cn.probesResolution.value=Ut.resolution}Ya.upload(k,Ku(Ue),cn,Xe)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ya.upload(k,Ku(Ue),cn,Xe),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&gt.setValue(k,"center",X.center),gt.setValue(k,"modelViewMatrix",X.modelViewMatrix),gt.setValue(k,"normalMatrix",X.normalMatrix),gt.setValue(k,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){const Ut=W.uniformsGroups;for(let tn=0,Pi=Ut.length;tn<Pi;tn++){const ed=Ut[tn];Ve.update(ed,mn),Ve.bind(ed,mn)}}return mn}function a0(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function l0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(E,B,Z){const W=ze.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ze.get(E.texture).__webglTexture=B,ze.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){const Z=ze.get(E);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,Z=0){J=E,G=B,z=Z;let W=null,X=!1,Se=!1;if(E){const Me=ze.get(E);if(Me.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(k.FRAMEBUFFER,Me.__webglFramebuffer),q.copy(E.viewport),re.copy(E.scissor),Te=E.scissorTest,ge.viewport(q),ge.scissor(re),ge.setScissorTest(Te),U=-1;return}else if(Me.__webglFramebuffer===void 0)Xe.setupRenderTarget(E);else if(Me.__hasExternalTextures)Xe.rebindTextures(E,ze.get(E.texture).__webglTexture,ze.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Je=E.depthTexture;if(Me.__boundDepthTexture!==Je){if(Je!==null&&ze.has(Je)&&(E.width!==Je.image.width||E.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(E)}}const Re=E.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(Se=!0);const Oe=ze.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Oe[B])?W=Oe[B][Z]:W=Oe[B],X=!0):E.samples>0&&Xe.useMultisampledRTT(E)===!1?W=ze.get(E).__webglMultisampledFramebuffer:Array.isArray(Oe)?W=Oe[Z]:W=Oe,q.copy(E.viewport),re.copy(E.scissor),Te=E.scissorTest}else q.copy(He).multiplyScalar(le).floor(),re.copy(je).multiplyScalar(le).floor(),Te=tt;if(Z!==0&&(W=F),ge.bindFramebuffer(k.FRAMEBUFFER,W)&&ge.drawBuffers(E,W),ge.viewport(q),ge.scissor(re),ge.setScissorTest(Te),X){const Me=ze.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,Me.__webglTexture,Z)}else if(Se){const Me=B;for(let Re=0;Re<E.textures.length;Re++){const Oe=ze.get(E.textures[Re]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Re,Oe.__webglTexture,Z,Me)}}else if(E!==null&&Z!==0){const Me=ze.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Me.__webglTexture,Z)}U=-1};function Qu(E){const B=ze.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=St.textureFormatReadable(E.format),B.__typeReadable=St.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,Z,W,X,Se,Le,Me=0){if(!(E&&E.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Le!==void 0&&(Re=Re[Le],Array.isArray(Re)&&(Re=Re[0])),Re){ge.bindFramebuffer(k.FRAMEBUFFER,Re);try{const Oe=E.textures[Me],Je=Oe.format,dt=Oe.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Me);const Ne=Qu(Oe);if(Ne.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-W&&Z>=0&&Z<=E.height-X&&k.readPixels(B,Z,W,X,pe.convert(Je),pe.convert(dt),Se)}finally{const Oe=J!==null?ze.get(J).__webglFramebuffer:null;ge.bindFramebuffer(k.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(E,B,Z,W,X,Se,Le,Me=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Le!==void 0&&(Re=Re[Le],Array.isArray(Re)&&(Re=Re[0])),Re)if(B>=0&&B<=E.width-W&&Z>=0&&Z<=E.height-X){ge.bindFramebuffer(k.FRAMEBUFFER,Re);const Oe=E.textures[Me],Je=Oe.format,dt=Oe.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Me);const Ne=Qu(Oe);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ft=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ft),k.bufferData(k.PIXEL_PACK_BUFFER,Se.byteLength,k.STREAM_READ),k.readPixels(B,Z,W,X,pe.convert(Je),pe.convert(dt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);const Xt=J!==null?ze.get(J).__webglFramebuffer:null;ge.bindFramebuffer(k.FRAMEBUFFER,Xt);const It=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await rg(k,It,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ft),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Se),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ft),k.deleteSync(It),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,Z=0){const W=Math.pow(2,-Z),X=Math.floor(E.image.width*W),Se=Math.floor(E.image.height*W),Le=B!==null?B.x:0,Me=B!==null?B.y:0;Xe.setTexture2D(E,0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,Le,Me,X,Se),ge.unbindTexture()},this.copyTextureToTexture=function(E,B,Z=null,W=null,X=0,Se=0){let Le,Me,Re,Oe,Je,dt,Ne,ft,Xt;const It=E.isCompressedTexture?E.mipmaps[Se]:E.image;if(Z!==null)Le=Z.max.x-Z.min.x,Me=Z.max.y-Z.min.y,Re=Z.isBox3?Z.max.z-Z.min.z:1,Oe=Z.min.x,Je=Z.min.y,dt=Z.isBox3?Z.min.z:0;else{const gt=Math.pow(2,-X);Le=Math.floor(It.width*gt),Me=Math.floor(It.height*gt),E.isDataArrayTexture?Re=It.depth:E.isData3DTexture?Re=Math.floor(It.depth*gt):Re=1,Oe=0,Je=0,dt=0}W!==null?(Ne=W.x,ft=W.y,Xt=W.z):(Ne=0,ft=0,Xt=0);const Ct=pe.convert(B.format),pn=pe.convert(B.type);let Ue;B.isData3DTexture?(Xe.setTexture3D(B,0),Ue=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Xe.setTexture2DArray(B,0),Ue=k.TEXTURE_2D_ARRAY):(Xe.setTexture2D(B,0),Ue=k.TEXTURE_2D),ge.activeTexture(k.TEXTURE0),ge.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),ge.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ge.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);const Tn=ge.getParameter(k.UNPACK_ROW_LENGTH),bt=ge.getParameter(k.UNPACK_IMAGE_HEIGHT),ds=ge.getParameter(k.UNPACK_SKIP_PIXELS),mn=ge.getParameter(k.UNPACK_SKIP_ROWS),Xo=ge.getParameter(k.UNPACK_SKIP_IMAGES);ge.pixelStorei(k.UNPACK_ROW_LENGTH,It.width),ge.pixelStorei(k.UNPACK_IMAGE_HEIGHT,It.height),ge.pixelStorei(k.UNPACK_SKIP_PIXELS,Oe),ge.pixelStorei(k.UNPACK_SKIP_ROWS,Je),ge.pixelStorei(k.UNPACK_SKIP_IMAGES,dt);const $i=E.isDataArrayTexture||E.isData3DTexture,fs=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){const gt=ze.get(E),cn=ze.get(B),jn=ze.get(gt.__renderTarget),Ut=ze.get(cn.__renderTarget);ge.bindFramebuffer(k.READ_FRAMEBUFFER,jn.__webglFramebuffer),ge.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let tn=0;tn<Re;tn++)$i&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ze.get(E).__webglTexture,X,dt+tn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ze.get(B).__webglTexture,Se,Xt+tn)),k.blitFramebuffer(Oe,Je,Oe+Le,Je+Me,Ne,ft,Ne+Le,ft+Me,k.DEPTH_BUFFER_BIT,k.NEAREST);ge.bindFramebuffer(k.READ_FRAMEBUFFER,null),ge.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||ze.has(E)){const gt=ze.get(E),cn=ze.get(B);ge.bindFramebuffer(k.READ_FRAMEBUFFER,L),ge.bindFramebuffer(k.DRAW_FRAMEBUFFER,O);for(let jn=0;jn<Re;jn++)$i?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,gt.__webglTexture,X,dt+jn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,gt.__webglTexture,X),fs?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,cn.__webglTexture,Se,Xt+jn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,cn.__webglTexture,Se),X!==0?k.blitFramebuffer(Oe,Je,Oe+Le,Je+Me,Ne,ft,Ne+Le,ft+Me,k.COLOR_BUFFER_BIT,k.NEAREST):fs?k.copyTexSubImage3D(Ue,Se,Ne,ft,Xt+jn,Oe,Je,Le,Me):k.copyTexSubImage2D(Ue,Se,Ne,ft,Oe,Je,Le,Me);ge.bindFramebuffer(k.READ_FRAMEBUFFER,null),ge.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else fs?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(Ue,Se,Ne,ft,Xt,Le,Me,Re,Ct,pn,It.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(Ue,Se,Ne,ft,Xt,Le,Me,Re,Ct,It.data):k.texSubImage3D(Ue,Se,Ne,ft,Xt,Le,Me,Re,Ct,pn,It):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Se,Ne,ft,Le,Me,Ct,pn,It.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Se,Ne,ft,It.width,It.height,Ct,It.data):k.texSubImage2D(k.TEXTURE_2D,Se,Ne,ft,Le,Me,Ct,pn,It);ge.pixelStorei(k.UNPACK_ROW_LENGTH,Tn),ge.pixelStorei(k.UNPACK_IMAGE_HEIGHT,bt),ge.pixelStorei(k.UNPACK_SKIP_PIXELS,ds),ge.pixelStorei(k.UNPACK_SKIP_ROWS,mn),ge.pixelStorei(k.UNPACK_SKIP_IMAGES,Xo),Se===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&k.generateMipmap(Ue),ge.unbindTexture()},this.initRenderTarget=function(E){ze.get(E).__webglFramebuffer===void 0&&Xe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Xe.setTextureCube(E,0):E.isData3DTexture?Xe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Xe.setTexture2DArray(E,0):Xe.setTexture2D(E,0),ge.unbindTexture()},this.resetState=function(){G=0,z=0,J=null,ge.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}}const QS=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:Fo,AddEquation:ri,AddOperation:gp,AdditiveAnimationBlendMode:nu,AdditiveBlending:$t,AgXToneMapping:Kl,AlphaFormat:eu,AlwaysCompare:ru,AlwaysDepth:Qa,AlwaysStencilFunc:bp,AmbientLight:Pu,AnimationAction:ym,AnimationClip:Do,AnimationLoader:Qv,AnimationMixer:Rx,AnimationObjectGroup:Ex,AnimationUtils:Yv,ArcCurve:Wp,ArrayCamera:vm,ArrowHelper:Qx,AttachedBindMode:Ih,Audio:xm,AudioAnalyser:vx,AudioContext:Du,AudioListener:px,AudioLoader:hx,AxesHelper:e_,BackSide:on,BasicDepthPacking:Mp,BasicShadowMap:d0,BatchedMesh:kp,BezierInterpolant:lm,Bone:du,BooleanKeyframeTrack:Hs,Box2:bm,Box3:wn,Box3Helper:Kx,BoxGeometry:ci,BoxHelper:Jx,BufferAttribute:Ye,BufferGeometry:we,BufferGeometryLoader:gm,ByteType:Jh,Cache:Mi,Camera:Pc,CameraHelper:$x,CanvasTexture:dv,CapsuleGeometry:_c,CatmullRomCurve3:Vs,CineonToneMapping:$l,CircleGeometry:ks,ClampToEdgeWrapping:Fn,Clock:Ux,Color:$,ColorKeyframeTrack:Au,ColorManagement:lt,Compatibility:Q0,CompressedArrayTexture:hv,CompressedCubeTexture:uv,CompressedTexture:xc,CompressedTextureLoader:ex,ConeGeometry:Wn,ConstantAlphaFactor:fp,ConstantColorFactor:up,Controls:n_,CubeCamera:kl,CubeDepthTexture:fu,CubeReflectionMapping:Hi,CubeRefractionMapping:Ds,CubeTexture:Bo,CubeTextureLoader:tx,CubicBezierCurve:gu,CubicBezierCurve3:Xp,CubicInterpolant:om,CullFaceBack:Ch,CullFaceFront:Qf,CullFaceFrontBack:u0,CullFaceNone:jf,Curve:fi,CurvePath:Mu,CustomBlending:qh,CustomToneMapping:Jl,CylinderGeometry:Jn,Cylindrical:Fx,Data3DTexture:hc,DataArrayTexture:cc,DataTexture:Rn,DataTextureLoader:nx,DataUtils:Fg,DecrementStencilOp:I0,DecrementWrapStencilOp:L0,DefaultLoadingManager:um,DepthFormat:Ai,DepthStencilFormat:xi,DepthTexture:Xi,DetachedBindMode:vp,DirectionalLight:Mr,DirectionalLightHelper:Zx,DiscreteInterpolant:am,DodecahedronGeometry:yc,DoubleSide:xt,DstAlphaFactor:Ja,DstColorFactor:Ka,DynamicCopyUsage:Y0,DynamicDrawUsage:ou,DynamicReadUsage:W0,EdgesGeometry:Hp,EllipseCurve:Mc,EqualCompare:Ap,EqualDepth:tl,EqualStencilFunc:O0,EquirectangularReflectionMapping:io,EquirectangularRefractionMapping:so,Euler:ui,EventDispatcher:di,ExternalTexture:pu,ExtrudeGeometry:qi,FileLoader:Yi,Float16BufferAttribute:Hg,Float32BufferAttribute:ne,FloatType:Cn,Fog:fc,FogExp2:dc,FramebufferTexture:cv,FrontSide:hi,Frustum:Fs,FrustumArray:zo,GLBufferAttribute:Nx,GLSL1:$0,GLSL3:Lh,GreaterCompare:Ep,GreaterDepth:il,GreaterEqualCompare:su,GreaterEqualDepth:nl,GreaterEqualStencilFunc:V0,GreaterStencilFunc:B0,GridHelper:qx,Group:ct,HTMLTexture:fv,HalfFloatType:Kt,HemisphereLight:Ru,HemisphereLightHelper:Xx,IcosahedronGeometry:Fr,ImageBitmapLoader:cx,ImageLoader:Lo,ImageUtils:Np,IncrementStencilOp:P0,IncrementWrapStencilOp:D0,InstancedBufferAttribute:Cr,InstancedBufferGeometry:mm,InstancedInterleavedBuffer:Lx,InstancedMesh:Us,Int16BufferAttribute:Vg,Int32BufferAttribute:Gg,Int8BufferAttribute:zg,IntType:ec,InterleavedBuffer:mc,InterleavedBufferAttribute:Ns,Interpolant:zr,InterpolateBezier:Dh,InterpolateDiscrete:So,InterpolateLinear:Ul,InterpolateSmooth:Wa,InterpolationSamplingMode:j0,InterpolationSamplingType:K0,InvertStencilOp:N0,KeepStencilOp:Xa,KeyframeTrack:Kn,LOD:zp,LatheGeometry:Sc,Layers:uc,LessCompare:Tp,LessDepth:el,LessEqualCompare:iu,LessEqualDepth:Tr,LessEqualStencilFunc:z0,LessStencilFunc:F0,Light:cs,LightProbe:pm,LightShadow:Rc,Line:rs,Line3:kx,LineBasicMaterial:In,LineCurve:vu,LineCurve3:zl,LineDashedMaterial:im,LineLoop:Vp,LineSegments:Ci,LinearFilter:Dt,LinearInterpolant:Tu,LinearMipMapLinearFilter:v0,LinearMipMapNearestFilter:g0,LinearMipmapLinearFilter:Zn,LinearMipmapNearestFilter:ro,LinearSRGBColorSpace:wo,LinearToneMapping:Yl,LinearTransfer:To,Loader:Bn,LoaderUtils:zh,LoadingManager:Cu,LoopOnce:xp,LoopPingPong:yp,LoopRepeat:_p,MOUSE:c0,Material:fn,MaterialBlending:f0,MaterialLoader:Ic,MathUtils:Lp,Matrix2:Ox,Matrix3:Ke,Matrix4:Ge,MaxEquation:sp,Mesh:Ce,MeshBasicMaterial:On,MeshDepthMaterial:bu,MeshDistanceMaterial:wu,MeshLambertMaterial:tm,MeshMatcapMaterial:nm,MeshNormalMaterial:Su,MeshPhongMaterial:Qp,MeshPhysicalMaterial:Gs,MeshStandardMaterial:$e,MeshToonMaterial:em,MinEquation:ip,MirroredRepeatWrapping:_o,MixOperation:mp,MultiplyBlending:Ph,MultiplyOperation:Uo,NearestFilter:Ot,NearestMipMapLinearFilter:m0,NearestMipMapNearestFilter:p0,NearestMipmapLinearFilter:xr,NearestMipmapNearestFilter:$h,NeutralToneMapping:jl,NeverCompare:wp,NeverDepth:ja,NeverStencilFunc:U0,NoBlending:yn,NoColorSpace:zi,NoNormalPacking:T0,NoToneMapping:bi,NormalAnimationBlendMode:oc,NormalBlending:li,NormalGAPacking:E0,NormalRGPacking:A0,NotEqualCompare:Cp,NotEqualDepth:sl,NotEqualStencilFunc:k0,NumberKeyframeTrack:Ec,Object3D:_t,ObjectLoader:ax,ObjectSpaceNormalMap:Sp,OctahedronGeometry:ko,OneFactor:rp,OneMinusConstantAlphaFactor:pp,OneMinusConstantColorFactor:dp,OneMinusDstAlphaFactor:lp,OneMinusDstColorFactor:cp,OneMinusSrcAlphaFactor:Zh,OneMinusSrcColorFactor:ap,OrthographicCamera:Vo,PCFShadowMap:br,PCFSoftShadowMap:ep,PMREMGenerator:Ir,Path:Co,PerspectiveCamera:hn,Plane:Oi,PlaneGeometry:pi,PlaneHelper:jx,PointLight:qn,PointLightHelper:Hx,Points:Gi,PointsMaterial:vc,PolarGridHelper:Yx,PolyhedronGeometry:ls,PositionalAudio:gx,PropertyBinding:vt,PropertyMixer:_m,QuadraticBezierCurve:xu,QuadraticBezierCurve3:_u,Quaternion:Vt,QuaternionKeyframeTrack:Cc,QuaternionLinearInterpolant:hm,R11_EAC_Format:dl,RED_GREEN_RGTC2_Format:Mo,RED_RGTC1_Format:Dl,REVISION:ql,RG11_EAC_Format:yo,RGBADepthPacking:S0,RGBAFormat:bn,RGBAIntegerFormat:rc,RGBA_ASTC_10x10_Format:Al,RGBA_ASTC_10x5_Format:bl,RGBA_ASTC_10x6_Format:wl,RGBA_ASTC_10x8_Format:Tl,RGBA_ASTC_12x10_Format:El,RGBA_ASTC_12x12_Format:Cl,RGBA_ASTC_4x4_Format:ml,RGBA_ASTC_5x4_Format:gl,RGBA_ASTC_5x5_Format:vl,RGBA_ASTC_6x5_Format:xl,RGBA_ASTC_6x6_Format:_l,RGBA_ASTC_8x5_Format:yl,RGBA_ASTC_8x6_Format:Ml,RGBA_ASTC_8x8_Format:Sl,RGBA_BPTC_Format:Rl,RGBA_ETC2_EAC_Format:ul,RGBA_PVRTC_2BPPV1_Format:ll,RGBA_PVRTC_4BPPV1_Format:al,RGBA_S3TC_DXT1_Format:ao,RGBA_S3TC_DXT3_Format:lo,RGBA_S3TC_DXT5_Format:co,RGBDepthPacking:b0,RGBFormat:tu,RGBIntegerFormat:x0,RGB_BPTC_SIGNED_Format:Pl,RGB_BPTC_UNSIGNED_Format:Il,RGB_ETC1_Format:cl,RGB_ETC2_Format:hl,RGB_PVRTC_2BPPV1_Format:ol,RGB_PVRTC_4BPPV1_Format:rl,RGB_S3TC_DXT1_Format:oo,RGDepthPacking:w0,RGFormat:is,RGIntegerFormat:sc,RawShaderMaterial:Ac,Ray:Ur,Raycaster:Mm,RectAreaLight:fm,RedFormat:ic,RedIntegerFormat:Oo,ReinhardToneMapping:Zl,RenderObjectRefreshType:eg,RenderTarget:lu,RenderTarget3D:Px,RepeatWrapping:Ti,ReplaceStencilOp:R0,ReverseSubtractEquation:np,RingGeometry:Or,SIGNED_R11_EAC_Format:fl,SIGNED_RED_GREEN_RGTC2_Format:Nl,SIGNED_RED_RGTC1_Format:Ll,SIGNED_RG11_EAC_Format:pl,SRGBColorSpace:Mn,SRGBTransfer:wt,Scene:pc,ShaderChunk:st,ShaderLib:si,ShaderMaterial:ht,ShadowMaterial:Kp,Shape:Ei,ShapeGeometry:bc,ShapePath:t_,ShapeUtils:ai,ShortType:Kh,Skeleton:gc,SkeletonHelper:Gx,SkinnedMesh:Bp,Source:wg,Sphere:dn,SphereGeometry:Yt,Spherical:Sm,SphericalHarmonics3:Iu,SplineCurve:yu,SpotLight:dm,SpotLightHelper:Vx,Sprite:Op,SpriteMaterial:uu,SrcAlphaFactor:Yh,SrcAlphaSaturateFactor:hp,SrcColorFactor:op,StaticCopyUsage:q0,StaticDrawUsage:ac,StaticReadUsage:H0,StereoCamera:ux,StreamCopyUsage:Z0,StreamDrawUsage:G0,StreamReadUsage:X0,StringKeyframeTrack:Ws,SubtractEquation:tp,SubtractiveBlending:Rh,TOUCH:h0,TangentSpaceNormalMap:Wi,TetrahedronGeometry:wc,Texture:zt,TextureLoader:ix,TextureSource:_i,TextureUtils:a_,Timer:Lu,TimestampQuery:J0,TorusGeometry:Ri,TorusKnotGeometry:Tc,Triangle:Un,TriangleFanDrawMode:M0,TriangleStripDrawMode:y0,TrianglesDrawMode:_0,TubeGeometry:yi,UVMapping:Ql,Uint16BufferAttribute:cu,Uint32BufferAttribute:hu,Uint8BufferAttribute:Bg,Uint8ClampedBufferAttribute:kg,Uniform:Fu,UniformsGroup:Dx,UniformsLib:Ae,UniformsUtils:oi,UnsignedByteType:Sn,UnsignedInt101111Type:Qh,UnsignedInt248Type:ns,UnsignedInt5999Type:jh,UnsignedIntType:Xn,UnsignedShort4444Type:tc,UnsignedShort5551Type:nc,UnsignedShortType:Ar,VSMShadowMap:gr,Vector2:Q,Vector3:w,Vector4:Rt,VectorKeyframeTrack:Eu,VideoFrameTexture:lv,VideoTexture:Gp,WebGL3DRenderTarget:Eg,WebGLArrayRenderTarget:Ag,WebGLCoordinateSystem:Gn,WebGLCubeRenderTarget:Dc,WebGLRenderTarget:Wt,WebGLRenderer:Om,WebGLUtils:Um,WebGPUCoordinateSystem:Ls,WebXRController:qa,WireframeGeometry:Jp,WrapAroundEnding:bo,ZeroCurvatureEnding:Ts,ZeroFactor:vr,ZeroSlopeEnding:As,ZeroStencilOp:C0,createCanvasElement:Pp,error:ke,getConsoleFunction:sg,log:Eo,setConsoleFunction:ig,warn:be,warnOnce:ki},Symbol.toStringTag,{value:"Module"})),Be=Object.freeze({size:12,half:6,top:3,bottom:-9,waterY:2.15,waterBottom:-3.3}),kt={value:0},Of={value:new Q(1,1)},zf={value:1},Bf=new w(-.42,.82,.38).normalize();new $("#062d52"),new $("#087f9d"),new $("#36d9cf"),new $("#e8ffff"),new $("#e7d3a5"),new $("#9b8664"),new $("#ff5a16"),new $("#fff0ad");function yt(s){let e=s>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const Pt=(s,e=0,t=1)=>Math.max(e,Math.min(t,s)),rt=(s,e,t)=>s+(e-s)*t,pt=(s,e,t)=>{const n=Pt((t-s)/(e-s));return n*n*(3-2*n)},zm=s=>s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2;function Si(s,e){const t=Math.sin(s*127.1+e*311.7)*43758.5453123;return t-Math.floor(t)}function Ps(s,e){const t=Math.floor(s),n=Math.floor(e),i=s-t,r=e-n,o=i*i*(3-2*i),a=r*r*(3-2*r);return rt(rt(Si(t,n),Si(t+1,n),o),rt(Si(t,n+1),Si(t+1,n+1),o),a)}function At(s,e){let t=0,n=.5;for(let i=0;i<4;i++)t+=n*Ps(s,e),s=s*2.03+17.1,e=e*2.01-9.2,n*=.5;return t}function Dr(s){const e=pt(0,6,Math.abs(s));return s<0?rt(5,1.2,e):rt(5,2.6,e)}function Uc(s,e){return pt(Dr(s)-.12,Dr(s)+.12,e)}function zs(s,e){const t=Dr(s),n=Math.sin(s*18+e*3)*.01+Math.sin(s*31-e*5)*.005+(At(s*4,e*4)-.5)*.012;if(e>=t){const o=Math.max(.5,6-t),a=Pt((e-t)/o),l=(At(s*.45+3.1,e*.45-1.7)-.5)*.16*a;return Be.waterY-.06+.56*pt(0,1,a)+n+l}const i=eb(s,e),r=pt(t-1.6,t,e);return rt(i,Be.waterY-.06,r)+n*(.4+.6*r)}function os(s,e){return zs(s,e)}function eb(s,e){const t=s>0,n=(Math.sin(s*1.7+e*.8)+Math.sin(s*3.1-e*1.3))*.012,i=Pt((e+6)/12)+(t?.012:-.008)+n,r=t?-3.3:-3.38,o=t?-1.45:-1.7,a=t?.3:.05,l=t?1.52:1.38,c=2.7;let h;i<.3?h=r:i<.45?h=rt(r,o,pt(.3,.4,i)):i<.62?h=rt(o,a,pt(.45,.57,i)):i<.85?h=rt(a,l,pt(.62,.76,i)):h=rt(l,c,pt(.85,.98,i));const d=pt(.3,.4,i)*(1-pt(.45,.57,i))+pt(.45,.57,i)*(1-pt(.62,.76,i)),u=(At(s*3.1,e*3.1)-.5)*.13+(At(s*7.5,e*7.5)-.5)*.05;return h+u*(.35+d*.65)}function pr(s,e){return zs(s,e)}function Mt(s,e){return zs(s,e)}function hs(s,e=!0,t=!0){s.traverse(n=>{n instanceof Ce&&(n.castShadow=e,n.receiveShadow=t)})}function Bs(s,e,t,n,i=6){const r=new w().subVectors(e,s),o=r.length(),a=new Jn(n,t,o,i,1,!1),l=new w().addVectors(s,e).multiplyScalar(.5),c=new Vt().setFromUnitVectors(new w(0,1,0),r.normalize());return a.applyQuaternion(c),a.translate(l.x,l.y,l.z),a}function Zt(s,e){const t=e instanceof $?e:new $(e),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)t.toArray(i,r*3);return s.setAttribute("color",new Ye(i,3)),s}const dr=[{t:0,p:[8,15,29],q:[0,-4,0]},{t:2.5,p:[8.45,14.58,32.2],q:[0,-3.1,1]},{t:3.6,p:[4.55,7.84,28.65],q:[0,-2.3,2]},{t:6,p:[0,2.6,26],q:[0,-1.4,-1]},{t:8,p:[0,2.4,27.5],q:[0,-1.5,-1.5]},{t:10.5,p:[-1.5,1,9],q:[-3.5,0,-2.5]},{t:12.5,p:[.5,.3,5],q:[2.5,-.5,-2.5]},{t:14.5,p:[-1,-1.2,2.5],q:[-3.5,-2.2,-1]},{t:16,p:[-1.5,-2.2,1],q:[-3,-2.6,-.5]},{t:17.5,p:[0,-3.5,3.5],q:[0,-5.5,-3]},{t:19,p:[0,-4,6.5],q:[0,-6.5,-4]},{t:21,p:[0,-.5,18],q:[0,-3,-2]},{t:24,p:[0,2.5,28.5],q:[0,-1.5,-1.5]}];function tb(s,e,t,n,i){const r=i*i,o=r*i;return .5*(2*e+(-s+t)*i+(2*s-5*e+4*t-n)*r+(-s+3*e-3*t+n)*o)}class nb{constructor(e){this.camera=e}camera;yaw=0;pitch=0;zoom=1;basePosition=new w;baseTarget=new w;offset=new w;spherical=new Sm;aspect=1;portrait=!1;handOver=null;fullPosition=new w;fullTarget=new w;takeOver(e){this.handOver===null&&(this.handOver=e)}exitDelay(){return this.camera.position.distanceTo(this.baseTarget)<18*this.zoom?1.1:0}resize(e,t){this.aspect=e/t,this.portrait=this.aspect<.82,this.camera.aspect=this.aspect,this.camera.fov=this.portrait?46:38,this.camera.updateProjectionMatrix()}rotate(e,t){this.yaw-=e*.0042,this.pitch=Pt(this.pitch-t*.0035,-.85,.85)}zoomBy(e){this.zoom=Pt(this.zoom*e,.42,2.8)}reset(){this.yaw=this.pitch=0,this.zoom=1,this.handOver=null}pose(e,t){const n=dr.length;let i=0;for(;i<n-2&&e>dr[i+1].t;)i++;const r=dr[i],o=dr[i+1],a=Pt((e-r.t)/(o.t-r.t)),l=dr[Math.max(0,i-1)],c=dr[Math.min(n-1,i+2)],h=(d,u)=>tb(l[u][d],r[u][d],o[u][d],c[u][d],a);if(this.basePosition.set(h(0,"p"),h(1,"p"),h(2,"p")),this.baseTarget.set(h(0,"q"),h(1,"q"),h(2,"q")),e>24){const d=e-24;this.basePosition.x+=Math.sin(d*.075)*2.2,this.basePosition.y+=Math.sin(d*.11)*.45,this.basePosition.z+=Math.cos(d*.065)*.8,this.baseTarget.y+=Math.sin(d*.09)*.12}if(this.handOver!==null){const d=zm(Pt((e-this.handOver)/1.8));this.fullPosition.set(rt(8.45,0,t),rt(14.58,2.5,t),rt(32.2,28,t)),this.fullTarget.set(0,rt(-3.1,-1.5,t),rt(1,-1.5,t)),this.basePosition.lerp(this.fullPosition,d),this.baseTarget.lerp(this.fullTarget,d)}if(this.portrait){const d=1+Math.max(0,.85/this.aspect-1)*.55;this.basePosition.sub(this.baseTarget).multiplyScalar(d).add(this.baseTarget)}}update(e,t=1){this.pose(e,t),this.offset.copy(this.basePosition).sub(this.baseTarget),this.spherical.setFromVector3(this.offset),this.spherical.theta+=this.yaw+(e>24?Math.sin(e*.04)*.025:0),this.spherical.phi=Pt(this.spherical.phi+this.pitch,.18,Math.PI-.18),this.spherical.radius*=this.zoom,this.offset.setFromSpherical(this.spherical),this.camera.position.copy(this.baseTarget).add(this.offset),this.camera.lookAt(this.baseTarget),this.camera.updateMatrixWorld()}get userZoom(){return this.zoom}get isPortrait(){return this.portrait}}class ib{manualTarget=null;transitionFrom=0;transitionStart=0;transitionDuration=2.6;filmMode=!1;automatic(e){if(e<3.6)return 0;if(e<6){const n=(e-3.6)/2.4;let i=1-Math.pow(1-n,3);return i+=Math.sin(n*Math.PI*3)*Math.exp(-n*8)*.03,Pt(i)}const t=e-6;return Pt(1+Math.sin(t*5.2)*Math.exp(-t*1.6)*.02)}toggle(e,t,n=0){this.manualTarget=t>.5?0:1,this.transitionFrom=t,this.transitionStart=e+(this.manualTarget===0?n:0)}manualReset(){this.manualTarget=null}value(e){if(this.manualTarget===null)return this.automatic(e);const t=Pt((e-this.transitionStart)/this.transitionDuration),n=zm(t),i=rt(this.transitionFrom,this.manualTarget,n);return t>=1?this.manualTarget:i}transition(e){return this.manualTarget===null?null:Pt((e-this.transitionStart)/this.transitionDuration)}get target(){return this.manualTarget}}function sb(s,e){const t=-.24+Math.sin(s*.13)*.045;return{yaw:rt(t,0,pt(3,7,s)),lift:Math.sin(s*.42)*.055,angleScale:e?.86:1}}function rb(s,e){const t=new Ir(s),n=new pc,i=new Ce(new Yt(60,32,20),new ht({side:on,vertexShader:"varying vec3 vDir; void main(){vDir=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
        varying vec3 vDir;
        void main(){
          float h=vDir.y*.5+.5;
          vec3 c=mix(vec3(.012,.03,.05),vec3(.10,.22,.30),smoothstep(.0,.55,h));
          c=mix(c,vec3(.30,.52,.62),smoothstep(.55,1.,h));
          float horizon=exp(-abs(vDir.y)*7.);
          c+=vec3(.10,.16,.18)*horizon;
          gl_FragColor=vec4(c,1.);
        }`}));n.add(i);const r=t.fromScene(n,.035);e.environment=r.texture,e.environmentIntensity=.6,t.dispose(),n.traverse(o=>{o instanceof Ce&&(o.geometry.dispose(),o.material.dispose())})}const Is={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Xs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ob=new Vo(-1,1,1,-1,0,1);class ab extends we{constructor(){super(),this.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ne([0,2,0,0,2,0],2))}}const lb=new ab;class Fc{constructor(e){this._mesh=new Ce(lb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ob)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Za extends Xs{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ht?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=oi.clone(e.uniforms),this.material=new ht({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Fc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class kf extends Xs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class cb extends Xs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class hb{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Q);this._width=n.width,this._height=n.height,t=new Wt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Kt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Za(Is),this.copyPass.material.blending=yn,this.timer=new Lu}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}kf!==void 0&&(o instanceof kf?n=!0:o instanceof cb&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Q);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ub extends Xs{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new $}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}const db={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Lr extends Xs{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Q(e.x,e.y):new Q(256,256),this.clearColor=new $(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Wt(r,o,{type:Kt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new Wt(r,o,{type:Kt,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const u=new Wt(r,o,{type:Kt,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}const a=db;this.highPassUniforms=oi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ht({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Q(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=oi.clone(Is.uniforms),this.blendMaterial=new ht({uniforms:this.copyUniforms,vertexShader:Is.vertexShader,fragmentShader:Is.fragmentShader,premultipliedAlpha:!0,blending:$t,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new $,this._oldClearAlpha=1,this._basic=new On,this._fsQuad=new Fc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Q(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Lr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Lr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);const i=[],r=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,c=a+l;i.push((o*a+(o+1)*l)/c),r.push(c)}return new ht({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new Q(.5,.5)},direction:{value:new Q(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new ht({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Lr.BlurDirectionX=new Q(1,0);Lr.BlurDirectionY=new Q(0,1);const Oa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class fb extends Xs{constructor(){super(),this.isOutputPass=!0,this.uniforms=oi.clone(Oa.uniforms),this.material=new Ac({name:Oa.name,uniforms:this.uniforms,vertexShader:Oa.vertexShader,fragmentShader:Oa.fragmentShader}),this._fsQuad=new Fc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},lt.getTransfer(this._outputColorSpace)===wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Yl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Zl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===$l?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Fo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Kl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===jl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Jl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const pb={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Q(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`},za={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Q},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Ge},cameraProjectionMatrixInverse:{value:new Ge},cameraWorldMatrix:{value:new Ge},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new w(-1,-1,-1)},sceneBoxMax:{value:new w(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Ba={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Ah={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function mb(s=5){const e=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),t=gb(e),n=t.length,i=new Uint8Array(n*4);for(let o=0;o<n;++o){const a=t[o],l=2*Math.PI*a/n,c=new w(Math.cos(l),Math.sin(l),0).normalize();i[o*4]=(c.x*.5+.5)*255,i[o*4+1]=(c.y*.5+.5)*255,i[o*4+2]=127,i[o*4+3]=255}const r=new Rn(i,e,e);return r.wrapS=Ti,r.wrapT=Ti,r.needsUpdate=!0,r}function gb(s){const e=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),t=e*e,n=Array(t).fill(0);let i=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(i===-1&&r===e?(r=e-2,i=0):(r===e&&(r=0),i<0&&(i=e-1)),n[i*e+r]!==0){r-=2,i++;continue}else n[i*e+r]=o++;r++,i--}return n}const ka={defines:{SAMPLES:16,SAMPLE_VECTORS:Bm(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Q},cameraProjectionMatrixInverse:{value:new Ge},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Bm(s,e,t){const n=vb(s,e,t);let i="vec3[SAMPLES](";for(let r=0;r<s;r++){const o=n[r];i+=`vec3(${o.x}, ${o.y}, ${o.z})${r<s-1?",":")"}`}return i}function vb(s,e,t){const n=[];for(let i=0;i<s;i++){const r=2*Math.PI*e*i/s,o=Math.pow(i/(s-1),t);n.push(new w(Math.cos(r),Math.sin(r),o))}return n}class xb{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,i,r;const o=.5*(Math.sqrt(3)-1),a=(e+t)*o,l=Math.floor(e+a),c=Math.floor(t+a),h=(3-Math.sqrt(3))/6,d=(l+c)*h,u=l-d,f=c-d,p=e-u,v=t-f;let m,g;p>v?(m=1,g=0):(m=0,g=1);const x=p-m+h,y=v-g+h,_=p-1+2*h,S=v-1+2*h,T=l&255,M=c&255,b=this.perm[T+this.perm[M]]%12,R=this.perm[T+m+this.perm[M+g]]%12,C=this.perm[T+1+this.perm[M+1]]%12;let D=.5-p*p-v*v;D<0?n=0:(D*=D,n=D*D*this._dot(this.grad3[b],p,v));let P=.5-x*x-y*y;P<0?i=0:(P*=P,i=P*P*this._dot(this.grad3[R],x,y));let F=.5-_*_-S*S;return F<0?r=0:(F*=F,r=F*F*this._dot(this.grad3[C],_,S)),70*(n+i+r)}noise3d(e,t,n){let i,r,o,a;const c=(e+t+n)*.3333333333333333,h=Math.floor(e+c),d=Math.floor(t+c),u=Math.floor(n+c),f=1/6,p=(h+d+u)*f,v=h-p,m=d-p,g=u-p,x=e-v,y=t-m,_=n-g;let S,T,M,b,R,C;x>=y?y>=_?(S=1,T=0,M=0,b=1,R=1,C=0):x>=_?(S=1,T=0,M=0,b=1,R=0,C=1):(S=0,T=0,M=1,b=1,R=0,C=1):y<_?(S=0,T=0,M=1,b=0,R=1,C=1):x<_?(S=0,T=1,M=0,b=0,R=1,C=1):(S=0,T=1,M=0,b=1,R=1,C=0);const D=x-S+f,P=y-T+f,F=_-M+f,L=x-b+2*f,O=y-R+2*f,G=_-C+2*f,z=x-1+3*f,J=y-1+3*f,U=_-1+3*f,V=h&255,q=d&255,re=u&255,Te=this.perm[V+this.perm[q+this.perm[re]]]%12,Y=this.perm[V+S+this.perm[q+T+this.perm[re+M]]]%12,ae=this.perm[V+b+this.perm[q+R+this.perm[re+C]]]%12,de=this.perm[V+1+this.perm[q+1+this.perm[re+1]]]%12;let Ie=.6-x*x-y*y-_*_;Ie<0?i=0:(Ie*=Ie,i=Ie*Ie*this._dot3(this.grad3[Te],x,y,_));let le=.6-D*D-P*P-F*F;le<0?r=0:(le*=le,r=le*le*this._dot3(this.grad3[Y],D,P,F));let De=.6-L*L-O*O-G*G;De<0?o=0:(De*=De,o=De*De*this._dot3(this.grad3[ae],L,O,G));let mt=.6-z*z-J*J-U*U;return mt<0?a=0:(mt*=mt,a=mt*mt*this._dot3(this.grad3[de],z,J,U)),32*(i+r+o+a)}noise4d(e,t,n,i){const r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let h,d,u,f,p;const v=(e+t+n+i)*l,m=Math.floor(e+v),g=Math.floor(t+v),x=Math.floor(n+v),y=Math.floor(i+v),_=(m+g+x+y)*c,S=m-_,T=g-_,M=x-_,b=y-_,R=e-S,C=t-T,D=n-M,P=i-b,F=R>C?32:0,L=R>D?16:0,O=C>D?8:0,G=R>P?4:0,z=C>P?2:0,J=D>P?1:0,U=F+L+O+G+z+J,V=o[U][0]>=3?1:0,q=o[U][1]>=3?1:0,re=o[U][2]>=3?1:0,Te=o[U][3]>=3?1:0,Y=o[U][0]>=2?1:0,ae=o[U][1]>=2?1:0,de=o[U][2]>=2?1:0,Ie=o[U][3]>=2?1:0,le=o[U][0]>=1?1:0,De=o[U][1]>=1?1:0,mt=o[U][2]>=1?1:0,He=o[U][3]>=1?1:0,je=R-V+c,tt=C-q+c,se=D-re+c,me=P-Te+c,fe=R-Y+2*c,Pe=C-ae+2*c,_e=D-de+2*c,Ze=P-Ie+2*c,Fe=R-le+3*c,nt=C-De+3*c,ot=D-mt+3*c,ut=P-He+3*c,k=R-1+4*c,Nt=C-1+4*c,et=D-1+4*c,St=P-1+4*c,ge=m&255,Et=g&255,ze=x&255,Xe=y&255,I=a[ge+a[Et+a[ze+a[Xe]]]]%32,A=a[ge+V+a[Et+q+a[ze+re+a[Xe+Te]]]]%32,H=a[ge+Y+a[Et+ae+a[ze+de+a[Xe+Ie]]]]%32,oe=a[ge+le+a[Et+De+a[ze+mt+a[Xe+He]]]]%32,ie=a[ge+1+a[Et+1+a[ze+1+a[Xe+1]]]]%32;let he=.6-R*R-C*C-D*D-P*P;he<0?h=0:(he*=he,h=he*he*this._dot4(r[I],R,C,D,P));let ve=.6-je*je-tt*tt-se*se-me*me;ve<0?d=0:(ve*=ve,d=ve*ve*this._dot4(r[A],je,tt,se,me));let K=.6-fe*fe-Pe*Pe-_e*_e-Ze*Ze;K<0?u=0:(K*=K,u=K*K*this._dot4(r[H],fe,Pe,_e,Ze));let ee=.6-Fe*Fe-nt*nt-ot*ot-ut*ut;ee<0?f=0:(ee*=ee,f=ee*ee*this._dot4(r[oe],Fe,nt,ot,ut));let ue=.6-k*k-Nt*Nt-et*et-St*St;return ue<0?p=0:(ue*=ue,p=ue*ue*this._dot4(r[ie],k,Nt,et,St)),27*(h+d+u+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,i){return e[0]*t+e[1]*n+e[2]*i}_dot4(e,t,n,i,r){return e[0]*t+e[1]*n+e[2]*i+e[3]*r}}class ni extends Xs{constructor(e,t,n=512,i=512,r,o,a){super(),this.width=n,this.height=i,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=mb(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Wt(this.width,this.height,{type:Kt,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new ht({defines:Object.assign({},za.defines),uniforms:oi.clone(za.uniforms),vertexShader:za.vertexShader,fragmentShader:za.fragmentShader,blending:yn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Su,this.normalMaterial.blending=yn,this.pdMaterial=new ht({defines:Object.assign({},ka.defines),uniforms:oi.clone(ka.uniforms),vertexShader:ka.vertexShader,fragmentShader:ka.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new ht({defines:Object.assign({},Ba.defines),uniforms:oi.clone(Ba.uniforms),vertexShader:Ba.vertexShader,fragmentShader:Ba.fragmentShader,blending:yn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new ht({uniforms:oi.clone(Is.uniforms),vertexShader:Is.vertexShader,fragmentShader:Is.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ka,blendDst:vr,blendEquation:ri,blendSrcAlpha:Ja,blendDstAlpha:vr,blendEquationAlpha:ri}),this.blendMaterial=new ht({uniforms:oi.clone(Ah.uniforms),vertexShader:Ah.vertexShader,fragmentShader:Ah.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:qh,blendSrc:Ka,blendDst:vr,blendEquation:ri,blendSrcAlpha:Ja,blendDstAlpha:vr,blendEquationAlpha:ri}),this._fsQuad=new Fc(null),this._originalClearColor=new $,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){const i=new Xi;i.format=xi,i.type=ns,this.normalRenderTarget=new Wt(this.width,this.height,{minFilter:Ot,magFilter:Ot,type:Kt,depthTexture:i})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}const n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Bm(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case ni.OUTPUT.Off:break;case ni.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=yn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case ni.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=yn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case ni.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=yn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case ni.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case ni.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=yn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case ni.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=yn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,i,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,i!=null&&(e.setClearColor(i),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,i,r){e.getClearColor(this._originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,i=t.clearColor||i,r=t.clearAlpha||r,i!=null&&(e.setClearColor(i),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new xb,n=e*e*4,i=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){const l=o,c=a;i[(o*e+a)*4]=(t.noise(l,c)*.5+.5)*255,i[(o*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,i[(o*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,i[(o*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}const r=new Rn(i,e,e,bn,Sn);return r.wrapS=Ti,r.wrapT=Ti,r.needsUpdate=!0,r}}ni.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const as=`
#ifndef PELAGIC_PCG_GLSL
#define PELAGIC_PCG_GLSL
uint pcgHash(uint v){
  uint state=v*747796405u+2891336453u;
  uint word=((state>>((state>>28u)+4u))^state)*277803737u;
  return (word>>22u)^word;
}
float pcg3d(vec3 p){
  ivec3 i=ivec3(floor(p));
  uvec3 v=uvec3(i+ivec3(32768));
  // Mix each axis independently. Hashing v.x+v.y+v.z makes every cell on a
  // diagonal plane identical, which draws the old diagonal hatch marks.
  uint h=pcgHash(v.x+1u);
  h=pcgHash(h^pcgHash(v.y+101u));
  h=pcgHash(h^pcgHash(v.z+202u));
  return float(h)/4294967295.0;
}
float pcg2(vec2 p){ return pcg3d(vec3(p,0.0)); }
#endif
`,Sr=`
vec2 hash22(vec2 p){
  return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);
}
vec2 voronoi(vec2 p){
  vec2 i=floor(p),f=fract(p);
  float f1=8.0,f2=8.0;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    vec2 g=vec2(float(x),float(y));
    vec2 o=hash22(i+g);
    vec2 r=g+o-f;
    float d=dot(r,r);
    if(d<f1){f2=f1;f1=d;}else if(d<f2){f2=d;}
  }
  return sqrt(vec2(f1,f2));
}
// A net of white threads around open holes; the threshold rises with age so
// the holes grow until the foam is gone. Sharp at the front, torn at the back.
float foamNet(vec2 p,float age){
  // Small, thin, torn cells: lace, not a fence.
  vec2 warp=vec2(sin(p.y*3.1+p.x*1.7),sin(p.x*2.7-p.y*1.3))*0.10;
  vec2 v1=voronoi((p+warp)*5.2);
  vec2 v2=voronoi((p-warp)*11.0+13.1);
  float e1=1.0-smoothstep(0.0,0.13,v1.y-v1.x);
  float e2=1.0-smoothstep(0.0,0.15,v2.y-v2.x);
  float torn=smoothstep(0.25,0.75,0.5+0.5*sin(p.x*4.3+sin(p.y*5.1)*1.6)*sin(p.y*3.7+p.x*1.9));
  float net=e1*mix(0.35,0.80,torn)+e2*0.45;
  float threshold=mix(0.10,0.85,age);
  return smoothstep(threshold,threshold+0.38,net);
}
float shoreLine(float x){
  float t=smoothstep(0.,6.,abs(x));
  return x<0.?mix(5.,1.2,t):mix(5.,2.6,t);
}
float shoreNoise(float x,float t){
  return sin(x*0.55+t*0.12)*0.42+sin(x*1.35-t*0.09)*0.16;
}
vec3 shoreWave(vec2 closed,float t){
  float d=closed.y-shoreLine(closed.x);
  float de=d+shoreNoise(closed.x,t);
  float phase=de*1.4-t*1.2566;
  float s=0.5+0.5*sin(phase);
  float crest=pow(s,4.0);
  float shoal=smoothstep(-2.4,-0.15,de);
  float height=(1.0-shoal)*(0.022*sin(phase))+shoal*(0.18*crest-0.025);
  float film=smoothstep(-0.05,0.12,de)*(1.0-smoothstep(0.12,0.95,de));
  height+=film*0.030*crest;
  float age=clamp(1.0-crest,0.0,1.0);
  float shoreMask=smoothstep(-1.4,-0.2,de)*(1.0-smoothstep(0.0,0.5,de));
  float net=foamNet(closed*1.5+vec2(0.0,t*0.05),age);
  float foam=net*shoreMask;
  float wet=smoothstep(-0.05,0.10,de)*(1.0-smoothstep(0.25,1.5,de))*(0.30+0.70*pow(0.5+0.5*sin(phase-1.4),2.0));
  return vec3(height,foam,wet);
}
`,_b=`
#ifndef PELAGIC_CAUSTIC_GLSL
#define PELAGIC_CAUSTIC_GLSL
vec2 causticVoronoi(vec2 p){
  vec2 i=floor(p),f=fract(p);
  float f1=8.0,f2=8.0;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    vec2 g=vec2(float(x),float(y));
    vec2 o=vec2(pcg2(i+g),pcg2(i+g+vec2(19.19,73.73)));
    vec2 r=g+o-f;
    float d=dot(r,r);
    if(d<f1){f2=f1;f1=d;}else if(d<f2){f2=d;}
  }
  return sqrt(vec2(f1,f2));
}
float causticNet(vec2 p,float t){
  vec2 a=causticVoronoi(p+vec2(t*.075,-t*.045));
  vec2 b=causticVoronoi(p*1.93+vec2(4.2,-t*.060));
  float e1=1.0-smoothstep(0.020,0.090,a.y-a.x);
  float e2=1.0-smoothstep(0.015,0.075,b.y-b.x);
  return clamp(e1*0.85+e2*0.65-e1*e2*0.40,0.0,1.0);
}
float causticLight(vec3 p,float t){
  vec2 cp=p.xz*1.30+vec2(p.y*.20,-p.y*.13);
  return causticNet(cp,t);
}
#endif
`;class yb{line;glow;light;curve;lineMaterial;glowMaterial;curtain;dust;edgeLines=[];edgeGlows=[];sheets=[];mist;constructor(e,t,n,i){this.curve=new Mu;const o=[-6,-3,0,2,4,4.8,5.2,5.6,6].map(l=>new w(0,l<5?Be.waterY+.04:zs(0,l)+.04,l));for(let l=0;l<o.length-1;l++)this.curve.add(new zl(o[l],o[l+1]));this.curve.add(new zl(o[o.length-1],new w(0,-9,6.025)));const a=l=>new ht({uniforms:{uProgress:{value:0},uOpacity:{value:l},uTime:kt},transparent:!0,depthWrite:!1,blending:$t,vertexShader:"varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
        uniform float uProgress,uOpacity,uTime; varying vec2 vUv;
        void main(){
          if(vUv.x>uProgress+.002) discard;
          float head=exp(-pow((vUv.x-uProgress)*95.,2.));
          float pulse=.82+.18*sin(vUv.x*90.-uTime*5.);
          vec3 c=mix(vec3(.12,.75,1.),vec3(1.,.95,.72),head);
          gl_FragColor=vec4(c*(1.4+head*5.)*pulse,uOpacity*(.45+head*.8));
        }
      `});this.lineMaterial=a(.95),this.glowMaterial=a(.22),this.line=new Ce(new yi(this.curve,180,.02,6,!1),this.lineMaterial),this.glow=new Ce(new yi(this.curve,180,.085,8,!1),this.glowMaterial),this.line.renderOrder=this.glow.renderOrder=20,e.add(this.glow,this.line),this.light=new qn("#8eeeff",12,4,2),e.add(this.light),this.createDust(t),this.curtain=this.createOpeningParticles(e,520,!0),this.dust=this.createOpeningParticles(e,320,!1);for(const l of[n,i])this.createEdgeLine(l),this.createWaterSheet(l);this.mist=this.createMist(e)}createEdgeLine(e){const t=e.cutX+e.outward*.035,n=[0,2,4,5,6,8,10,12].map(l=>{const c=l-6,h=c<5?Be.waterY+.04:zs(0,c)+.04;return new w(t,h,l)}),i=new Vs(n),r=new On({color:"#b9f6ff",transparent:!0,opacity:0,blending:$t,depthWrite:!1}),o=new Ce(new yi(i,72,.02,6,!1),r);o.renderOrder=21,o.frustumCulled=!1,e.group.add(o);const a=new Ce(new yi(i,72,.07,8,!1),r.clone());a.renderOrder=20,a.frustumCulled=!1,e.group.add(a),this.edgeLines.push(o),this.edgeGlows.push(a)}createWaterSheet(e){const t=new pi(12,2.6,96,16);t.rotateY(Math.PI/2),t.translate(0,0,6);const n=new ht({uniforms:{uTime:kt,uOpen:{value:0},uSide:{value:e.side==="left"?0:1}},transparent:!0,depthWrite:!1,side:xt,vertexShader:`
        uniform float uTime,uOpen,uSide;
        varying vec2 vUv; varying float vTear;
        ${as}
        void main(){
          vUv=uv; vec3 p=position;
          float fall=uv.y;
          p.x+=sin(position.z*3.1+uTime*4.0+position.y*2.0+uSide)*0.035*(1.0-fall);
          p.y-=mod(uTime*1.8+position.z*0.07,1.0)*0.16*(1.0-fall);
          vTear=pcg2(vec2(floor(position.z*22.0),floor((fall+uTime*1.4)*18.0)));
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);
        }
      `,fragmentShader:`
        uniform float uTime,uOpen,uSide;
        varying vec2 vUv; varying float vTear;
        void main(){
          float front=smoothstep(0.52,1.0,vUv.x);
          float top=smoothstep(0.0,0.30,vUv.y);
          float tear=smoothstep(0.20,0.72,vTear);
          float threads=0.55+0.45*sin(vUv.x*420.0+sin(vUv.y*31.0+uTime*3.0));
          float alpha=uOpen*top*tear*(0.10+0.48*front)*(0.45+0.55*vUv.y)*threads;
          vec3 color=mix(vec3(0.20,0.72,0.80),vec3(0.92,1.0,1.0),front*vUv.y);
          gl_FragColor=vec4(color,alpha);
        }
      `}),i=new Ce(t,n);i.position.copy(e.localPoint(e.cutX+e.outward*.045,Be.waterY-1.25,-6)),i.renderOrder=13,i.frustumCulled=!1,e.group.add(i),this.sheets.push(i)}createMist(e){const n=yt(8383),i=new Float32Array(260*3),r=new Float32Array(260);for(let c=0;c<260;c++)i[c*3]=(n()-.5)*1.3,i[c*3+1]=-8.5+n()*6,i[c*3+2]=-6+(n()-.5)*.9,r[c]=n();const o=new we;o.setAttribute("position",new Ye(i,3)),o.setAttribute("aSeed",new Ye(r,1));const a=new ht({uniforms:{uTime:kt,uOpen:{value:0}},transparent:!0,depthWrite:!1,blending:$t,vertexShader:`
        uniform float uTime,uOpen; attribute float aSeed; varying float vA; varying float vHeat;
        void main(){
          vec3 p=position; float rise=mod(uTime*0.22+aSeed*3.0,1.0);
          p.y+=rise*2.2; p.x+=sin(uTime*0.7+aSeed*30.0)*0.18; p.z+=cos(uTime*0.5+aSeed*20.0)*0.12;
          vA=uOpen*(1.0-rise)*0.22; vHeat=1.0-smoothstep(-6.0,-2.0,p.y);
          vec4 mv=modelViewMatrix*vec4(p,1.0); gl_Position=projectionMatrix*mv;
          gl_PointSize=(2.0+aSeed*4.0)*clamp(10.0/-mv.z,0.4,2.0);
        }
      `,fragmentShader:`
        varying float vA; varying float vHeat;
        void main(){
          float d=length(gl_PointCoord-0.5)*2.0; if(d>1.0)discard;
          vec3 color=mix(vec3(0.25,0.75,0.85),vec3(1.0,0.42,0.12),vHeat);
          gl_FragColor=vec4(color,(1.0-d)*vA);
        }
      `}),l=new Gi(o,a);return l.frustumCulled=!1,e.add(l),l}createOpeningParticles(e,t,n){const i=yt(n?8181:8282),r=new Float32Array(t*3),o=new Float32Array(t);for(let h=0;h<t;h++)r[h*3]=(i()-.5)*(n?.6:.3),r[h*3+1]=n?Be.waterY:-1-i()*6,r[h*3+2]=(i()-.5)*12,o[h]=i();const a=new we;a.setAttribute("position",new Ye(r,3)),a.setAttribute("aSeed",new Ye(o,1));const l=new ht({uniforms:{uTime:kt,uOpen:{value:0},uWater:{value:n?1:0}},transparent:!0,depthWrite:!1,blending:n?$t:li,vertexShader:`uniform float uTime,uOpen,uWater; attribute float aSeed; varying float vA;
        void main(){
          vec3 p=position;
          float fall=mod(uTime*(uWater>.5?1.8:0.5)+aSeed*5.,1.);
          float startY=mix(-1.0,2.15,uWater);
          float span=mix(6.0,7.0,uWater);
          p.y=startY-fall*span;
          p.x+=sin(uTime*2.+aSeed*20.)*0.15;
          p.z+=cos(uTime*1.7+aSeed*14.)*0.15;
          vA=(1.-fall)*uOpen;
          vec4 mv=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mv;
          gl_PointSize=mix(3.5,2.5,uWater)*clamp(12./-mv.z,.4,2.);
        }`,fragmentShader:`uniform float uWater; varying float vA;
        void main(){
          float d=length(gl_PointCoord-.5)*2.; if(d>1.)discard;
          vec3 c=mix(vec3(.65,.48,.30),vec3(.70,.95,1.0),uWater);
          gl_FragColor=vec4(c,(1.-d)*vA*0.8);
        }`}),c=new Gi(a,l);return c.frustumCulled=!1,e.add(c),c}createDust(e){const t=yt(2025),n=0,i=new Float32Array(n*3),r=new Float32Array(n);for(let l=0;l<n;l++){const c=12+t()*35,h=t()*Math.PI*2;i[l*3]=Math.cos(h)*c,i[l*3+1]=-8+t()*28,i[l*3+2]=Math.sin(h)*c,r[l]=t()}const o=new we;o.setAttribute("position",new Ye(i,3)),o.setAttribute("aSeed",new Ye(r,1));const a=new ht({uniforms:{uTime:kt},transparent:!0,depthWrite:!1,blending:$t,vertexShader:`
        uniform float uTime; attribute float aSeed; varying float vAlpha;
        void main(){vec3 p=position; p.y+=sin(uTime*.08+aSeed*20.)*.5; p.x+=sin(uTime*.05+aSeed*30.)*.3; vec4 mv=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mv; gl_PointSize=(.7+aSeed*1.4)*clamp(18./-mv.z,.3,1.5); vAlpha=.12+aSeed*.2;}
      `,fragmentShader:"varying float vAlpha; void main(){float d=length(gl_PointCoord-.5)*2.; if(d>1.)discard; gl_FragColor=vec4(.35,.65,.75,(1.-d)*vAlpha);}"});e.add(new Gi(o,a))}update(e,t,n){const i=Math.sin(Eh((e-3.6)/2.4)*Math.PI);this.curtain.material.uniforms.uOpen.value=i,this.dust.material.uniforms.uOpen.value=i;const r=pt(2.72,4.18,e),o=n??r,a=n!==null?o>0&&o<1:e>2.62&&e<4.95,l=n!==null?o>.06:e>=3.58,c=n!==null?Math.sin(o*Math.PI):pt(2.62,2.85,e)*(1-pt(3.42,3.6,e)),h=n!==null?Math.max(0,1-o*1.4):1-Eh((e-3.58)/.8),d=l?n!==null?Math.sin(o*Math.PI):pt(3.56,3.72,e)*(1-pt(4.65,4.95,e)):0;this.line.visible=this.glow.visible=a&&!l,this.light.visible=a;for(const u of this.edgeLines)u.visible=a&&l;for(const u of this.edgeGlows)u.visible=a&&l;for(const u of this.sheets)u.visible=a&&l&&d>.001,u.material.uniforms.uOpen.value=d;if(this.mist.visible=a&&l,this.mist.material.uniforms.uOpen.value=d*.85,this.curtain.visible=a&&l,this.dust.visible=a&&l,!!a){this.lineMaterial.uniforms.uProgress.value=o,this.glowMaterial.uniforms.uProgress.value=o,this.lineMaterial.uniforms.uOpacity.value=.95*c,this.glowMaterial.uniforms.uOpacity.value=.16*c;for(const u of this.edgeLines)u.material.opacity=.9*h;for(const u of this.edgeGlows)u.material.opacity=.16*h;this.light.intensity=l?10*d:16*c,l?this.light.position.set(0,.5,-5.8):this.light.position.copy(this.curve.getPoint(Eh(o)))}}}function Eh(s){return Math.max(0,Math.min(1,s))}function Mb(s,e,t,n){const i=new Wt(1,1,{type:Kt,samples:0}),r=new hb(s,i);r.addPass(new ub(e,t));let o=null;location.search.includes("nogtao")||(o=new ni(e,t,1,1),o.updateGtaoMaterial({radius:.32,distanceExponent:1.35,thickness:.65,scale:1.05,samples:8}),o.updatePdMaterial({radius:6,samples:8}),o.output=ni.OUTPUT.Default,o.blendIntensity=.72,o.enabled=!1,r.addPass(o)),r.gtao=o,r.addPass(new Za({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
      bool valid(vec4 c){ return !any(isnan(c)) && !any(isinf(c)) && all(lessThan(abs(c), vec4(60000.))); }
      void main(){
        ivec2 p = ivec2(gl_FragCoord.xy), top = textureSize(tDiffuse, 0) - 1;
        vec4 c = texelFetch(tDiffuse, p, 0);
        if (!valid(c)) {
          vec4 sum = vec4(0.); float n = 0.;
          for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) {
            vec4 q = texelFetch(tDiffuse, clamp(p + ivec2(x, y), ivec2(0), top), 0);
            if (valid(q)) { sum += q; n += 1.; }
          }
          c = n > 0. ? sum / n : vec4(0., 0., 0., 1.);
        }
        gl_FragColor = c;
      }`}));const a=new Lr(new Q(1,1),n?.2:.24,.5,1.18);r.addPass(a);const l=new Za({uniforms:{tDiffuse:{value:null},uStrength:{value:n?.24:.2}},vertexShader:"varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
      uniform sampler2D tDiffuse; uniform float uStrength; varying vec2 vUv;
      ${as}
      void main(){
        vec4 c=texture2D(tDiffuse,vUv);
        vec2 p=vUv-.5; p.x*=1.15;
        float vig=1.-smoothstep(.28,.78,length(p))*uStrength;
        c.rgb*=vig;
        c.rgb+=(pcg2(gl_FragCoord.xy)-.5)*.0025;
        gl_FragColor=c;
      }
    `});r.addPass(l),r.addPass(new fb);const c=new Za(pb);return r.addPass(c),r.fxaa=c,r}function Sb(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new we;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){const d=s[h];let u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0;const d=[];for(let u=0;u<s.length;++u){const f=s[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=s[u].attributes.position.count}l.setIndex(d)}for(const h in r){const d=Vf(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][u]);const p=Vf(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Vf(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new Ye(o,t,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const d=l/t;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<t;p++){const v=h.getComponent(u,p);a.setComponent(u+d,p,v)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function bb(s,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},n=s.getIndex(),i=s.getAttribute("position"),r=n?n.count:i.count;let o=0;const a=Object.keys(s.attributes),l=[],c=new Map,h=[],d=["getX","getY","getZ","getW"],u=e*.5,f=Math.log10(1/e),p=Math.pow(10,f),v=u*p;for(let g=0;g<r;g++){const x=n?n.getX(g):g;let y="";for(let _=0,S=a.length;_<S;_++){const T=a[_],M=s.getAttribute(T),b=M.itemSize;for(let R=0;R<b;R++)y+=`${Math.trunc(M[d[R]](x)*p+v)},`}y in t?h.push(t[y]):(l.push(x),t[y]=o,h.push(o),o++)}const m=s.clone();for(const g in s.attributes)m.setAttribute(g,Gf(s.attributes[g],l,c));for(const g in s.morphAttributes)m.morphAttributes[g]=s.morphAttributes[g].map(x=>Gf(x,l,c));return m.setIndex(h),m}function Gf(s,e,t=new Map){const n=s.isInterleavedBufferAttribute,i=n?s.data:s,r=n?i.stride:s.itemSize;let o=n?t.get(i):void 0;if(o===void 0){const l=new i.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=i.array[e[c]*r+h];o=n?new i.constructor(l,r,i.meshPerAttribute):new s.constructor(l,s.itemSize,s.normalized,s.meshPerAttribute),o.setUsage(i.usage),n&&t.set(i,o)}const a=n?new s.constructor(o,s.itemSize,s.offset,s.normalized):o;return a.name=s.name,n||(a.gpuType=s.gpuType),a}function wb(s){let e=s.index?s.toNonIndexed():s.clone();if(!e.attributes.uv){const t=e.attributes.position.count;e.setAttribute("uv",new Ye(new Float32Array(t*2),2))}if(!e.attributes.color){const t=e.attributes.position.count;e.setAttribute("color",new Ye(new Float32Array(t*3).fill(1),3))}for(const t of Object.keys(e.attributes))["position","normal","uv","color"].includes(t)||e.deleteAttribute(t);return e.attributes.normal||e.computeVertexNormals(),e}function Lt(s){const e=s.map(wb),t=Sb(e,!1);if(!t)throw new Error("Procedural geometry merge failed");return t.computeBoundingSphere(),e.forEach(n=>n.dispose()),t}function Ho(s,e){const t=new Ce(Lt(s),e);return s.forEach(n=>n.dispose()),t}function Oc(s=0,e=3){let t=new Fr(1,e);t.deleteAttribute("uv"),t.deleteAttribute("normal"),t=bb(t,1e-4);const n=t.attributes.position;for(let i=0;i<n.count;i++){const r=n.getX(i),o=n.getY(i),a=n.getZ(i),l=At(r*1.9+s*.71,a*1.9+o*1.3)-.5,c=At(r*4.2+s*1.7+o*2.1,a*4.2-o*1.3)-.5,h=Ps(r*9.3+s*1.13,a*9.3-o*3.7)-.5,d=Ps(r*19.1+s*.37,a*19.1+o*7.3)-.5,u=Math.max(0,.24-Math.abs(Ps(r*7.3+s*2.1+o*4.7,a*7.3-o*3.1)-.5))/.24,f=.84+l*.4+c*.2+h*.1+d*.035-u*.18,p=o*f;n.setXYZ(i,r*f,p<-.55?-.55+(p+.55)*.25:p,a*f)}return t.computeVertexNormals(),t.computeBoundingSphere(),t}function rn(s,e,t,n=16,i=12){const r=new Yt(1,n,i);return r.scale(s,e,t),r}function an(s,e,t=24,n=6){return new yi(new Vs(s),t,e,n,!1)}function Tb(s,e,t,n=24,i=8){const r=new Vs(s),o=r.computeFrenetFrames(n,!1),a=[],l=[],c=[];for(let d=0;d<=n;d++){const u=d/n,f=r.getPointAt(u),p=e*(1-u)+t*u,v=o.normals[d],m=o.binormals[d];for(let g=0;g<=i;g++){const x=g/i*Math.PI*2,y=Math.cos(x),_=Math.sin(x);a.push(f.x+p*(y*v.x+_*m.x),f.y+p*(y*v.y+_*m.y),f.z+p*(y*v.z+_*m.z)),l.push(u,g/i)}}for(let d=0;d<n;d++)for(let u=0;u<i;u++){const f=d*(i+1)+u,p=f+1,v=f+i+1,m=v+1;c.push(f,v,p,p,v,m)}const h=new we;return h.setAttribute("position",new ne(a,3)),h.setAttribute("uv",new ne(l,2)),h.setIndex(c),h.computeVertexNormals(),h}function km(s,e,t=512){const n=new Uint8Array(t*t*4),i=yt(e),r={sand:[232,214,174],sediment:[176,141,108],limestone:[186,184,165],basalt:[52,55,64],geode:[72,66,74],groundwater:[62,64,68],mantle:[168,54,22],outerCore:[255,122,26],innerCore:[255,224,150],wood:[146,88,47],trunk:[139,103,66]},o=r[s]??r.sand;for(let a=0;a<t;a++)for(let l=0;l<t;l++){const c=(a*t+l)*4,h=l/t,d=a/t,u=At(h*13,d*13)-.5,f=(i()-.5)*.11;let p=1+u*(s==="basalt"?.8:.38)+f,v=0;const m=At(h*9,d*9);if(s==="sediment"||s==="limestone"||s==="mantle"){p+=(At(h*14,d*14)-.5)*.34,p+=(At(h*38,d*38)-.5)*.22,p+=(At(h*80,d*80)-.5)*.12;const g=Math.abs(At(h*6,d*6)*2-1);p*=1-(1-pt(0,.04,g))*.2,p+=Math.sin(m*8)*.02}if(s==="limestone"){const g=At(h*40,d*40);p*=1-pt(.6,.76,g)*.34,p+=(Si(Math.floor(l/5),Math.floor(a/5))-.5)*.09,Si(Math.floor(l/11),Math.floor(a/11))>.93&&(p*=1.18)}if(s==="basalt"){const g=Math.abs(At(h*13,d*13)*2-1);p*=1-(1-pt(0,.09,g))*.45,p+=(At(h*30,d*30)-.5)*.2}if(s==="sand"&&(p+=(Si(l,a)-.5)*.1,p+=(At(h*26,d*26)-.5)*.14,p+=(At(h*70,d*70)-.5)*.08),s==="sediment"){const g=Si(Math.floor(l/7),Math.floor(a/7));g>.86&&(p*=.78+g*.2)}if(s==="geode"){const g=Math.abs(Math.sin(l*.06)*Math.sin(a*.05));p+=g*.2}if(s==="basalt"){const g=Math.abs(Ps(l/34,a/34)*2-1),x=1-pt(0,.1,g);p*=1-x*.62,p+=Math.pow(Math.abs(Math.sin(l*.05+a*.03)),24)*.05}if(s==="mantle"||s==="outerCore"){const g=Math.abs(Math.sin(a*.055+Math.sin(l*.022)*3.1+At(h*9,d*9)*5)),x=Math.pow(1-g,7);p+=x*(s==="outerCore"?.85:.42),v=x}if(s==="trunk"){const g=Math.pow(Math.abs(Math.sin(a*.17+Math.sin(l*.02)*1.6)),6);p-=g*.26}s==="wood"&&(p+=Math.sin(a*.55+At(h*7,d*7)*9)*.07,p-=Math.pow(Math.abs(Math.sin(l*.02+At(h*5,d*5)*4)),16)*.12),s==="geode"&&(p+=Math.abs(Math.sin(l*.045)*Math.sin(a*.045))*.16),s==="groundwater"&&(p+=Math.pow(Math.abs(Math.sin(l*.04+Math.sin(a*.03)*3)),10)*.22),s==="innerCore"&&(p+=Math.abs(Math.sin(l*.02)*Math.cos(a*.021))*.1),n[c]=Math.max(0,Math.min(255,o[0]*p+v*60)),n[c+1]=Math.max(0,Math.min(255,o[1]*p+v*26)),n[c+2]=Math.max(0,Math.min(255,o[2]*p)),n[c+3]=255}return Vm(n,t)}function Vm(s,e){const t=new Rn(s,e,e,bn,Sn);return t.colorSpace=Mn,t.wrapS=t.wrapT=Ti,t.magFilter=Dt,t.minFilter=Zn,t.generateMipmaps=!0,t.anisotropy=4,t.needsUpdate=!0,t}function Ab(){return km("wood",19)}function Eb(){return km("trunk",29)}function Cb(s,e){return s=Math.abs(s),e=Math.abs(e),Math.max(s*.866025+e*.5,e)}function Rb(){const e=new Uint8Array(1048576),t=52;for(let n=0;n<512;n++)for(let i=0;i<512;i++){const r=(n*512+i)*4,o=Math.floor(n/t),a=o%2*.5,l=Math.floor(i/t+a),c=(l-a+.5)*t,h=(o+.5)*t,d=Cb(i-c,n-h)/t,u=Si(l*3.1,o*7.7);let f=92+u*42,p=100+u*40,v=52+u*26;const m=pt(.4,.47,d);f=f*(1-m)+38*m,p=p*(1-m)+46*m,v=v*(1-m)+28*m;const g=Math.exp(-Math.pow((d-.36)*22,2))*.35;f+=g*90,p+=g*84,v+=g*40;const x=(Si(i*.7,n*.9)-.5)*12;e[r]=f+x,e[r+1]=p+x,e[r+2]=v+x,e[r+3]=255}return Vm(e,512)}function Gm(s){s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWorldPos;`),s.vertexShader=s.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`)}function Hm(s,e=.16){s.onBeforeCompile=t=>{t.uniforms.uTime=kt,Gm(t),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vShorePos;`),t.vertexShader=t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vShorePos = vec2(position.x, position.z - 6.0);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
      uniform float uTime;
      varying vec3 vWorldPos;
      varying vec2 vShorePos;
      ${as}
      ${_b}
      ${Sr}
      float sandNoise(vec3 p){
        vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(mix(pcg3d(i),pcg3d(i+vec3(1,0,0)),f.x),mix(pcg3d(i+vec3(0,1,0)),pcg3d(i+vec3(1,1,0)),f.x),f.y),
                   mix(mix(pcg3d(i+vec3(0,0,1)),pcg3d(i+vec3(1,0,1)),f.x),mix(pcg3d(i+vec3(0,1,1)),pcg3d(i+vec3(1,1,1)),f.x),f.y),f.z);
      }
      float sandHeight(vec3 p){
        float bend=sandNoise(p*.7)*4.0;
        return sin((p.x*.82+p.z*.57)*39.27+bend)*.0025+sandNoise(p*9.)*.0008;
      }
    `),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float large = sandNoise(vWorldPos * .35);
      diffuseColor.rgb *= .97 + .06 * large;
      float sandCa = causticLight(vWorldPos, uTime);
      float sandCaDepth = (1.0 - smoothstep(${(Be.waterY-.2).toFixed(3)}, ${(Be.waterY+.1).toFixed(3)}, vWorldPos.y));
      diffuseColor.rgb += vec3(.24, .44, .40) * sandCa * sandCaDepth * ${(e*1.8).toFixed(3)};
      // The same shore-wave function sets the foam and the drying wet sand.
      vec3 sw=shoreWave(vShorePos,uTime);
      float foam=sw.y;
      float shoreWet=sw.z;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.92,.98,.95),foam*.55);
      diffuseColor.rgb*=1.0-shoreWet*.22;
      diffuseColor.rgb*=mix(1.0,0.62,1.0-smoothstep(2.4,3.0,vWorldPos.y));
      // The seabed itself is always pale sand. Deep-water extinction belongs
      // to the water surface, which knows the actual thickness of the water.
    `),t.fragmentShader=t.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      // Wet sand is darker and shines while it dries slowly after a wave.
      roughnessFactor=mix(roughnessFactor,0.22,shoreWet);
    `),t.fragmentShader=t.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      float sh=sandHeight(vWorldPos);
      float se=0.02;
      float shx=sandHeight(vWorldPos+vec3(se,0.,0.));
      float shy=sandHeight(vWorldPos+vec3(0.,se,0.));
      float shz=sandHeight(vWorldPos+vec3(0.,0.,se));
      vec3 sgradW=vec3(shx-sh,shy-sh,shz-sh)/se;
      vec3 snW=normalize((vec4(normal,0.)*viewMatrix).xyz);
      vec3 stW=normalize(cross(snW,vec3(0.,1.,0.001)));
      vec3 sbW=normalize(cross(snW,stW));
      vec3 spW=normalize(snW-(stW*dot(sgradW,stW)+sbW*dot(sgradW,sbW)));
      normal=normalize((viewMatrix*vec4(spW,0.)).xyz);
    `)},s.customProgramCacheKey=()=>`caustics-${e}`}function Gh(s,e,t=0,n={}){const i={sediment:["#a88a62","#65503a","#c8ae86"],limestone:["#9a9a8c","#6a6c62","#c4c2b2"],basalt:["#343a40","#111820","#59616a"],geode:["#4a424e","#211c28","#75677e"],groundwater:["#2a2624","#14100e","#4a3a32"],mantle:["#8a2a12","#2a0804","#c84a16"]},r=i[e]??i.sediment,o=n.hot??e==="mantle",a=n.bump??.025;s.onBeforeCompile=l=>{if(l.uniforms.uTime=kt,l.uniforms.uRockA={value:new $(r[0])},l.uniforms.uRockB={value:new $(r[1])},l.uniforms.uRockC={value:new $(r[2])},l.uniforms.uRockSeed={value:t*.173},l.uniforms.uRockHot={value:o?1:0},l.uniforms.uRockBump={value:a},l.uniforms.uCutLight={value:n.cut?1:0},n.cave&&Object.assign(l.uniforms,n.cave),Gm(l),l.vertexShader=l.vertexShader.replace("varying vec3 vWorldPos;","varying vec3 vWorldPos; varying vec3 vRockWorld; varying vec3 vCutPos; varying vec3 vRockClosed;"),l.vertexShader=l.vertexShader.replace("vWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;","vWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vRockWorld = vWorldPos; vCutPos = position; vRockClosed = vec3(position.x, position.y, position.z - 6.0);"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
      uniform float uTime,uRockSeed,uRockHot,uRockBump,uCutLight;
      uniform vec3 uRockA,uRockB,uRockC;
      ${n.cave?"uniform vec2 uCaveCenter,uCaveRadius; uniform float uCaveSeed,uCaveOn;":""}
      varying vec3 vWorldPos; varying vec3 vRockWorld; varying vec3 vCutPos; varying vec3 vRockClosed;
      ${as}
      float rockNoise(vec3 p){
        vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(mix(pcg3d(i),pcg3d(i+vec3(1,0,0)),f.x),mix(pcg3d(i+vec3(0,1,0)),pcg3d(i+vec3(1,1,0)),f.x),f.y),
                   mix(mix(pcg3d(i+vec3(0,0,1)),pcg3d(i+vec3(1,0,1)),f.x),mix(pcg3d(i+vec3(0,1,1)),pcg3d(i+vec3(1,1,1)),f.x),f.y),f.z);
      }
      float rockFbm(vec3 p){ float v=0.,a=.5; for(int i=0;i<4;i++){v+=rockNoise(p)*a;p=p*2.03+vec3(17.1,-9.2,7.7);a*=.5;}return v; }
      float rockHeight(vec3 p){ return rockFbm(p*2.0+uRockSeed)*.85+rockNoise(p*6.0)*.15; }
    `),n.cave){const c=`
        vec2 cq2=vec2(vCutPos.z-uCaveCenter.x,vCutPos.y-uCaveCenter.y);
        float ca2=atan(cq2.y/uCaveRadius.y,cq2.x/uCaveRadius.x);
        float cr2=length(cq2/uCaveRadius);
        float co2=1.0+0.07*sin(ca2*3.0+uCaveSeed)+0.05*sin(ca2*7.0+uCaveSeed*1.7)+0.035*sin(ca2*13.0+uCaveSeed*2.9)+0.02*sin(ca2*23.0+uCaveSeed*4.1);
        float band=cr2-co2;
        if(band>0.0&&band<0.22){
          float b1=smoothstep(0.0,0.02,band)*(1.0-smoothstep(0.03,0.05,band));
          float b2=smoothstep(0.05,0.07,band)*(1.0-smoothstep(0.08,0.10,band));
          float b3=smoothstep(0.10,0.12,band)*(1.0-smoothstep(0.13,0.16,band));
          float b4=smoothstep(0.16,0.18,band)*(1.0-smoothstep(0.19,0.22,band));
          vec3 ag=vec3(0.55,0.55,0.58)*b1+vec3(0.90,0.90,0.88)*b2+vec3(0.55,0.72,0.85)*b3+vec3(0.92,0.92,0.90)*b4;
          diffuseColor.rgb=mix(diffuseColor.rgb,ag,clamp(b1+b2+b3+b4,0.0,1.0)*0.85);
        }
      `;l.fragmentShader=l.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
        if(uCaveOn>.5){
          vec2 cq=vec2(vCutPos.z-uCaveCenter.x,vCutPos.y-uCaveCenter.y);
          float ca=atan(cq.y/uCaveRadius.y,cq.x/uCaveRadius.x);
          float cr=length(cq/uCaveRadius);
          float co=1.0+0.07*sin(ca*3.0+uCaveSeed)+0.05*sin(ca*7.0+uCaveSeed*1.7)+0.035*sin(ca*13.0+uCaveSeed*2.9)+0.02*sin(ca*23.0+uCaveSeed*4.1);
          if(cr<co) discard;
        }
      `),l.fragmentShader=l.fragmentShader.replace("diffuseColor.rgb+=vec3(.25,.04,.005)*heat*0.5;",`diffuseColor.rgb+=vec3(.25,.04,.005)*heat*0.5;${c}`)}l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      // Heat from the core at the lower spine, in closed-cube coordinates.
      float heat=exp(-length(vRockClosed-vec3(0.0,-9.0,-6.0))*0.7);
      vec3 rp=vRockWorld;
      float rw=rockFbm(rp*.55+uRockSeed);
      float rn=rockFbm(rp*2.1+vec3(rw*1.8)+uRockSeed);
      float rf=rockFbm(rp*8.5+uRockSeed);
      float rg=rockNoise(rp*42.0);
      vec3 rock=mix(uRockB,uRockA,smoothstep(.12,.88,rn));
      rock=mix(rock,uRockC,smoothstep(.52,.92,rf)*.38);
      rock*=.80+.34*rg;
      float grain=rockNoise(rp*60.0);
      rock*=.86+.28*grain;
      float strataBand=sin(rp.y*9.0+rw*5.0);
      rock*=.92+.08*strataBand;
      ${e==="sediment"?`
        float pebble=rockNoise(rp*9.0);
        rock*=1.-smoothstep(.72,.95,pebble)*.25;
        rock+=smoothstep(.80,.98,pebble)*.08;
      `:""}
      ${e==="limestone"?`
        float pit=smoothstep(.62,.78,rockFbm(rp*5.5));
        rock*=1.-pit*.38;
      `:""}
      ${e==="basalt"?`
        float crack=1.-smoothstep(.015,.11,abs(rockFbm(rp*1.45)-.5));
        rock*=1.-crack*.52;
        float column=rockNoise(vec3(rp.x*2.3,0.,rp.z*2.3));
        rock*=.86+column*.28;
      `:""}
      ${e==="geode"?"rock*=.82+rockFbm(rp*4.2)*.36;":""}
      ${e==="groundwater"?"rock*=.84+rockFbm(rp*3.1)*.32;":""}
      float rockFlow=0.;
      if(uRockHot>.5){
        float flowA=rockFbm(rp*.42+vec3(0.,uTime*.018,0.)+uRockSeed);
        float flowB=rockFbm(rp*.23+vec3(flowA*2.4,uTime*.012,0.)+uRockSeed);
        float stream=sin(rp.x*1.35+rp.z*.85+flowB*6.0-rp.y*.72+uTime*.025);
        float crust=rockFbm(rp*.75+uRockSeed);
        float crack=pow(1.-abs(stream),mix(14.,6.,heat))*smoothstep(.32,.68,crust);
        rockFlow=crack*(1.+heat*1.5);
        vec3 liquid=mix(vec3(.12,.018,.004),vec3(1.0,.19,.015)*(1.+heat),crack);
        rock=mix(rock*.45,liquid,smoothstep(.25,.75,crust)*.55+crack*.65);
      }
      diffuseColor.rgb*=rock;
      // Warm light and a deep-red glow on the rock around the core.
      diffuseColor.rgb+=vec3(.25,.04,.005)*heat*0.5;
    `),l.fragmentShader=l.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+(rn-.5)*.16,.08,1.);
    `),l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      // Direct slope samples: screen derivatives break into 2x2 steps at grazing light.
      float rh=rockHeight(vRockWorld);
      float re=0.015;
      float rhx=rockHeight(vRockWorld+vec3(re,0.,0.));
      float rhy=rockHeight(vRockWorld+vec3(0.,re,0.));
      float rhz=rockHeight(vRockWorld+vec3(0.,0.,re));
      vec3 rgradW=vec3(rhx-rh,rhy-rh,rhz-rh)/re;
      vec3 rnW=normalize((vec4(normal,0.)*viewMatrix).xyz);
      vec3 rtW=normalize(cross(rnW,vec3(0.,1.,0.001)));
      vec3 rbW=normalize(cross(rnW,rtW));
      vec3 rpW=normalize(rnW-(rtW*dot(rgradW,rtW)+rbW*dot(rgradW,rbW))*uRockBump);
      normal=normalize((viewMatrix*vec4(rpW,0.)).xyz);
    `),l.fragmentShader=l.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      ${o?"totalEmissiveRadiance+=vec3(1.,.12,.008)*rockFlow*(2.2+heat*2.0);":""}
      totalEmissiveRadiance+=vec3(.35,.02,.002)*heat*heat;
      if(uCutLight>.5){
        float waterGlow=exp(-abs(vWorldPos.y-.2)*.45)*.10;
        float coreGlow=exp(-length(vWorldPos-vec3(0.,-8.,-5.5))*.45)*.80;
        totalEmissiveRadiance+=vec3(.03,.16,.17)*waterGlow+vec3(.55,.12,.02)*coreGlow;
      }
    `)},s.customProgramCacheKey=()=>`world-rock-${e}-${o}-${a}`}function Wm(s,e=.12,t=1){s.onBeforeCompile=n=>{n.uniforms.uTime=kt,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`),n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float swayPhase = uTime * 1.15 + position.x * 1.7 + position.z * 2.1;
      // uv.y is the height along each ribbon/blade, so merged geometry sways
      // from its root instead of moving as a rigid world-space block.
      float swayWeight = pow(clamp(uv.y, 0.0, 1.0), 1.4);
      transformed.x += sin(swayPhase) * ${e.toFixed(3)} * swayWeight;
      transformed.z += cos(swayPhase * .73) * ${(e*.45).toFixed(3)} * swayWeight;
    `)},s.customProgramCacheKey=()=>`sway-uv-${e}`}function Xm(s){s.onBeforeCompile=e=>{e.uniforms.uTime=kt,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`),e.vertexShader=e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
        float fishPhase = instanceMatrix[3].x * 1.7 + instanceMatrix[3].z * 2.3;
        float fishBend = sin(uTime * 7.0 + fishPhase + position.z * 5.0);
        transformed.x += fishBend * .04 * (position.z + .32);
      #endif
    `)},s.customProgramCacheKey=()=>"fish-swim"}function Pb(s){s.onBeforeCompile=e=>{e.uniforms.uTime=kt,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`),e.vertexShader=e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float wing = abs(position.x);
      transformed.y += sin(uTime * 1.35 - wing * 1.1) * wing * .22;
      transformed.y += sin(uTime * 1.35 - wing * 1.1 - .7) * .035;
    `)},s.customProgramCacheKey=()=>"manta-flap"}function Ib(s){const e=yt(s),t=[],n=[];for(let r=0;r<=16;r++){const o=r/16;n.push(new w(0,Math.sin(o*Math.PI)*.62-o*o*1.25,o*3.4))}const i=an(n,.02,36,6);Zt(i,"#5a8a42"),t.push(i);for(let r=2;r<16;r++){const o=r/16,a=n[r],l=(.22+Math.sin(o*Math.PI)*.95)*(.85+e()*.3);for(const c of[-1,1]){const h=a.clone().add(new w(c*l,-.14-o*.26,.36+e()*.1)),d=a.clone().lerp(h,.5).add(new w(0,.06,-.02)),u=.032+Math.sin(o*Math.PI)*.026,f=c*u*.8,p=[a.x,a.y,a.z,d.x,d.y+u,d.z,h.x,h.y,h.z,a.x,a.y,a.z,h.x,h.y,h.z,d.x+f,d.y-u*.4,d.z+.04],v=new we;v.setAttribute("position",new ne(p,3)),v.computeVertexNormals();const m=new $().setHSL(.27+e()*.06,.52+e()*.18,.32+e()*.16);Zt(v,m),t.push(v)}}return Lt(t)}function Db(s,e,t,n,i,r,o,a,l){const c=yt(r),h=new ct;h.name="palm";const d=l??c()*Math.PI*2,u=Math.cos(d)*i,f=Math.sin(d)*i,p=new Vs([new w(0,0,0),new w(u*.18,n*.32,f*.18),new w(u*.58,n*.68,f*.58),new w(u,n,f)]),v=new Ce(new yi(p,32,.11,10,!1),o);v.castShadow=v.receiveShadow=!0,h.add(v);const m=new $e({color:"#8a6a42",roughness:.85}),g=[];for(let b=1;b<16;b++){const R=b/16,C=p.getPoint(R),D=p.getTangent(R),P=new Ri(.115,.018,5,12),F=new Vt().setFromUnitVectors(new w(0,0,1),D);P.applyQuaternion(F),P.translate(C.x,C.y,C.z),g.push(P)}h.add(new Ce(Lt(g),m));const x=p.getPoint(1),y=new $e({color:"#66502b",roughness:.78}),_=[];for(let b=0;b<4;b++){const R=new Yt(.11,10,8);R.translate(x.x+(c()-.5)*.28,x.y-.1-c()*.14,x.z+(c()-.5)*.28),_.push(R)}h.add(new Ce(Lt(_),y));const S=[],T=[],M=10;for(let b=0;b<M;b++){const R=new ct,C=Ib(r*31+b),D=new Ce(C,a);D.castShadow=!0,D.receiveShadow=!0,R.add(D),R.position.copy(x),R.rotation.y=b/M*Math.PI*2+c()*.25;const P=.05+c()*.5+b%3*.07;R.rotation.x=P,R.rotation.z=(c()-.5)*.14,R.scale.setScalar(.85+c()*.35),h.add(R),S.push(R),T.push(P)}return h.position.copy(s.localPoint(e,os(e,t),t)),h.scale.setScalar(.75),h.userData.groundFoot={x:e,z:t,y:os(e,t)},s.group.add(h),{group:h,fronds:S,bases:T,phase:c()*10}}function Hf(s,e){const t=yt(e),n=[],i=s.side==="left"?-1:1;for(let a=0;a<26;a++){const l=i*(.8+t()*4.6),c=Dr(l)+.9+t()*3.4;if(c>5.7||Math.abs(l)>5.7||Uc(l,c)<.55)continue;const h=os(l,c),d=5+Math.floor(t()*4);for(let u=0;u<d;u++){const f=t()*Math.PI*2,p=.16+t()*.26,v=.012+t()*.014,m=.05+t()*.09,g=Math.cos(f),x=Math.sin(f),y=l+(t()-.5)*.1,_=c+(t()-.5)*.1,S=new we;S.setAttribute("position",new ne([y-x*v,h,_+g*v,y+x*v,h,_-g*v,y+g*m,h+p,_+x*m],3)),S.setAttribute("uv",new ne([0,0,1,0,.5,1],2)),S.computeVertexNormals(),S.translate(0,0,6),Zt(S,new $().setHSL(.2+t()*.06,.42,.34+t()*.14)),n.push(S)}}if(!n.length)return;const r=new $e({vertexColors:!0,roughness:.8,side:xt});Wm(r,.035,1);const o=new Ce(Lt(n),r);o.castShadow=!0,s.group.add(o)}class Lb{palms=[];constructor(e){Hf(e[0],771),Hf(e[1],772);const t=new $e({map:Eb(),color:"#d8c3a0",roughness:.82}),n=new $e({vertexColors:!0,color:"#c8e89a",roughness:.65,side:xt,emissive:"#2a4a12",emissiveIntensity:.3,envMapIntensity:.35});[[e[0],-5,3.6,3.1,.85,11],[e[0],-4.6,4.8,2.6,.55,13],[e[0],-5.3,2.6,3.4,1,15],[e[1],5.2,4,1.8,1.15,12,-.35]].forEach(([r,o,a,l,c,h,d])=>this.palms.push(Db(r,o,a,l,c,h,t,n,d)))}update(e){for(const t of this.palms)t.fronds.forEach((n,i)=>{n.rotation.x=t.bases[i]+Math.sin(e*1.05+t.phase+i*.63)*.05+Math.sin(e*.37+i)*.02,n.rotation.z=Math.cos(e*.82+t.phase+i*.41)*.03})}}function Pn(s,e){return Zt(s,e),s}function Vl(s,e,t,n,i,r,o=0){return o&&s.rotateZ(o),s.rotateY(r),s.scale(i,i,i),s.translate(e,t,n),s}function qm(s,e,t=1){const n=yt(e),i=[],r=new $(s),o=(a,l,c,h,d)=>{const u=a.clone().addScaledVector(l,c),f=a.clone().lerp(u,.5).add(new w((n()-.5)*.09,0,(n()-.5)*.09)),p=an([a,f,u],h,5,4);if(Pn(p,r.clone().offsetHSL((n()-.5)*.03,0,(n()-.5)*.12)),i.push(p),d<=0){const m=new Yt(h*.4,4,3);m.translate(u.x,u.y,u.z),Pn(m,r.clone().offsetHSL(0,0,.12)),i.push(m);return}const v=d>2?3:2;for(let m=0;m<v;m++){const g=l.clone().add(new w((n()-.5)*1.5*t,n()*.5,(n()-.5)*1.5*t)).normalize();o(u,g,c*(.55+n()*.2),h*.64,d-1)}};return o(new w,new w(0,1,0),.3,.038,4),Lt(i)}function Ym(s,e){const t=new $(s).offsetHSL(0,-.06,.05),n=yt(e),i=y=>.93+.05*Math.sin(y*4+e*.37)+.02*Math.sin(y*3+e*.19),r=(y,_)=>.24+.035*_*_+.006*Math.sin(y*3+e*.23)*_,o=y=>.05-.03*y,a=new Jn(.105,.14,.24,6,1,!1);a.translate(0,.12,0),Pn(a,t.clone().multiplyScalar(.86));const l=[],c=[],h=[],d=(y,_,S,T)=>(l.push(y,_,S),c.push(T.r,T.g,T.b),l.length/3-1),u=3,f=32,p=d(0,r(0,0)+o(0)/2,0,t.clone()),v=d(0,r(0,0)-o(0)/2,0,t.clone().multiplyScalar(.65)),m=[],g=[];for(let y=1;y<=u;y++){const _=y/u,S=[],T=[];for(let M=0;M<f;M++){const b=M/f*Math.PI*2,R=.42*_*i(b),C=Math.cos(b)*R,D=Math.sin(b)*R,P=r(b,_),F=o(_)/2,L=t.clone().multiplyScalar(1+.25*_);S.push(d(C,P+F,D,L)),T.push(d(C,P-F,D,L.clone().multiplyScalar(.65)))}m.push(S),g.push(T)}for(let y=0;y<f;y++){const _=(y+1)%f;h.push(p,m[0][_],m[0][y]),h.push(v,g[0][y],g[0][_])}for(let y=0;y<u-1;y++)for(let _=0;_<f;_++){const S=(_+1)%f,T=m[y][_],M=m[y][S],b=m[y+1][_],R=m[y+1][S];h.push(T,M,b,M,R,b);const C=g[y][_],D=g[y][S],P=g[y+1][_],F=g[y+1][S];h.push(C,P,D,D,P,F)}for(let y=0;y<f;y++){const _=(y+1)%f,S=m[u-1][y],T=m[u-1][_],M=g[u-1][y],b=g[u-1][_];h.push(S,T,M,T,b,M)}for(let y=0;y<104;y++){const _=n()*Math.PI*2,S=.16+Math.sqrt(n())*.8,T=.42*S*i(_),M=Math.cos(_)*T,b=Math.sin(_)*T,R=r(_,S)+o(S)/2-.004,C=.05+n()*.05,D=.008+n()*.005,P=(n()-.5)*.018,F=(n()-.5)*.018,L=[];for(let G=0;G<3;G++){const z=_+G*Math.PI*2/3;L.push(d(M+Math.cos(z)*D,R,b+Math.sin(z)*D,t.clone()))}const O=d(M+P,R+C,b+F,t.clone().multiplyScalar(1.12));for(let G=0;G<3;G++)h.push(L[(G+1)%3],L[G],O);h.push(L[0],L[1],L[2])}const x=new we;return x.setAttribute("position",new ne(l,3)),x.setAttribute("color",new ne(c,3)),x.setIndex(h),x.computeVertexNormals(),Lt([a,x])}function Zm(s,e){const t=yt(e),n=[],i=new $(s),r=(o,a,l,c)=>{const h=o.clone().add(new w(Math.cos(a)*l,Math.sin(a)*l,(t()-.5)*.05)),d=Bs(o,h,.02*(c+1)/4,.012*(c+1)/4,5);Pn(d,i.clone().offsetHSL(0,0,.06)),n.push(d),c>0&&(r(h,a+.26+t()*.2,l*.74,c-1),r(h,a-.26-t()*.2,l*.74,c-1),c>2&&r(h,a+(t()-.5)*.2,l*.66,c-1))};for(let o=0;o<5;o++)r(new w((o-2)*.04,0,0),Math.PI/2+(o-2)*.17,.36,3);return Lt(n)}function $m(s,e){const t=yt(e),n=new Yt(.46,32,20),i=n.attributes.position,r=[],o=new $(s);for(let h=0;h<i.count;h++){const d=i.getX(h),u=i.getY(h),f=i.getZ(h),p=Math.sin(d*11+Math.sin(f*9)*2.4+u*6)+Math.sin(f*10+Math.sin(d*7)*1.8-u*4),m=1+p*.032+(t()-.5)*.018;i.setXYZ(h,d*m,u*m*.58,f*m);const g=1-Math.min(1,Math.abs(p)*1.6),x=o.clone().multiplyScalar(1-g*.72).offsetHSL(0,0,(t()-.5)*.04);r.push(x.r,x.g,x.b)}n.setAttribute("color",new ne(r,3)),n.computeVertexNormals(),n.translate(0,.18,0);const a=Oc(e%24,3);a.scale(.54,.2,.54),a.translate(0,.015,0);const l=a.attributes.position,c=[];for(let h=0;h<l.count;h++){const d=new $("#4a4a42").multiplyScalar(.72+Math.max(0,l.getY(h))*1.4);c.push(d.r,d.g,d.b)}return a.setAttribute("color",new ne(c,3)),Lt([a,n])}function Nb(s,e){const t=yt(e),n=[],i=new $(s),r=i.clone().multiplyScalar(.3);for(let o=0;o<6;o++){const a=.28+t()*.55,l=.07+t()*.08,c=(t()-.5)*.4,h=(t()-.5)*.4,d=(t()-.5)*.3,u=new Jn(l*.82,l,a,10,1,!0);u.rotateZ(d),u.translate(c,a/2,h),Pn(u,i),n.push(u);const f=new Ri(l*.82,.016,6,12);f.rotateX(Math.PI/2),f.rotateZ(d),f.translate(c,a,h),Pn(f,i.clone().offsetHSL(0,0,.08)),n.push(f);const p=new ks(l*.72,10);p.rotateX(-Math.PI/2),p.translate(c,a-.02,h),Pn(p,r),n.push(p)}return Lt(n)}function Jm(s,e){const t=yt(e),n=[],i=new $(s),r=new Jn(.15,.2,.12,14);r.translate(0,.06,0),Pn(r,i.clone().multiplyScalar(.6)),n.push(r);for(let o=0;o<30;o++){const a=o/30*Math.PI*2+t()*.2,l=.03+t()*.13,c=new w(Math.cos(a)*l,.12,Math.sin(a)*l),h=c.clone().add(new w(Math.cos(a)*(.08+t()*.12),.18+t()*.24,Math.sin(a)*(.08+t()*.12))),d=c.clone().lerp(h,.55).add(new w(0,.06,0)),u=an([c,d,h],.011+t()*.008,8,5);Pn(u,i.clone().offsetHSL(0,0,.12)),n.push(u)}return Lt(n)}function Ub(s,e){const t=yt(e),n=[],i=new $(s);for(let r=0;r<7;r++){const o=t()*Math.PI*2,a=.4+t()*.5,l=new w(Math.cos(o)*.08,0,Math.sin(o)*.08),c=l.clone().add(new w(Math.cos(o)*.1,a*.55,Math.sin(o)*.1)),h=l.clone().add(new w(Math.cos(o)*.22,a,Math.sin(o)*.22)),d=an([l,c,h],.025,10,6);Pn(d,i),n.push(d);for(let u=0;u<5;u++){const f=c.clone().lerp(h,u/5),p=new Yt(.035,6,5);p.translate(f.x,f.y,f.z),Pn(p,i.clone().offsetHSL(0,0,.1)),n.push(p)}}return Lt(n)}function Fb(s,e){const t=yt(s.side==="left"?2600:2601),n=s.side==="left"?-1:1;for(const i of[-1.4,.4,2,3.6])for(let r=0;r<13;r++){const o=n*(1.2+r*.38)+(t()-.5)*.45,a=i+(t()-.5)*.65,l=Mt(o,a);if(l>Be.waterY-.3||l<Ou-.45)continue;const c=Km(6e3+r*13+Math.round(i*10)+(s.side==="left"?0:100)),h=.42+t()*.48,d=s.localPoint(o,l-.11,a);if(Vl(c,d.x,d.y,d.z,h,t()*Math.PI),e.rocks.push(c),t()<.78){const u=1+Math.floor(t()*3);for(let f=0;f<u;f++){const p=(t()-.5)*.38,v=(t()-.5)*.38,m=o+p,g=a+v,x=Mt(m,g)+.18*h,y=t(),_=y<.2?qm("#e8798f",7100+r*17+f):y<.45?Ym("#e8a34f",7200+r*17+f):y<.68?$m("#e8798f",7250+r*17+f):y<.86?Jm("#c78aff",7300+r*17+f):Zm("#ff8a70",7400+r*17+f),S=s.localPoint(m,x,g);Vl(_,S.x,S.y,S.z,.2+t()*.34,t()*Math.PI*2),e[y<.68?"hard":"soft"].push(_)}}t()<.22&&s.obstacles.push({x:o,z:a,radius:.35})}}function Km(s){const e=Oc(s%32,3),t=e.attributes.position,n=[];for(let i=0;i<t.count;i++){const r=t.getX(i),o=t.getY(i),a=t.getZ(i),l=Math.max(0,.3-Math.abs(Ps(r*8+a*3,o*8+s)-.5))/.3,c=Math.max(0,Ps(r*5-a*2+s,o*5)-.62),h=new $().setHSL(.08+Math.sin(r*3+a*2)*.015,.12,.24+o*.07);h.multiplyScalar(1-l*.58+c*.45),o<-.15&&h.multiplyScalar(.48);const d=Math.max(0,Math.sin(r*7+a*5+o*3))*Math.max(0,o)*.85;h.lerp(new $("#4a6440"),d);const u=Math.max(0,Math.sin(r*9+a*7+o*5))*Math.max(0,o)*.55;h.lerp(new $("#c46a8a"),u);const f=Math.max(0,Math.sin(r*13-a*11+o*7))*Math.max(0,o)*.35;h.lerp(new $("#8a6a9a"),f),n.push(h.r,h.g,h.b),t.setY(i,o*.55)}return e.setAttribute("color",new ne(n,3)),e.computeVertexNormals(),e}const Ob=[{x:-4.6,z:-2.8,type:"table",n:16,scale:1.15},{x:-4.9,z:-1.2,type:"fan",n:9,scale:1.15},{x:-4.4,z:.2,type:"brain",n:11,scale:.95},{x:-3.9,z:1.4,type:"table",n:10,scale:1.05},{x:-3.2,z:2.2,type:"soft",n:11,scale:.85},{x:-5.2,z:1.6,type:"sponge",n:9,scale:.95},{x:-2.6,z:-3.6,type:"brain",n:12,scale:1.05},{x:-1.8,z:-2.8,type:"anemone",n:12,scale:.75},{x:-3.6,z:-2,type:"table",n:7,scale:.8},{x:-5,z:-3.4,type:"soft",n:8,scale:.9},{x:-1.8,z:-2.8,type:"fan",n:14,scale:.95},{x:-2.4,z:-.6,type:"fan",n:8,scale:.85},{x:-1.5,z:-.8,type:"anemone",n:10,scale:.7},{x:-3.8,z:-3.8,type:"brain",n:10,scale:.9},{x:-1.6,z:5.2,type:"table",n:10,scale:.85},{x:-2.2,z:6.4,type:"branch",n:12,scale:.85},{x:-1.4,z:7.4,type:"anemone",n:10,scale:.75},{x:-3,z:2.8,type:"branch",n:12,scale:.9},{x:-4,z:3.4,type:"fan",n:9,scale:.9},{x:-2.4,z:1.8,type:"table",n:9,scale:.85},{x:-3.6,z:2.6,type:"brain",n:9,scale:.85}],zb=[{x:4.6,z:-2.6,type:"table",n:11,scale:1.1},{x:4.9,z:-.8,type:"fan",n:7,scale:1},{x:4.2,z:.8,type:"brain",n:8,scale:.9},{x:3.4,z:1.8,type:"table",n:7,scale:.95},{x:2.6,z:-3.4,type:"soft",n:9,scale:.85},{x:5.1,z:1.2,type:"sponge",n:7,scale:.9},{x:1.8,z:-2.6,type:"anemone",n:9,scale:.75},{x:3.8,z:-1.8,type:"brain",n:8,scale:1},{x:1.8,z:-2.8,type:"fan",n:12,scale:.95},{x:2.4,z:-.6,type:"table",n:8,scale:.85},{x:1.5,z:-.8,type:"anemone",n:10,scale:.7},{x:3.8,z:-3.8,type:"brain",n:9,scale:.9},{x:1.6,z:5.4,type:"table",n:10,scale:.85},{x:2.2,z:6.6,type:"branch",n:12,scale:.85},{x:1.4,z:7.6,type:"anemone",n:10,scale:.75},{x:3,z:2.6,type:"branch",n:11,scale:.9},{x:4,z:3.2,type:"fan",n:8,scale:.9},{x:2.4,z:1.6,type:"table",n:9,scale:.85},{x:3.6,z:2.4,type:"brain",n:8,scale:.85}],Wf=["#ff5f8f","#ff914d","#b07cff","#ffd166","#ef476f","#ff6f61","#f7a8c4","#ffb347"];class Bb{hard=[];soft=[];glow=[];rocks=[];add(e,t,n,i,r,o,a="hard",l=.02){const c=Mt(n,i)-l,h=t.localPoint(n,c,i);Vl(e,h.x,h.y,h.z,r,o),this[a].push(e)}build(e){const t=new ct;if(t.name=`reef-${e.side}`,t.userData.underwater=!0,this.hard.length){const n=new $e({vertexColors:!0,roughness:.52,metalness:.03}),i=new Ce(Lt(this.hard),n);i.castShadow=!1,i.receiveShadow=!0,t.add(i)}if(this.soft.length){const n=new $e({vertexColors:!0,roughness:.6,side:xt});Wm(n,.08,1.4);const i=new Ce(Lt(this.soft),n);i.castShadow=!1,t.add(i)}if(this.glow.length){const n=new $e({vertexColors:!0,roughness:.4,emissive:"#4a1030",emissiveIntensity:.35}),i=new Ce(Lt(this.glow),n);t.add(i)}if(this.rocks.length){const n=new $e({vertexColors:!0,roughness:.9,flatShading:!1});Gh(n,"limestone",71,{bump:.055});const i=new Ce(Lt(this.rocks),n);i.castShadow=!1,i.receiveShadow=!0,t.add(i)}return e.group.add(t),t}}function kb(s,e){const t=yt(s.side==="left"?2800:2801),n=s.side==="left"?-1:1,i=["#e8d9c2","#d9b8a8","#c9b4d8","#e8cfa8"];for(let r=0;r<76;r++){const o=n*(.8+t()*4.7),a=-4.8+t()*9.8,l=Mt(o,a);if(l>Be.waterY-.3||l<Ou-.45)continue;const c=r%7===0;let h;if(c){const u=new Ei;for(let f=0;f<10;f++){const p=f/10*Math.PI*2-Math.PI/2,v=f%2===0?.1+t()*.025:.035,m=Math.cos(p)*v,g=Math.sin(p)*v;f===0?u.moveTo(m,g):u.lineTo(m,g)}u.closePath(),h=new qi(u,{depth:.025,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:1}),h.rotateX(-Math.PI/2),Pn(h,r%2===0?"#d98a4a":"#a87ac0")}else{h=new Yt(1,10,6,0,Math.PI*2,0,Math.PI/2);const u=.035+t()*.045;h.scale(u,u*.32,u*.78),h.rotateY(t()*Math.PI*2),Pn(h,i[r%i.length])}const d=s.localPoint(o,l+.006,a);h.translate(d.x,d.y,d.z),e.hard.push(h)}}function Vb(s,e){const t=yt(s.side==="left"?2100:2101),n=s.side==="left"?-1:1;for(let r=0;r<7;r++){const o=n*(2.2+t()*2.6),a=-3.6+t()*4.4;if(!(Mt(o,a)>Be.waterY-.4))for(let l=0;l<8;l++){const c=o+(t()-.5)*.8,h=a+(t()-.5)*.8;if(Mt(c,h)>Be.waterY-.3)continue;const d=.55+t()*.85,u=.035+t()*.05;if(Mt(c,h)+d>Be.waterY-.1)continue;const f=14,p=[],v=[],m=[],g=new $().setHSL(.26+t()*.06,.45,.16+t()*.1);for(let S=0;S<=f;S++){const T=S/f,M=Math.sin(T*3+l)*.12*T,b=u*(1-T*.75);p.push(-b+M,T*d,0,b+M,T*d,0);const R=g.clone().offsetHSL(0,0,T*.08);if(m.push(R.r,R.g,R.b,R.r,R.g,R.b),S<f){const C=S*2;v.push(C,C+1,C+2,C+1,C+3,C+2)}}const x=new we;x.setAttribute("position",new ne(p,3)),x.setAttribute("color",new ne(m,3));const y=[];for(let S=0;S<=f;S++){const T=S/f;y.push(0,T,1,T)}x.setAttribute("uv",new ne(y,2)),x.setIndex(v),x.computeVertexNormals(),x.rotateY(t()*Math.PI);const _=s.localPoint(c,Mt(c,h),h);x.translate(_.x,_.y,_.z),e.soft.push(x)}}const i={x:n*2.2,z:-2};s.grassCentre=i;for(let r=0;r<70;r++){const o=i.x+(t()-.5)*1.6,a=i.z+(t()-.5)*1.6;if(Mt(o,a)>Be.waterY-.2)continue;const l=.2+t()*.45,c=.02+t()*.025;if(Mt(o,a)+l>Be.waterY-.1)continue;const h=new pi(c,l,1,5);h.translate(0,l/2,0),h.rotateY(t()*Math.PI),Pn(h,new $().setHSL(.25+t()*.06,.5,.28+t()*.12));const d=s.localPoint(o,Mt(o,a),a);h.translate(d.x,d.y,d.z),e.soft.push(h)}}class Gb{constructor(e){for(const t of e){const n=new Bb,i=t.side==="left"?Ob:zb,r=yt(t.side==="left"?3100:3101);i.forEach((o,a)=>{for(let h=0;h<3;h++){const d=o.x+(r()-.5)*1.4,u=o.z+(r()-.5)*1.4;if(Mt(d,u)>Be.waterY-.2)continue;const f=Km(4e3+a*7+h+(t.side==="left"?0:50));Pn(f,new $().setHSL(.08+r()*.04,.14,.16+r()*.1));const p=t.localPoint(d,Mt(d,u)-.16,u);Vl(f,p.x,p.y,p.z,.3+r()*.45,r()*Math.PI),n.rocks.push(f)}t.obstacles.push({x:o.x,z:o.z,radius:.7});const l=Wf[a%Wf.length],c=Math.round(o.n*1.7);for(let h=0;h<c;h++){const d=r()*Math.PI*2,u=Math.sqrt(r())*1.15,f=o.x+Math.cos(d)*u,p=o.z+Math.sin(d)*u,v=Mt(f,p);if(v>Be.waterY-.22||v<Ou-.4)continue;let m=o.scale*(.55+r()*1.15);o.type==="brain"&&h%7===0&&(m*=1.5),o.type==="table"&&h%6===0&&(m*=1.35);const g=r()*Math.PI*2,x=o.type==="anemone"?"glow":o.type==="soft"||o.type==="fan"?"soft":"hard";let y;const _=new $(l).offsetHSL((r()-.5)*.04,0,(r()-.5)*.1);switch(o.type){case"branch":y=qm("#"+_.getHexString(),5e3+a*31+h);break;case"table":y=Ym("#"+_.getHexString(),5100+a*31+h);break;case"fan":y=Zm("#"+_.getHexString(),5200+a*31+h);break;case"brain":{const S=["#ff7f6e","#ffb347","#ef476f","#f7a8c4"];y=$m(S[h%S.length],5300+a*31+h);break}case"sponge":y=Nb("#"+_.getHexString(),5400+a*31+h);break;case"anemone":y=Jm("#"+_.getHexString(),5500+a*31+h);break;default:y=Ub("#"+_.getHexString(),5600+a*31+h);break}y.computeBoundingBox(),!(v+y.boundingBox.max.y*m>Be.waterY-.02)&&n.add(y,t,f,p,m,g,x,.03)}}),Fb(t,n),kb(t,n),Vb(t,n),n.build(t)}}}const Ou=-3.4;function Hb(s,e=3){const t=[],n=i=>s[Pt(i,0,s.length-1)];for(let i=0;i<s.length-1;i++){const r=n(i-1),o=n(i),a=n(i+1),l=n(i+2);for(let c=0;c<e;c++){const h=c/e,d=h*h,u=d*h,f=(p,v,m,g)=>.5*(2*v+(-p+m)*h+(2*p-5*v+4*m-g)*d+(-p+3*v-3*m+g)*u);t.push({z:f(r.z,o.z,a.z,l.z),y:f(r.y??0,o.y??0,a.y??0,l.y??0),w:Math.max(.0015,f(r.w,o.w,a.w,l.w)),h:Math.max(.0015,f(r.h,o.h,a.h,l.h))})}}return t.push(s[s.length-1]),t}function zc(s,e=20,t,n=3){s=Hb(s,n);const i=[],r=[],o=[],a=[],l=new $(t.back),c=new $(t.belly),h=t.square??1,d=t.softBorder??.35,u=new $;for(let p=0;p<s.length;p++){const v=s[p];for(let m=0;m<=e;m++){const g=m/e*Math.PI*2,x=Math.cos(g),y=Math.sin(g),_=Math.sign(x)*Math.pow(Math.abs(x),h)*v.w,S=(v.y??0)+Math.sign(y)*Math.pow(Math.abs(y),h)*v.h;i.push(_,S,v.z),o.push(m/e,p/(s.length-1));const T=pt(-d,d+.25,y);u.copy(c).lerp(l,T),t.colorFn?.(u,_,S,v.z,y),r.push(u.r,u.g,u.b)}}for(let p=0;p<s.length-1;p++)for(let v=0;v<e;v++){const m=p*(e+1)+v,g=m+1,x=m+e+1,y=x+1;a.push(m,x,g,g,x,y)}for(const p of[0,s.length-1]){const v=s[p],m=i.length/3;i.push(0,v.y??0,v.z),u.copy(c).lerp(l,.55),r.push(u.r,u.g,u.b),o.push(.5,p/(s.length-1));const g=p*(e+1);for(let x=0;x<e;x++)p===0?a.push(m,g+x,g+x+1):a.push(m,g+x+1,g+x)}const f=new we;return f.setAttribute("position",new ne(i,3)),f.setAttribute("color",new ne(r,3)),f.setAttribute("uv",new ne(o,2)),f.setIndex(a),f.computeVertexNormals(),f}function Cs(s,e=.018){const t=new Ei;t.moveTo(s[0][0],s[0][1]),t.splineThru(s.slice(1).map(([i,r])=>new Q(i,r))),t.closePath();const n=new qi(t,{depth:e,bevelEnabled:!0,bevelSize:e*.35,bevelThickness:e*.35,bevelSegments:2,curveSegments:20});return n.rotateY(-Math.PI/2),n.translate(e*.5,0,0),n.computeVertexNormals(),n}function No(s,e=.82,t=.34,n=-.58,i=.14){const a=[],l=[],c=[];for(let d=0;d<=16;d++){const u=d/16,f=t*(1-u*.92)*(.75+.25*Math.sin(u*Math.PI)),p=.42+n*u-.1*Math.sin(u*Math.PI);for(let v=0;v<=6;v++){const m=v/6,g=s*(.06+e*u),x=p+(m-.35)*f,y=-.035-i*u+Math.sin(m*Math.PI)*.045*(1-u*.5)-.02*u*u;a.push(g,y,x),l.push(u,m)}}for(let d=0;d<16;d++)for(let u=0;u<6;u++){const f=d*7+u,p=f+1,v=f+6+1,m=v+1;s>0?c.push(f,v,p,p,v,m):c.push(f,p,v,p,m,v)}const h=new we;return h.setAttribute("position",new ne(a,3)),h.setAttribute("uv",new ne(l,2)),h.setIndex(c),h.computeVertexNormals(),h}function Wb(){const t=[],n=[],i=[],r=[],o=new $("#1d3f52"),a=new $("#e2ecec"),l=new $;for(let h=0;h<36;h++){const d=-1+2*h/35,u=Math.abs(d),f=d*1.62,p=.1-.34*u-.06*u*u,v=.64*(1-u*.9)*(1-u*.25)+.012,m=.16*(1-u*.9)+.005,g=-.02-.2*u*u;for(let x=0;x<=18;x++){const y=x/18*Math.PI*2,_=Math.cos(y),S=Math.sin(y),T=p+_*v,M=g+S*m;if(t.push(f,M,T),i.push(h/35,x/18),l.copy(a).lerp(o,pt(-.25,.35,S)),S>.2&&u<.8){const b=Math.sin(f*15+T*11)*Math.sin(T*19-f*6);l.lerp(new $("#4a7484"),Math.max(0,b)*.18)}if(S<-.3){const b=Math.sin(f*23+T*17)*Math.sin(T*29-f*13);l.lerp(new $("#2a4a58"),Math.max(0,b)*.35)}n.push(l.r,l.g,l.b)}}for(let h=0;h<35;h++)for(let d=0;d<18;d++){const u=h*19+d,f=u+1,p=u+18+1,v=p+1;r.push(u,p,f,f,p,v)}const c=new we;return c.setAttribute("position",new ne(t,3)),c.setAttribute("color",new ne(n,3)),c.setAttribute("uv",new ne(i,2)),c.setIndex(r),c.computeVertexNormals(),c}function Xb(){const t=[],n=[],i=[],r=c=>1+.1*Math.sin(c)-.055*Math.cos(c*2);for(let c=0;c<=20;c++){const h=c/20;for(let d=0;d<=64;d++){const u=d/64*Math.PI*2,f=Math.cos(u)*.52*h*r(u),p=Math.sin(u)*.66*h*(1+.08*Math.sin(u)),v=.26*Math.sqrt(Math.max(0,1-h*h))-.02+Math.cos(u*3)*.006*h;t.push(f,v,p),n.push(f/.94+.5,p/1.22+.5)}}for(let c=0;c<20;c++)for(let h=0;h<64;h++){const d=c*65+h,u=d+1,f=d+64+1,p=f+1;i.push(d,f,u,u,f,p)}const o=t.length/3;for(let c=0;c<=64;c++){const h=c/64*Math.PI*2,d=Math.cos(h)*.52*r(h),u=Math.sin(h)*.66*(1+.08*Math.sin(h));t.push(d,-.1,u),n.push(d/.94+.5,u/1.22+.5)}const a=t.length/3;t.push(0,-.1,0),n.push(.5,.5);for(let c=0;c<64;c++){const h=1300+c,d=h+1,u=o+c,f=u+1;i.push(h,u,d,d,u,f),i.push(a,f,u)}const l=new we;return l.setAttribute("position",new ne(t,3)),l.setAttribute("uv",new ne(n,2)),l.setIndex(i),l.computeVertexNormals(),l}function Xf(){return[{z:-1.62,y:0,w:.012,h:.022},{z:-1.46,y:0,w:.026,h:.038},{z:-1.25,y:.005,w:.045,h:.06},{z:-1,y:.008,w:.065,h:.085},{z:-.72,y:.01,w:.095,h:.12},{z:-.42,y:.01,w:.13,h:.155},{z:-.1,y:.008,w:.16,h:.18},{z:.2,y:.004,w:.18,h:.195},{z:.48,y:0,w:.175,h:.18},{z:.72,y:-.004,w:.162,h:.16},{z:.95,y:-.006,w:.15,h:.14},{z:1.15,y:-.006,w:.132,h:.112},{z:1.31,y:-.004,w:.108,h:.082},{z:1.43,y:0,w:.074,h:.052},{z:1.51,y:.004,w:.01,h:.01}]}function jm(s=1,e=1){return[{z:-.34,w:.012*e,h:.022*s},{z:-.28,w:.025*e,h:.05*s},{z:-.2,w:.045*e,h:.085*s},{z:-.1,w:.068*e,h:.125*s},{z:0,w:.08*e,h:.155*s},{z:.1,w:.078*e,h:.15*s},{z:.2,w:.062*e,h:.12*s},{z:.28,w:.042*e,h:.08*s},{z:.34,w:.022*e,h:.04*s},{z:.38,w:.005*e,h:.01*s}]}function qb(s,e=.08,t=2.4){s.onBeforeCompile=n=>{n.uniforms.uTime=kt,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`),n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float swimWeight=smoothstep(.65,-1.05,position.z);
      transformed.x+=sin(uTime*${t.toFixed(2)}+position.z*2.35)*${e.toFixed(3)}*swimWeight*swimWeight;
    `)},s.customProgramCacheKey=()=>`swim-bend-${e}-${t}`}function Yb(s,e,t,n,i){const r=n==="left"?-5.65+i:.22+i,o=n==="left"?-.22-i:5.65-i;return new w(Pt(s,r,o),e,Pt(t,-5.55+i,5.55-i))}const Zb=new w(0,0,1),po=new w(0,1,0),Hh={value:0},Gl=new Ge,Hl=new Vt,Wl=new w,Va=new w,qf=new Ge,fr=new w,Yf=new w,$b=new Vt,Zf=new $,Jb=new $("#b8d4d8");function Jt(s,e=.48,t=0,n="#000000",i=0){return new $e({color:s,roughness:e,metalness:t,emissive:n,emissiveIntensity:i})}function Qe(s,e,t,n){const i=new Ce(e,t);return n&&i.position.copy(n),s.add(i),i}function zu(s,e,t=0){if(!(e.lengthSq()<1e-8)&&(Va.copy(e).normalize(),fr.crossVectors(po,Va),fr.lengthSq()<1e-6?fr.set(1,0,0):fr.normalize(),Yf.crossVectors(Va,fr).normalize(),qf.makeBasis(fr,Yf,Va),s.setFromRotationMatrix(qf),t!==0)){const n=Math.max(-Math.PI/9,Math.min(Math.PI/9,t));s.multiply($b.setFromAxisAngle(Zb,n))}}function Ga(s,e,t=0){zu(s.quaternion,e,t)}function Kb(s,e,t){let n=-1/0;for(let i=-1;i<=1;i++)for(let r=-1;r<=1;r++)n=Math.max(n,Mt(s+i*t*.78,e+r*t*.78));return n}function mo(s,e,t){const n=Yb(e.x,e.y,e.z,s.side,t);e.x=n.x,e.z=n.z;const r=Kb(e.x,e.z,t)+Math.max(.14,t*.6),o=Be.waterY-Math.max(.14,t*.42);return e.y=o>r?Pt(e.y,r,o):o,e}function jb(s,e,t=!1,n=1,i=1){const r=[],o=zc(jm(n,i),18,{back:s,belly:"#e8f2ef",square:.82,softBorder:.45,colorFn:t?(c,h,d,u)=>{(Math.abs(u-.14)<.035||Math.abs(u-.02)<.03||Math.abs(u+.16)<.03)&&c.lerp(new $("#fff8e8"),.75)}:void 0});r.push(o);const a=Cs([[-.3,0],[-.58,.24*n],[-.5,0],[-.58,-.24*n],[-.3,0]],.01);Zt(a,e),r.push(a);const l=Cs([[-.18,.06*n],[-.04,.28*n],[.1,.24*n],[0,.06*n]],.008);Zt(l,e),r.push(l);for(const c of[-1,1]){const h=No(c,.16,.1,-.14,.03);h.scale(.6,.6,.6),Zt(h,e),r.push(h);const d=rn(.012,.012,.012,10,8);d.translate(c*.048,.042,.26),Zt(d,"#071018"),r.push(d)}return Lt(r)}function Qb(){const s=[];s.push(zc(jm(.72,.55),6,{back:"#d9edf2",belly:"#e8f2ef",softBorder:.45},1));const e=new we;e.setAttribute("position",new ne([0,0,-.28,0,.15,-.56,0,0,-.47,0,0,-.28,0,0,-.47,0,-.15,-.56],3)),e.computeVertexNormals(),s.push(e);const t=new we;t.setAttribute("position",new ne([0,.07,-.16,0,.2,-.04,0,.07,.06],3)),t.computeVertexNormals(),s.push(t);for(const n of[-1,1]){const i=new we;i.setAttribute("position",new ne([n*.03,0,.08,n*.12,-.025,-.08,n*.03,0,-.06],3)),i.computeVertexNormals(),s.push(i),s.push(rn(.012,.012,.012,6,4).translate(n*.035,.035,.25))}return Lt(s)}class ew{constructor(e,t,n){this.half=e;const i=Qb(),r=new $e({vertexColors:!0,roughness:.38,metalness:.22,side:xt});r.envMapIntensity=.48,Xm(r),this.mesh=new Us(i,r,t),this.mesh.name=`silver-school-${e.side}`,this.mesh.userData.margin=.07,this.mesh.instanceMatrix.setUsage(ou),this.mesh.frustumCulled=!1;const o=yt(n),a=o()*8;this.phase=e.side==="left"?1.04:a,this.baseX=e.side==="left"?-2.75:2.75;for(let l=0;l<t;l++){const c=l/Math.max(1,t-1),h=Math.pow(Math.sin(Math.PI*c),.65),d=new $().setHSL(.54+o()*.04,.16+o()*.12,.43+o()*.14);this.fish.push({along:(c-.5)*3.4,lateral:(o()-.5)*(.2+h*.8),vertical:(o()-.5)*(.16+h*.85),scale:.25+o()*.1,phase:o()*Math.PI*2,color:d}),this.mesh.setColorAt(l,d)}this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),e.life.add(this.mesh)}half;mesh;shift=new w;fish=[];phase;baseX;center=new w;forward=new w;right=new w;p=new w;dir=new w;update(e){const t=e*.2+this.phase;this.center.set(this.baseX+Math.sin(t)*.25,-1.25+Math.sin(t*1.7)*.18,-3.3+Math.cos(t)*.9),this.center.add(this.shift);const n=Math.sin(Pt((e-3.6)/2.4)*Math.PI);this.center.x+=(this.half.side==="left"?-1:1)*n*.9,this.forward.set(Math.cos(t)*.25*.2,Math.cos(t*1.7)*.18*1.7*.2,-Math.sin(t)*.9*.2).normalize(),this.right.crossVectors(po,this.forward).normalize();const i=Math.abs(Math.sin(t));for(let r=0;r<this.fish.length;r++){const o=this.fish[r],a=r/Math.max(1,this.fish.length-1),l=Math.pow(Math.sin(Math.PI*a),.65),c=Math.sin(a*Math.PI*2.2+e*.35)*.42*l,h=Math.sin(e*1.9+o.phase)*.025;this.p.copy(this.center).addScaledVector(this.forward,o.along).addScaledVector(this.right,o.lateral+c).addScaledVector(po,o.vertical+Math.sin(a*Math.PI*1.5+e*.25)*.1*l+h),mo(this.half,this.p,.28),this.dir.copy(this.forward).addScaledVector(this.right,Math.sin(e*1.3+o.phase)*.035).addScaledVector(po,Math.cos(e*1.1+o.phase)*.025).normalize(),zu(Hl,this.dir,Math.sin(t)*.12),Wl.setScalar(o.scale),Gl.compose(this.p,Hl,Wl),this.mesh.setMatrixAt(r,Gl);const d=Math.pow(Math.max(0,Math.sin(t*2+o.phase)),10)*i;Zf.copy(o.color).lerp(Jb,d*.55),this.mesh.setColorAt(r,Zf)}this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}}class tw{constructor(e,t,n,i){this.half=e;const r=[["#ff7b32","#e84b2a"],["#ffd83d","#e8a827"],["#35bde8","#2474bb"],["#4fe0a8","#1f9e78"]],o=jb(r[t][0],r[t][1],t===0,t===1?1.35:t===3?.8:1,[1.05,.75,.85,.7][t]),a=new $e({vertexColors:!0,roughness:.42,metalness:.08,side:xt});a.envMapIntensity=.4,Xm(a),this.mesh=new Us(o,a,n),this.mesh.name=`reef-fish-${e.side}-${t}`,this.mesh.userData.margin=.06,this.mesh.instanceMatrix.setUsage(ou),this.mesh.frustumCulled=!1;const l=e.side==="left"?[[-3,-2.2],[-3.5,-3.2],[-2.6,-1.2],[-2.1,-2.8]]:[[3,-2.2],[3.5,-3.2],[2.6,-1.2],[2.1,-2.8]],[c,h]=l[t];this.center=new w(c,-.65+t*.3,h),this.phase=i*.71,this.radius=.45+t*.1,this.speed=.32+t*.07,this.count=n,e.life.add(this.mesh)}half;mesh;center;phase;radius;speed;count;update(e){for(let t=0;t<this.count;t++){const n=e*this.speed+this.phase+t/this.count*Math.PI*2,i=this.radius*(.75+t%3*.12),r=new w(this.center.x+Math.cos(n)*i,this.center.y+Math.sin(n*2.3+t)*.2,this.center.z+Math.sin(n)*i),o=Math.sin(Pt((e-3.6)/2.4)*Math.PI);r.x+=(this.half.side==="left"?-1:1)*o*.7,mo(this.half,r,.28);const a=new w(-Math.sin(n),Math.cos(n*2.3+t)*.12,Math.cos(n));zu(Hl,a.normalize(),Math.sin(n)*.1),Wl.setScalar(.32+t%4*.035),Gl.compose(r,Hl,Wl),this.mesh.setMatrixAt(t,Gl)}this.mesh.instanceMatrix.needsUpdate=!0}}function nw(s){const e=new ct;e.name="turtle",e.userData.margin=.02;const t=new $e({map:Rb(),color:"#c8c48e",roughness:.55});t.envMapIntensity=.4;const n=Jt("#8a9a6a",.62),i=Jt("#b8c49a",.6),r=new $e({color:"#8a9a6a",roughness:.62,side:xt}),o=Qe(e,Xb(),t);o.castShadow=!0;const a=[];for(let u=0;u<=56;u++){const f=u/56*Math.PI*2,p=Math.sin(f),v=1+.1*p-.055*Math.cos(f*2);a.push(new w(Math.cos(f)*.52*v,-.02,Math.sin(f)*.66*(1+.08*p)))}Qe(e,an(a,.01,72,6),Jt("#5a6338",.65));const l=Qe(e,rn(.16,.13,.24),n,new w(0,-.01,.6));l.rotation.x=-.1,Qe(e,rn(.16,.13,.21),n,new w(0,0,.88));const c=Qe(e,new Wn(.085,.16,12),i,new w(0,-.02,1.08));c.rotation.x=Math.PI/2;for(const u of[-1,1]){Qe(e,rn(.03,.03,.03,10,8),Jt("#101a14",.25),new w(u*.115,.075,.98));for(let f=0;f<3;f++){const p=Qe(e,new Ri(.055+f*.008,.003,4,12,Math.PI),i,new w(0,.01,.58+f*.07));p.rotation.x=Math.PI/2}}const h=[];for(const u of[-1,1])for(const f of[!0,!1]){const p=new ct;p.position.set(u*(f?.28:.24),-.06,f?.3:-.35);const v=Qe(p,No(u,f?.72:.32,f?.58:.26,f?-.5:-.28,f?.12:.08),r);v.rotation.y=f?u*-.08:u*.22,e.add(p),h.push(p)}const d=Qe(e,new Wn(.03,.14,8),n,new w(0,-.05,-.62));return d.rotation.x=-Math.PI/2,e.scale.setScalar(1.3),hs(e),s.life.add(e),{group:e,flippers:h}}function iw(s){const e=new ct;e.name="manta",e.userData.margin=.06;const t=new $e({vertexColors:!0,roughness:.48,side:xt});t.envMapIntensity=.35,Pb(t);const n=Qe(e,Wb(),t);n.castShadow=!0;const i=Jt("#2a5568",.4);for(const o of[-1,1]){const a=Qe(e,an([new w(o*.12,-.01,.55),new w(o*.16,-.02,.74),new w(o*.14,-.05,.9)],.038,16,8),i);a.castShadow=!0,Qe(e,rn(.024,.024,.024,8,6),Jt("#050b10",.2),new w(o*.16,.055,.43))}const r=Qe(e,an([new w(0,0,-.5),new w(0,-.16,-.85),new w(.03,-.46,-1.3),new w(.1,-.84,-1.72)],.012,28,6),Jt("#2a4a58",.5));return r.castShadow=!0,e.scale.setScalar(1.15),hs(e),s.life.add(e),e}function sw(s){const e=new ct;e.name="shark",e.userData.margin=.13;const t=Xf(),n=O=>{const G=Pt(O,t[0].z,t[t.length-1].z);for(let z=0;z<t.length-1;z++){const J=t[z],U=t[z+1];if(G>=J.z&&G<=U.z){const V=(G-J.z)/(U.z-J.z);return{y:(J.y??0)+((U.y??0)-(J.y??0))*V,w:J.w+(U.w-J.w)*V,h:J.h+(U.h-J.h)*V}}}return{y:0,w:t[0].w,h:t[0].h}},i=new $e({vertexColors:!0,roughness:.5,metalness:.01});i.envMapIntensity=.32,qb(i,.045,2);const r=new $("#2a3d44"),o=zc(Xf(),30,{back:"#416171",belly:"#b2bdbd",softBorder:.48,square:.95,colorFn:(O,G,z,J,U)=>{if(U>=-.18||J<1.16||J>1.52)return;const V=Math.abs(G);if(V>.105)return;const q=1.39-.12*Math.pow(V/.105,1.35),re=Math.exp(-Math.pow((J-q)/.028,2)),Te=1-Pt((V-.072)/.033),Y=Pt((-U-.18)/.55);O.lerp(r,re*Te*Y*.88)}},6),a=o.index;if(a){for(let O=0;O<a.count;O+=3){const G=a.getX(O+1),z=a.getX(O+2);a.setX(O+1,z),a.setX(O+2,G)}a.needsUpdate=!0}o.computeVertexNormals();const l=Qe(e,o,i);l.castShadow=!0;const c=new $("#416171"),h=new $("#2c4b5a"),d=new $,u=(O,G)=>{const z=O.attributes.position,J=new Float32Array(z.count*3);let U=0;for(let V=0;V<z.count;V++)U=Math.max(U,G==="span"?Math.abs(z.getX(V)):z.getY(V));for(let V=0;V<z.count;V++){const q=G==="span"?Math.abs(z.getX(V)):z.getY(V),re=Pt(q/Math.max(.001,U)),Te=Pt((re-.58)/.42)*.55;d.copy(c).lerp(h,Te).toArray(J,V*3)}return O.setAttribute("color",new Ye(J,3)),O},f=new $e({vertexColors:!0,roughness:.5,metalness:.01,side:xt});f.envMapIntensity=.3;const p=u(Cs([[.46,.12],[.28,.34],[.15,.5],[.04,.48],[-.1,.27],[-.28,.12]],.018),"height"),v=Qe(e,p,f);v.castShadow=!0;const m=u(Cs([[-.82,.055],[-.98,.18],[-1.08,.16],[-1.2,.05]],.012),"height"),g=Qe(e,m,f);g.castShadow=!0;const x=n(1.15),y=x.y+x.h*.28,_=x.w*.94,S=Jt("#071118",.18),T=Jt("#71858b",.45),M=Jt("#35505b",.62),b=Jt("#24343a",.6);for(const O of[-1,1]){const G=u(No(O,.47,.36,-.4,.17),"span"),z=Qe(e,G,f);z.position.set(O*.075,-.055,.25),z.castShadow=!0;const J=u(No(O,.18,.14,-.16,.05),"span"),U=Qe(e,J,f);U.position.set(O*.025,-.065,-1),U.castShadow=!0,Qe(e,rn(.008,.01,.012,12,8),S,new w(O*_,y,1.15));const V=new Ri(.0125,.0015,6,20);V.rotateY(Math.PI/2),Qe(e,V,T,new w(O*(_+.006),y,1.15));for(let q=0;q<5;q++){const re=.94-q*.072,Te=n(re),Y=[.58,0,-.58].map((de,Ie)=>{const le=Te.y+Te.h*de,De=O*(Te.w*Math.sqrt(1-de*de)+8e-4);return new w(De,le,re-Ie*.012)}),ae=Qe(e,an(Y,.0014,10,4),M);ae.castShadow=!1}}const R=n(1.46);for(const O of[-1,1])Qe(e,rn(.011,.0025,.005,10,6),b,new w(O*.026,R.y-R.h*.96,1.46));const C=new ct;C.position.z=-1.43,e.add(C);const D=u(Cs([[.05,.02],[-.2,.36],[-.44,.62],[-.3,.26],[-.06,-.01]],.018),"height"),P=u(Cs([[.05,-.02],[-.12,-.08],[-.32,-.28],[-.2,-.08],[-.06,0]],.016),"height"),F=Qe(C,D,f);F.castShadow=!0;const L=Qe(C,P,f);return L.castShadow=!0,e.scale.setScalar(1.25),hs(e),s.life.add(e),{group:e,tail:C}}function rw(s,e,t,n,i,r){const o=new ct;o.name="jellyfish",o.userData.margin=.12;const a=new Gs({color:i,emissive:i,emissiveIntensity:1.15,transparent:!0,opacity:.34,roughness:.18,transmission:.18,clearcoat:1,side:xt,depthWrite:!1}),l=Qe(o,new Yt(.27,24,14,0,Math.PI*2,0,Math.PI/2),a);l.scale.y=.72;const c=Qe(o,new Yt(.12,16,10),new On({color:i,transparent:!0,opacity:.32,blending:$t}),new w(0,.08,0));c.scale.y=.6;const h=new ct;o.add(h);const d=new On({color:i,transparent:!0,opacity:.34,blending:$t}),u=yt(Math.floor(r*1e3)+42),f=[];for(let v=0;v<9;v++){const m=v/10*Math.PI*2,g=.18+u()*.06,x=.45+u()*.55,y=[];for(let _=0;_<=6;_++){const S=_/6;y.push(new w(Math.cos(m)*g+Math.sin(S*5+v)*.035*S,-S*x,Math.sin(m)*g+Math.cos(S*4+v)*.035*S))}f.push(an(y,.007+u()*.006,16,4))}h.add(new Ce(Lt(f),d));const p=new w(e,n,t);return o.position.set(e,n,t),o.scale.setScalar(.8+r%1*.5),s.life.add(o),{group:o,bell:l,tentacles:h,base:p,phase:r}}function ow(s){const e=new ct;e.name="octopus";const t=Jt("#b85570",.6),n=Jt("#e8a89e",.58),i=rn(.17,.26,.15,28,20),r=i.attributes.position;for(let d=0;d<r.count;d++){const u=r.getX(d),f=r.getY(d),p=r.getZ(d),v=Math.max(0,f+.1)*.55;r.setXYZ(d,u+v,f-v*.15,p)}i.computeVertexNormals(),Qe(e,i,t,new w(0,.3,0)),Qe(e,rn(.19,.12,.17,24,16),t,new w(0,.12,.05));for(const d of[-1,1])Qe(e,rn(.026,.03,.02,12,8),Jt("#d8cbb0",.4),new w(d*.1,.17,.17)),Qe(e,rn(.007,.014,.005,10,8),Jt("#11131b",.2),new w(d*.1,.17,.188));const o=[];for(let d=0;d<8;d++){const u=new ct;u.position.y=.08,u.rotation.y=d/8*Math.PI*2;const f=[new w(0,0,0),new w(.13,-.02,.05),new w(.28,-.09,.07),new w(.42,-.17,.03),new w(.38,-.23,-.04),new w(.26,-.25,-.08)],p=new Vs(f);Qe(u,Tb(f,.034,.01,24,8),t);const v=[];for(let m=1;m<=6;m++){const g=m/7,x=p.getPointAt(g),y=.034*(1-g)+.01*g,_=rn(y*.55,y*.35,y*.55,7,5);_.translate(x.x,x.y-y*.7,x.z),v.push(_)}u.add(new Ce(Lt(v),n)),e.add(u),o.push(u)}const a=s.side==="left"?-2.8:2.8,l=.6;Qe(e,Oc(7,3),Jt("#3a4448",.92),new w(0,-.1,0)).scale.set(.4,.18,.38);let h=-1/0;for(let d=-1;d<=1;d++)for(let u=-1;u<=1;u++)h=Math.max(h,Mt(a+d*.55,l+u*.55));return e.position.set(a,h+.364,l),e.scale.setScalar(1.3),hs(e),s.life.add(e),{group:e,arms:o}}function aw(s,e,t,n){const i=new ct;i.name="seahorse";const r=Jt("#d9a44a",.52,.04,"#5a3008",.1),o=[new w(0,-.28,0),new w(0,-.12,.05),new w(0,.06,-.03),new w(0,.24,-.05),new w(0,.35,.03)];Qe(i,an(o,.05,24,8),r),Qe(i,rn(.085,.125,.08,16,12),r,new w(0,.02,.02));for(let h=0;h<7;h++){const d=-.08+h*.033,u=.085*Math.sqrt(Math.max(.05,1-Math.pow((d-.02)/.125,2))),f=Qe(i,new Ri(u+.003,.005,5,18),Jt("#e8bd68",.55),new w(0,d,.02));f.rotation.x=Math.PI/2}Qe(i,rn(.075,.09,.08,16,12),r,new w(0,.39,.035));const a=Qe(i,Bs(new w(0,.37,.08),new w(0,.32,.23),.024,.013,8),r);a.castShadow=!0;for(const h of[-1,1]){const d=Qe(i,new Wn(.018,.055,7),r,new w(h*.032,.485,.02));d.rotation.z=h*-.25,Qe(i,rn(.01,.012,.01,8,6),Jt("#101419",.25),new w(h*.062,.415,.075))}const l=new we;l.setAttribute("position",new ne([0,.18,-.04,0,.1,-.2,0,-.02,-.04],3)),l.computeVertexNormals(),Qe(i,l,new $e({color:"#e8c46a",roughness:.5,side:xt,transparent:!0,opacity:.75}));const c=[];for(let h=0;h<=28;h++){const d=h/28*Math.PI*2.1,u=.11*(1-h/40);c.push(new w(0,-.3-Math.cos(d)*u,Math.sin(d)*u))}return Qe(i,an(c,.023,28,6),r),i.position.set(e,Mt(e,t)+.55,t),i.rotation.y=n,i.scale.setScalar(.45+n%1*.15),hs(i),s.life.add(i),i}function lw(){const s=new ct;s.name="dolphin";const e=new $e({vertexColors:!0,roughness:.44,metalness:0});e.envMapIntensity=.22;const t=e.clone(),n=(x,y)=>{x.onBeforeCompile=_=>{_.uniforms.uArch=Hh,_.uniforms.uArchZ={value:y},_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
uniform float uArch,uArchZ;`),_.vertexShader=_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        float dolphinZ = position.z + uArchZ;
        transformed.y += sin((dolphinZ + 1.49) / 2.75 * 3.14159) * uArch;
      `)},x.customProgramCacheKey=()=>"dolphin-arch"};n(e,0),n(t,-1.43);const i=[{z:-1.49,w:.025,h:.035},{z:-1.3,w:.04,h:.06},{z:-1.05,w:.07,h:.1},{z:-.75,w:.11,h:.15},{z:-.4,w:.17,h:.22},{z:-.05,w:.22,h:.275},{z:.25,w:.25,h:.31},{z:.5,w:.245,h:.3},{z:.72,w:.215,h:.27},{z:.88,w:.18,h:.23},{z:1,w:.135,h:.165},{z:1.08,w:.085,h:.09},{z:1.1,w:.07,h:.065},{z:1.26,w:.025,h:.028}],r=new $("#536d78"),o=zc(i,26,{back:"#244456",belly:"#7b898e",softBorder:.52,square:.92,colorFn:(x,y,_,S,T)=>{const M=1-Pt(Math.abs(T-.15)/.55);x.lerp(r,M*.32)}},4),a=o.index;if(a){for(let x=0;x<a.count;x+=3){const y=a.getX(x+1),_=a.getX(x+2);a.setX(x+1,_),a.setX(x+2,y)}a.needsUpdate=!0}o.computeVertexNormals();const l=[o],c=rn(.052,.043,.11,18,12);c.translate(0,-.006,1.15),Zt(c,"#6d828b"),l.push(c);const h=Cs([[.28,.2],[.1,.33],[-.08,.42],[-.16,.4],[-.22,.26],[-.4,.18]],.02);Zt(h,"#2c4b5e"),l.push(h);const d=new $("#3c525b"),u=new $("#061014");for(const x of[-1,1]){const y=No(x,.42,.18,-.36,.09);y.rotateZ(x*-.8),y.translate(x*.12,-.08,.3),Zt(y,"#4d6a77"),l.push(y);const _=rn(.022,.026,.028,12,8);_.translate(x*.148,.045,.94),Zt(_,u),l.push(_);const S=an([new w(x*.12,-.02,1),new w(x*.07,-.04,1.1),new w(x*.04,-.03,1.2),new w(x*.02,-.012,1.25)],.0018,14,4);Zt(S,d),l.push(S)}const f=Qe(s,Lt(l),e);f.castShadow=!0;const p=new ct;p.position.z=-1.43,s.add(p);const v=new Ei;v.moveTo(0,.12),v.quadraticCurveTo(.25,.05,.52,-.2),v.quadraticCurveTo(.36,-.16,.2,-.12),v.quadraticCurveTo(.1,-.06,0,-.04),v.quadraticCurveTo(-.1,-.06,-.2,-.12),v.quadraticCurveTo(-.36,-.16,-.52,-.2),v.quadraticCurveTo(-.25,.05,0,.12),v.closePath();const m=new qi(v,{depth:.016,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:1});m.rotateX(Math.PI/2),m.translate(0,.008,0),Zt(m,"#2c4b5e");const g=Qe(p,m,t);return g.castShadow=!0,hs(s),{group:s,tail:p}}class cw{constructor(e,t,n){this.left=t,this.right=n,this.turtleShift.set(0,0,0),this.schoolShift.set(0,0,0),this.sharkShift.set(0,0,0),this.mantaShift.set(0,0,0);for(const d of[t,n]){d.side==="left"&&this.schools.push(new ew(d,300,1400));for(let f=0;f<4;f++)this.reefSchools.push(new tw(d,f,16,1500+f+(d.side==="left"?0:10)));const u=d.grassCentre??{x:d.side==="left"?-2.2:2.2,z:-2};for(let f=0;f<3;f++){const p=u.x+(f-1)*.38,v=u.z+f%2*.3,m=aw(d,p,v,f*1.7+(d.side==="left"?0:.8));this.seahorses.push({group:m,base:new w(p,Mt(p,v)+.55,v),phase:f*1.7})}}this.turtle=nw(t),this.manta=iw(n),this.shark=sw(n),this.octopus=ow(n),[[t,-1.4,-3.6,-1.25,"#7de8ff",.3],[t,-3.2,-2.4,-1,"#c38aff",1.4],[t,-2,-2.8,-.9,"#66d9ff",2.2],[t,-3.6,-3.4,-1.25,"#a98aff",3.4],[n,1.6,-3.8,-1.3,"#c38aff",.8],[n,3.4,-2.8,-.8,"#7de8ff",1.9]].forEach(([d,u,f,p,v,m])=>this.jellies.push({...rw(d,u,f,p,v,m),half:d}));const r=lw();this.dolphin={group:r.group,tail:r.tail},this.dolphin.group.scale.setScalar(1.8),this.dolphin.group.visible=!1,e.add(this.dolphin.group);for(let d=0;d<2;d++){const u=new On({color:"#b9ffff",transparent:!0,opacity:0,side:xt,blending:$t,depthWrite:!1}),f=new Ce(new Or(.18,.23,48),u);f.rotation.x=-Math.PI/2,f.visible=!1,e.add(f),this.splashRings.push(f)}const o=56,a=new Float32Array(o*3),l=yt(1777);for(let d=0;d<o;d++)a[d*3+1]=-100,this.dropletSeeds.push({angle:l()*Math.PI*2,speed:.25+l()*.8,lift:.8+l()*1.8});const c=new we;c.setAttribute("position",new Ye(a,3));const h=new vc({color:"#d8ffff",size:.055,transparent:!0,opacity:.75,depthWrite:!1,blending:$t,sizeAttenuation:!0});this.droplets=new Gi(c,h),this.droplets.frustumCulled=!1,e.add(this.droplets)}left;right;schools=[];reefSchools=[];turtleShift=new w;mantaShift=new w;sharkShift=new w;schoolShift=new w;jellies=[];seahorses=[];turtle;manta;shark;octopus;dolphin;splashRings=[];droplets;dropletSeeds=[];updateTurtle(e){const{flippers:t}=this.turtle,n=e*.2+1.24,i=new w(-2.55+Math.sin(n)*1.05,1.1+Math.sin(e*.4)*.06,-2.65+Math.cos(n)*1.45);i.add(this.turtleShift),mo(this.left,i,1.35);const r=new w(Math.cos(n)*1.05*.2,Math.cos(e*.4)*.025,-Math.sin(n)*1.45*.2);Ga(this.turtle.group,r,Math.sin(n)*.12),this.turtle.group.position.copy(i),this.turtle.group.rotateX(.1+Math.sin(e*.22)*.03),t.forEach((o,a)=>{const l=a%2===0?-1:1,c=a<2;o.rotation.z=l*(.18+Math.sin(e*2.1+(c?0:.7))*(c?.3:.18)),o.rotation.x=Math.sin(e*1.7+a)*.14})}updateManta(e){const t=e*.22+.4,n=new w(2.55+Math.sin(t)*1,1.02+Math.sin(e*.32)*.08,-3+Math.cos(t)*1.25);n.add(this.mantaShift),mo(this.right,n,1.25);const i=new w(Math.cos(t)*1*.22,Math.cos(e*.32)*.025,-Math.sin(t)*1.25*.22);Ga(this.manta,i,Math.sin(t)*.18),this.manta.position.copy(n),this.manta.rotateX(.55+Math.sin(e*.3)*.08)}updateShark(e){const t=e*.19+.86+Math.PI;this.right.group.updateWorldMatrix(!0,!1);const n=this.right.group.getWorldQuaternion(new Vt).invert(),i=new w(-1,0,0).applyQuaternion(n),r=new w(0,0,1).applyQuaternion(n),o=new w(3,-.62+Math.sin(e*.25)*.04,-3.58).addScaledVector(i,Math.sin(t)*.32).addScaledVector(r,Math.cos(t)*.12);o.add(this.sharkShift),mo(this.right,o,1.45);const a=i.clone().multiplyScalar(Math.cos(t)*.32*.19).addScaledVector(r,-Math.sin(t)*.12*.19);Ga(this.shark.group,a,Math.sin(t)*.035),this.shark.group.position.copy(o),this.shark.tail.rotation.y=Math.sin(e*2)*.18}updateDolphin(e,t){const n=this.dolphin.group,i=(e-6.5)%20,r=t>.72&&i>=0&&i<3.25;if(n.visible=r,this.splashRings.forEach(_=>{_.visible=!1}),this.droplets.visible=r,!r){Hh.value=0;return}const o=this.droplets.material;if(o.color.set("#e8ffff"),o.size=.085,o.opacity=.85,o.blending=li,o.depthWrite=!1,this.dropletSeeds.length<72){const _=yt(1778);for(;this.dropletSeeds.length<72;)this.dropletSeeds.push({angle:_()*Math.PI*2,speed:.25+_()*.8,lift:.8+_()*1.8});const S=new Float32Array(216);for(let M=0;M<72;M++)S[M*3+1]=-100;const T=new we;T.setAttribute("position",new Ye(S,3)),this.droplets.geometry.dispose(),this.droplets.geometry=T,o.needsUpdate=!0}n.scale.setScalar(.9);const a=3.25,l=Pt(i/a),c=2.8;this.left.group.updateMatrixWorld(!0),this.right.group.updateMatrixWorld(!0);const h=this.left.group.localToWorld(this.left.localPoint(-.82,Be.waterY+.05,1.1)),d=this.right.group.localToWorld(this.right.localPoint(.82,Be.waterY+.05,1.1)),u=h.clone().lerp(d,l);u.y+=Math.sin(l*Math.PI)*c,n.position.copy(u);const f=d.clone().sub(h).multiplyScalar(1/a);f.y+=Math.cos(l*Math.PI)*Math.PI*c/a,Ga(n,f,Math.sin(l*Math.PI*2)*.12),Hh.value=Math.sin(l*Math.PI)*.12,this.dolphin.tail.rotation.y=Math.sin(e*7)*.12;const p=f.clone().normalize(),v=new w().crossVectors(po,p).normalize(),m=new w().crossVectors(p,v).normalize(),g=i,x=i-a*.88;this.splashRings.forEach((_,S)=>{const T=S===0?g:x,M=_.material;if(M.color.set("#ffffff"),M.blending=li,T<0||T>.8){_.visible=!1;return}_.visible=!0,_.position.copy(S===0?h:d),_.position.y+=.03,_.scale.setScalar(.5+T*2),M.opacity=(1-T/.8)*.65});const y=this.droplets.geometry.attributes.position;for(let _=0;_<this.dropletSeeds.length;_++){const S=this.dropletSeeds[_],T=_%2===0,M=T?g:x;if(M<0||M>.6){y.setXYZ(_,0,-100,0);continue}const b=T?h:d,R=(_%12/11-.5)*2.2,C=Math.sin(S.angle)*.34,D=.08+Math.max(0,Math.cos(S.angle))*.2,P=b.clone().addScaledVector(p,R).addScaledVector(v,C).addScaledVector(m,D),F=S.speed*M*.75;y.setXYZ(_,P.x+Math.cos(S.angle)*F,P.y+S.lift*M-4.9*M*M,P.z+Math.sin(S.angle)*F)}y.needsUpdate=!0}update(e,t){this.schools.forEach(n=>{n.shift.copy(this.schoolShift),n.update(e)}),this.reefSchools.forEach(n=>n.update(e)),this.updateTurtle(e),this.updateManta(e),this.updateShark(e);for(const n of this.jellies){const i=Math.sin(e*1.45+n.phase);n.group.position.set(n.base.x+Math.sin(e*.18+n.phase)*.18,n.base.y+Math.sin(e*.55+n.phase)*.12,n.base.z+Math.cos(e*.16+n.phase)*.15),n.bell.scale.set(1+i*.08,.72-i*.1,1+i*.08),n.tentacles.rotation.y=Math.sin(e*.4+n.phase)*.18,n.tentacles.scale.y=1+i*.08}this.octopus.arms.forEach((n,i)=>{n.rotation.y=i/8*Math.PI*2+Math.sin(e*.7+i*1.3)*.1,n.rotation.z=Math.sin(e*.9+i)*.08,n.scale.y=1+Math.sin(e*1.1+i)*.08});for(const n of this.seahorses)n.group.position.set(n.base.x,n.base.y+Math.sin(e*.8+n.phase)*.045,n.base.z),n.group.rotation.y=n.phase+Math.sin(e*.3+n.phase)*.25,n.group.rotation.z=Math.sin(e*.65+n.phase)*.04;this.updateDolphin(e,t)}validate(e){this.update(e,1);const t=[],n=new w;for(const i of[this.left,this.right]){i.life.updateWorldMatrix(!0,!0);const r=i.life.matrixWorld.clone().invert(),o=(l,c,h,d)=>{const u=l.clone().expandByScalar(d);for(let f=0;f<2;f++)for(let p=0;p<2;p++)for(let v=0;v<2;v++){n.set(f?u.max.x:u.min.x,p?u.max.y:u.min.y,v?u.max.z:u.min.z).applyMatrix4(c);const[m,g,x]=[n.x,n.y,n.z];let y="";i.side==="left"&&m>-.025&&(y="through cut glass"),i.side==="right"&&m<.025&&(y="through cut glass"),i.side==="left"&&m<-6.02&&(y="outside outer glass"),i.side==="right"&&m>6.02&&(y="outside outer glass"),(x<-6.02||x>6.02)&&(y="outside cube depth"),g>Be.waterY-.015&&(y="above waterline"),g<Mt(m,x)+.015&&(y="below seabed"),y&&t.length<300&&t.push({label:h,time:e,point:[m,g,x],reason:y})}},a=l=>{const c=l.userData.margin??0;if(l instanceof Us){l.geometry.computeBoundingBox();const h=l.geometry.boundingBox,d=new Ge;for(let u=0;u<l.count;u++){l.getMatrixAt(u,d);const f=r.clone().multiply(l.matrixWorld).multiply(d);o(h,f,l.name||l.parent?.name||"school",c)}}else if(l instanceof Ce){l.geometry.computeBoundingBox();const h=r.clone().multiply(l.matrixWorld);o(l.geometry.boundingBox,h,l.name||l.parent?.name||"mesh",c)}for(const h of l.children)a(h)};a(i.life)}return t}}function hw(s){const e=new ct,t=new $e({color:"#2a2e33",roughness:.6,metalness:.75}),n=new $e({color:"#5a3a26",roughness:.85,metalness:.3}),i=[],r=[],o=Bs(new w(0,-.3,0),new w(0,1,0),.045,.04,8);i.push(o);const a=new Ri(.12,.03,6,16);a.translate(0,1.08,0),i.push(a);const l=Bs(new w(-.35,.82,0),new w(.35,.82,0),.035,.035,8);i.push(l);for(const f of[-1,1]){const p=an([new w(0,-.25,0),new w(f*.3,-.42,0),new w(f*.5,-.2,0),new w(f*.52,.05,0)],.04,16,6);i.push(p);const v=new Wn(.1,.22,4);v.rotateZ(f*-.5),v.translate(f*.52,.1,0),r.push(v)}const c=new Ce(Lt(i),t),h=new Ce(Lt(r),n);e.add(c,h);const d=3,u=2.2;e.position.copy(s.localPoint(d,Mt(d,u)+.1,u)),e.rotation.set(.35,.6,.5),e.scale.setScalar(1.1),e.traverse(f=>{f instanceof Ce&&(f.castShadow=f.receiveShadow=!0)}),s.group.add(e),s.obstacles.push({x:d,z:u,radius:.6})}function uw(s){return{uCaveCenter:{value:s.center.clone()},uCaveRadius:{value:s.radius.clone()},uCaveSeed:{value:s.seed},uCaveOn:{value:1}}}function dw(s,e){const t=-e.outward,n=s.depth,i=s.radius.x*1.15,r=s.radius.y*1.15,o=40,a=20,l=[],c=[],h=u=>u<.72?1:Math.cos((u-.72)/.28*Math.PI/2);for(let u=0;u<=a;u++){const f=u/a,p=t*n*f,v=h(f);for(let m=0;m<=o;m++){const g=m/o*Math.PI*2;l.push(p,Math.cos(g)*r*v,Math.sin(g)*i*v)}}for(let u=0;u<a;u++)for(let f=0;f<o;f++){const p=u*(o+1)+f,v=p+1,m=p+o+1,g=m+1;c.push(p,m,v,v,m,g)}const d=new we;return d.setAttribute("position",new ne(l,3)),d.setIndex(c),d.computeVertexNormals(),d}function fw(s,e){const t=new Ce(dw(s,e),new $e({color:"#0a0710",roughness:.97,side:on}));return t.position.set(0,s.center.y,s.center.x),t.userData.noShadow=!0,t}function $f(){const s=new Jn(.34,.5,.7,6,1);s.translate(0,.35,0);const e=new Wn(.34,.34,6);e.translate(0,.87,0);const t=Lt([s,e]),n=t.attributes.position,i=new Float32Array(n.count*3),r=new $("#2a1050"),o=new $("#7a4cd0"),a=new $("#f2ecff"),l=new $;for(let c=0;c<n.count;c++){const h=Lp.clamp(n.getY(c),0,1);h<.6?l.copy(r).lerp(o,h/.6):l.copy(o).lerp(a,(h-.6)/.4),i[c*3]=l.r,i[c*3+1]=l.g,i[c*3+2]=l.b}return t.setAttribute("color",new Ye(i,3)),t}function pw(s,e){const t=new ct;t.name="crystal-cave",t.add(fw(s,e));const n=yt(s.seed),i=s.center.x,r=s.center.y,o=-e.outward,a=s.radius.x*1.15,l=s.radius.y*1.15,c=s.depth,h=300,d=new Gs({vertexColors:!0,roughness:.1,metalness:.05,clearcoat:1,clearcoatRoughness:.08,flatShading:!0,emissive:"#2a0a4a",emissiveIntensity:.3}),u=new Us($f(),d,h);u.userData.noShadow=!0;const f=new Ge,p=new Vt,v=new w(0,1,0),m=new w,g=new w,x=new w,y=new $;for(let b=0;b<h;b++){const R=.04+n()*.8,C=R<.72?1:Math.cos((R-.72)/.28*Math.PI/2),D=n()*Math.PI*2,P=Math.cos(D),F=Math.sin(D);g.set(o*c*R,r+P*l*C,i+F*a*C),m.set(0,-P,-F).normalize(),p.setFromUnitVectors(v,m);const L=.12+n()*.26,O=.045+n()*.05;x.set(O,L,O),f.compose(g,p,x),u.setMatrixAt(b,f),y.setHSL(.75+n()*.05,.55+n()*.2,.5+n()*.2),u.setColorAt(b,y)}u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0),t.add(u);const _=150,S=new Us($f(),d,_);S.userData.noShadow=!0;for(let b=0;b<_;b++){const R=o*c*(.86+n()*.1),C=n()*Math.PI*2,D=Math.sqrt(n());g.set(R,r+Math.cos(C)*l*.8*D,i+Math.sin(C)*a*.8*D),m.set(-o,0,0),p.setFromUnitVectors(v,m);const F=n()<.08?.6+n()*.3:.12+n()*.3,L=.05+n()*.06;x.set(L,F,L),f.compose(g,p,x),S.setMatrixAt(b,f),y.setHSL(.75+n()*.05,.55+n()*.2,.5+n()*.2),S.setColorAt(b,y)}S.instanceMatrix.needsUpdate=!0,S.instanceColor&&(S.instanceColor.needsUpdate=!0),t.add(S);const T=new qn("#b87cff",5,2.8,2);T.position.set(o*c*.4,r,i);const M=new qn("#ffffff",2.6,2.4,2);return M.position.set(o*c*.15,r+.1,i+.1),t.add(T,M),{group:t,update:()=>{}}}function mw(s,e){const t=new ct;t.name="water-cave";const n=yt(s.seed),i=s.center.x,r=s.center.y,o=-e.outward,a=s.radius.x*1.15,l=s.radius.y*1.15,c=s.depth,h=(U,V)=>{const q=1-pt(.7,1,U/c),re=1-pt(.72,1,Math.abs(V)/a);return q*re},d=[];for(let U=0;U<30;U++){const V=c*(.1+n()*.66),q=(n()-.5)*a*1.5,re=U%6===0;d.push({x:V,z:q,len:re?l*1.75:.12+n()*.28,k:re?10:18+n()*14,up:U%2===1})}const u=(U,V)=>{const q=h(U,V),re=l*q,Te=(At(U*3.1+s.seed,V*3.1)-.5)*.22*q;let Y=-re+Te,ae=re+Te;for(const de of d){const Ie=(U-de.x)*(U-de.x)+(V-de.z)*(V-de.z),le=de.len*Math.exp(-Ie*de.k);de.up?Y+=le:ae-=le}return{floor:Y,ceil:ae}},f=60,p=40,v=p+1,m=[],g=[];for(let U=0;U<=f;U++){const V=c*U/f;for(let q=0;q<=p;q++){const re=-a+2*a*q/p,{floor:Te,ceil:Y}=u(V,re);m.push(V,Y,re,V,Te,re)}}for(let U=0;U<f;U++)for(let V=0;V<p;V++){const q=(U*v+V)*2,re=((U+1)*v+V)*2,Te=(U*v+V+1)*2,Y=((U+1)*v+V+1)*2;g.push(q,Te,re,re,Te,Y);const ae=q+1,de=re+1,Ie=Te+1,le=Y+1;g.push(ae,de,Ie,de,le,Ie)}const x=new we;x.setAttribute("position",new ne(m,3)),x.setIndex(g),x.computeVertexNormals();const y=new $e({color:"#5f584c",roughness:.62,metalness:0,side:xt});y.onBeforeCompile=U=>{U.uniforms.uTime=kt,U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLocal;`),U.vertexShader=U.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLocal = position;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime; varying vec3 vLocal;`),U.fragmentShader=U.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float ring = sin(vLocal.y * 26.0);
      diffuseColor.rgb *= 0.90 + 0.10 * ring;
    `),U.fragmentShader=U.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor = mix(roughnessFactor, 0.42, 0.35);
    `),U.fragmentShader=U.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      if (vLocal.y > 0.0) {
        vec2 cp = vLocal.xz * 9.0;
        float c = sin(cp.x + sin(cp.y + uTime) * 1.5 + uTime) * sin(cp.y + sin(cp.x - uTime) * 1.5 - uTime);
        c = pow(clamp(1.0 - abs(c), 0.0, 1.0), 6.0);
        totalEmissiveRadiance += vec3(0.08, 0.20, 0.20) * c * 0.18;
      }
    `)};const _=new Ce(x,y);_.position.set(0,r,i),_.userData.noShadow=!0,t.add(_);const S=-l*.25,T=[],M=[];let b=0;for(let U=0;U<f;U++)for(let V=0;V<p;V++){const q=c*(U+.5)/f,re=-a+2*a*(V+.5)/p;if(h(q,re)<.25)continue;const Te=c*U/f,Y=c*(U+1)/f,ae=-a+2*a*V/p,de=-a+2*a*(V+1)/p;T.push(Te,S,ae,Y,S,ae,Y,S,de,Te,S,de),M.push(b,b+1,b+2,b,b+2,b+3),b+=4}const R=new we;R.setAttribute("position",new ne(T,3)),R.setIndex(M),R.computeVertexNormals();const C=new Ce(R,new Gs({color:"#1a9f9c",roughness:.08,metalness:0,transparent:!0,opacity:.42,emissive:"#031a1a",emissiveIntensity:.05,clearcoat:1,side:xt}));C.position.set(0,r,i),C.userData.noShadow=!0,t.add(C);const D=new qn("#40e0d0",1.1,2.8,2);D.position.set(o*c*.5,r+S-.15,i),t.add(D);const P=new Ce(new Yt(.025,10,8),new $e({color:"#bfffff",emissive:"#40e0d0",emissiveIntensity:.6,roughness:.2}));P.userData.noShadow=!0,t.add(P);const F=new Ce(new Or(.05,.06,32),new On({color:"#bfffff",transparent:!0,opacity:0,side:xt,depthWrite:!1}));F.rotation.x=-Math.PI/2,F.userData.noShadow=!0,t.add(F);const L=o*c*.5,O=i,G=r+l*.6,z=r+S;return{group:t,update:U=>{const V=U*.25%1,q=Math.min(1,V*2);P.visible=V<.5,P.position.set(L,G+(z-G)*q*q,O);const re=V>=.5?(V-.5)*2:0;F.visible=V>=.5&&re<.9,F.position.set(L,z+.01,O),F.scale.setScalar(.3+re*2.2),F.material.opacity=(1-re)*.5}}}function gw(s,e){return e.type==="crystal"?pw(e,s):mw(e,s)}class Jf{constructor(e){this.side=e,this.outward=e==="left"?1:-1,this.life.userData.underwater=!0,this.group.position.set(0,0,-6),this.group.name=`${e}-half`,this.motion.position.set(0,0,0),this.life.position.set(0,0,6),this.motion.add(this.life),this.group.add(this.motion)}side;group=new ct;motion=new ct;life=new ct;cutX=0;outward;offsetX=0;obstacles=[];boat;boatShadow;grassCentre;closedX(e){return e}closedZ(e){return e-6}localPoint(e,t,n){return new w(e,t,n+6)}}function Kf(s,e,t,n,i,r,o,a,l,c=!1){const h=s.length/3;for(let d=0;d<=i;d++){const u=rt(0,Be.size,d/i);for(let f=0;f<=n;f++){const p=rt(r,o,f/n),v=p+l,m=u-6;s.push(p,a(v,m),u),e.push(v,m)}}for(let d=0;d<i;d++)for(let u=0;u<n;u++){const f=h+d*(n+1)+u,p=f+1,v=f+n+1,m=v+1;c?t.push(f,p,v,p,m,v):t.push(f,v,p,p,v,m)}}function vw(s,e,t,n){const i=s.length/3,r=n.every(o=>Math.abs(o.x-n[0].x)<1e-6);n.forEach(o=>{s.push(o.x,o.y,o.z),e.push(r?o.z:o.x,o.y)}),t.push(i,i+1,i+2,i,i+2,i+3)}function xw(s,e,t,n,i=!1){const r=[],o=[],a=[],h=s.side==="left"?-6:0,d=s.side==="left"?0:6;Kf(r,o,a,12,36,h,d,e,s.offsetX,!1),i||Kf(r,o,a,12,36,h,d,t,s.offsetX,!0);const u=(v,m,g,x,y)=>{for(let _=0;_<y;_++){const S=_/y,T=(_+1)/y,M=rt(v,g,S),b=rt(v,g,T),R=rt(m,x,S),C=rt(m,x,T),D=new Q(s.closedX(M),R-6),P=new Q(s.closedX(b),C-6),F=new w(M,t(D.x,D.y),R),L=new w(b,t(P.x,P.y),C),O=new w(M,e(D.x,D.y),R),G=new w(b,e(P.x,P.y),C);vw(r,o,a,[F,O,G,L])}};u(h,0,d,0,12),s.side==="right"&&u(d,0,d,12,36),u(d,12,h,12,12),s.side==="left"&&u(h,12,h,0,36);const f=new we;f.setAttribute("position",new ne(r,3)),f.setAttribute("uv",new ne(o,2)),f.setIndex(a),f.computeVertexNormals();const p=new Ce(f,n);return p.castShadow=!0,p.receiveShadow=!0,p}function _w(s,e,t,n){const i=[],r=[],o=[];for(let h=0;h<=12;h++){const d=h/12;for(let u=0;u<=128;u++){const f=rt(0,12,u/128),p=f-6,v=s.closedX(s.cutX),m=t(v,p),g=e(v,p),x=rt(m,g,d);i.push(s.cutX,x,f),r.push(f,x)}}for(let h=0;h<12;h++)for(let d=0;d<128;d++){const u=h*129+d,f=u+1,p=u+128+1,v=p+1;s.outward>0?o.push(u,p,f,f,p,v):o.push(u,f,p,f,v,p)}const c=new we;return c.setAttribute("position",new ne(i,3)),c.setAttribute("uv",new ne(r,2)),c.setIndex(o),c.computeVertexNormals(),c}function yw(s){const e=[],t=[],n=[],o=new $("#e6d2a8"),a=new $("#a8906a");for(let u=0;u<=84;u++){const f=rt(0,12,u/84),p=f-6;for(let v=0;v<=48;v++){const m=rt(s.side==="left"?-6:0,s.side==="left"?0:6,v/48),g=s.closedX(m),x=os(g,p);e.push(m,x,f),t.push(g*.22,p*.22);const y=o.clone(),_=1-pt(0,.55,Math.abs(p-Dr(g)));y.lerp(a,_*.45);const S=.97+At(g*.5,p*.5)*.05;y.multiplyScalar(S),n.push(y.r,y.g,y.b)}}for(let u=0;u<84;u++)for(let f=0;f<48;f++){const p=rt(s.side==="left"?-6:0,s.side==="left"?0:6,(f+.5)/48),v=rt(0,12,(u+.5)/84)-6;Uc(s.closedX(p),v)<.38}const l=new we;l.setAttribute("position",new ne(e,3)),l.setAttribute("uv",new ne(t,2)),l.setAttribute("color",new ne(n,3)),l.computeVertexNormals();const c=l.attributes.normal;for(let u=0;u<c.count;u++){const f=c.getX(u),p=c.getY(u),v=c.getZ(u);(!Number.isFinite(f+p+v)||f*f+p*p+v*v<1e-10)&&c.setXYZ(u,0,1,0)}const h=new $e({vertexColors:!0,roughness:.86,side:xt});Hm(h,0);const d=new Ce(l,h);return d.receiveShadow=!0,d}function Mw(s){const e=[],t=[],n=[],i=[],a=new $("#e0cda4"),l=new $("#c4b18d"),c=new $("#8b8b78");for(let f=0;f<=112;f++){const p=rt(0,12,f/112),v=p-6;for(let m=0;m<=64;m++){const g=rt(s.side==="left"?-6:0,s.side==="left"?0:6,m/64),x=s.closedX(g),y=pr(x,v);e.push(g,y+.008,p),t.push(x*.22,v*.22);const _=1-Pt(Math.abs(y-Be.waterY)/.22),S=a.clone();S.lerp(l,_*.32);const T=.97+At(x*.35,v*.35)*.06;S.multiplyScalar(T);const M=.07,b=(pr(x+M,v)-pr(x-M,v))/(2*M),R=(pr(x,v+M)-pr(x,v-M))/(2*M);S.lerp(c,pt(1.1,2.8,Math.hypot(b,R))*.45),i.push(S.r,S.g,S.b)}}for(let f=0;f<112;f++)for(let p=0;p<64;p++){const v=f*65+p,m=v+1,g=v+64+1,x=g+1;n.push(v,g,m,m,g,x)}const h=new we;h.setAttribute("position",new ne(e,3)),h.setAttribute("uv",new ne(t,2)),h.setAttribute("color",new ne(i,3)),h.setIndex(n),h.computeVertexNormals();const d=new $e({vertexColors:!0,roughness:.92,metalness:0,envMapIntensity:0});Hm(d,.18);const u=new Ce(h,d);return u.receiveShadow=!0,u.castShadow=!0,u.userData.underwater=!0,u}function Ha(s,e,t,n=1,i=.035){const r=new ct;return r.position.set(s.cutX+s.outward*i,e,t),r.rotation.y=s.outward>0?Math.PI/2:-Math.PI/2,r.scale.setScalar(n),r}function Sw(s){const i=[],r=[];for(let a=0;a<=64;a++){const l=a/64,c=l*Math.PI*2*2.6,h=s*(.1+.78*Math.pow(l,1.25)),d=1+.16*Math.sin(a*2.1),u=s*(.05+.15*l)*d;for(let f=0;f<=7;f++){const p=f/7*Math.PI*2,v=h+Math.cos(p)*u;i.push(Math.cos(c)*v,Math.sin(c)*v,Math.sin(p)*u*.8)}}for(let a=0;a<64;a++)for(let l=0;l<7;l++){const c=a*8+l,h=c+1,d=c+7+1,u=d+1;r.push(c,d,h,h,d,u)}const o=new we;return o.setAttribute("position",new ne(i,3)),o.setIndex(r),o.computeVertexNormals(),o}function bw(){const s=new ct,e=[],t=220,n=8,i=3.35,r=x=>{const y=x/t,_=y*Math.PI*2*i,S=.015+.32*Math.pow(y,1.15),T=1-.16*pt(.86,1,y)*(.5+.5*Math.sin(x*1.73)),M=(.008+.045*y)*T*(1+.13*Math.sin(x*1.571));return{a:_,r:S,w:M,x:Math.cos(_)*S,y:Math.sin(_)*S}},o=[],a=[];for(let x=0;x<=t;x++){const y=r(x);for(let _=0;_<=n;_++){const S=_/n*Math.PI*2,T=y.r+Math.cos(S)*y.w;o.push(Math.cos(y.a)*T,Math.sin(y.a)*T,.005+Math.sin(S)*y.w*.65)}}for(let x=0;x<t;x++)for(let y=0;y<n;y++){if(x>t-5&&(x+y)%5===0)continue;const _=x*(n+1)+y,S=_+1,T=_+n+1,M=T+1;a.push(_,T,S,S,T,M)}const l=r(0),c=r(t),h=o.length/3;o.push(l.x,l.y,.005);const d=o.length/3;o.push(c.x,c.y,.005);const u=t*(n+1);for(let x=0;x<n;x++)a.push(h,x,x+1),a.push(d,u+x+1,u+x);const f=new we;f.setAttribute("position",new ne(o,3)),f.setIndex(a),f.computeVertexNormals(),Zt(f,"#93805d"),e.push(f);const p=f.attributes.color;for(let x=0;x<=t;x++)for(let y=0;y<=n;y++){const _=x*(n+1)+y,S=.5+.5*Math.sin(x*1.571),T=At(o[_*3]*9+3.1,o[_*3+1]*9+5.7),M=(.52+.55*S)*(.62+.72*T);p.setXYZ(_,p.getX(_)*M,p.getY(_)*M,p.getZ(_)*M)}const v=yt(410);for(let x=8;x<t-4;x+=2){if(x>t*.86&&v()<.18)continue;const y=r(x),_=r(x-1),S=new Q(y.x-_.x,y.y-_.y).normalize(),T=new Q(-S.y,S.x),M=.005+y.w*.65,b=new w(y.x-T.x*y.w*.82,y.y-T.y*y.w*.82,M),R=new w(y.x+T.x*y.w*.82,y.y+T.y*y.w*.82,M),C=Bs(b,R,.0028,.0028,4);Zt(C,"#ab966e"),e.push(C)}const m=new $e({vertexColors:!0,roughness:.9,metalness:0,envMapIntensity:0}),g=Ho(e,m);return g.name="ammonite-fossil",g.userData.noShadow=!0,g.castShadow=!1,g.receiveShadow=!1,s.add(g),s}function ww(){const s=new ct,e=[],t="#a18c66",n="#b8a47c",i="#1d1814",r="#4a4036",o=(P,F)=>(Zt(P,F),e.push(P),P),a=110,l=44,c=new pi(3.1,1.24,a,l);c.translate(.02,-.05,0);const h=c.attributes.position,d=new Float32Array(h.count*3),u=new $,f=new $("#2a2522"),p=new $("#5a4d3e");for(let P=0;P<h.count;P++){const F=h.getX(P),L=h.getY(P),O=At(F*2.6+7.1,L*2.6+3.7),G=At(F*11+1.3,L*11+9.2),z=Math.hypot((F-.02)/1.5,(L+.05)/.56)+(O-.5)*.75,J=1-pt(.62,.98,z);h.setZ(P,-.03+.05*J+(G-.5)*.03),u.copy(f).lerp(p,Pt(.1+J*.35+(G-.5)*1.3+(O-.5)*.8)),d.set([u.r,u.g,u.b],P*3)}c.computeVertexNormals(),o(c,r),c.setAttribute("color",new Ye(d,3)),o(an([new w(-.2,.4,.033),new w(.02,.16,.034),new w(-.03,-.08,.034),new w(.18,-.3,.033),new w(.12,-.5,.032)],.004,16,4),i);const v=P=>{const F=rt(-.72,1.24,P),L=-.08+.16*Math.sin(P*Math.PI*.75)+.1*P-.28*pt(.78,1,P);return new w(F,L,.038)},m=54;for(let P=0;P<m;P++){if(P===11||P===32||P===45)continue;const F=P/(m-1),L=v(F),O=v(Math.max(0,F-.006)),G=v(Math.min(1,F+.006)),z=rt(.052,.017,F);(P===17||P===29||P===43)&&(L.y+=.025);const J=new Jn(z*.82,z,.032*(1-.35*F),6,1),U=G.clone().sub(O).normalize();if(J.applyQuaternion(new Vt().setFromUnitVectors(new w(0,1,0),U)),J.translate(L.x,L.y,L.z),o(J,P%5===0?n:t),P%2===0||F<.6){const V=new Wn(z*.42,z*.85,4,1);V.rotateZ(-.22),V.translate(L.x-z*.15,L.y+z*.75,L.z),o(V,t)}}for(let P=0;P<20;P++){if(P===5||P===14)continue;const F=.06+P*.024,L=v(F),O=(.36-.14*F)*(1+.12*Math.sin(P));for(const G of[-1,1]){if(P===11&&G===1)continue;const z=P===16&&G===-1,J=L.clone().add(new w(.16+.08*F,G*O*(z?.8:1),0));z&&(J.x+=.06);const U=L.clone().add(new w(-.02,G*O*.42,.002)),V=L.clone().add(new w(.1,G*O*.82,.004));o(an([L,U,V,J],.009*(1-.25*F),7,4),t)}}const g=new Ei,x=[[-1.32,-.1],[-1.28,-.055],[-.95,-.02],[-.72,.02],[-.6,.1],[-.55,.02],[-.62,-.1],[-.85,-.16],[-1.1,-.15],[-1.32,-.12]];g.moveTo(x[0][0],x[0][1]);for(let P=1;P<x.length;P++)g.lineTo(x[P][0],x[P][1]);g.closePath();const y=new qi(g,{depth:.035,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:1,curveSegments:2});y.translate(0,0,.015),o(y,t);const _=new Ei,S=[[-1.29,-.12],[-1.2,-.16],[-.9,-.19],[-.68,-.2],[-.6,-.16],[-.68,-.12],[-.95,-.1],[-1.2,-.08]];_.moveTo(S[0][0],S[0][1]);for(let P=1;P<S.length;P++)_.lineTo(S[P][0],S[P][1]);_.closePath();const T=new qi(_,{depth:.025,bevelEnabled:!0,bevelSize:.003,bevelThickness:.003,bevelSegments:1,curveSegments:2});T.translate(0,0,.02),o(T,n);const M=new ks(.058,20);M.translate(-.8,.015,.056),o(M,i);for(let P=0;P<12;P++){const F=P/12*Math.PI*2,L=new ci(.022,.011,.012);L.rotateZ(F+Math.PI/2),L.translate(-.8+Math.cos(F)*.074,.015+Math.sin(F)*.074,.056),o(L,n)}const b=new Yt(1,8,5);b.scale(.018,.006,.003),b.translate(-1.02,-.025,.056),o(b,i);for(let P=0;P<14;P++){const F=rt(-1.25,-.88,P/13),L=new Wn(.0035,.022,4,1);L.rotateZ(Math.PI),L.translate(F,-.085+(F+1.25)*.05,.054),o(L,n);const O=new Wn(.0035,.022,4,1);O.translate(F,-.155+(F+1.25)*.03,.054),o(O,n)}const R=(P,F,L,O)=>{const G=v(P);for(let z=0;z<F;z++)for(let J=0;J<L;J++){if(z===2&&J===0)continue;const U=(J-(L-1)/2)*O*.75*(1-z*.08),V=O*.48*(1-z*.06),q=new Yt(V,6,4);q.scale(1,.85,.65),q.translate(G.x+z*O*.75+U,G.y-z*O*1.15+Math.abs(U)*.12,G.z+.008),o(q,t)}};R(.18,5,5,.055),R(.62,4,4,.045);for(let P=0;P<6;P++){const F=v(.72+P*.04),L=rt(.03,.018,P/5);o(an([F.clone().add(new w(-.018,-L*.6,0)),F.clone().add(new w(.01,-L*2.2,.002)),F.clone().add(new w(.038,-L*.8,0))],.0045,4,4),t)}const C=new $e({vertexColors:!0,roughness:.9,metalness:0,envMapIntensity:0}),D=Ho(e,C);return D.name="ichthyosaur-fossil",D.userData.noShadow=!0,D.castShadow=!1,D.receiveShadow=!1,s.add(D),s}function Tw(s){const e=yt(s.side==="left"?991:992),t=[],n=["#8a7358","#6f5f4c","#9c8566","#5d5142","#7a6a52"];for(let i=0;i<30;i++){const r=.4+e()*11.2,o=-3.35-e()*.5,a=.045+e()*.085,l=new Fr(a,0);l.scale(1,.68,.6),l.rotateZ(e()*Math.PI),l.translate(s.outward*-.005,o,r),Zt(l,n[i%n.length]),t.push(l)}s.group.add(Ho(t,new $e({vertexColors:!0,roughness:.88})))}function Aw(s){const e=yt(s),t=new ct,n=new $e({color:"#ff5a10",emissive:"#ff2a00",emissiveIntensity:1.2,roughness:.4}),i=[],r=(o,a,l,c,h)=>{const d=o.clone().addScaledVector(a,l),u=o.clone().lerp(d,.5).add(new w((e()-.5)*.08,0,(e()-.5)*.03));if(i.push(an([o,u,d],c,12,6)),h>0){const f=a.clone().add(new w((e()-.5)*1.1,e()*.4,(e()-.5)*.3)).normalize(),p=a.clone().add(new w((e()-.5)*1.1,e()*.4,(e()-.5)*.3)).normalize();r(d,f,l*.68,c*.62,h-1),r(d,p,l*.6,c*.55,h-1)}};for(let o=0;o<2;o++){const a=-.3+o*.6+(e()-.5)*.1;r(new w(a,-.55,.03),new w((e()-.5)*.5,1,0).normalize(),.22+e()*.08,.018+e()*.01,5)}return t.add(new Ce(Lt(i),n)),t}function Ew(s){return Oc(s,4)}function Cw(s,e,t,n,i,r){const o=new Ce(Ew(i),r),a=Mt(e,t);o.position.copy(s.localPoint(e,a+n*.22,t)),o.userData.groundFoot={x:e,z:t,y:a},o.scale.set(n,n*.65,n*.85),o.rotation.set(i*.1,i*.7,i*.03),o.castShadow=o.receiveShadow=!0,s.group.add(o),s.obstacles.push({x:e,z:t,radius:n*.9})}function Rw(s){const e=yt(s.side==="left"?811:812),t=[],n=["#f3d7c5","#e9b9aa","#f5e6c9","#cfa9a4"],i=[];let r=0;for(let o=0;o<140&&r<40;o++){const a=(e()-.5)*10.5,l=2.1+e()*3.6;if(Uc(a,l)<.5||((s.side==="left"?-1:1)<0?a>-.2:a<.2))continue;const h=os(a,l)+.025;i.push({x:a,z:l,y:os(a,l)});const d=s.localPoint(a,h,l),u=.055+e()*.075;r++;const f=new Yt(1,12,7,0,Math.PI*2,0,Math.PI/2);f.scale(u,u*.24,u*.78),f.rotateY(e()*Math.PI*2),f.translate(d.x,d.y,d.z),Zt(f,n[r%n.length]),t.push(f)}if(t.length){const o=Ho(t,new $e({vertexColors:!0,roughness:.55}));o.userData.groundSamples=i,o.castShadow=!0,s.group.add(o)}}function Pw(s){const e=yt(s.side==="left"?1500:1501),t=new $e({color:"#6a5238",roughness:.92}),n=s.side==="left"?-1:1;for(let i=0;i<3;i++){const r=[],o=.6+e()*.9;r.push(Bs(new w(-o/2,0,0),new w(o/2,.03,.05),.05,.035,7));for(let h=0;h<3;h++){const d=new w((e()-.5)*o,0,0),u=d.clone().add(new w((e()-.5)*.3,.15+e()*.18,(e()-.5)*.3));r.push(Bs(d,u,.02,.007,5))}const a=(e()-.5)*8,l=2.6+e()*2.8;if(Uc(a,l)<.5||(n<0?a>-.3:a<.3))continue;const c=Ho(r,t);c.position.copy(s.localPoint(a,os(a,l)+.04,l)),c.userData.groundFoot={x:a,z:l,y:os(a,l)},c.rotation.y=e()*Math.PI,c.castShadow=!0,s.group.add(c)}}function Iw(){const s=[{z:-.95,w:.02},{z:-.62,w:.29},{z:0,w:.36},{z:.62,w:.27},{z:.95,w:.02}],e=[],t=[],n=[];for(const r of[-1,1]){const o=e.length/3;s.forEach(a=>{e.push(r*a.w,.18,a.z,r*a.w*.42,-.16,a.z),t.push(0,a.z+1,1,a.z+1)});for(let a=0;a<s.length-1;a++){const l=o+a*2,c=l+1,h=l+2,d=l+3;r>0?n.push(l,c,h,c,d,h):n.push(l,h,c,c,h,d)}}const i=new we;return i.setAttribute("position",new ne(e,3)),i.setAttribute("uv",new ne(t,2)),i.setIndex(n),i.computeVertexNormals(),i}function Dw(s){const e=new ct,t=new $e({map:Ab(),color:"#e8c9a0",roughness:.58,side:xt}),n=new $e({color:"#4d2b1c",roughness:.75}),i=new $e({color:"#157a8a",roughness:.55,side:xt}),r=new $e({color:"#e6dfcf",roughness:.5}),o=new $e({color:"#b98d5c",roughness:.7}),a=new Ce(Iw(),s.side==="left"?i:t);e.add(a);const l=new Ce(new ci(.38,.035,1.25),s.side==="left"?o:n);l.position.y=-.1,e.add(l);for(const d of[-.42,.35]){const u=new Ce(new ci(.62,.045,.16),s.side==="left"?o:t);u.position.set(0,.1,d),e.add(u)}for(const d of[-1,1]){const u=[new w(d*.02,.19,-.95),new w(d*.29,.19,-.62),new w(d*.36,.19,0),new w(d*.27,.19,.62),new w(d*.02,.19,.95)];e.add(new Ce(an(u,s.side==="left"?.034:.022,32,6),s.side==="left"?r:n))}const c=new Ce(new Jn(.018,.018,1.65,8),s.side==="left"?o:t);c.rotation.z=Math.PI/2,c.rotation.y=.25,c.position.set(0,.16,.05),e.add(c);const h=new Ce(new ci(.16,.025,.34),s.side==="left"?o:t);if(h.position.set(.82,.16,-.15),h.rotation.y=.25,e.add(h),hs(e),s.side==="left"){const u=Dr(-3.8)+.85;e.position.copy(s.localPoint(-3.8,zs(-3.8,u)+.08,u)),e.rotation.set(.04,.75,-.1),e.scale.setScalar(1),e.userData.groundFoot={x:-3.8,z:u,y:zs(-3.8,u)},e.userData.beached=!0,s.group.add(e),s.boat=e;const f=new Ce(new ks(.65,32),new On({color:"#062d35",transparent:!0,opacity:.22,depthWrite:!1}));f.scale.set(.65,1.6,1),f.rotation.x=-Math.PI/2,f.position.copy(s.localPoint(-3.8,Mt(-3.8,u)+.025,u)),f.renderOrder=1,s.group.add(f),s.boatShadow=f}else e.position.copy(s.localPoint(3.6,Mt(3.6,1)+.1,1)),e.rotation.set(.4,-.65,.55),e.scale.setScalar(.95),s.group.add(e)}function Lw(s,e,t,n=.24,i=1.3){const r=At(e*i*1.5+s*2.7,t*i*1.5-s*1.9),o=At(e*i*5,t*i*5),a=Math.sin(e*.9+t*.35+s*2)*.07+(pt(.46,.54,At(e*.8+s,t*.8))-.5)*.3,l=pt(-.12,.12,e-1.4-s*.1)*.16-pt(-.12,.12,e+2.2+s*.08)*.12;return s+(r-.5)*2*n+(o-.5)*n*.8+a+l}function Nw(s,e){const t=s*s+(e+6)*(e+6);return Math.exp(-t/14)}function Uw(s){const e=new ct;if(s.side==="left"){const c=new Yt(3.6,96,64,0,Math.PI*2,0,Math.PI/2),h=new ht({uniforms:{uTime:kt},side:xt,vertexShader:`
        varying vec3 vWorld; varying vec3 vNormalW;
        void main(){
          vec4 world=modelMatrix*vec4(position,1.);
          vWorld=world.xyz; vNormalW=normalize(mat3(modelMatrix)*normal);
          gl_Position=projectionMatrix*viewMatrix*world;
        }
      `,fragmentShader:`
        uniform float uTime; varying vec3 vWorld; varying vec3 vNormalW;
        ${as}
        float cellNoise(vec3 p){
          vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
          return mix(mix(mix(pcg3d(i),pcg3d(i+vec3(1,0,0)),f.x),mix(pcg3d(i+vec3(0,1,0)),pcg3d(i+vec3(1,1,0)),f.x),f.y),
                     mix(mix(pcg3d(i+vec3(0,0,1)),pcg3d(i+vec3(1,0,1)),f.x),mix(pcg3d(i+vec3(0,1,1)),pcg3d(i+vec3(1,1,1)),f.x),f.y),f.z);
        }
        float cellFbm(vec3 p){ return cellNoise(p)*.5+cellNoise(p*2.03+7.1)*.25+cellNoise(p*4.01-3.7)*.125; }
        void main(){
          vec3 n=normalize(vNormalW);
          vec3 viewDir=normalize(cameraPosition-vWorld);
          float facing=clamp(dot(n,viewDir),0.,1.);
          float r=sqrt(max(0.,1.-facing*facing));
          // Slow domain-warped granulation, finer cells inside the large ones.
          vec3 wp=vWorld*0.55;
          vec3 q=vec3(cellFbm(wp+uTime*.010),cellFbm(wp+5.2),cellFbm(wp+9.7));
          float gran=cellFbm(wp*1.6+q*2.0-uTime*.012);
          float fine=cellFbm(wp*5.0+q*3.0+uTime*.006);
          float cells=gran*.65+fine*.35;
          // Bright yellow cells with darker orange borders.
          float border=pow(1.0-clamp(abs(cells-0.5)*2.4,0.0,1.0),3.0);
          vec3 col=mix(vec3(1.0,0.90,0.38),vec3(0.72,0.24,0.02),border*0.85);
          // Depth tint multiplies the cells: white-gold centre, golden, orange,
          // deep red rim. The centre is not brighter than the cells, so no dot.
          vec3 tint=mix(vec3(1.0,0.98,0.88),vec3(1.0,0.80,0.35),smoothstep(0.0,0.45,r));
          tint=mix(tint,vec3(1.0,0.45,0.08),smoothstep(0.45,0.75,r));
          tint=mix(tint,vec3(0.45,0.06,0.01),smoothstep(0.75,1.0,r));
          col*=tint*0.85;
          // A few thin arcs of fire at the edge.
          float ang=atan(n.z,n.x);
          float arc=pow(max(0.0,sin(ang*5.0+gran*4.0-uTime*0.05)),28.0);
          arc*=smoothstep(0.72,0.92,r)*(1.0-smoothstep(0.96,1.0,r));
          col+=vec3(1.0,0.55,0.10)*arc*0.8;
          gl_FragColor=vec4(min(col,vec3(2.6)),1.0);
        }
      `}),d=new Ce(c,h);d.position.set(0,Be.bottom,0),e.add(d)}const t=new qn("#ff9a3c",2,5,2);t.position.set(s.outward*1,Be.bottom+1.8,1.6),e.add(t);const n=70,i=new Float32Array(n*3),r=new Float32Array(n),o=yt(999);for(let c=0;c<n;c++){const h=o()*Math.PI*2,d=.4+o()*2.4;i[c*3]=Math.cos(h)*d,i[c*3+1]=Be.bottom+.3+o()*.6,i[c*3+2]=Math.sin(h)*d*.5+.2,r[c]=o()}const a=new we;a.setAttribute("position",new Ye(i,3)),a.setAttribute("aSeed",new Ye(r,1));const l=new Gi(a,new ht({uniforms:{uTime:kt},transparent:!0,depthWrite:!1,blending:$t,vertexShader:`
      uniform float uTime; attribute float aSeed; varying float vA;
      void main(){
        vec3 p=position; float t=uTime*.35+aSeed*8.; float rise=mod(t,2.6);
        p.y+=rise; p.x+=sin(t*2.+aSeed*20.)*.25; p.z+=cos(t*1.7+aSeed*14.)*.15;
        vA=(1.-rise/2.6)*.8;
        vec4 mv=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mv;
        gl_PointSize=(2.+aSeed*3.)*clamp(10./-mv.z,.4,2.);
      }`,fragmentShader:"varying float vA; void main(){float d=length(gl_PointCoord-.5)*2.; if(d>1.)discard; gl_FragColor=vec4(1.,.7,.3,(1.-d)*vA);}"}));return e.add(l),e.traverse(c=>{c.userData.noShadow=!0}),e}class Fw{root=new ct;left=new Jf("left");right=new Jf("right");pickables=[];caveUpdates=[];constructor(){this.root.name="pelagic-cube",this.root.add(this.left.group,this.right.group),this.buildHalf(this.left),this.buildHalf(this.right);const e=60,t=new Float32Array(e*3),n=new Float32Array(e),i=yt(555);for(let l=0;l<e;l++)t[l*3]=(i()-.5)*.3,t[l*3+1]=-9+i()*6,t[l*3+2]=-6+(i()-.5)*.3,n[l]=i();const r=new we;r.setAttribute("position",new Ye(t,3)),r.setAttribute("aSeed",new Ye(n,1));const o=new ht({uniforms:{uTime:kt},transparent:!0,depthWrite:!1,blending:$t,vertexShader:`uniform float uTime; attribute float aSeed; varying float vA;
        void main(){ vec3 p=position; float t=uTime*.25+aSeed*8.; float rise=mod(t,6.); p.y=-9.+rise;
          p.x+=sin(t*2.+aSeed*20.)*.15; p.z+=cos(t*1.7+aSeed*14.)*.15; vA=(1.-rise/6.)*.7;
          vec4 mv=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mv; gl_PointSize=(2.+aSeed*3.)*clamp(10./-mv.z,.4,2.); }`,fragmentShader:"varying float vA; void main(){float d=length(gl_PointCoord-.5)*2.; if(d>1.)discard; gl_FragColor=vec4(1.,.6,.2,(1.-d)*vA);}"}),a=new Gi(r,o);a.frustumCulled=!1,this.root.add(a)}buildHalf(e){e.group.add(Mw(e)),e.group.add(yw(e));const t=(x,y)=>6.05*pt(-6,6,y),n=(x,y,_=1)=>(S,T)=>Lw(x,S,T,.3)+Nw(S,T)*y+t(S,T)*_,i=[{kind:"sediment",top:(x,y)=>pr(x,y)-.02,bottom:n(-4.5,.2,1)},{kind:"limestone",top:n(-4.5,.2,1),bottom:n(-5.3,.4,.95)},{kind:"basalt",top:n(-5.3,.4,.95),bottom:n(-6.8,.8,.85)},{kind:"groundwater",top:n(-6.8,.8,.85),bottom:n(-7.2,1.1,.6)},{kind:"mantle",top:n(-7.2,1.1,.6),bottom:()=>Be.bottom}],r=i.find(x=>x.kind==="basalt"),o=e.side==="left"?1.7:2.8,a=(r.top(0,o)+r.bottom(0,o))*.5,l=e.side==="left"?{type:"crystal",center:new Q(7.7,a),radius:new Q(.75,.7),depth:1.55,seed:44}:{type:"water",center:new Q(8.8,a),radius:new Q(1.1,.5),depth:1.55,seed:62},c=uw(l);if(i.forEach((x,y)=>{const{kind:_}=x,S=_==="mantle",T=100+y*17+(e.side==="left"?0:3),M=new $e({color:"#ffffff",roughness:S||_==="basalt"?1:.82,side:S?xt:hi,emissive:"#000000",emissiveIntensity:0,envMapIntensity:0}),b=new Gs({color:"#ffffff",roughness:1,metalness:0,clearcoat:0,clearcoatRoughness:1,specularIntensity:0,envMapIntensity:0});Gh(M,_,T,{hot:S,bump:.075}),Gh(b,_,T,{hot:S,bump:.0225,cut:!0,cave:c});const R=xw(e,x.top,x.bottom,M,_==="mantle"),C=new Ce(_w(e,x.top,x.bottom),b);C.receiveShadow=!1,C.castShadow=!1,C.userData.cutFace=!0,e.group.add(R,C),this.pickables.push(R,C)}),e.side==="left"){const x=bw();x.rotation.z=.3;const y=Ha(e,-4.45,3,1.35,.004);y.add(x),e.group.add(y)}else{const x=ww();x.rotation.z=.18;const y=Ha(e,-4.45,3.7,1,.012);y.add(x),e.group.add(y)}const h=new $e({color:"#a08c6c",roughness:.85});for(let x=0;x<7;x++){const y=new Ce(Sw(.085+x%3*.022),h),_=Ha(e,-3.6+Math.sin(x*2.1)*.12,1.1+x*1.55,1);y.rotation.z=x*1.7,_.add(y),e.group.add(_)}const d=gw(e,l);e.group.add(d.group),this.caveUpdates.push(d.update);const u=new qn("#7fe8e0",6.5,8,2);u.position.set(e.outward*.7,.2,6),e.group.add(u);const f=new qn("#ff9a4c",4.5,6,2);f.position.set(e.outward*.7,-7.5,1.5),e.group.add(f),Tw(e);const p=Aw(e.side==="left"?18:19),v=Ha(e,-7.9,e.side==="left"?7.6:3.1,1.05,-.05);v.add(p),e.group.add(v),e.group.add(Uw(e)),e.side==="right"&&hw(e);const m=[new $e({color:"#5c625d",roughness:.94}),new $e({color:"#766c5d",roughness:.92}),new $e({color:"#46565a",roughness:.9})];(e.side==="left"?[[-4.9,-2.2,.62],[-4.4,.8,.5],[-2.2,4.6,.34],[-5.2,2.4,.3],[-1.4,-3.8,.3]]:[[4.7,-2.6,.66],[4.2,.4,.48],[3.1,3.1,.4],[1.6,4.8,.36],[5.2,2,.32],[2.4,-4.4,.28]]).forEach(([x,y,_],S)=>{y<.4||Cw(e,x,y,_,200+S+(e.side==="left"?0:20),m[S%3])}),Rw(e),Pw(e),Dw(e),hs(e.group),e.group.traverse(x=>{x instanceof Ce&&(x.userData.cutFace||x.userData.noShadow)&&(x.receiveShadow=!1,x.castShadow=!1)})}setOpen(e){const t=e*Math.PI*.35;this.left.group.rotation.y=-t,this.right.group.rotation.y=t}update(e){for(const t of this.caveUpdates)t(e);for(const t of[this.left,this.right])if(t.boat&&!t.boat.userData.beached&&(t.boat.position.y=Be.waterY+.12+Math.sin(e*1.15+(t.side==="left"?0:1.7))*.045,t.boat.rotation.z=Math.sin(e*.9+(t.side==="left"?0:2))*.025,t.boat.rotation.x=Math.sin(e*1.3+(t.side==="left"?1:0))*.018),t.boatShadow){const n=t.boatShadow.material;n.opacity=.19+Math.sin(e*1.15)*.025}}}function Ow(s){const e=new Ce(new Yt(150,32,24),new ht({side:on,depthWrite:!1,uniforms:{},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
        varying vec3 vDir;
        ${as}
        void main(){
          float h = vDir.y * .5 + .5;
          vec3 low = vec3(.008,.020,.045);
          vec3 mid = vec3(.016,.045,.095);
          vec3 high = vec3(.030,.075,.150);
          vec3 col = mix(low, mid, smoothstep(.05,.52,h));
          col = mix(col, high, smoothstep(.55,1.,h) * .6);
          float glow = pow(max(0., dot(vDir, normalize(vec3(-.30,.35,-.90)))), 3.0);
          col += vec3(.05,.11,.18) * glow;
          float halo = pow(max(0., dot(vDir, normalize(vec3(-.30,.35,-.90)))), 14.0);
          col += vec3(.07,.15,.22) * halo;
          gl_FragColor = vec4(col,1.0);
        }`}));e.name="calm-gradient-sky",s.add(e);const t=(i,r,o=!1)=>new ht({uniforms:{uColor:{value:new $(i)},uOpacity:{value:r}},transparent:!0,depthWrite:!1,blending:o?$t:li,vertexShader:"varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
      uniform vec3 uColor; uniform float uOpacity; varying vec2 vUv;
      void main(){
        float d=length(vUv-.5)*2.;
        float a=pow(clamp(1.-d,0.,1.),2.2)*uOpacity;
        gl_FragColor=vec4(uColor,a);
      }`}),n=new Ce(new pi(25,25),t("#000000",.8));n.name="cube-shadow",n.rotation.x=-Math.PI/2,n.position.y=-9.55,s.add(n)}function zw(s){const e=new Ru("#d8f6ff","#2a1c28",1.15);s.add(e);const t=new Mr("#fff2d8",4.8);t.position.set(-10,18,12),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),t.shadow.camera.left=-18,t.shadow.camera.right=18,t.shadow.camera.top=18,t.shadow.camera.bottom=-18,t.shadow.camera.near=1,t.shadow.camera.far=60,t.shadow.bias=-35e-5,t.shadow.normalBias=.035,t.shadow.radius=3,s.add(t);const n=new Mr("#3c9fc4",.85);n.position.set(10,2,-12),s.add(n);const i=new Mr("#ffb36b",.65);i.position.set(-8,-5,8),s.add(i);const r=new Mr("#a8d8e8",.75);r.position.set(16,7,9),s.add(r);const o=new qn("#46c8e0",26,17,2);o.position.set(0,.8,-.8),s.add(o);const a=new qn("#2478c8",12,12,2);return a.position.set(0,-2,-3.5),s.add(a),t}const Bw=`
  float waveHeight(vec2 p, float t) {
    float h = 0.0;
    h += sin(dot(p, normalize(vec2(.30,-.95))) * 1.35 + t * 1.05) * .072;
    h += sin(dot(p, normalize(vec2(-.50,-.85))) * 2.45 + t * 1.48) * .038;
    h += sin(dot(p, normalize(vec2(.10,-.99))) * 4.7 + t * 1.92) * .017;
    h += sin(dot(p, normalize(vec2(-.20,-.98))) * 8.2 + t * 2.55) * .007;
    return h;
  }
`,Qm=`
  uniform vec3 uWaterSurface,uWaterUpper,uWaterLower,uWaterBottom;
  uniform float uWaterY,uWaterFloor;
  vec3 aquariumColor(float worldY){
    float d=clamp((uWaterY-worldY)/max(.001,uWaterY-uWaterFloor),0.,1.);
    vec3 c=mix(uWaterSurface,uWaterUpper,smoothstep(0.,.22,d));
    c=mix(c,uWaterLower,smoothstep(.22,.55,d));
    c=mix(c,uWaterBottom,smoothstep(.55,1.,d));
    return c;
  }
`,e0={uWaterSurface:{value:new $("#4fe6dc")},uWaterUpper:{value:new $("#129ad0")},uWaterLower:{value:new $("#0b5fa5")},uWaterBottom:{value:new $("#06305f")},uWaterY:{value:Be.waterY},uWaterFloor:{value:Be.waterBottom}};function kw(){return new ht({uniforms:{...e0,uTime:kt},side:hi,depthWrite:!0,depthTest:!0,vertexShader:`
      uniform float uTime;
      varying float vWorldY; varying vec3 vWallWorld;
      ${Bw}
      ${Sr}
      void main(){
        vec3 p=position;
        vec2 closed=vec2(position.x,position.z-6.);
        float top=smoothstep(${(Be.waterY-.2).toFixed(3)},${Be.waterY.toFixed(3)},p.y);
        // Same height as the surface, plus a hair, so no gap can open.
        p.y+=(waveHeight(closed,uTime)*.25+shoreWave(closed,uTime).x+.02)*top;
        vec4 world=modelMatrix*vec4(p,1.);
        vWorldY=world.y; vWallWorld=world.xyz;
        gl_Position=projectionMatrix*viewMatrix*world;
      }
    `,fragmentShader:`
      varying float vWorldY; varying vec3 vWallWorld;
      ${Qm}
      void main(){
        // Colour by where the view ray crosses one upright plane through the
        // spine: the two walls meet at an angle, but the sea shows no fold.
        vec2 toSpine=vec2(0.,-6.)-cameraPosition.xz;
        float reach=length(toSpine);
        vec3 ray=vWallWorld-cameraPosition;
        float along=max(.5,dot(ray.xz,toSpine/reach));
        float planeY=cameraPosition.y+ray.y*reach/along;
        float y=mix(planeY,vWorldY,smoothstep(4.,7.,cameraPosition.y));
        gl_FragColor=vec4(aquariumColor(y),1.);
      }
    `})}const Wh={...e0,uFogLeft:{value:new Ge},uFogRight:{value:new Ge}};function Vw(s){const e=new Set,t=n=>{let i=n;for(;i;){if(i.userData.underwater)return!0;i=i.parent}return!1};s.traverse(n=>{if(n instanceof Ce&&t(n)){const i=Array.isArray(n.material)?n.material:[n.material];for(const r of i)e.add(r)}});for(const n of e){if(!(n instanceof $e)&&!(n instanceof Gs)||n.userData.underwaterFog)continue;n.userData.underwaterFog=!0;const i=n.onBeforeCompile,r=n.customProgramCacheKey;n.onBeforeCompile=(o,a)=>{i.call(n,o,a),Object.assign(o.uniforms,Wh),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vFogWorld;`),o.vertexShader=o.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vec4 fogLocal=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          fogLocal=instanceMatrix*fogLocal;
        #endif
        vFogWorld=(modelMatrix*fogLocal).xyz;
      `),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vFogWorld;
        uniform mat4 uFogLeft,uFogRight;
        ${Qm}
      `),o.fragmentShader=o.fragmentShader.replace("#include <fog_fragment>",`
        float fogBehind = vFogWorld.x < 0.0
          ? abs((uFogLeft*vec4(vFogWorld,1.)).x)
          : abs((uFogRight*vec4(vFogWorld,1.)).x);
        float fogAmount = smoothstep(.4,6.,fogBehind)*.35;
        float fogUnder = (1.-smoothstep(uWaterY-.05,uWaterY+.05,vFogWorld.y))
          * smoothstep(uWaterFloor-.3,uWaterFloor+.1,vFogWorld.y);
        vec3 fogColor = aquariumColor(vFogWorld.y);
        gl_FragColor.rgb = mix(gl_FragColor.rgb,fogColor,fogAmount*fogUnder);
      `)},n.customProgramCacheKey=()=>`underwater-${r.call(n)}`,n.needsUpdate=!0}}function Gw(s,e){Wh.uFogLeft.value.copy(s.group.matrixWorld).invert(),Wh.uFogRight.value.copy(e.group.matrixWorld).invert()}const Qr=`
  float waveHeight(vec2 p, float t) {
    float h = 0.0;
    h += sin(dot(p, normalize(vec2(.30,-.95))) * 1.35 + t * 1.05) * .072;
    h += sin(dot(p, normalize(vec2(-.50,-.85))) * 2.45 + t * 1.48) * .038;
    h += sin(dot(p, normalize(vec2(.10,-.99))) * 4.7 + t * 1.92) * .017;
    h += sin(dot(p, normalize(vec2(-.20,-.98))) * 8.2 + t * 2.55) * .007;
    return h;
  }
  vec2 waveGradient(vec2 p, float t) {
    vec2 g = vec2(0.0);
    vec2 d1 = normalize(vec2(.30,-.95));
    vec2 d2 = normalize(vec2(-.50,-.85));
    vec2 d3 = normalize(vec2(.10,-.99));
    vec2 d4 = normalize(vec2(-.20,-.98));
    g += d1 * cos(dot(p,d1)*1.35+t*1.05) * .072 * 1.35;
    g += d2 * cos(dot(p,d2)*2.45+t*1.48) * .038 * 2.45;
    g += d3 * cos(dot(p,d3)*4.7+t*1.92) * .017 * 4.7;
    g += d4 * cos(dot(p,d4)*8.2+t*2.55) * .007 * 8.2;
    return g;
  }
`;class Hw{constructor(e,t,n){this.renderer=e,this.depthTexture=new Xi(1,1,Xn),this.depthTexture.format=Ai,this.target=new Wt(1,1,{type:Kt,minFilter:Dt,magFilter:Dt,depthBuffer:!0,stencilBuffer:!1,depthTexture:this.depthTexture}),this.target.texture.name="procedural-water-refraction",this.backdropMaterial=kw();for(const i of n){const r=new ct;r.name=`${i.side}-water`,i.group.add(r),this.waterGroups.push(r);const o=this.createBackdrop(i);this.backdropGroups.push(o),r.add(o),r.add(this.createSurface(i)),r.add(this.createGlass(i));const a=this.createCutWaterline(i);this.cutLines.push(a),r.add(a),this.particles.push(this.createParticles(i,340,!1)),this.particles.push(this.createParticles(i,110,!0)),r.add(...this.particles.slice(-2)),r.add(this.createRays(i))}t.add(new Pu("#4c91a8",.22))}renderer;target;waterGroups=[];surfaceMaterials=[];backdropMaterial;backdropGroups=[];cutGlass=[];cutLines=[];particles=[];depthTexture;width=1;height=1;createBackdrop(e){const t=new ct;t.name=`${e.side}-water-backdrop`;const n=e.side==="left"?-6:6,i=e.side==="left"?[[0,0],[n,0],[n,12],[0,12]]:[[0,12],[n,12],[n,0],[0,0]],r=[];for(let d=0;d<i.length-1;d++){const[u,f]=i[d],[p,v]=i[d+1],m=Math.round(Math.hypot(p-u,v-f)*5);for(let g=0;g<m;g++){const x=g/m;r.push([rt(u,p,x),rt(f,v,x)])}}r.push(i[i.length-1]);const o=14,a=[],l=[];for(let d=0;d<r.length;d++){const[u,f]=r[d],p=Math.min(Be.waterY-.02,Mt(u,f-6)+.02);for(let v=0;v<=o;v++)a.push(u,rt(p,Be.waterY,v/o),f)}for(let d=0;d<r.length-1;d++){const[u,f]=r[d],[p,v]=r[d+1],m=(u+p)*.5,g=(f+v)*.5-6;if(!(Mt(m,g)>Be.waterY-.04))for(let x=0;x<o;x++){const y=d*(o+1)+x,_=y+1,S=y+o+1,T=S+1;l.push(y,_,S,_,T,S)}}const c=new we;c.setAttribute("position",new ne(a,3)),c.setIndex(l);const h=new Ce(c,this.backdropMaterial);return h.renderOrder=-2,h.frustumCulled=!1,t.add(h),t}createSurface(e){const t=e.side==="left"?-6:0,n=e.side==="left"?0:6,i=48,r=72,o=[],a=[];for(let u=0;u<=r;u++){const f=u/r*12;for(let p=0;p<=i;p++){const v=rt(t,n,p/i);o.push(v,0,f)}}for(let u=0;u<r;u++)for(let f=0;f<i;f++){const p=rt(t,n,(f+.5)/i),v=(u+.5)/r*12;if(Mt(p,v-6)>Be.waterY-.055)continue;const m=u*(i+1)+f,g=m+1,x=m+i+1,y=x+1;a.push(m,x,g,g,x,y)}const l=new we;l.setAttribute("position",new ne(o,3)),l.setIndex(a);const c={uTime:kt,uRefraction:{value:this.target.texture},uDepth:{value:this.depthTexture},uResolution:Of,uNear:{value:.1},uFar:{value:220},uSunDir:{value:Bf},uOffsetX:{value:e.offsetX},uDeep:{value:new $("#0a3f78")},uShallow:{value:new $("#46e0d4")}},h=new ht({uniforms:c,transparent:!0,depthWrite:!1,side:xt,vertexShader:`
        uniform float uTime;
        uniform float uOffsetX;
        varying vec2 vClosed;
        varying vec3 vWorld;
        varying vec3 vWorldNormal;
        varying vec4 vClip;
        varying float vCrest;
        ${Qr}
        ${Sr}
        void main() {
          vec3 p = position;
          vec2 closed = vec2(p.x + uOffsetX, p.z - 6.0);
          float h = waveHeight(closed, uTime);
          vec2 grad = waveGradient(closed, uTime);
          // One shared shore-wave function sets the water height.
          vec3 sw = shoreWave(closed, uTime);
          p.y = ${Be.waterY.toFixed(3)} + h * 0.25 + sw.x;
          p.xz += grad * .018;
          vClosed = closed;
          vCrest = h;
          vWorldNormal = normalize(mat3(modelMatrix) * normalize(vec3(-grad.x, 1.0, -grad.y)));
          vec4 world = modelMatrix * vec4(p, 1.0);
          vWorld = world.xyz;
          vec4 clip = projectionMatrix * viewMatrix * world;
          vClip = clip;
          gl_Position = clip;
        }
      `,fragmentShader:`
        #include <packing>
        uniform float uTime;
        uniform sampler2D uRefraction;
        uniform sampler2D uDepth;
        uniform vec2 uResolution;
        uniform float uNear;
        uniform float uFar;
        uniform vec3 uSunDir;
        uniform vec3 uDeep;
        uniform vec3 uShallow;
        varying vec2 vClosed;
        varying vec3 vWorld;
        varying vec3 vWorldNormal;
        varying vec4 vClip;
        varying float vCrest;
        ${Qr}
        ${Sr}
        ${as}
        float noise(vec2 p){
          vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
          return mix(mix(pcg2(i),pcg2(i+vec2(1,0)),f.x),mix(pcg2(i+vec2(0,1)),pcg2(i+vec2(1,1)),f.x),f.y);
        }
        float fbm(vec2 p){ float v=0.; v+=noise(p)*.55; p=p*2.03+4.1; v+=noise(p)*.28; p=p*2.01-2.7; v+=noise(p)*.17; return v; }
        vec3 sky(vec3 d){
          float h=clamp(d.y*.5+.5,0.,1.);
          vec3 c=mix(vec3(.06,.36,.52),vec3(.025,.17,.38),smoothstep(.15,.9,h));
          c=mix(vec3(.72,.88,.88),c,smoothstep(.0,.28,h));
          float sun=pow(max(dot(d,uSunDir),0.),900.);
          return c+vec3(1.,.78,.46)*sun*3.;
        }
        void main(){
          float microX=noise(vClosed*13.+uTime*.35)-noise(vClosed*13.-uTime*.28);
          float microZ=noise(vClosed*13.+31.-uTime*.24)-noise(vClosed*13.+17.+uTime*.31);
          vec3 worldN=normalize(vWorldNormal+vec3(microX,0.,microZ)*.08);
          if(!gl_FrontFacing) worldN=-worldN;
          vec3 viewDir=normalize(cameraPosition-vWorld);
          float ndv=clamp(dot(worldN,viewDir),0.,1.);
          float fresnel=.035+.965*pow(1.-ndv,5.);
          vec2 screenUV=gl_FragCoord.xy/uResolution;
          float rawDepth=texture2D(uDepth,screenUV).x;
          float sceneZ=perspectiveDepthToViewZ(rawDepth,uNear,uFar);
          float waterZ=perspectiveDepthToViewZ(gl_FragCoord.z,uNear,uFar);
          float thickness=clamp(waterZ-sceneZ,0.,14.);
          vec2 offset=worldN.xz*(.012+.018*clamp(thickness,0.,2.));
          vec2 refrUV=clamp(screenUV+offset,vec2(.002),vec2(.998));
          float refrDepth=texture2D(uDepth,refrUV).x;
          float refrZ=perspectiveDepthToViewZ(refrDepth,uNear,uFar);
          thickness=clamp(max(thickness,waterZ-refrZ),0.,14.);
          vec3 refracted=texture2D(uRefraction,refrUV).rgb;
          // Colour depends only on water depth: clear sand, turquoise, blue-green, deep blue.
          vec3 absorption=exp(-vec3(.50,.13,.08)*thickness);
          vec3 depthCol=mix(uShallow,uDeep,smoothstep(.15,6.5,thickness));
          depthCol=mix(depthCol,vec3(.02,.32,.55),smoothstep(1.2,4.0,thickness)*.35);
          vec3 body=refracted*absorption+depthCol*(1.-absorption);
          body=mix(body,uShallow,clamp(exp(-thickness*1.6)-.35,0.,.30));
          vec3 reflected=sky(reflect(-viewDir,worldN));
          vec3 color=mix(body,reflected,clamp(fresnel*.92,0.,.94));
          vec3 halfDir=normalize(uSunDir+viewDir);
          // One small area of sharp sun glitter, not a field of white scratches.
          vec2 glitterDelta=vClosed-vec2(-2.5,-2.0);
          float glitterMask=exp(-dot(glitterDelta,glitterDelta)*.10);
          float spec=pow(max(dot(worldN,halfDir),0.),720.)*5.5*glitterMask;
          float broad=pow(max(dot(worldN,halfDir),0.),75.)*.10;
          float glitter=pow(max(dot(worldN,halfDir),0.),180.)*pow(noise(vClosed*38.+uTime),5.)*1.6*glitterMask;
          color+=vec3(1.,.82,.55)*(spec+broad+glitter);
          // The same shore-wave function sets the foam.
          vec3 sw = shoreWave(vClosed, uTime);
          float foam = sw.y;
          color=mix(color,vec3(.83,1.,.98),foam);
          float depthAlpha=smoothstep(0.,1.6,thickness);
          float alpha=mix(.20,.94,clamp(depthAlpha*.72+fresnel*.65+foam*.4,0.,1.));
          alpha=max(alpha,foam*0.9);
          if(!gl_FrontFacing){
            // Seen from below, the surface is a bright ceiling, never a window.
            float shine=pow(noise(vClosed*2.6+vec2(uTime*.22,-uTime*.17)),2.)+pow(noise(vClosed*6.3-uTime*.31),3.)*.7;
            color=mix(vec3(.075,.60,.64),vec3(.42,.88,.88),clamp(shine*.8,0.,1.));
            alpha=1.;
          }
          gl_FragColor=vec4(color,alpha);
        }
      `});this.surfaceMaterials.push(h);const d=new Ce(l,h);return d.name=`${e.side}-refracting-ocean-surface`,d.renderOrder=8,d.frustumCulled=!1,d}glassMaterial(e=!1){return new ht({uniforms:{uTime:kt,uCut:{value:e?1:0},uOffsetX:{value:0}},transparent:!0,depthWrite:!1,side:hi,vertexShader:`
        uniform float uTime;
        attribute vec2 aClosed;
        varying vec3 vWorld;
        varying vec3 vNormalW;
        varying vec2 vClosed;
        varying float vTop;
        ${Qr}
        void main(){
          vec3 p=position;
          float top=smoothstep(${(Be.waterY-.2).toFixed(3)},${Be.waterY.toFixed(3)},p.y);
          p.y+=waveHeight(aClosed,uTime)*top;
          vTop=top;
          vClosed=aClosed;
          vec4 world=modelMatrix*vec4(p,1.);
          vWorld=world.xyz;
          vNormalW=normalize(mat3(modelMatrix)*normal);
          gl_Position=projectionMatrix*viewMatrix*world;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uCut;
        varying vec3 vWorld;
        varying vec3 vNormalW;
        varying vec2 vClosed;
        varying float vTop;
        ${as}
        void main(){
          vec3 viewDir=normalize(cameraPosition-vWorld);
          float fres=pow(1.-abs(dot(normalize(vNormalW),viewDir)),3.);
          float depth=clamp(${Be.waterY.toFixed(3)}-vWorld.y,0.,5.)/5.0;
          vec3 top=vec3(.25,.88,.85), mid=vec3(.06,.50,.77), bot=vec3(.027,.19,.37);
          vec3 tint=mix(top,mid,smoothstep(0.,.42,depth));
          tint=mix(tint,bot,smoothstep(.42,1.,depth));
          float ca=sin(vWorld.x*3.1+uTime*.5)*sin(vWorld.z*2.7-uTime*.42)+sin(vWorld.y*4.+uTime*.3);
          // Volumetric depth: a faint animated scattering that brightens the
          // upper water and lets the lower water fall into deep blue.
          float volume=sin(vWorld.x*1.3+uTime*.12)*sin(vWorld.z*1.1-uTime*.1)+sin(vWorld.y*2.2+uTime*.2);
          vec3 color=tint*(.85+.65*fres)+vec3(.06,.16,.16)*ca*.08;
          color+=vec3(.05,.16,.20)*volume*.08*(1.-depth);
          color+=vec3(.30,.55,.60)*pow(fres,3.)*.45;
          // A bright, wavy waterline and a luminous upper layer make the cut
          // read as a volume of glowing water rather than a flat blue wall.
          float surfaceGlow=exp(-depth*9.0);
          color+=vec3(.20,.55,.55)*surfaceGlow*.35;
          float cutAlpha=.055+fres*.16+depth*.10+vTop*.025;
          float sideAlpha=.002+fres*.020+vTop*.003;
          float alpha=mix(sideAlpha,cutAlpha,uCut);
          gl_FragColor=vec4(color,alpha);
        }
      `})}createGlass(e){const t=new ct;return e.side,e.side,(i=>{const a=[],l=[],c=[],h=[],d=new w(e.outward,0,0),u=m=>{{const g=e.cutX+e.outward*.018,x=m*12;return{x:g,z:x,cx:e.closedX(e.cutX),cz:x-6}}},f=m=>Mt(u(m).cx,u(m).cz)<Be.waterY-.045;for(let m=0;m<=128;m++){const g=m/128,x=u(g),y=Math.min(Be.waterY-.025,Mt(x.cx,x.cz)+.035);for(let _=0;_<=12;_++){const S=_/12;a.push(x.x,rt(y,Be.waterY,S),x.z),l.push(x.cx,x.cz),c.push(d.x,d.y,d.z)}}for(let m=0;m<128;m++){const g=(m+.5)/128;if(f(g))for(let x=0;x<12;x++){const y=m*13+x,_=y+1,S=y+12+1,T=S+1;h.push(y,S,_,_,S,T)}}const p=new we;p.setAttribute("position",new ne(a,3)),p.setAttribute("aClosed",new ne(l,2)),p.setAttribute("normal",new ne(c,3)),p.setIndex(h);const v=new Ce(p,this.glassMaterial(i==="cut"));v.renderOrder=7,v.frustumCulled=!1,this.cutGlass.push(v),t.add(v)})("cut"),t}createCutWaterline(e){const t=[],n=[],i=[],r=[];for(let h=0;h<=128;h++){const d=h/128*12;for(const u of[-1,1])t.push(e.cutX+e.outward*.018,Be.waterY+u*.007,d),n.push(e.closedX(e.cutX),d-6),i.push(h/128,u*.5+.5);if(h<128){const u=h/128*12-6,f=(h+1)/128*12-6;if(Mt(e.closedX(e.cutX),(u+f)*.5)<Be.waterY-.045){const p=h*2;r.push(p,p+2,p+1,p+1,p+2,p+3)}}}const a=new we;a.setAttribute("position",new ne(t,3)),a.setAttribute("aClosed",new ne(n,2)),a.setAttribute("uv",new ne(i,2)),a.setIndex(r);const l=new ht({uniforms:{uTime:kt},transparent:!0,depthWrite:!1,side:xt,blending:$t,vertexShader:`
        uniform float uTime; attribute vec2 aClosed; varying vec2 vUv; varying float vWave;
        ${Qr}
        ${Sr}
        void main(){ vec3 p=position; float h=waveHeight(aClosed,uTime); p.y+=h*.25+shoreWave(aClosed,uTime).x; vWave=h; vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }
      `,fragmentShader:`
        varying vec2 vUv; varying float vWave;
        void main(){ float edge=sin(vUv.y*3.14159); vec3 c=mix(vec3(.10,.72,.78),vec3(.85,1.,1.),edge); gl_FragColor=vec4(c,edge*(.30+abs(vWave)*1.2)); }
      `}),c=new Ce(a,l);return c.renderOrder=9,c.frustumCulled=!1,c}createParticles(e,t,n){const i=yt((e.side==="left"?300:400)+t),r=new Float32Array(t*3),o=new Float32Array(t),a=new Float32Array(t),l=new Float32Array(t),c=e.side==="left"?-5.85:.15,h=e.side==="left"?-.15:5.85;for(let p=0;p<t;p++){let v=Be.waterBottom,m=Be.waterY-Be.waterBottom-.2,g=c+i()*(h-c),x=i()*12;for(let y=0;y<24;y++){g=c+i()*(h-c),x=i()*12;const _=Mt(g,x);if(_<Be.waterY-.25){v=Math.max(Be.waterBottom+.05,_+.12);break}}m=Math.max(.05,Be.waterY-.12-v),r[p*3]=g,r[p*3+1]=i()*m,r[p*3+2]=x,o[p]=i(),a[p]=v,l[p]=m}const d=new we;d.setAttribute("position",new Ye(r,3)),d.setAttribute("aSeed",new Ye(o,1)),d.setAttribute("aFloor",new Ye(a,1)),d.setAttribute("aSpan",new Ye(l,1));const u=new ht({uniforms:{uTime:kt,uPixelRatio:zf,uBottom:{value:Be.waterBottom},uRange:{value:Be.waterY-Be.waterBottom},uBubbles:{value:n?1:0}},transparent:!0,depthWrite:!1,blending:n?$t:li,vertexShader:`
        uniform float uTime,uPixelRatio,uBottom,uRange,uBubbles;
        attribute float aSeed,aFloor,aSpan; varying float vSeed; varying float vFade;
        void main(){
          vec3 p=position; float speed=mix(.012,.11,aSeed)*mix(1.,2.2,uBubbles);
          p.y=aFloor+mod(position.y+uTime*speed,aSpan);
          p.x+=sin(uTime*.23+aSeed*31.+p.y)*mix(.025,.055,uBubbles);
          p.z+=cos(uTime*.17+aSeed*19.)*.025;
          vec4 mv=modelViewMatrix*vec4(p,1.);
          gl_Position=projectionMatrix*mv;
          gl_PointSize=(mix(1.4,3.8,aSeed)*mix(1.,2.2,uBubbles))*uPixelRatio*clamp(12./max(.1,-mv.z),.35,2.2);
          vSeed=aSeed; vFade=smoothstep(aFloor,aFloor+.3,p.y)*(1.-smoothstep(aFloor+aSpan-.35,aFloor+aSpan,p.y));
        }
      `,fragmentShader:`
        uniform float uBubbles; varying float vSeed; varying float vFade;
        void main(){
          vec2 p=gl_PointCoord-.5; float d=length(p)*2.;
          if(d>1.) discard;
          float soft=1.-smoothstep(.35,1.,d);
          float ring=smoothstep(.55,.82,d)*(1.-smoothstep(.82,1.,d));
          float alpha=mix(soft*.24,ring*.55+soft*.08,uBubbles)*vFade;
          vec3 c=mix(vec3(.55,.82,.82),vec3(.65,.95,1.),vSeed);
          gl_FragColor=vec4(c,alpha);
        }
      `}),f=new Gi(d,u);return f.renderOrder=10,f.frustumCulled=!1,f}createRays(e){const t=new ct;if(location.search.includes("norays"))return t;const n=yt(e.side==="left"?515:516),i=new pi(1,1,1,1);for(let r=0;r<8;r++){const o=(e.side==="left"?-5.25:.55)+r*.64+(n()-.5)*.2,a=-5.25+n()*1.35,l=Mt(o,a),c=Math.min(5.9,Be.waterY-l-.2);if(c<1.8)continue;const h=.25+n()*.55,d=n()*Math.PI*2,u=new ht({uniforms:{uTime:kt,uPhase:{value:d},uCycle:{value:6+n()*4},uHeight:{value:c},uTopWidth:{value:h},uBottomWidth:{value:h*(1.14+n()*.2)},uBrightness:{value:.58+n()*.52},uClosed:{value:new Q(o,a)},uAnchor:{value:e.localPoint(o,Be.waterY,a)},uSunDir:{value:Bf}},transparent:!0,depthWrite:!1,depthTest:!0,side:xt,blending:$t,vertexShader:`
          uniform float uTime,uPhase,uCycle,uHeight,uTopWidth,uBottomWidth;
          uniform vec2 uClosed;
          uniform vec3 uSunDir;
          varying vec2 vUv;
          varying vec3 vWorld;
          uniform vec3 uAnchor;
          varying vec3 vHalf;
          ${Qr}
          ${Sr}
          void main() {
            vUv = uv;
            float down = 1.0 - uv.y;
            vec4 worldTop = modelMatrix * vec4(0.0, 0.0, 0.0, 1.0);

            // Follow the same two-scale water height as the surface. The small
            // margin keeps even a crest from exposing a pixel above the sea.
            vec2 topClosed = uClosed + vec2((uv.x - 0.5) * uTopWidth, 0.0);
            float topWave = waveHeight(topClosed, uTime) * 0.25 + shoreWave(topClosed, uTime).x;
            worldTop.y += topWave - 0.025;

            // One sun direction for every shaft. The quad is rolled around its
            // own long axis towards the camera, so it never becomes edge-on.
             // Slow drift is applied to the whole shaft, not to its slant.
             worldTop.x += sin(uTime * 0.16 + uPhase) * 0.07;
             worldTop.z += cos(uTime * 0.13 + uPhase * 1.7) * 0.06;
             vec3 axis = normalize(vec3(-uSunDir.x, -1.0, -uSunDir.z));
             vec3 worldAxis = axis;
             vec3 center = worldTop.xyz + worldAxis * (down * uHeight);
             vec3 toCamera = normalize(cameraPosition - center);
             vec3 side = cross(worldAxis, toCamera);
             side = normalize(side + vec3(0.00001, 0.0, 0.0));
             float width = mix(uTopWidth, uBottomWidth, down);
             vec3 world = center + side * ((uv.x - 0.5) * width);
             world.y = min(world.y, worldTop.y);
            vWorld = world;
            // Position inside the half: z = 0 and |x| = 6 are the far walls.
            vHalf = (inverse(modelMatrix) * vec4(world, 1.0)).xyz + uAnchor;
            gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
          }
        `,fragmentShader:`
          uniform float uTime,uPhase,uCycle,uBrightness;
          varying vec2 vUv;
          varying vec3 vWorld;
          varying vec3 vHalf;
          void main() {
            float down = 1.0 - vUv.y;
            float across = abs(vUv.x - 0.5) * 2.0;
            float horizontal = exp(-across * across * 5.5);
            horizontal *= 1.0 - smoothstep(0.72, 1.0, across);
            float vertical = smoothstep(0.0, 0.045, down) * (1.0 - smoothstep(0.46, 0.68, down));
            float shimmer = 0.82 + 0.18 * sin(vWorld.y * 1.7 + uTime * 0.35 + uPhase);
            float breath = 0.5 + 0.5 * sin(6.2831853 * uTime / uCycle + uPhase);
            float life = smoothstep(0.04, 0.32, breath) * (1.0 - smoothstep(0.78, 0.99, breath));
            float alpha = horizontal * vertical * shimmer * life * uBrightness * 0.24;
            // Melt away before a far wall could cut the shaft off.
            alpha *= smoothstep(0.03, 1.1, vHalf.z) * smoothstep(0.03, 1.1, 6.0 - abs(vHalf.x));
            if (alpha < 0.002) discard;
            gl_FragColor = vec4(vec3(0.42, 0.90, 0.92) * uBrightness, alpha);
          }
        `}),f=new Ce(i,u);f.position.copy(e.localPoint(o,Be.waterY,a)),f.renderOrder=4,f.frustumCulled=!1,t.add(f)}return t}setOpen(e){const t=e>.12;for(const n of this.backdropGroups)n.visible=!0;for(const n of this.cutGlass)n.visible=!1;for(const n of this.cutLines)n.visible=e>.02;for(const n of this.particles)n.visible=t}renderRefraction(e,t){const n=this.waterGroups.map(o=>o.visible);this.waterGroups.forEach(o=>{o.visible=!1});const i=this.renderer.getRenderTarget(),r=this.renderer.xr.enabled;this.renderer.xr.enabled=!1,this.renderer.setRenderTarget(this.target),this.renderer.clear(),this.renderer.render(e,t),this.renderer.setRenderTarget(i),this.renderer.xr.enabled=r,this.waterGroups.forEach((o,a)=>{o.visible=n[a]})}resize(e,t,n){this.width=Math.max(1,Math.floor(e*n*.4)),this.height=Math.max(1,Math.floor(t*n*.4)),this.target.setSize(this.width,this.height),Of.value.set(Math.floor(e*n),Math.floor(t*n)),zf.value=n;for(const i of this.surfaceMaterials)i.uniforms.uNear.value=.1,i.uniforms.uFar.value=220}get refractionSize(){return[this.width,this.height]}}const Xh=document.body,Bu=matchMedia("(max-width: 700px)").matches||/Android|iPhone|iPad/i.test(navigator.userAgent),ln=new Om({antialias:!0,powerPreference:"high-performance",alpha:!1});ln.setClearColor("#050b13",1);ln.outputColorSpace=Mn;ln.toneMapping=Fo;ln.toneMappingExposure=1.12;ln.shadowMap.enabled=!0;ln.shadowMap.type=br;ln.shadowMap.autoUpdate=!1;Xh.appendChild(ln.domElement);ln.domElement.setAttribute("aria-label","Interactive cutaway of a tropical island, living ocean, and the Earth");ln.domElement.tabIndex=0;const zn=new pc,Nr=new hn(38,1,.1,220);Ow(zn);rb(ln,zn);const Ww=zw(zn);Bu&&Ww.shadow.mapSize.set(1024,1024);const ku=new qn("#4fe6dc",0,14,2);ku.position.set(0,1.5,0);zn.add(ku);const Vu=new qn("#ff7a2a",0,14,2);Vu.position.set(0,-6,-2);zn.add(Vu);const Ht=new Fw;zn.add(Ht.root);const Xl=new Hw(ln,zn,[Ht.left,Ht.right]),Xw=new Lb([Ht.left,Ht.right]);new Gb([Ht.left,Ht.right]);const t0=new cw(zn,Ht.left,Ht.right);Vw(zn);const qw=new yb(Ht.root,zn,Ht.left,Ht.right),go=Mb(ln,zn,Nr,Bu),Hn=new nb(Nr),un=new ib;un.filmMode=location.hash==="#film";let sn=0,mr=0,vo=0;function Gu(){const s=Xh.clientWidth||window.innerWidth,e=Xh.clientHeight||window.innerHeight,t=Math.min(window.devicePixelRatio||1,Bu?1.35:1.75);ln.setPixelRatio(t),ln.setSize(s,e,!1),go.setPixelRatio(t),go.setSize(s,e),go.fxaa.material.uniforms.resolution.value.set(1/(s*t),1/(e*t)),Hn.resize(s,e),Xl.resize(s,e,t),Hu(sn)}function Hu(s){sn=Math.max(0,s),kt.value=sn,mr=un.value(sn);const e=Math.sin(Math.max(0,Math.min(1,(sn-3.6)/2.4))*Math.PI);ku.intensity=e*40,Vu.intensity=e*25;const t=sb(sn,Hn.isPortrait);Ht.root.rotation.y=t.yaw,Ht.root.position.y=t.lift,Ht.setOpen(mr*t.angleScale),Xl.setOpen(mr*t.angleScale),Ht.update(sn),Xw.update(sn),Ht.root.updateMatrixWorld(!0),Gw(Ht.left,Ht.right),t0.update(sn,mr),Hn.update(sn,mr),qw.update(sn,un.automatic(sn)>0,un.transition(sn)),ln.shadowMap.needsUpdate=un.filmMode||vo%3===0;const n=zn.getObjectByName("cube-shadow");n&&(n.visible=Nr.position.y>-4),(un.filmMode||vo%2===0)&&Xl.renderRefraction(zn,Nr),go.render(),vo++}window.film=s=>{un.filmMode=!0,un.manualReset(),Hn.reset(),Hu(s)};window.__pelagic={scene:zn,camera:Nr,renderer:ln,world:Ht,timeline:un,director:Hn,composer:go,water:Xl,fauna:t0,THREE:QS,seabedHeight:Mt};if(!un.filmMode){let s=0,e=0;const t=n=>{s&&vo>4&&(e+=Math.min(n-s,100)/1e3),s=n,Hu(e),requestAnimationFrame(t)};requestAnimationFrame(t)}const wi=ln.domElement,Nn=new Map;let xo=0,$a=0,n0=0;wi.addEventListener("pointerdown",s=>{if(!un.filmMode&&(wi.setPointerCapture(s.pointerId),Nn.set(s.pointerId,{x:s.clientX,y:s.clientY}),Nn.size===1&&(xo=0,n0=performance.now(),wi.classList.add("dragging")),Nn.size===2)){const[e,t]=[...Nn.values()];$a=Math.hypot(e.x-t.x,e.y-t.y)}});wi.addEventListener("pointermove",s=>{if(un.filmMode||!Nn.has(s.pointerId))return;const e=Nn.get(s.pointerId),t=s.clientX-e.x,n=s.clientY-e.y;if(Nn.set(s.pointerId,{x:s.clientX,y:s.clientY}),Nn.size===1)xo+=Math.abs(t)+Math.abs(n),xo>=7&&Hn.takeOver(sn),Hn.rotate(t,n);else if(Nn.size===2){const[i,r]=[...Nn.values()],o=Math.hypot(i.x-r.x,i.y-r.y);Hn.takeOver(sn),$a>0&&Hn.zoomBy($a/Math.max(1,o)),$a=o,xo+=10}});function i0(s){if(!Nn.has(s.pointerId))return;const e=Nn.size===1;if(Nn.delete(s.pointerId),Nn.size===0&&wi.classList.remove("dragging"),e&&xo<7&&performance.now()-n0<600&&!un.filmMode){const t=wi.getBoundingClientRect(),n=new Q((s.clientX-t.left)/t.width*2-1,-(s.clientY-t.top)/t.height*2+1),i=new Mm;i.setFromCamera(n,Nr),i.intersectObject(Ht.root,!0).length&&(un.toggle(sn,mr,Hn.exitDelay()),Hn.takeOver(sn))}}wi.addEventListener("pointerup",i0);wi.addEventListener("pointercancel",i0);wi.addEventListener("wheel",s=>{un.filmMode||(s.preventDefault(),Hn.takeOver(sn),Hn.zoomBy(Math.exp(s.deltaY*8e-4)))},{passive:!1});wi.addEventListener("contextmenu",s=>s.preventDefault());window.addEventListener("resize",Gu);document.addEventListener("visibilitychange",()=>{!document.hidden&&!un.filmMode&&Gu()});Gu();un.filmMode&&window.film(0);Object.defineProperty(window,"pelagicFrame",{get:()=>vo,configurable:!0});
