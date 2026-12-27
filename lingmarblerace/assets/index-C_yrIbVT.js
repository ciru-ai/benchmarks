const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/engine-CEIHMB2_.js","assets/rapier-DUlmfrrM.js","assets/three-DfWXumU0.js","assets/engine-D9iX5OmA.css"])))=>i.map(i=>d[i]);
import{V as w,C as I,T as ei,D as sa,R as Ze,U as po,S as ae,L as ie,a as Po,A as Dt,N as Vo,b as Ao,M as se,Q as Ft,c as $,d as it,B as Ee,e as kt,f as Nt,g as nt,P as Xs,h as be,G as Ct,i as ee,E as Zs,m as we,j as iu,k as cu,F as ta,l as Et,n as Lt,o as L0,p as Ec,q as ve,I as no,r as Ut,s as pe,t as le,u as Kt,v as Ue,w as Cn,x as Ya,y as Wa,z as Gt,H as kc,J as Dc,K as lu,O as uo,W as Pa,X as Vs,Y as _e,Z as l0,_ as oi,$ as uu,a0 as Za,a1 as R0,a2 as Ic,a3 as du,a4 as fu,a5 as _0,a6 as eo,a7 as an,a8 as hu,a9 as Pn,aa as pu,ab as Ka,ac as oe,ad as E0,ae as vu,af as Us,ag as mu,ah as k0,ai as gu,aj as wu,ak as Fc,al as ea,am as Wc,an as Os,ao as xu,ap as yu,aq as oa,ar as Do,as as Gc,at as Vc,au as Uc,av as Mr,aw as Mu,ax as bu,ay as Su,az as zu,aA as Cu,aB as Tu}from"./three-DfWXumU0.js";const Pu=(function(){const e=typeof document<"u"&&document.createElement("link").relList;return e&&e.supports&&e.supports("modulepreload")?"modulepreload":"preload"})(),Au=function(o){return"/lingmarblerace/"+o},ni={},D0=function(e,t,n){let a=Promise.resolve();if(t&&t.length>0){let c=function(l){return Promise.all(l.map(u=>Promise.resolve(u).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};document.getElementsByTagName("link");const r=document.querySelector("meta[property=csp-nonce]"),i=r?.nonce||r?.getAttribute("nonce");a=c(t.map(l=>{if(l=Au(l),l in ni)return;ni[l]=!0;const u=l.endsWith(".css"),d=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${d}`))return;const h=document.createElement("link");if(h.rel=u?"stylesheet":Pu,u||(h.as="script"),h.crossOrigin="",h.href=l,i&&h.setAttribute("nonce",i),document.head.appendChild(h),u)return new Promise((p,f)=>{h.addEventListener("load",p),h.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${l}`)))})}))}function s(r){const i=new Event("vite:preloadError",{cancelable:!0});if(i.payload=r,window.dispatchEvent(i),!i.defaultPrevented)throw r}return a.then(r=>{for(const i of r||[])i.status==="rejected"&&s(i.reason);return e().catch(s)})};function An(o){let e=o>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Oc(o){const e=new Set,t=new Set,n=new Set;o.traverse(a=>{const s=a;s.geometry&&e.add(s.geometry);const r=s.material;Array.isArray(r)?r.forEach(i=>t.add(i)):r&&t.add(r)}),t.forEach(a=>{for(const r of Object.values(a))r instanceof ei&&!r.userData.shared&&n.add(r);const s=a.uniforms;if(s)for(const r of Object.values(s))r&&r.value instanceof ei&&!r.value.userData.shared&&n.add(r.value);a.dispose()}),n.forEach(a=>a.dispose()),e.forEach(a=>a.dispose())}let mo=null;function sn(){if(mo)return mo;const o=128,e=new Uint8Array(o*o*4),t=(o-1)/2;for(let n=0;n<o;n++)for(let a=0;a<o;a++){const s=(a-t)/t,r=(n-t)/t,i=Math.sqrt(s*s+r*r),c=Math.exp(-i*i*5),l=(n*o+a)*4;e[l]=255,e[l+1]=255,e[l+2]=255,e[l+3]=Math.round(c*255)}return mo=new sa(e,o,o,Ze,po),mo.colorSpace=ae,mo.minFilter=ie,mo.magFilter=ie,mo.generateMipmaps=!1,mo.userData.shared=!0,mo.needsUpdate=!0,mo}function Nu(o={}){const{color:e=16777215,size:t=.4,opacity:n=1,additive:a=!0}=o,s=new Po({map:sn(),color:e,transparent:!0,opacity:n,depthWrite:!1,depthTest:!0,blending:a?Dt:Vo}),r=new Ao(s);return r.scale.set(t,t,1),r.renderOrder=3,r}const Bc=new w(-.75,.42,.5).normalize(),Lu=new I(16767400),is=new se,Ln=new se,cs=new se,ls=new w,br=new w,Ru=new Ft,ai=new w;function _u(o,e){o.updateMatrixWorld(!0),cs.copy(o.matrixWorld).invert();let t=1/0;const n=s=>{s>1e-6&&(t=Math.min(t,e/s))},a=s=>{if(!s.visible||s.userData.noFit)return;const r=s.matrixWorld;if(s.isSprite){Ln.copy(cs).multiply(r),Ln.decompose(ai,Ru,br);const i=.5*Math.hypot(br.x,br.y),c=ai.length()+i;c>1e-6&&(t=Math.min(t,e/c));return}if(s.isPoints){const i=s,c=i.geometry.getAttribute("position");if(!c)return;const l=i.geometry.getAttribute("aSize"),u=i.material,d=u&&typeof u.size=="number"&&u.sizeAttenuation?u.size*.5:0;Ln.copy(cs).multiply(r);for(let h=0;h<c.count;h++){ls.fromBufferAttribute(c,h).applyMatrix4(Ln);const p=ls.length(),f=l?l.getX(h)*.5:d;p>1e-6?t=Math.min(t,(e-f)/p):f>e&&(t=0)}return}if(s.isMesh){const i=s,c=i.geometry.getAttribute("position");if(!c)return;const l=i.isInstancedMesh?i:null,u=l?l.count:1;for(let d=0;d<u;d++){l?(l.getMatrixAt(d,is),is.premultiply(r)):is.copy(r),Ln.copy(cs).multiply(is);for(let h=0;h<c.count;h++)ls.fromBufferAttribute(c,h).applyMatrix4(Ln),n(ls.length())}}for(const i of s.children)a(i)};return a(o),t}function Xo(o,e,t=0,n=0,a=0){const s=new $(o,e);return s.position.set(t,n,a),s}function qe(o,e,t=1){return Nu({color:o,size:e,opacity:t})}function ao(o){return An(o)}const cn=`
float hash31(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.11, 0.27, 0.43));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
`,Nn=`
float noise3(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash31(i + vec3(0.0, 0.0, 0.0)), hash31(i + vec3(1.0, 0.0, 0.0)), f.x),
        mix(hash31(i + vec3(0.0, 1.0, 0.0)), hash31(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
    mix(mix(hash31(i + vec3(0.0, 0.0, 1.0)), hash31(i + vec3(1.0, 0.0, 1.0)), f.x),
        mix(hash31(i + vec3(0.0, 1.0, 1.0)), hash31(i + vec3(1.0, 1.0, 1.0)), f.x), f.y),
    f.z);
}
float fbm2(vec3 p) {
  float v = 0.5 * noise3(p);
  v += 0.25 * noise3(p * 2.03 + vec3(17.3, 9.1, 5.7));
  return v;
}
float fbm3(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    v += a * noise3(p);
    p = p * 2.03 + vec3(17.3, 9.1, 5.7);
    a *= 0.5;
  }
  return v;
}
`,Eu=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,ku=`
precision highp float;
uniform vec3 uTop;
uniform vec3 uBottom;
uniform vec3 uGlow;
uniform vec3 uGlowDir;
uniform float uGlowPower;
uniform float uStars;
uniform float uStarScale;
uniform float uNebula;
uniform vec3 uNebulaColor;
uniform vec3 uNebulaColor2;
uniform float uBand;
uniform vec3 uBandColor;
uniform float uTime;
varying vec3 vDir;

${cn}
${Nn}

vec3 starLayer(vec3 d, float scale, float density, float size) {
  vec3 p = d * scale;
  vec3 id = floor(p);
  vec3 f = fract(p) - 0.5;
  float h = hash31(id);
  if (h > density) return vec3(0.0);
  vec3 off = vec3(hash31(id + 1.7), hash31(id + 3.1), hash31(id + 5.3)) - 0.5;
  float dist = length(f - off * 0.7);
  float s = size * (0.35 + 0.65 * hash31(id + 7.9));
  float star = smoothstep(s, 0.0, dist);
  float tw = 0.72 + 0.28 * sin(uTime * (0.7 + 2.4 * hash31(id + 9.1)) + h * 6.283);
  vec3 tint = mix(vec3(0.62, 0.76, 1.0), vec3(1.0, 0.84, 0.60), hash31(id + 11.3));
  return tint * star * tw * (0.30 + 0.70 * hash31(id + 13.7));
}

void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 col = mix(uBottom, uTop, smoothstep(-0.65, 0.85, h));

  float g = max(dot(d, uGlowDir), 0.0);
  col += uGlow * pow(g, uGlowPower);

  if (uNebula > 0.0) {
    vec3 p = d * 3.0;
    float n = fbm3(p + vec3(0.0, uTime * 0.004, 0.0));
    float n2 = fbm3(p * 2.3 + vec3(4.1, 1.7, 2.3));
    float cl = smoothstep(0.42, 0.86, n * 0.65 + n2 * 0.35);
    cl *= smoothstep(-0.25, 0.45, h) * (1.0 - smoothstep(0.55, 1.0, h));
    col = mix(col, mix(uNebulaColor, uNebulaColor2, n2), cl * uNebula);
  }

  if (uBand > 0.0) {
    float band = exp(-pow(h / 0.16, 2.0));
    float n = fbm3(d * 9.0);
    col = mix(col, uBandColor, band * uBand * (0.35 + 0.65 * n));
  }

  if (uStars > 0.0) {
    vec3 s = vec3(0.0);
    s += starLayer(d, uStarScale * 0.45, uStars * 0.60, 0.22);
    s += starLayer(d, uStarScale, uStars * 0.42, 0.14);
    s += starLayer(d, uStarScale * 2.1, uStars * 0.30, 0.09);
    col += s;
  }

  gl_FragColor = vec4(col, 1.0);
}
`;function rr(o,e){const t=new it({uniforms:{uTop:{value:new I(e.top)},uBottom:{value:new I(e.bottom)},uGlow:{value:new I(e.glow??0)},uGlowDir:{value:new w(...e.glowDir??[0,1,0]).normalize()},uGlowPower:{value:e.glowPower??8},uStars:{value:e.stars??0},uStarScale:{value:e.starScale??60},uNebula:{value:e.nebula??0},uNebulaColor:{value:new I(e.nebulaColor??0)},uNebulaColor2:{value:new I(e.nebulaColor2??0)},uBand:{value:e.band??0},uBandColor:{value:new I(e.bandColor??0)},uTime:{value:0}},vertexShader:Eu,fragmentShader:ku,side:Ee,depthWrite:!0,depthTest:!0}),n=new $(new kt(o,48,32),t);return n.frustumCulled=!1,n}let go=null;function Du(){if(go)return go;const o=64,e=new Uint8Array(o*o*4),t=(o-1)/2;for(let n=0;n<o;n++)for(let a=0;a<o;a++){const s=(a-t)/t,r=(n-t)/t,i=Math.sqrt(s*s+r*r),c=Math.exp(-i*i*220),l=Math.exp(-i*i*14)*.3,u=(Math.exp(-Math.abs(s)*55)*Math.exp(-Math.abs(r)*7)+Math.exp(-Math.abs(r)*55)*Math.exp(-Math.abs(s)*7))*.22,d=Math.min(1,c+l+u),h=(n*o+a)*4;e[h]=255,e[h+1]=255,e[h+2]=255,e[h+3]=Math.round(d*255)}return go=new sa(e,o,o,Ze,po),go.colorSpace=ae,go.minFilter=ie,go.magFilter=ie,go.generateMipmaps=!1,go.userData.shared=!0,go.needsUpdate=!0,go}function Iu(o){const e=An(o.seed),t=new Float32Array(o.count*3),n=new Float32Array(o.count*3),a=new I(o.colorA),s=new I(o.colorB),r=new I;for(let u=0;u<o.count;u++){const d=e()*2-1,h=e()*Math.PI*2,p=Math.sqrt(1-d*d),f=.9+.1*e();t[u*3]=Math.cos(h)*p*f,t[u*3+1]=d*f,t[u*3+2]=Math.sin(h)*p*f,r.copy(a).lerp(s,e()),n[u*3]=r.r,n[u*3+1]=r.g,n[u*3+2]=r.b}const i=new Nt;i.setAttribute("position",new nt(t,3)),i.setAttribute("color",new nt(n,3));const c=new Xs({size:o.size,sizeAttenuation:!0,vertexColors:!0,map:Du(),transparent:!0,opacity:o.opacity??1,depthWrite:!1,blending:Dt,alphaTest:.01}),l=new be(i,c);return l.frustumCulled=!1,l}const Fu=`
varying vec3 vLocalPos;
varying vec3 vLocalCam;
void main() {
  vLocalPos = position;
  // camera position in this sphere's local frame (rigid transform + uniform scale)
  vec3 d = cameraPosition - modelMatrix[3].xyz;
  float s2 = dot(modelMatrix[0].xyz, modelMatrix[0].xyz);
  vLocalCam = vec3(
    dot(modelMatrix[0].xyz, d),
    dot(modelMatrix[1].xyz, d),
    dot(modelMatrix[2].xyz, d)
  ) / s2;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Wu=`
precision highp float;
uniform float uTime;
uniform float uSteps;
uniform vec3 uArmA;
uniform vec3 uArmB;
uniform vec3 uCore;
varying vec3 vLocalPos;
varying vec3 vLocalCam;

${cn}
${Nn}

void main() {
  vec3 ro = vLocalCam;
  vec3 rd = normalize(vLocalPos - ro);
  float R = 0.40;
  float b = dot(ro, rd);
  float c = dot(ro, ro) - R * R;
  float h = b * b - c;
  if (h < 0.0) discard;
  float t0 = max(-b - sqrt(h), 0.0);
  float t1 = -b + sqrt(h);
  int steps = int(uSteps);
  float stepLen = (t1 - t0) / uSteps;
  vec3 p = ro + rd * t0;
  float trans = 1.0;
  vec3 col = vec3(0.0);
  for (int i = 0; i < 64; i++) {
    if (i >= steps) break;
    float r = length(p.xz);
    float y = abs(p.y);
    float a = atan(p.z, p.x + 1e-5);
    float phase = 2.0 * a - 6.5 * log(r + 0.035);
    float arms = pow(0.5 + 0.5 * cos(phase), 2.2);
    float radial = exp(-r * 4.2);
    float vert = exp(-y * 26.0);
    float core = exp(-r * 15.0);
    float n = fbm2(p * 10.0 + vec3(0.0, 0.0, uTime * 0.01));
    float dens = (0.18 + 0.82 * arms) * radial * vert * (0.45 + 1.0 * n);
    // a dark lane just inside each arm
    float dust = smoothstep(0.55, 0.95, 0.5 + 0.5 * cos(phase + 1.15)) * exp(-r * 3.2) * vert;
    float emitDens = dens * (1.0 - 0.85 * dust);
    float extDens = dens * (1.0 + 1.6 * dust);
    vec3 armCol = mix(uArmA, uArmB, n);
    vec3 emit = mix(armCol, uCore, core * 1.6) * emitDens;
    col += trans * emit * stepLen * 26.0;
    trans *= exp(-extDens * stepLen * 15.0);
    p += rd * stepLen;
    if (trans < 0.01) break;
  }
  float a = 1.0 - trans;
  vec3 outCol = col / max(a, 0.001);
  gl_FragColor = vec4(outCol, a);
}
`;function Gu(o){const e=o.quality==="high",t=(()=>{let y=o.seed*31+7>>>0;return()=>{y|=0,y=y+1831565813|0;let P=Math.imul(y^y>>>15,1|y);return P=P+Math.imul(P^P>>>7,61|P)^P,((P^P>>>14)>>>0)/4294967296}})(),n=new Ct,a=.49/o.scale,s=rr(a,{top:723502,bottom:65799,glow:2759258,glowDir:[.2,.5,-.8],glowPower:3,stars:1,starScale:52,nebula:.38,nebulaColor:3810424,nebulaColor2:670298,band:.3,bandColor:1709120});n.add(s);const r=new Ct;r.rotation.set(1.02,0,.22),n.add(r);const i=new Ct;r.add(i);const c=new it({uniforms:{uTime:{value:0},uSteps:{value:e?44:22},uArmA:{value:new I(4873471)},uArmB:{value:new I(10112255)},uCore:{value:new I(16767392)}},vertexShader:Fu,fragmentShader:Wu,transparent:!0,depthWrite:!1,depthTest:!0,side:Ee,blending:Vo}),l=new $(new kt(.4,32,24),c);l.frustumCulled=!1,i.add(l);const u=new I(6978815),d=new I(11559167),h=new I(16770744),p=new I(16777215),f=new I(16738992),m=new I(7012320),v=new I,g=[{count:e?4200:1400,size:.0042,opacity:.55,spread:.55},{count:e?1800:600,size:.0075,opacity:.65,spread:.45},{count:e?420:140,size:.013,opacity:.8,spread:.35},{count:e?90:30,size:.022,opacity:.95,spread:.25}];for(let y=0;y<g.length;y++){const P=g[y],C=new Float32Array(P.count*3),A=new Float32Array(P.count*3);for(let k=0;k<P.count;k++){const W=k%2,O=.025+Math.pow(t(),.62)*.345,ct=W*Math.PI+3.25*Math.log(O+.035)+(t()-.5)*P.spread,j=(t()-.5)*.055*(1-O/.42);C[k*3]=Math.cos(ct)*O,C[k*3+1]=j,C[k*3+2]=Math.sin(ct)*O;const rt=O/.37;v.copy(h).lerp(W%2===0?u:d,Math.min(1,rt*1.7));const mt=t();mt<.06?v.lerp(f,.7):mt<.1?v.lerp(m,.6):mt>.94&&v.lerp(p,.8),A[k*3]=v.r,A[k*3+1]=v.g,A[k*3+2]=v.b}const L=new Nt;L.setAttribute("position",new nt(C,3)),L.setAttribute("color",new nt(A,3));const F=new Xs({size:P.size,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:P.opacity,depthWrite:!1,blending:Dt,alphaTest:.01}),R=new be(L,F);R.frustumCulled=!1,i.add(R)}const x=Xo(new kt(.011,20,14),new ee({color:16774880}));i.add(x);const S=qe(16762992,.075,1);i.add(S);const z=qe(9071871,.28,.16);i.add(z);for(let y=0;y<(e?14:6);y++){const P=y%2,C=.08+t()*.26,A=P*Math.PI+3.25*Math.log(C+.035)+(t()-.5)*.25,L=qe(t()<.5?16738992:7012320,.03+t()*.03,.5);L.position.set(Math.cos(A)*C,(t()-.5)*.02,Math.sin(A)*C),i.add(L)}for(let y=0;y<2;y++){const P=new Ct,C=e?220:80,A=new Float32Array(C*3),L=new Float32Array(C*3);for(let W=0;W<C;W++){const O=t()*2-1,ct=t()*Math.PI*2,j=Math.sqrt(1-O*O),rt=Math.pow(t(),1.6)*.05;A[W*3]=Math.cos(ct)*j*rt,A[W*3+1]=O*rt*.35,A[W*3+2]=Math.sin(ct)*j*rt,v.copy(h).lerp(u,t()*.7),L[W*3]=v.r,L[W*3+1]=v.g,L[W*3+2]=v.b}const F=new Nt;F.setAttribute("position",new nt(A,3)),F.setAttribute("color",new nt(L,3));const R=new Xs({size:.006,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:.8,depthWrite:!1,blending:Dt,alphaTest:.01}),k=new be(F,R);k.frustumCulled=!1,P.add(k),P.position.set(y===0?-.2:.22,y===0?.14:-.1,-.3),P.rotation.set(.6,t()*3,.4),n.add(P)}const M=Iu({count:e?26:10,size:.028,colorA:13623551,colorB:16773328,seed:o.seed*17+3,opacity:.9});return M.position.z=.1,M.scale.setScalar(.25),n.add(M),{group:n,update(y){c.uniforms.uTime.value=y,s.material.uniforms.uTime.value=y,i.rotation.y=y*.055,r.rotation.z=.22+Math.sin(y*.13)*.03;const P=.92+Math.sin(y*1.7)*.08;S.scale.setScalar(.075*P),z.material.opacity=.15+Math.sin(y*.9)*.03},dispose(){n.traverse(y=>{const P=y;P.geometry&&P.geometry.dispose();const C=P.material;C&&C.dispose()})}}}const Yn={cap:750,glyphs:{L:{w:764,c:[["M",277,750],["L",277,184],["L",745,184],["L",745,0],["L",70,0],["L",70,750],["Z"]]},I:{w:347,c:[["M",70,750],["L",277,750],["L",277,0],["L",70,0],["Z"]]},N:{w:972,c:[["M",701,235],["L",701,750],["L",902,750],["L",902,0],["L",641,0],["L",271,527],["L",271,0],["L",70,0],["L",70,750],["L",338,750],["Z"]]},G:{w:964,c:[["M",512,242],["L",512,388],["L",910,388],["L",910,0],["L",763,0],["L",753,101],["Q",747,93,740,86],["Q",693,38,624,11],["Q",554,-16,462,-16],["Q",374,-16,297,10],["Q",220,35,162,85],["Q",103,135,70,208],["Q",38,281,38,375],["Q",38,469,71,542],["Q",104,615,164,665],["Q",223,715,302,740],["Q",380,766,473,766],["Q",597,766,687,728],["Q",777,690,832,624],["Q",887,558,903,471],["L",694,471],["Q",684,509,654,536],["Q",623,564,578,578],["Q",532,593,474,593],["Q",404,593,353,568],["Q",302,544,274,496],["Q",246,447,246,375],["Q",246,302,276,252],["Q",306,202,362,177],["Q",417,152,492,152],["Q",565,152,621,172],["Q",677,193,710,233],["Q",714,237,717,242],["Z"]]},3:{w:839,c:[["M",47,508],["Q",53,579,98,638],["Q",143,696,228,731],["Q",313,766,435,766],["Q",539,766,616,740],["Q",694,714,736,667],["Q",779,620,779,556],["Q",779,506,748,464],["Q",718,422,652,398],["Q",637,392,619,388],["Q",635,385,650,381],["Q",720,363,758,322],["Q",795,281,795,218],["Q",795,150,751,97],["Q",707,44,624,14],["Q",540,-16,419,-16],["Q",302,-16,215,16],["Q",128,48,80,108],["Q",31,167,28,247],["L",234,247],["Q",242,197,286,170],["Q",331,143,419,143],["Q",499,143,542,167],["Q",584,191,584,234],["Q",584,259,570,276],["Q",557,293,523,302],["Q",489,310,428,310],["L",299,310],["L",299,450],["L",428,450],["Q",507,450,538,471],["Q",570,492,570,527],["Q",570,565,534,586],["Q",497,607,424,607],["Q",346,607,304,581],["Q",262,555,254,508],["Z"]]},".":{w:300,c:[["M",150,-10],["Q",118,-10,92,5],["Q",65,20,50,46],["Q",35,73,35,105],["Q",35,137,50,163],["Q",65,189,92,204],["Q",118,220,150,220],["Q",183,220,209,204],["Q",235,189,250,163],["Q",265,137,265,105],["Q",265,73,250,46],["Q",235,20,209,5],["Q",183,-10,150,-10],["Z"]]},F:{w:771,c:[["M",734,750],["L",734,575],["L",277,575],["L",277,443],["L",715,443],["L",715,268],["L",277,268],["L",277,0],["L",70,0],["L",70,750],["Z"]]},A:{w:957,c:[["M",615,750],["L",956,0],["L",735,0],["L",672,144],["L",285,144],["L",222,0],["L",1,0],["L",342,750],["Z"],["M",600,311],["L",479,592],["L",357,311],["Z"]]},S:{w:843,c:[["M",36,246],["L",247,246],["Q",252,215,276,192],["Q",300,169,340,156],["Q",381,144,436,144],["Q",512,144,556,164],["Q",600,183,600,221],["Q",600,250,575,266],["Q",550,282,479,289],["L",339,302],["Q",184,316,114,372],["Q",44,429,44,525],["Q",44,603,90,657],["Q",135,711,217,739],["Q",300,766,410,766],["Q",518,766,602,735],["Q",686,705,735,649],["Q",785,593,789,519],["L",579,519],["Q",575,546,554,565],["Q",532,585,495,595],["Q",458,606,406,606],["Q",336,606,295,588],["Q",254,569,254,533],["Q",254,507,278,491],["Q",303,475,367,469],["L",516,454],["Q",623,444,687,419],["Q",751,395,780,352],["Q",809,309,809,245],["Q",809,166,762,107],["Q",715,49,630,16],["Q",545,-16,432,-16],["Q",316,-16,227,16],["Q",139,49,89,108],["Q",39,168,36,246],["Z"]]},H:{w:938,c:[["M",70,750],["L",277,750],["L",277,473],["L",660,473],["L",660,750],["L",868,750],["L",868,0],["L",660,0],["L",660,289],["L",277,289],["L",277,0],["L",70,0],["Z"]]},"·":{w:309,c:[["M",154,252],["Q",122,252,96,267],["Q",70,283,55,309],["Q",39,335,39,367],["Q",39,400,55,426],["Q",70,452,96,467],["Q",122,482,154,482],["Q",187,482,213,467],["Q",239,452,254,426],["Q",269,400,269,367],["Q",269,335,254,309],["Q",239,283,213,267],["Q",187,252,154,252],["Z"]]}," ":{w:248,c:[]}}},si=new Map;function Vu(o){let e=si.get(o);if(e)return e;const t=Yn.glyphs[o];if(!t)throw new Error(`no outline for "${o}"`);const n=new iu;let a=0,s=0;for(const[r,...i]of t.c)r==="M"?([a,s]=i,n.moveTo(a,s)):r==="L"?(i[0]!==a||i[1]!==s)&&n.lineTo(i[0],i[1]):r==="Q"?n.quadraticCurveTo(i[0],i[1],i[2],i[3]):r==="C"&&n.bezierCurveTo(i[0],i[1],i[2],i[3],i[4],i[5]);return e=n.toShapes(),si.set(o,e),e}function Hc(o,e){const t=Vu(o);if(t.length===0)return null;const n=e.size/Yn.cap,a=(e.bevel??.03)*Yn.cap,s=e.depth/n,r=new Zs(t,{depth:Math.max(1,s-2*a),curveSegments:e.curveSegments??6,bevelEnabled:a>0,bevelThickness:a,bevelSize:a*.8,bevelOffset:-a*.8,bevelSegments:2});return r.translate(-Yn.glyphs[o].w/2,0,a),r.scale(n,n,n),r}function Ks(o,e){let t=0;for(const n of o)t+=Yn.glyphs[n].w;return t*e/Yn.cap}function c2(o,e){const t=[];let n=-Ks(o,e.size)/2;for(const a of o){const s=Ks(a,e.size),r=Hc(a,e);r&&t.push(r.translate(n+s/2,0,0)),n+=s}return $c(t)}function Uu(o,e,t,n=1){const a=[];let s=-(Ks(o,t.size)*n)/2;for(const r of o){const i=Ks(r,t.size)*n,c=Hc(r,t);c&&a.push(c.translate(0,0,e).rotateY((s+i/2)/e)),s+=i}return $c(a)}function Ou(o,e,t){const n=new Nt;for(const a of["position","normal","uv"]){const s=o.getAttribute(a),r=s.itemSize;n.setAttribute(a,new nt(s.array.slice(e*r,(e+t)*r),r))}return n}function $c(o){const e=[],t=[];for(const n of o){for(const a of n.groups)(a.materialIndex===0?e:t).push(Ou(n,a.start,a.count));n.dispose()}return we([we(e),we(t)],!0)}const Bu=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Hu=`
precision highp float;
uniform float uTime;
uniform float uFlash;
uniform vec3 uGlow;
varying vec3 vDir;

${cn}
${Nn}

float stars(vec3 d, float scale, float density, float size) {
  vec3 p = d * scale;
  vec3 id = floor(p);
  vec3 f = fract(p) - 0.5;
  float h = hash31(id);
  if (h > density) return 0.0;
  vec3 off = vec3(hash31(id + 1.7), hash31(id + 3.1), hash31(id + 5.3)) - 0.5;
  float dist = length(f - off * 0.7);
  float s = size * (0.4 + 0.6 * hash31(id + 7.9));
  float tw = 0.7 + 0.3 * sin(uTime * (0.6 + 2.2 * hash31(id + 9.1)) + h * 6.283);
  return smoothstep(s, 0.0, dist) * tw * (0.35 + 0.65 * hash31(id + 13.7));
}

void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  // deep midnight cobalt, darker below, a little brighter above
  vec3 col = mix(vec3(0.003, 0.006, 0.024), vec3(0.010, 0.028, 0.105), smoothstep(-0.9, 0.95, h));
  // a cold aura behind the core
  float g = pow(max(dot(d, vec3(0.0, 0.0, -1.0)), 0.0), 3.0);
  col += uGlow * g * 0.55;
  // a slow veil of deep blue nebula
  float n = fbm2(d * 3.0 + vec3(0.0, uTime * 0.01, 0.0));
  float n2 = fbm2(d * 6.5 + vec3(4.1, 1.7, 2.3));
  float cl = smoothstep(0.42, 0.86, n * 0.62 + n2 * 0.38);
  cl *= smoothstep(-0.7, 0.2, h) * (1.0 - smoothstep(0.5, 1.0, h));
  col = mix(col, vec3(0.012, 0.045, 0.19), cl * 0.55);
  // a sparse field of blue-white stars
  col += vec3(0.55, 0.72, 1.0) * (stars(d, 30.0, 0.30, 0.15) * 0.5 + stars(d, 67.0, 0.26, 0.09) * 0.3);
  col += uGlow * uFlash * 0.35;
  gl_FragColor = vec4(col, 1.0);
}
`,$u=`
attribute float aFront;
varying float vFront;
varying vec3 vN;
varying vec3 vW;
varying vec3 vLocal;
varying vec3 vCenter;
void main() {
  vFront = aFront;
  vLocal = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vW = wp.xyz;
  vCenter = modelMatrix[3].xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,qu=`
precision highp float;
uniform vec3 uFace;
uniform vec3 uEdge;
uniform vec3 uGlow;
uniform vec3 uSunDir;
uniform float uFlash;
uniform float uTime;
varying float vFront;
varying vec3 vN;
varying vec3 vW;
varying vec3 vLocal;
varying vec3 vCenter;
// the far side of the ring is painted with the wall behind it, so it sinks in
vec3 farBlue(vec3 d) {
  vec3 c = mix(vec3(0.003, 0.006, 0.024), vec3(0.010, 0.028, 0.105), smoothstep(-0.9, 0.95, d.y));
  c += uGlow * pow(max(dot(d, vec3(0.0, 0.0, -1.0)), 0.0), 3.0) * 0.55;
  return c;
}
void main() {
  vec3 N = normalize(vN);
  vec3 V = normalize(cameraPosition - vW);
  // wrapped light: every face of the ring stays golden
  float lit = 0.62 + 0.48 * clamp(dot(N, uSunDir) * 0.5 + 0.5, 0.0, 1.0);
  float spec = pow(max(dot(N, normalize(V + uSunDir)), 0.0), 26.0);
  float rim = pow(1.0 - clamp(abs(dot(N, V)), 0.0, 1.0), 1.6);
  vec3 base = mix(uEdge, uFace, vFront);
  // polished gold: warm at the top, deep at the bottom, a bright band across
  float top = smoothstep(-0.09, 0.09, vLocal.y);
  float band = exp(-pow((vLocal.y + 0.012) / 0.040, 2.0));
  float shimmer = 0.96 + 0.04 * sin(vLocal.x * 26.0 + uTime * 1.4);
  vec3 gold = base * lit * (0.80 + 0.40 * top) * shimmer;
  gold += uFace * band * 0.20;
  gold += uFace * rim * 0.65;
  gold += vec3(1.0, 0.97, 0.86) * spec * 1.1;
  // the flash lights the near letters up
  gold *= 1.0 + uFlash * 1.5;
  gold += vec3(1.0, 0.92, 0.62) * uFlash * 0.26;
  // the far side of the ring sinks into the blue: no glow, no flash
  vec3 dir = normalize(vW - vCenter);
  vec3 toCam = normalize(cameraPosition - vW);
  float near = smoothstep(-0.15, 0.15, dot(dir, toCam));
  gl_FragColor = vec4(mix(farBlue(dir), gold, near), 1.0);
}
`,Yu=`
attribute float aT;
attribute float aPhase;
attribute float aSeed;
attribute float aKind;
attribute float aBolt;
uniform float uTime;
uniform float uFlash;
uniform vec3 uWebColor;
uniform vec3 uSpark;
uniform vec3 uBoltColor;
varying vec3 vColor;
void main() {
  vec3 col;
  if (aKind < 0.5) {
    // the web of thoughts: a fine filament with a spark running along it
    float s = fract(uTime * (0.20 + 0.16 * aSeed) + aPhase);
    float d = abs(aT - s);
    d = min(d, 1.0 - d);
    float spark = exp(-d * d * 80.0);
    col = uWebColor * (0.20 + spark * 2.0) + uSpark * spark * 1.5;
  } else {
    // a bolt: alive for a moment, then gone
    float period = 1.2;
    float life = 0.25;
    float w = life / period;
    float ph = fract(uTime / period + aBolt * 0.1);
    float env = step(ph, w) * smoothstep(0.0, 0.18, ph / w) * (1.0 - smoothstep(0.65, 1.0, ph / w));
    env = max(env, uFlash);
    float s = fract(uTime * 1.6 + aPhase);
    float d = abs(aT - s);
    d = min(d, 1.0 - d);
    float spark = exp(-d * d * 50.0);
    col = uBoltColor * (0.38 + spark * 3.0) * env + uSpark * spark * 2.0 * env;
  }
  vColor = col;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,ju=`
precision highp float;
varying vec3 vColor;
void main() {
  gl_FragColor = vec4(vColor, 1.0);
}
`,Qu=`
attribute float aFace;
attribute vec3 aBary;
varying vec3 vN;
varying vec3 vW;
varying vec3 vLocal;
varying vec3 vBary;
varying float vFace;
void main() {
  vFace = aFace;
  vBary = aBary;
  vLocal = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vW = wp.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Xu=`
precision highp float;
uniform float uTime;
uniform float uFlash;
uniform vec3 uDeep;
uniform vec3 uTurq;
uniform vec3 uWhite;
uniform vec3 uRim;
varying vec3 vN;
varying vec3 vW;
varying vec3 vLocal;
varying vec3 vBary;
varying float vFace;
void main() {
  vec3 N = normalize(vN);
  vec3 V = normalize(cameraPosition - vW);
  // every facet is a different shade of the same light
  vec3 base = vFace < 0.5 ? mix(uDeep, uTurq, vFace * 2.0) : mix(uTurq, uWhite, (vFace - 0.5) * 2.0);
  float f1 = clamp(dot(N, normalize(vec3(0.4, 0.8, 0.5))), 0.0, 1.0);
  float f2 = clamp(dot(N, normalize(vec3(-0.6, -0.3, 0.4))), 0.0, 1.0);
  float lit = 0.28 + 0.72 * f1 + 0.25 * f2;
  vec3 col = base * lit;
  // energy bands rising through the crystal
  float band = 0.5 + 0.5 * sin(vLocal.y * 40.0 - uTime * 2.2 + sin(vLocal.x * 24.0 + uTime * 0.7) * 2.0);
  col += base * band * 0.22;
  float fres = pow(1.0 - abs(dot(N, V)), 2.0);
  col += uRim * fres * 1.5;
  // a bright line along every edge
  float e = min(vBary.x, min(vBary.y, vBary.z));
  float line = 1.0 - smoothstep(0.0, fwidth(e) * 1.5, e);
  col += vec3(0.75, 0.95, 1.0) * line * 1.3;
  // a sharp glint
  vec3 H = normalize(V + normalize(vec3(0.4, 0.8, 0.5)));
  col += vec3(1.0) * pow(max(dot(N, H), 0.0), 80.0);
  col *= 1.0 + uFlash * 2.0;
  gl_FragColor = vec4(col, 0.80);
}
`;function Zu(o,e,t,n){const a=An(n),s=[],r=[],i=[],c=[0,e,0],l=[0,-e,0],u=[];for(let p=0;p<t;p++){const f=p/t*Math.PI*2;u.push([Math.cos(f)*o,0,Math.sin(f)*o])}const d=(p,f,m)=>{s.push(...p,...f,...m);const v=a();r.push(v,v,v),i.push(1,0,0,0,1,0,0,0,1)};for(let p=0;p<t;p++){const f=u[p],m=u[(p+1)%t];d(c,m,f),d(l,f,m)}const h=new Nt;return h.setAttribute("position",new Et(s,3)),h.setAttribute("aFace",new Et(r,1)),h.setAttribute("aBary",new Et(i,3)),h.computeVertexNormals(),h}function ri(o,e,t,n,a){const s=new w().subVectors(e,o),r=new w().crossVectors(s,new w(0,1,0));r.lengthSq()<1e-6&&r.set(1,0,0),r.normalize();const i=new w().crossVectors(s,r).normalize(),c=a()*Math.PI*2,l=[];for(let u=0;u<=t;u++){const d=u/t,h=new w().copy(o).lerp(e,d),p=Math.sin(d*Math.PI);h.addScaledVector(r,Math.sin(d*9+c)*n*p),h.addScaledVector(i,Math.cos(d*7+c*1.7)*n*p),l.push(h)}return l}function Ku(o){const e=An(o),t=[],n=[],a=[],s=[],r=[],i=[],c=(x,S,z,M,y,P,C,A)=>{t.push(x.x,x.y,x.z,S.x,S.y,S.z),n.push(z,M),a.push(y,y),s.push(P,P),r.push(C,C),i.push(A,A)},l=20,u=[],d=Math.PI*(3-Math.sqrt(5));for(let x=0;x<l;x++){const S=1-x/(l-1)*2,z=Math.sqrt(Math.max(0,1-S*S)),M=d*x,y=.245+.05*Math.sin(x*2.399+.7);u.push(new w(Math.cos(M)*z,S,Math.sin(M)*z).multiplyScalar(y))}const h=[],p=new Set,f=(x,S)=>x<S?`${x}-${S}`:`${S}-${x}`;for(let x=0;x<l;x++){const S=u.map((z,M)=>({j:M,d:x===M?1/0:u[x].distanceToSquared(z)})).sort((z,M)=>z.d-M.d);for(let z=0;z<2;z++){const M=S[z].j,y=f(x,M);p.has(y)||(p.add(y),h.push([u[x],u[M]]))}}for(let x=0;x<4;x++){const S=Math.floor(e()*l),z=Math.floor(e()*l);if(S===z)continue;const M=f(S,z);p.has(M)||(p.add(M),h.push([u[S],u[z]]))}for(let x=0;x<6;x++){const S=u[(x*3+1)%l];h.push([S.clone().normalize().multiplyScalar(.15),S])}const m=new w(0,1,0);for(const[x,S]of h){const z=new w().subVectors(S,x),M=new w().crossVectors(z,m);M.lengthSq()<1e-6&&M.set(1,0,0),M.normalize();const y=(e()-.5)*.06,P=new w().addVectors(x,S).multiplyScalar(.5).addScaledVector(M,y),C=e(),A=e(),L=3,F=[];for(let R=0;R<=L;R++){const k=R/L,W=1-k;F.push(new w(W*W*x.x+2*W*k*P.x+k*k*S.x,W*W*x.y+2*W*k*P.y+k*k*S.y,W*W*x.z+2*W*k*P.z+k*k*S.z))}for(let R=0;R<L;R++)c(F[R],F[R+1],R/L,(R+1)/L,C,A,0,0)}const v=12;for(let x=0;x<v;x++){const S=x/v*Math.PI*2+(e()-.5)*.5,z=(e()-.5)*.16,M=new w(Math.cos(S)*.42,z,Math.sin(S)*.42),P=new w(e()-.5,e()-.5,e()-.5).normalize().multiplyScalar(.15),C=e(),A=e(),L=ri(P,M,6,.035,e);for(let R=0;R<L.length-1;R++)c(L[R],L[R+1],R/(L.length-1),(R+1)/(L.length-1),C,A,1,x);const F=e()<.5?1:2;for(let R=0;R<F;R++){const k=Math.floor((.3+e()*.4)*(L.length-1)),W=L[k],O=new w(e()-.5,e()-.5,e()-.5).normalize().multiplyScalar(.05+e()*.06),ct=W.clone().add(O),j=ri(W,ct,3,.012,e);for(let rt=0;rt<j.length-1;rt++)c(j[rt],j[rt+1],rt/(j.length-1),(rt+1)/(j.length-1),C,A,1,x)}}const g=new Nt;return g.setAttribute("position",new Et(t,3)),g.setAttribute("aT",new Et(n,1)),g.setAttribute("aPhase",new Et(a,1)),g.setAttribute("aSeed",new Et(s,1)),g.setAttribute("aKind",new Et(r,1)),g.setAttribute("aBolt",new Et(i,1)),g}function Ju(o){const e=o.quality==="high",t=new Ct,n=new it({uniforms:{uTime:{value:0},uFlash:{value:0},uGlow:{value:new I(2776319)}},vertexShader:Bu,fragmentShader:Hu,side:Ee,depthWrite:!0,depthTest:!0}),a=new $(new kt(.488,e?40:24,e?28:16),n);a.frustumCulled=!1,a.userData.noFit=!0,t.add(a);const s=new Ct;t.add(s);const r=.43,i=.1754,c=Uu("LING · LING · LING · ",r,{size:i,depth:.02,curveSegments:e?6:3});c.translate(0,-i/2,0);const l=c.getAttribute("position").count,u=new Float32Array(l);for(const y of c.groups)y.materialIndex===0&&u.fill(1,y.start,y.start+y.count);c.setAttribute("aFront",new nt(u,1));const d=new it({uniforms:{uFace:{value:new I(16764746)},uEdge:{value:new I(8014344)},uGlow:{value:new I(2776319)},uSunDir:{value:new w(-.75,.42,.5).normalize()},uFlash:{value:0},uTime:{value:0}},vertexShader:$u,fragmentShader:qu}),h=new $(c,d);h.frustumCulled=!1,s.add(h);const p=new it({uniforms:{uTime:{value:0},uFlash:{value:0},uWebColor:{value:new I(4160767)},uSpark:{value:new I(14677759)},uBoltColor:{value:new I(10479871)}},vertexShader:Yu,fragmentShader:ju,transparent:!0,blending:Dt,depthWrite:!1,depthTest:!0}),f=new Ct,m=new cu(Ku(o.seed*7+13),p);m.frustumCulled=!1,m.renderOrder=3,f.add(m),t.add(f);const v=Zu(.135,.17,6,o.seed*31+7),g=new it({uniforms:{uTime:{value:0},uFlash:{value:0},uDeep:{value:new I(666218)},uTurq:{value:new I(2078936)},uWhite:{value:new I(15268863)},uRim:{value:new I(6281471)}},vertexShader:Qu,fragmentShader:Xu,transparent:!0,depthWrite:!1,depthTest:!0,side:ta}),x=new $(v,g);x.renderOrder=1,t.add(x);const S=qe(16777215,.12,1);S.renderOrder=2,t.add(S);const z=qe(4885759,.42,.5);z.renderOrder=-1,t.add(z);const M=y=>{const P=y%3/3;return P<.004?0:Math.exp(-P*11)};return{group:t,update(y,P,C){const A=M(y);n.uniforms.uTime.value=y,n.uniforms.uFlash.value=A,d.uniforms.uTime.value=y,d.uniforms.uFlash.value=A,p.uniforms.uTime.value=y,p.uniforms.uFlash.value=A,g.uniforms.uTime.value=y,g.uniforms.uFlash.value=A,s.rotation.y=y*.1,f.rotation.y=-y*.05,f.rotation.x=Math.sin(y*.13)*.08,x.rotation.y=y*.32,x.rotation.x=Math.sin(y*.23)*.15;const L=1+Math.sin(y*2)*.035;x.scale.setScalar(L);const F=.42*(1+A*.55),R=.12*(1+A*.5);z.scale.set(F,F,1),S.scale.set(R,R,1),z.material.opacity=.5+A*.35,S.material.opacity=.9+A*.1},dispose(){Oc(t)}}}const ii=`
varying vec3 vNormalW;
varying vec3 vWorldPos;
varying vec3 vLocalPos;
varying vec2 vUv;
void main() {
  vUv = uv;
  vLocalPos = position;
  vNormalW = normalize(mat3(modelMatrix) * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,td=`
precision highp float;
uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uCenter;
uniform vec3 uRingNormal;
uniform float uRingInner;
uniform float uRingOuter;
uniform vec3 uMoonPos;
uniform float uMoonRadius;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
varying vec3 vNormalW;
varying vec3 vWorldPos;
varying vec3 vLocalPos;
varying vec2 vUv;

${cn}
${Nn}

void main() {
  vec3 N = normalize(vNormalW);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = uSunDir;
  float ndl = dot(N, L);
  float day = smoothstep(-0.14, 0.32, ndl);

  vec3 p = vLocalPos;
  float swirl = fbm3(vec3(p.x * 7.0, p.y * 16.0, p.z * 7.0) + vec3(uTime * 0.015, 0.0, 0.0));
  float band = sin(p.y * 78.0 + swirl * 5.5 + sin(p.x * 6.0 + p.z * 4.0) * 1.6);
  float band2 = sin(p.y * 185.0 + p.x * 3.5 + swirl * 2.5);
  float band3 = sin(p.y * 330.0 - p.z * 6.0 + swirl * 3.5);
  vec3 col = mix(uColorA, uColorB, smoothstep(-0.35, 0.35, band));
  col = mix(col, uColorC, smoothstep(0.35, 0.95, band2) * 0.45);
  col = mix(col, uColorA * 0.72, smoothstep(0.55, 1.0, band3) * 0.30);

  // the great storm, a swirl in the southern hemisphere
  vec2 sp = vec2((vUv.x - 0.70) * 2.0, (vUv.y - 0.40) * 2.0);
  float sr = length(sp);
  float storm = exp(-sr * sr * 34.0);
  float sa = atan(sp.y, sp.x);
  float spiral = sin(sa * 3.0 + sr * 45.0 - uTime * 0.4);
  vec3 stormCol = mix(vec3(0.72, 0.20, 0.10), vec3(0.98, 0.58, 0.32), 0.5 + 0.5 * spiral);
  col = mix(col, stormCol, storm * 0.9);

  // lighting: a warm day side, a cool night side that is never pure black
  col *= 0.055 + 1.05 * day;
  col += uSunColor * pow(max(ndl, 0.0), 3.0) * 0.10;
  col += vec3(0.08, 0.12, 0.28) * (1.0 - day) * 0.35;

  // the rings' shadow: trace from the surface toward the sun, cross the ring plane
  float denom = dot(L, uRingNormal);
  if (abs(denom) > 1e-4) {
    float t = -dot(vWorldPos - uCenter, uRingNormal) / denom;
    if (t > 0.0) {
      vec3 cp = vWorldPos + L * t - uCenter;
      float rr = length(cp - uRingNormal * dot(cp, uRingNormal));
      float u = (rr - uRingInner) / max(uRingOuter - uRingInner, 1e-4);
      if (u > 0.0 && u < 1.0) {
        float bands = 0.55 + 0.45 * sin(rr * 520.0);
        float gap = smoothstep(0.0, 0.03, u) * smoothstep(1.0, 0.97, u);
        float cassini = smoothstep(0.035, 0.0, abs(u - 0.60));
        float dens = bands * gap * (1.0 - 0.85 * cassini);
        col *= 1.0 - 0.74 * dens * day;
      }
    }
  }

  // the moon's shadow
  vec3 toMoon = uMoonPos - vWorldPos;
  float tm = dot(toMoon, L);
  if (tm > 0.0) {
    float d = length(toMoon - L * tm);
    float shadow = smoothstep(uMoonRadius * 1.25, uMoonRadius * 0.75, d);
    col *= 1.0 - 0.72 * shadow * day;
  }

  // the atmosphere
  float rim = pow(max(1.0 - max(dot(N, V), 0.0), 0.0), 4.0);
  col += vec3(0.28, 0.46, 1.0) * rim * (0.06 + 0.94 * day);
  float sunRim = pow(max(dot(N, L), 0.0), 1.5) * rim;
  col += vec3(1.0, 0.85, 0.65) * sunRim * 0.30;

  gl_FragColor = vec4(col, 1.0);
}
`,ed=`
varying vec2 vUv;
varying vec3 vWorldPos;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,od=`
precision highp float;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uCenter;
uniform vec3 uRingNormal;
uniform float uPlanetRadius;
uniform float uInner;
uniform float uOuter;
uniform vec3 uColorA;
uniform vec3 uColorB;
varying vec2 vUv;
varying vec3 vWorldPos;

void main() {
  vec2 p = vUv - 0.5;
  float r = length(p) * 2.0;
  float radius = r * uOuter;
  float bands = sin(radius * 620.0) * 0.5 + 0.5;
  float bands2 = sin(radius * 1750.0 + 1.7) * 0.5 + 0.5;
  float bands3 = sin(radius * 310.0 + 0.4) * 0.5 + 0.5;
  float gap = smoothstep(0.0, 0.055, r) * smoothstep(1.0, 0.975, r);
  float cassini = smoothstep(0.030, 0.0, abs(r - 0.60));
  float encke = smoothstep(0.012, 0.0, abs(r - 0.84));
  float dens = (0.30 + 0.70 * bands) * (0.55 + 0.45 * bands2) * (0.7 + 0.3 * bands3) * gap;
  dens *= 1.0 - 0.92 * cassini;
  dens *= 1.0 - 0.7 * encke;

  float ndl = abs(dot(uRingNormal, uSunDir));
  vec3 col = mix(uColorA, uColorB, bands);
  col *= 0.30 + 1.35 * ndl;
  col += uSunColor * pow(ndl, 3.0) * 0.15;

  // the planet's shadow on the rings
  vec3 toSun = uSunDir;
  vec3 oc = uCenter - vWorldPos;
  float b = dot(oc, toSun);
  float c = dot(oc, oc) - uPlanetRadius * uPlanetRadius;
  float h = b * b - c;
  float shadow = (h > 0.0 && b > 0.0) ? 1.0 : 0.0;
  col *= 1.0 - 0.82 * shadow;

  float alpha = dens * (0.22 + 0.42 * ndl);
  gl_FragColor = vec4(col, alpha);
}
`,nd=`
precision highp float;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uTime;
varying vec3 vNormalW;
varying vec3 vWorldPos;
varying vec3 vLocalPos;
${cn}
${Nn}
void main() {
  vec3 N = normalize(vNormalW);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float ndl = dot(N, uSunDir);
  float day = smoothstep(-0.1, 0.3, ndl);
  float n = fbm3(vLocalPos * 14.0);
  float craters = smoothstep(0.55, 0.75, noise3(vLocalPos * 30.0));
  vec3 col = mix(vec3(0.42, 0.40, 0.38), vec3(0.72, 0.70, 0.66), n);
  col *= 1.0 - 0.35 * craters;
  col *= 0.06 + 1.0 * day;
  col += uSunColor * pow(max(ndl, 0.0), 3.0) * 0.12;
  float rim = pow(max(1.0 - max(dot(N, V), 0.0), 0.0), 3.0);
  col += vec3(0.3, 0.4, 0.7) * rim * (0.15 + 0.85 * day);
  gl_FragColor = vec4(col, 1.0);
}
`;function ad(o){const e=o.quality==="high",t=new Ct,a=rr(.488,{top:329487,bottom:65796,glow:2767466,glowDir:[-.6,.5,.6],glowPower:6,stars:1.5,starScale:50,nebula:.34,nebulaColor:1714778,nebulaColor2:3807818});a.userData.noFit=!0,t.add(a);const s=new w(-.6,.5,.6).normalize(),r=new I(16769200),i=new Ct;i.rotation.set(.34,0,.16),t.add(i);const c=new Ct;i.add(c);const l={uTime:{value:0},uSunDir:{value:s.clone()},uSunColor:{value:r.clone()},uCenter:{value:new w},uRingNormal:{value:new w(0,1,0)},uRingInner:{value:.24*o.scale},uRingOuter:{value:.36*o.scale},uMoonPos:{value:new w},uMoonRadius:{value:.032*o.scale},uColorA:{value:new I(15783592)},uColorB:{value:new I(13208154)},uColorC:{value:new I(16773336)}},u=new it({uniforms:l,vertexShader:ii,fragmentShader:td}),d=Xo(new kt(.185,e?64:48,e?44:22),u);c.add(d);const h={uSunDir:{value:s.clone()},uSunColor:{value:r.clone()},uCenter:{value:new w},uRingNormal:{value:new w(0,1,0)},uPlanetRadius:{value:.185*o.scale},uInner:{value:.24*o.scale},uOuter:{value:.36*o.scale},uColorA:{value:new I(16774880)},uColorB:{value:new I(14727304)}},p=new it({uniforms:h,vertexShader:ed,fragmentShader:od,transparent:!0,depthWrite:!1,side:Lt}),f=Xo(new L0(.24,.36,e?160:96,1),p);f.rotation.x=-Math.PI/2,c.add(f);const m={uSunDir:{value:s.clone()},uSunColor:{value:r.clone()},uTime:{value:0}},v=new it({uniforms:m,vertexShader:ii,fragmentShader:nd}),g=Xo(new kt(.032,24,16),v),x=new Ct;x.rotation.x=.1,g.position.set(.31,0,0),x.add(g),c.add(x);const S=new it({uniforms:{uSunDir:{value:s.clone()}},vertexShader:`
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      void main() {
        vNormalW = normalize(mat3(modelMatrix) * normal);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision highp float;
      uniform vec3 uSunDir;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      void main() {
        vec3 N = normalize(vNormalW);
        vec3 V = normalize(cameraPosition - vWorldPos);
        float rim = pow(max(1.0 - abs(dot(N, V)), 0.0), 2.5);
        float day = smoothstep(-0.3, 0.5, dot(N, uSunDir));
        gl_FragColor = vec4(vec3(0.35, 0.55, 1.0) * rim * (0.2 + 0.8 * day), rim * 0.35);
      }
    `,transparent:!0,depthWrite:!1,side:Ee,blending:Dt}),z=Xo(new kt(.196,e?48:24,e?32:16),S);c.add(z);const M=Xo(new kt(.012,12,8),new ee({color:9079440}));M.position.set(-.34,.16,-.18),t.add(M);const y=new Ft,P=new w,C=new w,A=new w;return{group:t,update(L){l.uTime.value=L,m.uTime.value=L,d.rotation.y=L*.18,x.rotation.y=L*.42,g.rotation.y=L*.42,c.getWorldQuaternion(y),C.set(0,1,0).applyQuaternion(y),d.getWorldPosition(A),g.getWorldPosition(P);for(const F of[l,h])F.uCenter.value.copy(A),F.uRingNormal.value.copy(C);l.uMoonPos.value.copy(P)},dispose(){t.traverse(L=>{const F=L;F.geometry&&F.geometry.dispose();const R=F.material;R&&R.dispose()})}}}const sd=`
varying vec3 vLocalPos;
varying vec3 vLocalCam;
void main() {
  vLocalPos = position;
  vec3 d = cameraPosition - modelMatrix[3].xyz;
  float s2 = dot(modelMatrix[0].xyz, modelMatrix[0].xyz);
  vLocalCam = vec3(
    dot(modelMatrix[0].xyz, d),
    dot(modelMatrix[1].xyz, d),
    dot(modelMatrix[2].xyz, d)
  ) / s2;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,rd=`
precision highp float;
uniform float uTime;
uniform float uSteps;
uniform vec3 uHot;
uniform vec3 uMid;
uniform vec3 uCool;
varying vec3 vLocalPos;
varying vec3 vLocalCam;

${cn}
${Nn}

float starfield(vec3 d) {
  float s = 0.0;
  vec3 p = d * 42.0;
  vec3 id = floor(p);
  vec3 f = fract(p) - 0.5;
  float h = hash31(id);
  if (h > 0.34) {
    vec3 off = vec3(hash31(id + 1.7), hash31(id + 3.1), hash31(id + 5.3)) - 0.5;
    float dist = length(f - off * 0.7);
    s += smoothstep(0.16, 0.0, dist) * (0.35 + 0.75 * hash31(id + 7.9));
  }
  p = d * 95.0;
  id = floor(p);
  f = fract(p) - 0.5;
  h = hash31(id);
  if (h > 0.38) {
    vec3 off = vec3(hash31(id + 1.7), hash31(id + 3.1), hash31(id + 5.3)) - 0.5;
    float dist = length(f - off * 0.7);
    s += smoothstep(0.12, 0.0, dist) * (0.20 + 0.55 * hash31(id + 7.9));
  }
  p = d * 190.0;
  id = floor(p);
  f = fract(p) - 0.5;
  h = hash31(id);
  if (h > 0.42) {
    vec3 off = vec3(hash31(id + 1.7), hash31(id + 3.1), hash31(id + 5.3)) - 0.5;
    float dist = length(f - off * 0.7);
    s += smoothstep(0.09, 0.0, dist) * (0.12 + 0.35 * hash31(id + 7.9));
  }
  return s;
}

void main() {
  vec3 ro = vLocalCam;
  vec3 rd = normalize(vLocalPos - ro);
  float rs = 0.055;
  float rIn = 0.105;
  float rOut = 0.30;
  float bCrit = 2.598 * rs;
  float Rb = 0.5;

  vec3 hvec = cross(ro, rd);
  float b = length(hvec);
  float h2 = dot(hvec, hvec);

  vec3 col = vec3(0.0);
  float trans = 1.0;
  vec3 starDir = rd;

  // march the whole bounding sphere, so the disc is reached at any step count
  float bsp = dot(ro, rd);
  float csp = dot(ro, ro) - Rb * Rb;
  float hsp = bsp * bsp - csp;
  if (hsp < 0.0) discard;
  float t0 = max(-bsp - sqrt(hsp), 0.0);
  float t1 = -bsp + sqrt(hsp);
  float stepLen = (t1 - t0) / uSteps;
  vec3 pos = ro + rd * t0;
  vec3 vel = rd;
  float prevY = pos.y;
  vec3 prevPos = pos;

  if (b < bCrit) {
    // the shadow is exactly the critical impact parameter
    trans = 0.0;
  } else {
    for (int i = 0; i < 128; i++) {
      if (float(i) >= uSteps) break;
      float r = length(pos);
      if (r < rs) { trans = 0.0; break; }
      if (r > Rb && dot(pos, vel) > 0.0) break;
      vec3 acc = -1.5 * rs * h2 * pos / pow(r, 5.0);
      vel += acc * stepLen;
      pos += vel * stepLen;
      if (prevY * pos.y < 0.0) {
        float t = prevY / (prevY - pos.y);
        vec3 cp = prevPos + (pos - prevPos) * t;
        float cr = length(cp.xz);
        if (cr > rIn && cr < rOut) {
          float u = (cr - rIn) / (rOut - rIn);
          float a = atan(cp.z, cp.x);
          float swirl = fbm2(vec3(a * 2.0, cr * 34.0, uTime * 0.08));
          float temp = pow(max(1.0 - u, 0.0), 0.9);
          vec3 discCol = mix(uCool, uMid, smoothstep(0.0, 0.40, temp));
          discCol = mix(discCol, uHot, smoothstep(0.35, 0.90, temp));
          discCol *= 0.70 + 0.6 * swirl;
          vec3 vDir = normalize(vec3(-sin(a), 0.0, cos(a)));
          // a full glowing disc: the side that comes towards us is brighter,
          // the far side still glows
          float beam = 0.55 + 0.9 * (0.5 + 0.5 * dot(vDir, -rd));
          float streak = fbm2(vec3(a * 7.0, cr * 90.0, uTime * 0.16));
          float lane = smoothstep(0.45, 0.7, fbm2(vec3(a * 3.0, cr * 50.0, 2.7)));
          float emit = (0.55 + 0.75 * swirl) * (0.7 + 0.7 * streak) * (1.0 - 0.30 * lane) * beam * (0.5 + 0.5 * temp);
          col += trans * discCol * emit * 1.0;
          trans *= exp(-emit * 0.25);
        }
      }
      prevY = pos.y;
      prevPos = pos;
      if (trans < 0.01) break;
    }
    starDir = normalize(vel);
  }

  // the thin photon ring at the edge of the shadow, a little brighter on the
  // side that comes towards us. fwidth keeps it one pixel wide at any size.
  float ring = 1.0 - smoothstep(0.0, fwidth(b) * 1.2, abs(b - bCrit));
  float ringBeam = 1.0 + 0.35 * (hvec.x / max(b, 1e-4));
  col += vec3(1.0, 0.93, 0.78) * ring * 1.8 * ringBeam;

  // the stars behind, warped by the lens
  float stars = starfield(starDir);
  col += vec3(0.78, 0.84, 1.0) * stars * trans;
  col += vec3(0.018, 0.014, 0.038) * trans;

  gl_FragColor = vec4(col, 1.0);
}
`;function id(o){const e=o.quality==="high",t=new Ct,n=new Ct;n.rotation.x=-.42,t.add(n);const a=new it({uniforms:{uTime:{value:0},uSteps:{value:e?200:64},uHot:{value:new I(16775404)},uMid:{value:new I(16752688)},uCool:{value:new I(16730632)}},vertexShader:sd,fragmentShader:rd,side:Ee,depthWrite:!0,depthTest:!0}),s=new $(new kt(.488,48,32),a);return s.frustumCulled=!1,s.userData.noFit=!0,n.add(s),{group:t,update(r){a.uniforms.uTime.value=r,n.rotation.z=Math.sin(r*.07)*.05},dispose(){s.geometry.dispose(),a.dispose()}}}const cd=`
varying vec3 vLocalPos;
varying vec3 vLocalCam;
void main() {
  vLocalPos = position;
  vec3 d = cameraPosition - modelMatrix[3].xyz;
  float s2 = dot(modelMatrix[0].xyz, modelMatrix[0].xyz);
  vLocalCam = vec3(
    dot(modelMatrix[0].xyz, d),
    dot(modelMatrix[1].xyz, d),
    dot(modelMatrix[2].xyz, d)
  ) / s2;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,ld=`
precision highp float;
uniform float uTime;
uniform float uSteps;
uniform vec3 uDeep;
uniform vec3 uViolet;
uniform vec3 uPink;
uniform vec3 uGold;
uniform vec3 uStarA;
uniform vec3 uStarB;
varying vec3 vLocalPos;
varying vec3 vLocalCam;

${cn}
${Nn}

float fbm(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    v += a * noise3(p);
    p = p * 2.02 + vec3(13.1, 7.7, 5.3);
    a *= 0.5;
  }
  return v;
}

// domain-warped cloud density, with dark space between the masses
float cloud(vec3 p) {
  vec3 q = p * 2.2 + vec3(3.7, 1.9, 5.3);
  float w1 = fbm(q + vec3(0.0, uTime * 0.006, 0.0));
  float w2 = fbm(q + vec3(5.2, 1.3, 2.8));
  float w3 = fbm(q + vec3(1.7, 8.1, 3.9));
  vec3 warp = vec3(w1, w2, w3) - 0.5;
  float n = fbm(q * 1.25 + warp * 2.6);
  float mass = smoothstep(0.36, 0.68, n);
  float fil = fbm(q * 3.2 + warp * 3.4);
  mass *= 0.30 + 1.0 * smoothstep(0.18, 0.76, fil);
  // the inside of the cloud is denser and glows
  mass *= 0.55 + 0.75 * exp(-dot(p, p) * 2.2);
  return mass;
}

// dark dust lanes with sharp edges, weighted to the front of the volume
float dust(vec3 p, float front) {
  vec3 q = p * 2.0;
  float w = fbm(q * 0.8 + vec3(4.7, 2.1, 8.3));
  float n = fbm(q * 1.5 + w * 2.5 + vec3(9.1, 3.3, 6.7));
  float lane = smoothstep(0.44, 0.49, n);
  float n2 = fbm(q * 3.5 + vec3(2.7, 8.9, 1.1));
  lane *= 0.40 + 0.60 * smoothstep(0.35, 0.65, n2);
  // keep the middle of the cloud clear, so the inside glows
  return lane * front * smoothstep(0.02, 0.14, length(p));
}

void main() {
  vec3 ro = vLocalCam;
  vec3 rd = normalize(vLocalPos - ro);
  float R = 0.485;
  float b = dot(ro, rd);
  float c = dot(ro, ro) - R * R;
  float h = b * b - c;
  if (h < 0.0) discard;
  float t0 = max(-b - sqrt(h), 0.0);
  float t1 = -b + sqrt(h);
  int steps = int(uSteps);
  float stepLen = (t1 - t0) / uSteps;
  vec3 p = ro + rd * t0;
  float trans = 1.0;
  vec3 col = vec3(0.0);

  for (int i = 0; i < 96; i++) {
    if (i >= steps) break;
    float along = float(i) / float(steps);
    float front = 1.0 - smoothstep(0.0, 0.55, along);
    float d = cloud(p);
    float du = dust(p, front);
    if (d > 0.002 || du > 0.002) {
      // deep violet and blue at the outside, magenta and pink inside
      float r = length(p) / R;
      float inner = smoothstep(1.0, 0.15, r);
      float core = exp(-r * r * 3.0);
      vec3 gas = mix(uDeep, uViolet, smoothstep(0.0, 0.50, inner));
      gas = mix(gas, uPink, smoothstep(0.20, 0.90, inner));
      // two small warm gold places where stars are born
      float ga = exp(-dot(p - uStarA, p - uStarA) * 90.0);
      float gb = exp(-dot(p - uStarB, p - uStarB) * 90.0);
      float gold = ga + gb;
      gas = mix(gas, uGold, clamp(gold * 0.6, 0.0, 0.6));
      float emit = d * (0.5 + 0.8 * core) * (0.6 + 0.8 * inner) + gold * 0.5;
      col += trans * gas * emit * stepLen * 6.0;
      // the inside of the cloud glows
      col += trans * uPink * exp(-dot(p, p) * 12.0) * 0.22 * stepLen * 6.0;
      trans *= exp(-(d * 5.0 + du * 18.0) * stepLen);
    }
    p += rd * stepLen;
    if (trans < 0.01) break;
  }

  // the volume is transparent: the dark space and its stars behind it
  // show through wherever the cloud is thin
  float a = 1.0 - trans;
  vec3 outCol = col / max(a, 0.001);
  gl_FragColor = vec4(outCol, a);
}
`,ud=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,dd=`
precision highp float;
uniform float uTime;
varying vec3 vDir;

${cn}

vec3 starLayer(vec3 d, float scale, float density, float size) {
  vec3 p = d * scale;
  vec3 id = floor(p);
  vec3 f = fract(p) - 0.5;
  float h = hash31(id);
  if (h > density) return vec3(0.0);
  vec3 off = vec3(hash31(id + 1.7), hash31(id + 3.1), hash31(id + 5.3)) - 0.5;
  float dist = length(f - off * 0.7);
  float s = size * (0.4 + 0.6 * hash31(id + 7.9));
  float star = smoothstep(s, 0.0, dist);
  float tw = 0.75 + 0.25 * sin(uTime * (0.5 + 2.0 * hash31(id + 9.1)) + h * 6.283);
  vec3 tint = mix(vec3(0.70, 0.82, 1.0), vec3(1.0, 0.90, 0.74), hash31(id + 11.3));
  return tint * star * tw * (2.20 + 2.20 * hash31(id + 13.7));
}

void main() {
  vec3 d = normalize(vDir);
  vec3 col = mix(vec3(0.004, 0.003, 0.012), vec3(0.012, 0.008, 0.030), smoothstep(-0.7, 0.8, d.y));
  col += vec3(0.02, 0.01, 0.05) * pow(max(dot(d, normalize(vec3(0.2, 0.3, -0.9))), 0.0), 3.0);
  col += starLayer(d, 20.0, 0.150, 0.25);
  col += starLayer(d, 42.0, 0.050, 0.14);
  gl_FragColor = vec4(col, 1.0);
}
`;let Lo=null;function fd(){if(Lo)return Lo;const o=128,e=new Uint8Array(o*o*4),t=(o-1)/2;for(let n=0;n<o;n++)for(let a=0;a<o;a++){const s=(a-t)/t,r=(n-t)/t,i=Math.sqrt(s*s+r*r),c=Math.exp(-i*i*900),l=Math.exp(-i*i*60)*.35,u=Math.exp(-Math.abs(r)*220)*Math.exp(-Math.abs(s)*3.5),d=Math.exp(-Math.abs(s)*220)*Math.exp(-Math.abs(r)*3.5),h=Math.min(1,c+l+(u+d)*.55),p=(n*o+a)*4;e[p]=255,e[p+1]=255,e[p+2]=255,e[p+3]=Math.round(h*255)}return Lo=new sa(e,o,o,Ze,po),Lo.colorSpace=ae,Lo.minFilter=ie,Lo.magFilter=ie,Lo.generateMipmaps=!1,Lo.needsUpdate=!0,Lo}const ci=new w(.17,.09,.05),li=new w(-.1,-.11,.12),hd=[[.17,.09,.05,.058,16773848],[.21,.04,.02,.03,16767144],[.12,.14,.07,.026,16771264],[-.1,-.11,.12,.05,16773848],[-.05,-.05,.16,.026,16767144]];function pd(o){const e=o.quality==="high",t=new Ct,n=new it({uniforms:{uTime:{value:0}},vertexShader:ud,fragmentShader:dd,side:Ee,depthWrite:!0,depthTest:!0}),a=new $(new kt(.488,e?48:32,e?32:20),n);a.frustumCulled=!1,a.userData.noFit=!0,t.add(a);const s=new it({uniforms:{uTime:{value:0},uSteps:{value:e?28:14},uDeep:{value:new I(2363504)},uViolet:{value:new I(6958335)},uPink:{value:new I(16726696)},uGold:{value:new I(16756784)},uStarA:{value:ci.clone()},uStarB:{value:li.clone()}},vertexShader:cd,fragmentShader:ld,side:Ee,transparent:!0,depthWrite:!1,depthTest:!0,blending:Vo}),r=new $(new kt(.485,e?48:32,e?32:20),s);r.frustumCulled=!1,r.userData.noFit=!0,r.renderOrder=1,t.add(r);const i=fd();for(const[c,l,u,d,h]of hd){const p=new Po({map:i,color:h,transparent:!0,opacity:1,depthWrite:!1,depthTest:!1,blending:Dt}),f=new Ao(p);f.position.set(c,l,u),f.scale.set(d,d,1),f.renderOrder=4,t.add(f)}for(const c of[ci,li]){const l=qe(16756784,.085,.55);l.position.copy(c),l.renderOrder=3,t.add(l)}return{group:t,update(c){s.uniforms.uTime.value=c,n.uniforms.uTime.value=c,t.rotation.y=Math.sin(c*.05)*.06},dispose(){t.traverse(c=>{const l=c;l.geometry&&l.geometry.dispose();const u=l.material;u&&u.dispose()})}}}const vd=`
varying vec3 vNormalW;
varying vec3 vWorldPos;
void main() {
  vNormalW = normalize(mat3(modelMatrix) * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,md=`
precision highp float;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uTime;
varying vec3 vNormalW;
varying vec3 vWorldPos;
void main() {
  vec3 N = normalize(vNormalW);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 R = reflect(-V, N);
  float h = R.y;
  // polished metal: a dark base, a bright horizon, a sharp sun glint
  vec3 col = mix(vec3(0.10, 0.10, 0.16), vec3(0.70, 0.75, 0.92), smoothstep(-0.25, 0.65, h));
  col += vec3(0.85, 0.90, 1.0) * pow(max(1.0 - abs(h), 0.0), 8.0) * 1.0;
  vec3 H = normalize(V + uSunDir);
  float spec = pow(max(dot(N, H), 0.0), 500.0);
  col += uSunColor * spec * 6.0;
  float rim = pow(max(1.0 - max(dot(N, V), 0.0), 0.0), 3.0);
  col += vec3(0.70, 0.45, 1.0) * rim * 1.4;
  col += vec3(0.30, 0.15, 0.60) * rim * 0.5;
  gl_FragColor = vec4(col, 1.0);
}
`,gd=`
attribute float aSide;
attribute vec3 aTangent;
uniform float uWidth;
varying float vSide;
varying float vAlong;
void main() {
  vSide = aSide;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vec3 viewDir = normalize(cameraPosition - wp.xyz);
  vec3 cr = cross(aTangent, viewDir);
  vec3 offset = cr / max(length(cr), 1e-5) * uWidth * aSide;
  wp.xyz += offset;
  vAlong = position.x + position.y + position.z;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,wd=`
precision highp float;
uniform vec3 uCore;
uniform vec3 uGlow;
uniform float uTime;
varying float vSide;
varying float vAlong;
void main() {
  float a = clamp(1.0 - abs(vSide), 0.0, 1.0);
  a = pow(a, 1.6);
  float flicker = 0.85 + 0.15 * sin(vAlong * 90.0 + uTime * 30.0);
  vec3 col = mix(uGlow, uCore, pow(a, 3.0));
  gl_FragColor = vec4(col * (0.55 + 1.6 * a) * flicker, a * 0.9);
}
`;function xd(o){const e=o.quality==="high";let t=o.seed*61+19>>>0;const n=()=>{t|=0,t=t+1831565813|0;let ut=Math.imul(t^t>>>15,1|t);return ut=ut+Math.imul(ut^ut>>>7,61|ut)^ut,((ut^ut>>>14)>>>0)/4294967296},a=new Ct,s=rr(.49/o.scale,{top:787992,bottom:196872,glow:3807344,glowDir:[0,-.2,-.9],glowPower:2,stars:.3,starScale:30,nebula:.5,nebulaColor:2756688,nebulaColor2:662074});a.add(s);const r=new it({uniforms:{uSunDir:{value:new w(-.75,.42,.5).normalize()},uSunColor:{value:new I(16769200)},uTime:{value:0}},vertexShader:vd,fragmentShader:md}),i=new $(new kt(.065,e?48:24,e?32:16),r);a.add(i);const c=qe(9071871,.42,.7);a.add(c);const l=qe(5913855,.45,.25);a.add(l);const u=qe(16777215,.12,.95);a.add(u);const d=e?9:6,h=22,p=2,f=6,m=h+1,v=f+1,g=d*(1+p),x=d*m*2+d*p*v*2,S=new Float32Array(x*3),z=new Float32Array(x),M=new Float32Array(x*3),y=[];let P=0;for(let ut=0;ut<g;ut++){const gt=ut<d?m:v;for(let J=0;J<gt;J++)z[P]=-1,z[P+1]=1,P+=2;for(let J=0;J<gt-1;J++){const pt=P-gt*2+J*2;y.push(pt,pt+1,pt+2,pt+1,pt+3,pt+2)}}const C=new Nt;C.setAttribute("position",new nt(S,3)),C.setAttribute("aSide",new nt(z,1)),C.setAttribute("aTangent",new nt(M,3)),C.setIndex(y);const A=new it({uniforms:{uWidth:{value:e?.0085:.011},uCore:{value:new I(15920383)},uGlow:{value:new I(8015103)},uTime:{value:0}},vertexShader:gd,fragmentShader:wd,transparent:!0,depthWrite:!1,side:Lt,blending:Dt}),L=new $(C,A);L.frustumCulled=!1,a.add(L);const F=[];for(let ut=0;ut<d;ut++){const gt=qe(ut%3===0?14215423:12624127,.04,.9);a.add(gt),F.push(gt)}const R=new w,k=new w,W=new w,O=new w,ct=new w,j=new w,rt=new w(0,1,0),mt=[];for(let ut=0;ut<m;ut++)mt.push(new w);const Pt=(ut,gt,J)=>{for(let pt=0;pt<gt;pt++){const Mt=J[pt],H=J[Math.max(0,pt-1)],_=J[Math.min(gt-1,pt+1)],G=_.x-H.x,q=_.y-H.y,D=_.z-H.z,tt=Math.hypot(G,q,D)||1,V=(ut+pt*2)*3;S[V]=Mt.x,S[V+1]=Mt.y,S[V+2]=Mt.z,S[V+3]=Mt.x,S[V+4]=Mt.y,S[V+5]=Mt.z,M[V]=G/tt,M[V+1]=q/tt,M[V+2]=D/tt,M[V+3]=G/tt,M[V+4]=q/tt,M[V+5]=D/tt}},yt=()=>{let ut=0;for(let gt=0;gt<d;gt++){const J=n()*2-1,pt=n()*Math.PI*2,Mt=Math.sqrt(1-J*J);R.set(Math.cos(pt)*Mt,J,Math.sin(pt)*Mt).multiplyScalar(.065);const H=n()*2-1,_=n()*Math.PI*2,G=Math.sqrt(1-H*H);k.set(Math.cos(_)*G,H,Math.sin(_)*G).multiplyScalar(.14+n()*.2),W.subVectors(k,R),O.crossVectors(W,rt),O.lengthSq()<1e-4&&O.set(1,0,0),O.normalize(),ct.crossVectors(W,O).normalize();const q=.11+n()*.07,D=n()*6.283;for(let tt=0;tt<m;tt++){const V=tt/h;j.copy(R).addScaledVector(W,V);const Z=Math.sin(V*Math.PI)*q;j.addScaledVector(O,Math.sin(V*7+D)*Z*.65+(n()-.5)*Z*.35),j.addScaledVector(ct,Math.cos(V*5+D*1.3)*Z*.65+(n()-.5)*Z*.35),mt[tt].copy(j)}Pt(ut,m,mt),ut+=m*2,F[gt].position.copy(k);for(let tt=0;tt<p;tt++){const V=.2+n()*.55,Z=R.clone().lerp(k,V),st=n()*2-1,vt=n()*Math.PI*2,ft=Math.sqrt(1-st*st),K=new w(Math.cos(vt)*ft,st,Math.sin(vt)*ft).multiplyScalar(.14+n()*.2).clone().sub(Z),ot=new w().crossVectors(K,rt);ot.lengthSq()<1e-4&&ot.set(1,0,0),ot.normalize();const b=new w().crossVectors(K,ot).normalize(),N=n()*6.283;for(let E=0;E<v;E++){const U=E/f;j.copy(Z).addScaledVector(K,U);const X=Math.sin(U*Math.PI)*.05;j.addScaledVector(ot,Math.sin(U*6+N)*X*.7+(n()-.5)*X*.3),j.addScaledVector(b,Math.cos(U*4+N)*X*.7+(n()-.5)*X*.3),mt[E].copy(j)}Pt(ut,v,mt),ut+=v*2}}C.attributes.position.needsUpdate=!0,C.attributes.aTangent.needsUpdate=!0};yt();let zt=0;return{group:a,update(ut,gt){zt+=gt,zt>.085&&(zt=0,yt()),r.uniforms.uTime.value=ut,A.uniforms.uTime.value=ut,s.material.uniforms.uTime.value=ut;const J=1+Math.sin(ut*5)*.05;i.scale.setScalar(J),c.scale.setScalar(.42*(1+Math.sin(ut*3)*.08)),l.scale.setScalar(.45*(1+Math.sin(ut*1.7)*.05)),u.scale.setScalar(.12*(1+Math.sin(ut*7)*.12));for(let pt=0;pt<F.length;pt++){const Mt=.04+Math.sin(ut*6+pt*1.7)*.01;F[pt].scale.setScalar(Mt)}},dispose(){a.traverse(ut=>{const gt=ut;gt.geometry&&gt.geometry.dispose();const J=gt.material;J&&J.dispose()})}}}const xe=`
float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}
float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float hash31(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}
float noise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
             mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm2(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise2(p);
    p = p * 2.03 + vec2(17.3, 9.1);
    a *= 0.5;
  }
  return v;
}
float noise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);
  float n000 = hash31(i);
  float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
  float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
  float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
  float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
  float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
  float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
  float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
  return mix(mix(mix(n000, n100, u.x), mix(n010, n110, u.x), u.y),
             mix(mix(n001, n101, u.x), mix(n011, n111, u.x), u.y), u.z);
}
float fbm3(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    v += a * noise3(p);
    p = p * 2.02 + vec3(13.1, 7.7, 5.3);
    a *= 0.5;
  }
  return v;
}
`,ra=`
varying vec3 vLocal;
varying vec3 vWorldPos;
void main() {
  vLocal = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;function ia(o,e,t=48){const n=new kt(o,t,Math.max(16,Math.floor(t*.6))),a=new $(n,e);return a.frustumCulled=!1,a}const yd=`
varying vec3 vNormalW;
varying vec3 vWorldPos;
varying vec3 vLocalPos;
varying vec2 vUv;
#ifdef USE_COLOR
varying vec3 vColor;
#endif
void main() {
  vUv = uv;
  vLocalPos = position;
  vec3 n = normal;
  vec4 p = vec4(position, 1.0);
  #ifdef USE_INSTANCING
    p = instanceMatrix * p;
    n = mat3(instanceMatrix) * n;
  #endif
  vec4 wp = modelMatrix * p;
  vWorldPos = wp.xyz;
  vNormalW = normalize(mat3(modelMatrix) * n);
  #ifdef USE_COLOR
    vColor = color;
  #endif
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Md=`
precision highp float;
uniform vec3 uColor;
uniform vec3 uColor2;
uniform vec3 uLightDir;
uniform vec3 uLightPos;
uniform float uPointLight;
uniform vec3 uLightColor;
uniform vec3 uAmbient;
uniform vec3 uRimColor;
uniform float uRimStrength;
uniform float uSpec;
uniform float uShininess;
uniform vec3 uEmissive;
uniform float uOpacity;
uniform float uTime;
uniform float uDetail;
uniform float uNoiseStrength;
uniform float uBacklight;
uniform vec3 uBackColor;
uniform vec3 uFogColor;
uniform float uFogNear;
uniform float uFogFar;
varying vec3 vNormalW;
varying vec3 vWorldPos;
varying vec3 vLocalPos;
varying vec2 vUv;
#ifdef USE_COLOR
varying vec3 vColor;
#endif
${xe}
__EXTRA_FRAG__
void main() {
  #ifdef FLAT_SHADED
    vec3 N = normalize(cross(dFdx(vWorldPos), dFdy(vWorldPos)));
  #else
    vec3 N = normalize(vNormalW);
  #endif
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = uPointLight > 0.5 ? normalize(uLightPos - vWorldPos) : normalize(uLightDir);
  float ndl = max(dot(N, L), 0.0);
  float wrap = ndl * 0.62 + 0.38;
  vec3 base = mix(uColor, uColor2, clamp(vUv.y, 0.0, 1.0));
  #ifdef USE_COLOR
    base *= vColor;
  #endif
  if (uDetail > 0.0) {
    float n = fbm3(vLocalPos * uDetail + vec3(0.0, uTime * 0.03, 0.0));
    base *= 1.0 + (n - 0.5) * uNoiseStrength;
  }
  vec3 col = base * (uAmbient + uLightColor * wrap);
  float fill = max(dot(N, V), 0.0) * 0.22;
  col += base * uLightColor * fill;
  vec3 H = normalize(L + V);
  float spec = pow(max(dot(N, H), 0.0), uShininess) * uSpec;
  col += uLightColor * spec;
  float rim = pow(max(1.0 - max(dot(N, V), 0.0), 0.0), 2.5) * uRimStrength;
  col += uRimColor * rim;
  float back = pow(max(dot(-N, L), 0.0), 2.0) * uBacklight;
  col += uBackColor * back;
  col += uEmissive;
  float fog = smoothstep(uFogNear, uFogFar, length(cameraPosition - vWorldPos));
  col = mix(col, uFogColor, fog);
  gl_FragColor = vec4(col, uOpacity);
}
`;function Ve(o){const e={...o.defines??{}};o.flatShading&&(e.FLAT_SHADED="");const t={uColor:{value:new I(o.color)},uColor2:{value:new I(o.color2??o.color)},uLightDir:{value:(o.lightDir??new w(-.5,.8,.6)).clone().normalize()},uLightPos:{value:(o.lightPos??new w).clone()},uPointLight:{value:o.pointLight?1:0},uLightColor:{value:new I(o.lightColor??16777215)},uAmbient:{value:new I(o.ambient??2241348)},uRimColor:{value:new I(o.rim??16777215)},uRimStrength:{value:o.rimStrength??.3},uSpec:{value:o.spec??.2},uShininess:{value:o.shininess??40},uEmissive:{value:new I(o.emissive??0)},uOpacity:{value:o.opacity??1},uTime:{value:0},uDetail:{value:o.detail??0},uNoiseStrength:{value:o.noiseStrength??.4},uBacklight:{value:o.backlight??0},uBackColor:{value:new I(o.backColor??16777215)},uFogColor:{value:new I(o.fogColor??0)},uFogNear:{value:o.fogNear??0},uFogFar:{value:o.fogFar??1e6},...o.extraUniforms??{}},n=Md.replace("__EXTRA_FRAG__",o.extraFrag??"");return new it({uniforms:t,vertexShader:yd,fragmentShader:n,transparent:o.transparent??!1,depthWrite:o.depthWrite??!(o.transparent??!1),side:o.side??ta,blending:o.blending??Vo,vertexColors:o.vertexColors??!1,defines:e})}function co(o,e){const t=new I(e),n=o.attributes.position.count,a=new Float32Array(n*3);for(let s=0;s<n;s++)a[s*3]=t.r,a[s*3+1]=t.g,a[s*3+2]=t.b;return o.setAttribute("color",new nt(a,3)),o}function rn(o){const e=o.map(l=>l.index?l.toNonIndexed():l);let t=0;for(const l of e)t+=l.attributes.position.count;const n=new Float32Array(t*3),a=new Float32Array(t*3),s=new Float32Array(t*2),r=new Float32Array(t*3);let i=0;for(const l of e){const u=l.attributes.position,d=l.attributes.normal,h=l.attributes.uv,p=l.attributes.color;for(let f=0;f<u.count;f++){const m=(i+f)*3;n[m]=u.getX(f),n[m+1]=u.getY(f),n[m+2]=u.getZ(f),d?(a[m]=d.getX(f),a[m+1]=d.getY(f),a[m+2]=d.getZ(f)):a[m+1]=1,h&&(s[(i+f)*2]=h.getX(f),s[(i+f)*2+1]=h.getY(f)),p?(r[m]=p.getX(f),r[m+1]=p.getY(f),r[m+2]=p.getZ(f)):r[m]=r[m+1]=r[m+2]=1}i+=u.count}const c=new Nt;return c.setAttribute("position",new nt(n,3)),c.setAttribute("normal",new nt(a,3)),c.setAttribute("uv",new nt(s,2)),c.setAttribute("color",new nt(r,3)),c}let wo=null;function bd(){if(wo)return wo;const o=64,e=new Uint8Array(o*o*4),t=(o-1)/2;for(let n=0;n<o;n++)for(let a=0;a<o;a++){const s=(a-t)/t,r=(n-t)/t,i=Math.sqrt(s*s+r*r),c=Math.max(0,1-i),l=(n*o+a)*4;e[l]=255,e[l+1]=255,e[l+2]=255,e[l+3]=Math.round(c*c*255)}return wo=new sa(e,o,o,Ze,po),wo.colorSpace=ae,wo.minFilter=ie,wo.magFilter=ie,wo.generateMipmaps=!1,wo.userData.shared=!0,wo.needsUpdate=!0,wo}function fo(o,e,t=1,n=!0){const a=new Po({map:bd(),color:o,transparent:!0,opacity:t,depthWrite:!1,depthTest:!0,blending:n?Dt:Vo}),s=new Ao(a);return s.scale.set(e,e,1),s.renderOrder=4,s}const Sd=.488,us=.2,zd=`
precision highp float;
uniform float uTime;
uniform vec3 uSunDir;
varying vec3 vLocal;
varying vec3 vWorldPos;
${xe}

vec3 skyColor(vec3 d) {
  float h = clamp(d.y, 0.0, 1.0);
  vec3 horizon = vec3(1.0, 0.66, 0.40);
  vec3 rose = vec3(0.78, 0.36, 0.48);
  vec3 zenith = vec3(0.08, 0.16, 0.46);
  vec3 col = mix(horizon, rose, smoothstep(0.0, 0.20, h));
  col = mix(col, zenith, smoothstep(0.12, 0.75, h));
  float sd = max(dot(d, uSunDir), 0.0);
  col += vec3(1.0, 0.86, 0.62) * pow(sd, 6000.0) * 9.0;
  col += vec3(1.0, 0.62, 0.30) * pow(sd, 24.0) * 0.32;
  col += vec3(1.0, 0.45, 0.22) * pow(sd, 3.0) * 0.10;
  if (d.y > 0.005) {
    vec2 uv = d.xz / (d.y + 0.16) * 0.7;
    float cl = fbm2(uv * 1.4 + vec2(uTime * 0.008, 0.0));
    cl = smoothstep(0.55, 0.82, cl) * smoothstep(0.0, 0.12, d.y) * (1.0 - smoothstep(0.45, 0.9, d.y));
    vec3 cloudCol = mix(vec3(1.0, 0.70, 0.55), vec3(0.95, 0.80, 0.85), smoothstep(0.0, 0.5, d.y));
    col = mix(col, cloudCol, cl * 0.40);
  }
  return col;
}

vec3 waterColor(vec3 p) {
  float depth = clamp((0.20 - p.y) / 0.60, 0.0, 1.0);
  vec3 shallow = vec3(0.04, 0.46, 0.56);
  vec3 mid = vec3(0.006, 0.11, 0.32);
  vec3 deep = vec3(0.001, 0.008, 0.045);
  vec3 col = mix(shallow, mid, smoothstep(0.0, 0.24, depth));
  col = mix(col, deep, smoothstep(0.20, 1.0, depth));
  float c = fbm2(vec2(p.x * 13.0, p.z * 13.0) + vec2(uTime * 0.10, -uTime * 0.07));
  c = pow(c, 3.0);
  col += vec3(0.30, 0.80, 1.0) * c * (1.0 - depth) * 0.70;
  float ray = pow(fbm2(vec2(p.x * 12.0 + p.z * 2.0, p.z * 1.0) + uTime * 0.03), 6.0);
  col += vec3(0.40, 0.80, 1.0) * ray * (1.0 - depth) * 0.40;
  col += vec3(0.30, 0.65, 0.75) * smoothstep(0.10, 0.0, depth) * 0.16;
  // sun glitter path
  float glitter = exp(-pow((p.x + 0.18) * 5.5, 2.0)) * pow(fbm2(vec2(p.x * 45.0, p.y * 12.0) + uTime * 0.3), 3.0);
  col += vec3(1.0, 0.85, 0.55) * glitter * (1.0 - depth) * 0.7;
  return col;
}

void main() {
  vec3 d = normalize(vLocal);
  vec3 p = vLocal;
  float wave = sin(p.x * 34.0 + uTime * 1.3) * 0.010
             + sin(p.z * 23.0 - uTime * 1.0) * 0.006
             + sin((p.x + p.z) * 15.0 + uTime * 0.7) * 0.004;
  float surface = 0.20 + wave;
  vec3 col = mix(waterColor(p), skyColor(d), smoothstep(surface - 0.014, surface + 0.014, p.y));
  float hz = exp(-abs(p.y - surface) * 22.0);
  col = mix(col, vec3(0.98, 0.82, 0.64), hz * 0.20);
  float foamBand = exp(-abs(p.y - surface) * 30.0)
                 * (0.45 + 0.55 * fbm2(vec2(p.x * 38.0, p.z * 38.0) + uTime * 0.4));
  col = mix(col, vec3(0.90, 0.98, 1.0), foamBand * 0.13);
  float sunPath = exp(-pow((p.x + 0.18) * 5.0, 2.0)) * exp(-abs(p.y - surface) * 9.0);
  col += vec3(1.0, 0.72, 0.42) * sunPath * 0.30;
  gl_FragColor = vec4(col, 1.0);
}
`,Cd=`
varying vec3 vLocal;
varying vec3 vWorldPos;
varying vec3 vNormalW;
void main() {
  vLocal = position;
  vNormalW = normalize(mat3(modelMatrix) * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Td=`
precision highp float;
uniform float uTime;
varying vec3 vLocal;
varying vec3 vWorldPos;
varying vec3 vNormalW;
${xe}
void main() {
  vec3 N = normalize(vNormalW);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(vec3(-0.45, 0.75, -0.48));
  float ndl = max(dot(N, L), 0.0);
  float n = fbm3(vLocal * 22.0);
  float n2 = fbm3(vLocal * 70.0);
  vec3 sand = mix(vec3(0.30, 0.24, 0.20), vec3(0.58, 0.46, 0.34), n);
  sand = mix(sand, vec3(0.14, 0.20, 0.22), smoothstep(0.55, 0.9, n2) * 0.5);
  vec3 col = sand * (vec3(0.14, 0.30, 0.34) + vec3(0.70, 0.90, 0.95) * ndl);
  float c = fbm2(vec2(vLocal.x * 30.0, vLocal.z * 30.0) + vec2(uTime * 0.2, -uTime * 0.15));
  c = pow(c, 3.0);
  col += vec3(0.35, 0.85, 1.0) * c * (0.25 + 0.75 * ndl) * 0.8;
  float rim = pow(max(1.0 - max(dot(N, V), 0.0), 0.0), 2.0);
  col += vec3(0.20, 0.55, 0.70) * rim * 0.25;
  gl_FragColor = vec4(col, 1.0);
}
`,Pd=`
varying vec2 vUv;
varying vec3 vWorldPos;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Ad=`
precision highp float;
uniform float uTime;
uniform vec3 uColor;
varying vec2 vUv;
varying vec3 vWorldPos;
${xe}
void main() {
  float edge = smoothstep(0.0, 0.35, vUv.x) * (1.0 - smoothstep(0.65, 1.0, vUv.x));
  float vert = smoothstep(0.0, 0.25, vUv.y) * (1.0 - smoothstep(0.55, 1.0, vUv.y));
  float n = fbm2(vec2(vUv.x * 6.0 + uTime * 0.15, vUv.y * 2.0 - uTime * 0.08));
  float a = edge * vert * (0.35 + 0.65 * n);
  gl_FragColor = vec4(uColor * a * 1.2, a * 0.28);
}
`,Nd=`
uniform float uTime;
attribute float aSeed;
attribute float aSize;
varying float vA;
void main() {
  vec3 p = position;
  float h = mod(p.y + uTime * (0.05 + aSeed * 0.05) + aSeed * 10.0, 0.50) - 0.32;
  p.y = h;
  p.x += sin(uTime * 0.8 + aSeed * 6.28) * 0.012;
  p.z += cos(uTime * 0.7 + aSeed * 6.28) * 0.012;
  vA = smoothstep(-0.32, -0.26, h) * (1.0 - smoothstep(0.13, 0.19, h));
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = aSize * 300.0 / max(-mv.z, 0.1);
  gl_Position = projectionMatrix * mv;
}
`,Ld=`
precision highp float;
varying float vA;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r = length(p);
  float a = (1.0 - smoothstep(0.2, 1.0, r)) * vA;
  float ring = smoothstep(0.55, 0.9, r) * (1.0 - smoothstep(0.9, 1.0, r));
  vec3 col = vec3(0.7, 0.95, 1.0) * (0.4 + ring * 1.2);
  gl_FragColor = vec4(col, a * 0.55);
}
`;function Rd(){const o=new kt(.02,8,6);o.scale(1.9,.85,.62),co(o,10475775);const e=new kt(.017,8,5);e.scale(1.7,.55,.55),e.translate(.002,-.006,0),co(e,15792383);const t=new pe(.013,.03,3);t.rotateZ(-Math.PI/2),t.translate(-.042,0,0),co(t,16751178);const n=new pe(.008,.02,3);return n.translate(-.002,.02,0),co(n,4886728),rn([o,e,t,n])}function ds(o,e,t,n,a){const s=new w().subVectors(e,o),r=s.length(),i=new Kt(n,t,r,5,1);i.translate(0,r/2,0);const c=new Ft().setFromUnitVectors(new w(0,1,0),s.clone().normalize());return i.applyQuaternion(c),i.translate(o.x,o.y,o.z),co(i,a),i}function _d(o){const e=o.quality==="high",t=ao(o.seed*61+19),n=new Ct;n.rotation.x=.1;const a=new w(-.45,.55,-.7).normalize(),s=new it({uniforms:{uTime:{value:0},uSunDir:{value:a.clone()}},vertexShader:ra,fragmentShader:zd,side:Ee,depthWrite:!0}),r=ia(Sd,s,e?64:48);r.userData.noFit=!0,n.add(r);const i=[new ve(0,-.4),new ve(.1,-.385),new ve(.2,-.36),new ve(.3,-.325),new ve(.41,-.26)],c=new Ec(i,e?48:24),l=new it({uniforms:{uTime:{value:0}},vertexShader:Cd,fragmentShader:Td,side:Lt}),u=new $(c,l);n.add(u);const d=[],h=[[6956056,16751194],[5904954,16738970],[2759258,10513407],[670266,3854536],[5917210,16762954]],p=(Q,St,At,_t,Bt,Rt,Jt)=>{let te=Q.clone(),ne=St.clone().normalize();const ue=new I(Rt[0]),ke=new I(Rt[1]);for(let Yt=0;Yt<Jt;Yt++){const Xt=Yt/Jt,Fe=te.clone().addScaledVector(ne,At/Jt),We=_t*(1-Xt*.7),vo=ue.clone().lerp(ke,.2+Xt*.8);if(d.push(ds(te,Fe,We,We*.82,vo)),Bt>0&&Yt>=1&&t()>.3){const so=new w(-ne.z,0,ne.x).normalize(),Oo=ne.clone().addScaledVector(so,(t()-.5)*1.9).add(new w(0,.3,0)).normalize();p(Fe,Oo,At*.72,We*.72,Bt-1,Rt,Math.max(2,Jt-1))}te=Fe,ne=ne.clone().add(new w((t()-.5)*.45,.1,(t()-.5)*.45)).normalize()}const de=new no(_t*1.5,0);de.translate(te.x,te.y,te.z),co(de,Rt[1]),d.push(de)},f=[{x:-.22,z:-.02,r:.105,h:.095},{x:.2,z:.05,r:.085,h:.075},{x:.02,z:-.15,r:.07,h:.06}];for(let Q=0;Q<f.length;Q++){const St=f[Q],At=new no(St.r,1),_t=At.attributes.position;for(let Rt=0;Rt<_t.count;Rt++){const Jt=_t.getX(Rt),te=_t.getY(Rt),ne=_t.getZ(Rt),ue=.82+.36*Math.sin(Jt*34+te*22)*Math.cos(ne*28);_t.setXYZ(Rt,Jt*ue,te*ue*(St.h/St.r),ne*ue)}At.computeVertexNormals(),At.translate(St.x,-.36+St.h*.5,St.z),co(At,Q%2===0?2367018:3286570),d.push(At);const Bt=e?3:2;for(let Rt=0;Rt<Bt;Rt++){const Jt=new w(St.x+(t()-.5)*St.r*1.3,-.36+St.h*.82,St.z+(t()-.5)*St.r*1.3),te=h[(Rt+Q)%h.length],ne=e?3:2;for(let ue=0;ue<ne;ue++){const ke=t()*Math.PI*2,de=.18+t()*.3;p(Jt,new w(Math.cos(ke)*de,1,Math.sin(ke)*de),.055+t()*.04,.0085,2,te,3)}}}for(let Q=0;Q<2;Q++){const St=new w(Q===0?-.3:.28,-.34,Q===0?.08:-.08),At=Q===0?16735386:10513407,_t=e?9:6;for(let Bt=0;Bt<_t;Bt++){const Rt=-.9+Bt/(_t-1)*1.8,Jt=St.clone().add(new w(Math.sin(Rt)*.06,.075+Math.cos(Rt)*.03,0));d.push(ds(St,Jt,.0025,.001,At));for(let te=1;te<=2;te++){const ne=St.clone().lerp(Jt,te/3),ue=new w(Math.sin(Rt)*.022,.022,0);d.push(ds(ne,ne.clone().add(ue),.0012,6e-4,At))}}}for(let Q=0;Q<6;Q++){const St=t()*Math.PI*2,At=.06+t()*.22,_t=new w(Math.cos(St)*At,-.35,Math.sin(St)*At),Bt=Q%2===0?16735457:8257456;for(let Rt=0;Rt<7;Rt++){const Jt=_t.clone().add(new w((t()-.5)*.03,.025+t()*.02,(t()-.5)*.03));d.push(ds(_t,Jt,.003,.0015,Bt))}}for(let Q=0;Q<10;Q++){const St=new no(.008+t()*.012,0),At=t()*Math.PI*2,_t=.04+t()*.28;St.translate(Math.cos(At)*_t,-.355,Math.sin(At)*_t),co(St,Q%3===0?9075306:4866120),d.push(St)}const m=rn(d),v=Ve({color:16777215,vertexColors:!0,lightDir:new w(-.45,.75,-.48),lightColor:16771272,ambient:2775658,rim:6742271,rimStrength:.7,spec:.5,shininess:30,detail:30,noiseStrength:.35});n.add(new $(m,v));const g=Rd(),x=Ve({color:16777215,vertexColors:!0,lightDir:new w(-.45,.75,-.48),lightColor:16777215,ambient:2775658,rim:12578815,rimStrength:1,spec:1.2,shininess:60}),S=e?18:10,z=new Ut(g,x,S);z.frustumCulled=!1,n.add(z);const M=[];for(let Q=0;Q<S;Q++)M.push({phase:Q/S*Math.PI*2+t()*.4,radius:.1+t()*.14,y:-.16+t()*.12,speed:.35+t()*.25,scale:.38+t()*.3});const y=Ve({color:2771562,lightDir:new w(-.45,.75,-.48),lightColor:8964351,ambient:1718858,rim:6742271,rimStrength:.8,spec:.6,shininess:40}),P=e?26:12,C=new Ut(g,y,P);C.frustumCulled=!1,n.add(C);const A=[];for(let Q=0;Q<P;Q++)A.push({phase:Q/P*Math.PI*2+t()*.5,radius:.24+t()*.12,y:-.06+t()*.14,speed:.18+t()*.12,scale:.22+t()*.14});const L=new se,F=new Ft,R=new w,k=new w,W=new w(1,0,0),O=new w,ct=new Ct;ct.scale.setScalar(.6);const j=new $(new kt(.026,12,8),Ve({color:16742954,lightDir:new w(-.45,.75,-.48),lightColor:16769200,ambient:2759184,rim:16765286,rimStrength:.6,spec:.7,shininess:50}));j.scale.set(1.9,.85,.62),ct.add(j);const rt=new $(new pe(.018,.042,3),Ve({color:16757575,lightDir:new w(-.45,.75,-.48),lightColor:16769200,ambient:2759184,rim:16765286,rimStrength:.6}));rt.rotateZ(-Math.PI/2),rt.position.x=-.055,ct.add(rt);const mt=new $(new pe(.01,.026,3),Ve({color:16751162,lightDir:new w(-.45,.75,-.48),lightColor:16769200,ambient:2759184,rim:16765286,rimStrength:.6}));mt.position.set(-.005,.026,0),ct.add(mt);const Pt=new $(new kt(.006,8,6),new ee({color:1052688}));Pt.position.set(.036,.006,.014),ct.add(Pt),n.add(ct);const yt=new ee({color:14219519,transparent:!0,opacity:.6,side:Lt,blending:Dt,depthWrite:!1}),zt=new $(new L0(.02,.03,32),yt);zt.rotation.x=-Math.PI/2,zt.position.y=us+.004,zt.renderOrder=3,n.add(zt);const ut=new Ct,gt=Ve({color:795190,lightDir:new w(-.3,.8,-.5),lightColor:10479871,ambient:530472,rim:6742271,rimStrength:.9,spec:.4,shininess:30}),J=Ve({color:1718858,lightDir:new w(-.3,.8,-.5),lightColor:10479871,ambient:530472,rim:6742271,rimStrength:.6}),pt=new $(new kt(.05,18,12),gt);pt.scale.set(2.8,.95,.85),ut.add(pt);const Mt=new $(new kt(.045,16,10),J);Mt.scale.set(2.6,.55,.8),Mt.position.y=-.018,ut.add(Mt);const H=new $(new pe(.028,.07,4),gt);H.rotation.z=Math.PI/2,H.position.x=-.155,H.scale.set(1,1,.5),ut.add(H);const _=new $(new pe(.045,.05,3),gt);_.rotation.z=-Math.PI/2,_.position.x=-.185,_.scale.set(.25,1,1.5),ut.add(_);const G=new $(new pe(.012,.075,3),gt);G.position.set(.03,-.035,.03),G.rotation.x=.7,G.rotation.z=-.4,ut.add(G);const q=new $(new pe(.014,.04,3),gt);q.position.set(-.04,.045,0),q.rotation.z=-.3,ut.add(q),ut.position.set(-.06,.05,-.34),ut.rotation.y=.35,ut.rotation.z=.05,ut.scale.setScalar(.72),n.add(ut);const D=[],tt=e?5:3;for(let Q=0;Q<tt;Q++){const St=.06+t()*.05,At=-.24+Q/(tt-1)*.48+(t()-.5)*.05,_t=us-.005,Bt=-.34,Rt=new le(St,_t-Bt,1,1);Rt.translate(At,(_t+Bt)/2,-.18-t()*.08),D.push(Rt)}const V=rn(D),Z=new it({uniforms:{uTime:{value:0},uColor:{value:new I(10479871)}},vertexShader:Pd,fragmentShader:Ad,transparent:!0,depthWrite:!1,blending:Dt,side:Lt}),st=new $(V,Z);st.renderOrder=3,n.add(st);const vt=e?40:16,ft=new Float32Array(vt*3),T=new Float32Array(vt),K=new Float32Array(vt);for(let Q=0;Q<vt;Q++){const St=t()*Math.PI*2,At=.04+t()*.26;ft[Q*3]=Math.cos(St)*At,ft[Q*3+1]=-.32+t()*.42,ft[Q*3+2]=Math.sin(St)*At,T[Q]=t(),K[Q]=.006+t()*.01}const ot=new Nt;ot.setAttribute("position",new nt(ft,3)),ot.setAttribute("aSeed",new nt(T,1)),ot.setAttribute("aSize",new nt(K,1));const b=new it({uniforms:{uTime:{value:0}},vertexShader:Nd,fragmentShader:Ld,transparent:!0,depthWrite:!1,blending:Dt}),N=new be(ot,b);N.frustumCulled=!1,N.renderOrder=4,n.add(N);const E=e?150:55,U=new Float32Array(E*3),X=new Float32Array(E),lt=new Float32Array(E);for(let Q=0;Q<E;Q++){const St=t()*Math.PI*2,At=Math.sqrt(t())*.4;U[Q*3]=Math.cos(St)*At,U[Q*3+1]=-.3+t()*.48,U[Q*3+2]=Math.sin(St)*At,X[Q]=t(),lt[Q]=.002+t()*.004}const wt=new Nt;wt.setAttribute("position",new nt(U,3)),wt.setAttribute("aSeed",new nt(X,1)),wt.setAttribute("aSize",new nt(lt,1));const xt=new it({uniforms:{uTime:{value:0}},vertexShader:`
      uniform float uTime;
      attribute float aSeed;
      attribute float aSize;
      varying float vA;
      void main() {
        vec3 p = position;
        p.x += sin(uTime * 0.2 + aSeed * 6.28) * 0.02;
        p.y += cos(uTime * 0.15 + aSeed * 4.0) * 0.015;
        p.z += sin(uTime * 0.18 + aSeed * 5.0) * 0.02;
        vA = 0.4 + 0.6 * (sin(uTime * (0.8 + aSeed) + aSeed * 30.0) * 0.5 + 0.5);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = aSize * 300.0 / max(-mv.z, 0.1);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      precision highp float;
      varying float vA;
      void main() {
        vec2 p = gl_PointCoord * 2.0 - 1.0;
        float r = length(p);
        float a = (1.0 - smoothstep(0.0, 1.0, r)) * vA;
        gl_FragColor = vec4(vec3(0.6, 0.9, 1.0), a * 0.7);
      }
    `,transparent:!0,depthWrite:!1,blending:Dt}),ht=new be(wt,xt);ht.frustumCulled=!1,ht.renderOrder=4,n.add(ht);const et=fo(16767400,.22,.5);et.position.copy(a).multiplyScalar(.3),n.add(et);const Tt=fo(6742271,.4,.18);return Tt.position.set(0,-.02,-.15),n.add(Tt),{group:n,update(Q,St){s.uniforms.uTime.value=Q,l.uniforms.uTime.value=Q,Z.uniforms.uTime.value=Q,b.uniforms.uTime.value=Q,xt.uniforms.uTime.value=Q,v.uniforms.uTime.value=Q,x.uniforms.uTime.value=Q,n.rotation.y=Math.sin(Q*.09)*.06,n.rotation.x=.1+Math.sin(Q*.13)*.01;for(let de=0;de<S;de++){const Yt=M[de],Xt=Yt.phase+Q*Yt.speed;R.set(Math.cos(Xt)*Yt.radius,Yt.y+Math.sin(Q*1.6+Yt.phase)*.018,Math.sin(Xt)*Yt.radius),O.set(-Math.sin(Xt),Math.cos(Q*1.6+Yt.phase)*.15,Math.cos(Xt)).normalize(),F.setFromUnitVectors(W,O),k.setScalar(Yt.scale),L.compose(R,F,k),z.setMatrixAt(de,L)}z.instanceMatrix.needsUpdate=!0;for(let de=0;de<P;de++){const Yt=A[de],Xt=Yt.phase+Q*Yt.speed;R.set(Math.cos(Xt)*Yt.radius,Yt.y+Math.sin(Q*.9+Yt.phase)*.012,Math.sin(Xt)*Yt.radius),O.set(-Math.sin(Xt),Math.cos(Q*.9+Yt.phase)*.1,Math.cos(Xt)).normalize(),F.setFromUnitVectors(W,O),k.setScalar(Yt.scale),L.compose(R,F,k),C.setMatrixAt(de,L)}C.instanceMatrix.needsUpdate=!0;const At=Q*.11%1,_t=-.22+.44*At,Bt=us+Math.sin(At*Math.PI)*.1;ct.position.set(_t,Bt,.02);const Jt=Math.min(1,At+.002),te=-.22+.44*Jt,ne=us+Math.sin(Jt*Math.PI)*.1;ct.rotation.z=Math.atan2(ne-Bt,te-_t),ct.rotation.y=Math.sin(Q*.5)*.3;const ue=Q*.11%1,ke=Math.min(1,ue*6);zt.scale.setScalar(.5+ke*2.2),yt.opacity=.55*(1-ke),zt.position.x=_t,zt.position.z=.02,et.material.opacity=.45+Math.sin(Q*.7)*.06,ut.rotation.y=.35+Math.sin(Q*.15)*.08,ut.position.y=.03+Math.sin(Q*.4)*.008},dispose(){n.traverse(Q=>{const St=Q;St.geometry&&St.geometry.dispose();const At=St.material;Array.isArray(At)?At.forEach(_t=>_t.dispose()):At&&At.dispose()})}}}const Ed=.485,ui=-.28,kd=`
precision highp float;
uniform float uTime;
uniform vec3 uGlowDir;
varying vec3 vLocal;
varying vec3 vWorldPos;
${xe}
void main() {
  vec3 d = normalize(vLocal);
  float h = d.y;
  vec3 zenith = vec3(0.012, 0.012, 0.05);
  vec3 mid = vec3(0.06, 0.03, 0.08);
  vec3 horizon = vec3(0.22, 0.05, 0.05);
  vec3 col = mix(horizon, mid, smoothstep(0.0, 0.30, h));
  col = mix(col, zenith, smoothstep(0.20, 0.80, h));
  float g = max(dot(d, uGlowDir), 0.0);
  col += vec3(0.55, 0.10, 0.02) * pow(g, 7.0) * 0.55;
  col += vec3(1.0, 0.28, 0.04) * pow(g, 50.0) * 0.35;
  if (h > 0.0) {
    vec2 uv = d.xz / (h + 0.20) * 1.2;
    float cl = fbm2(uv * 1.5 + vec2(uTime * 0.010, 0.0));
    cl = smoothstep(0.42, 0.74, cl) * smoothstep(0.0, 0.14, h) * (1.0 - smoothstep(0.5, 0.9, h));
    vec3 ash = mix(vec3(0.09, 0.07, 0.09), vec3(0.34, 0.13, 0.10), pow(g, 3.0));
    col = mix(col, ash, cl * 0.65);
  }
  float haze = exp(-abs(h) * 6.0);
  col = mix(col, vec3(0.34, 0.08, 0.06), haze * 0.40);
  float st = hash31(floor(d * 260.0));
  col += vec3(0.9, 0.9, 1.0) * step(0.9975, st) * smoothstep(0.05, 0.45, h) * 0.9;
  float em = hash31(floor(d * 90.0) + vec3(0.0, uTime * 0.05, 0.0));
  col += vec3(1.0, 0.35, 0.05) * step(0.9985, em) * smoothstep(0.0, 0.25, h) * 0.7;
  gl_FragColor = vec4(col, 1.0);
}
`,Dd=`
precision highp float;
uniform float uTime;
uniform vec3 uLightPos;
varying vec3 vLocal;
varying vec3 vWorldPos;
varying vec3 vNormalW;
${xe}
void main() {
  vec3 N = normalize(vNormalW);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(uLightPos - vWorldPos);
  float ndl = max(dot(N, L), 0.0);
  float dist = length(uLightPos - vWorldPos);
  float atten = 1.0 / (1.0 + dist * dist * 6.0);
  float n = fbm3(vLocal * 18.0);
  float n2 = fbm3(vLocal * 55.0);
  vec3 rock = mix(vec3(0.14, 0.10, 0.09), vec3(0.46, 0.33, 0.26), n);
  rock = mix(rock, vec3(0.05, 0.045, 0.055), smoothstep(0.5, 0.9, n2) * 0.55);
  float strata = sin(vLocal.y * 90.0 + n * 6.0) * 0.5 + 0.5;
  rock *= 0.74 + 0.26 * strata;
  vec3 col = rock * (vec3(0.30, 0.25, 0.32) + vec3(1.0, 0.45, 0.18) * ndl * atten * 2.6);
  col += rock * vec3(0.25, 0.30, 0.50) * max(N.y, 0.0) * 0.80;
  float fill = max(dot(N, V), 0.0) * 0.80;
  col += rock * vec3(0.70, 0.60, 0.70) * fill;
  float glow = smoothstep(-0.25, 0.10, vLocal.y);
  col += vec3(1.0, 0.20, 0.03) * glow * (0.30 + 0.35 * ndl);
  float rim = pow(max(1.0 - max(dot(N, V), 0.0), 0.0), 2.5);
  col += vec3(0.9, 0.2, 0.05) * rim * 0.35;
  col += vec3(0.20, 0.30, 0.50) * rim * 0.45;
  gl_FragColor = vec4(col, 1.0);
}
`,Id=`
precision highp float;
uniform float uTime;
varying vec2 vUv;
varying vec3 vLocal;
varying vec3 vWorldPos;
varying vec3 vNormalW;
${xe}
void main() {
  float n = fbm2(vUv * 5.0 + vec2(0.0, -uTime * 0.45));
  float n2 = fbm2(vUv * 13.0 + vec2(uTime * 0.25, -uTime * 0.7));
  float v = n * 0.6 + n2 * 0.4;
  vec3 cool = vec3(0.30, 0.02, 0.0);
  vec3 mid = vec3(1.0, 0.30, 0.02);
  vec3 hot = vec3(1.0, 0.90, 0.40);
  vec3 col = mix(cool, mid, smoothstep(0.15, 0.50, v));
  col = mix(col, hot, smoothstep(0.50, 0.80, v));
  float crust = smoothstep(0.35, 0.15, v);
  col = mix(col, vec3(0.08, 0.01, 0.0), crust * 0.35);
  // cylindrical shading: the top of the flow is hot, the sides cool
  vec3 N = normalize(vNormalW);
  float top = smoothstep(0.0, 1.0, N.y);
  col *= 0.55 + 0.65 * top;
  col += vec3(1.0, 0.85, 0.45) * top * top * 0.6;
  gl_FragColor = vec4(col * 1.8, 1.0);
}
`,Fd=`
varying vec2 vUv;
varying vec3 vLocal;
varying vec3 vWorldPos;
varying vec3 vNormalW;
void main() {
  vUv = uv;
  vLocal = position;
  vNormalW = normalize(mat3(modelMatrix) * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Wd=`
precision highp float;
uniform float uTime;
varying vec3 vLocal;
varying vec3 vWorldPos;
varying vec3 vNormalW;
${xe}
void main() {
  vec3 N = normalize(vNormalW);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float n = fbm2(vLocal.xz * 14.0 + vec2(uTime * 0.05, uTime * 0.03));
  float n2 = fbm2(vLocal.xz * 40.0 - vec2(uTime * 0.08, 0.0));
  vec3 col = mix(vec3(0.008, 0.010, 0.025), vec3(0.02, 0.02, 0.05), n);
  float streak = pow(fbm2(vec2(vLocal.x * 18.0, vLocal.z * 2.5) + uTime * 0.03), 3.0);
  col += vec3(1.0, 0.25, 0.03) * streak * 0.35;
  float glint = pow(max(0.0, n2 - 0.55), 2.0) * 2.0;
  col += vec3(1.0, 0.4, 0.1) * glint * 0.3;
  float rim = pow(max(1.0 - max(dot(N, V), 0.0), 0.0), 2.0);
  col += vec3(0.4, 0.08, 0.05) * rim * 0.3;
  gl_FragColor = vec4(col, 1.0);
}
`,di=`
varying vec3 vLocal;
varying vec3 vWorldPos;
varying vec3 vNormalW;
void main() {
  vLocal = position;
  vNormalW = normalize(mat3(modelMatrix) * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Gd=`
uniform float uTime;
attribute float aSeed;
attribute float aSize;
varying float vA;
varying vec3 vColor;
void main() {
  vec3 p = position;
  float h = mod(aSeed * 10.0 + uTime * (0.045 + aSeed * 0.025), 0.32);
  p.y += h;
  p.x += sin(uTime * 0.5 + aSeed * 6.28) * h * 0.16;
  p.z += cos(uTime * 0.4 + aSeed * 6.28) * h * 0.16;
  float size = aSize * (0.8 + h * 2.6);
  vA = smoothstep(0.0, 0.03, h) * (1.0 - smoothstep(0.20, 0.32, h));
  vColor = mix(vec3(0.85, 0.30, 0.12), vec3(0.55, 0.50, 0.52), smoothstep(0.0, 0.25, h));
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = size * 300.0 / max(-mv.z, 0.1);
  gl_Position = projectionMatrix * mv;
}
`,Vd=`
precision highp float;
varying float vA;
varying vec3 vColor;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r = length(p);
  float a = (1.0 - smoothstep(0.1, 1.0, r)) * vA;
  gl_FragColor = vec4(vColor, a * 0.20);
}
`,Ud=`
uniform float uTime;
attribute float aSeed;
attribute float aSize;
varying float vA;
varying vec3 vColor;
void main() {
  float life = fract(aSeed + uTime * (0.10 + aSeed * 0.08));
  vec3 p = position;
  float h = life * 0.55;
  p.y += h - h * h * 0.9;
  p.x += sin(aSeed * 6.28) * h * 0.35;
  p.z += cos(aSeed * 6.28) * h * 0.35;
  vA = (1.0 - life) * smoothstep(0.0, 0.05, life);
  vColor = mix(vec3(1.0, 0.85, 0.35), vec3(1.0, 0.25, 0.02), life);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = aSize * 300.0 / max(-mv.z, 0.1);
  gl_Position = projectionMatrix * mv;
}
`,Od=`
precision highp float;
varying float vA;
varying vec3 vColor;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r = length(p);
  float a = (1.0 - smoothstep(0.0, 1.0, r)) * vA;
  gl_FragColor = vec4(vColor * 2.0, a);
}
`,Eo=[[-.28,.34],[-.22,.3],[-.14,.25],[-.06,.2],[0,.17],[.04,.15],[.07,.14],[.09,.135],[.09,.105],[.06,.09],[.03,.075],[0,.06]];function fi(o){if(o<=Eo[0][0])return Eo[0][1];for(let e=1;e<Eo.length;e++)if(o<=Eo[e][0]){const[t,n]=Eo[e-1],[a,s]=Eo[e],r=(o-t)/(a-t);return n+(s-n)*r}return Eo[Eo.length-1][1]}function Bd(o){const e=o.quality==="high",t=ao(o.seed*71+23),n=new Ct,a=new w(0,.25,-.97).normalize(),s=new it({uniforms:{uTime:{value:0},uGlowDir:{value:a.clone()}},vertexShader:ra,fragmentShader:kd,side:Ee,depthWrite:!0});n.add(ia(Ed,s,e?64:48));const r=new Ue(.32,e?64:48);r.rotateX(-Math.PI/2);const i=new it({uniforms:{uTime:{value:0}},vertexShader:di,fragmentShader:Wd,side:Lt}),c=new $(r,i);c.position.y=ui,n.add(c);const l=Eo.map(([D,tt])=>new ve(tt,D)),u=new Ec(l,e?64:28),d=u.attributes.position;for(let D=0;D<d.count;D++){const tt=d.getX(D),V=d.getY(D),Z=d.getZ(D);if(Math.hypot(tt,Z)>.01){const vt=Math.atan2(Z,tt),T=1+Math.sin(vt*7+V*8)*.075+Math.sin(vt*17-V*22)*.04+Math.sin(vt*31+V*40)*.018+(t()-.5)*.03;d.setX(D,tt*T),d.setZ(D,Z*T),d.setY(D,V+(t()-.5)*.008)}}u.computeVertexNormals();const h=new it({uniforms:{uTime:{value:0},uLightPos:{value:new w(0,.22,0)}},vertexShader:di,fragmentShader:Dd,side:Lt}),p=new $(u,h);n.add(p);const f=new it({uniforms:{uTime:{value:0}},vertexShader:Fd,fragmentShader:Id,side:Lt}),m=new $(new Ue(.085,e?40:20),f);m.rotation.x=-Math.PI/2,m.position.y=.108,n.add(m);const v=new $(new Cn(.09,.008,8,e?40:20),new ee({color:16730640}));v.rotation.x=Math.PI/2,v.position.y=.09,n.add(v);const g=[],x=[],S=[-2.4,-1.5,-.6,.5,1.6,2.6],z=[];for(let D=0;D<S.length;D++){const tt=S[D],V=[],Z=e?14:9;for(let ft=0;ft<=Z;ft++){const T=ft/Z,K=.09-T*.37,ot=tt+Math.sin(T*5+D*1.7)*.18+(t()-.5)*.05,b=fi(K)+.006;V.push(new w(Math.cos(ot)*b,K,Math.sin(ot)*b))}z.push(V[V.length-1].clone());const st=new Ya(V),vt=new Wa(st,e?28:16,.016+t()*.006,5,!1);g.push(vt),x.push(new Wa(st,e?20:12,.034,5,!1));{const ft=[],T=.45+t()*.2;for(let ot=0;ot<=6;ot++){const b=ot/6,N=.09-(T+b*(1-T))*.37,E=tt+.35+Math.sin(b*4+D)*.15,U=fi(N)+.006;ft.push(new w(Math.cos(E)*U,N,Math.sin(E)*U))}const K=new Ya(ft);g.push(new Wa(K,e?18:10,.01,4,!1)),z.push(ft[ft.length-1].clone())}}const M=rn(g),y=M.attributes.position,P=M.attributes.normal;for(let D=0;D<y.count;D++){const tt=y.getX(D),V=y.getY(D),Z=y.getZ(D),st=Math.sin(tt*80+V*50)*Math.cos(Z*70+V*30)*.004;y.setXYZ(D,tt+P.getX(D)*st,V+P.getY(D)*st,Z+P.getZ(D)*st)}M.computeVertexNormals();const C=new $(M,f);n.add(C);const A=rn(x),L=new ee({color:16730640,transparent:!0,opacity:.22,blending:Dt,depthWrite:!1,side:Lt}),F=new $(A,L);F.renderOrder=2,n.add(F);const R=new ee({color:16734746,transparent:!0,opacity:.55,blending:Dt,depthWrite:!1,side:Lt}),k=new Ue(.03,16);k.rotateX(-Math.PI/2);const W=new Ut(k,R,z.length),O=new se;for(let D=0;D<z.length;D++)O.makeTranslation(z[D].x,ui+.003,z[D].z),W.setMatrixAt(D,O);W.instanceMatrix.needsUpdate=!0,n.add(W);const ct=e?110:44,j=new Float32Array(ct*3),rt=new Float32Array(ct),mt=new Float32Array(ct);for(let D=0;D<ct;D++)j[D*3]=(t()-.5)*.06,j[D*3+1]=.14,j[D*3+2]=(t()-.5)*.06,rt[D]=t(),mt[D]=.07+t()*.07;const Pt=new Nt;Pt.setAttribute("position",new nt(j,3)),Pt.setAttribute("aSeed",new nt(rt,1)),Pt.setAttribute("aSize",new nt(mt,1));const yt=new it({uniforms:{uTime:{value:0}},vertexShader:Gd,fragmentShader:Vd,transparent:!0,depthWrite:!1}),zt=new be(Pt,yt);zt.frustumCulled=!1,zt.renderOrder=3,n.add(zt);const ut=e?60:24,gt=new Float32Array(ut*3),J=new Float32Array(ut),pt=new Float32Array(ut);for(let D=0;D<ut;D++){const tt=t()*Math.PI*2,V=t()*.05;gt[D*3]=Math.cos(tt)*V,gt[D*3+1]=.14,gt[D*3+2]=Math.sin(tt)*V,J[D]=t(),pt[D]=.006+t()*.008}const Mt=new Nt;Mt.setAttribute("position",new nt(gt,3)),Mt.setAttribute("aSeed",new nt(J,1)),Mt.setAttribute("aSize",new nt(pt,1));const H=new it({uniforms:{uTime:{value:0}},vertexShader:Ud,fragmentShader:Od,transparent:!0,depthWrite:!1,blending:Dt}),_=new be(Mt,H);_.frustumCulled=!1,_.renderOrder=4,n.add(_);const G=fo(16734746,.34,.55);G.position.set(0,.16,0),n.add(G);const q=fo(16726544,.4,.18);return q.position.set(0,0,-.15),n.add(q),{group:n,update(D){s.uniforms.uTime.value=D,i.uniforms.uTime.value=D,h.uniforms.uTime.value=D,f.uniforms.uTime.value=D,yt.uniforms.uTime.value=D,H.uniforms.uTime.value=D,n.rotation.y=Math.sin(D*.08)*.05,G.material.opacity=.5+Math.sin(D*1.3)*.08,R.opacity=.45+Math.sin(D*1.7)*.12},dispose(){n.traverse(D=>{const tt=D;tt.geometry&&tt.geometry.dispose();const V=tt.material;Array.isArray(V)?V.forEach(Z=>Z.dispose()):V&&V.dispose()})}}}const Hd=.488,hn=-.3,$d=`
precision highp float;
uniform float uTime;
varying vec3 vLocal;
varying vec3 vWorldPos;
${xe}
void main() {
  vec3 d = normalize(vLocal);
  float h = d.y;
  vec3 zenith = vec3(0.015, 0.03, 0.10);
  vec3 mid = vec3(0.06, 0.11, 0.28);
  vec3 horizon = vec3(0.28, 0.26, 0.42);
  vec3 col = mix(horizon, mid, smoothstep(0.0, 0.30, h));
  col = mix(col, zenith, smoothstep(0.20, 0.80, h));
  vec3 sunDir = normalize(vec3(-0.55, 0.04, -0.83));
  float g = max(dot(d, sunDir), 0.0);
  col += vec3(0.95, 0.50, 0.28) * pow(g, 6.0) * 0.45;
  col += vec3(1.0, 0.65, 0.35) * pow(g, 50.0) * 0.35;
  // moon
  vec3 moonDir = normalize(vec3(0.55, 0.55, -0.62));
  float md = max(dot(d, moonDir), 0.0);
  col += vec3(0.95, 0.97, 1.0) * pow(md, 4000.0) * 6.0;
  col += vec3(0.55, 0.65, 0.9) * pow(md, 40.0) * 0.25;
  // stars
  float st = hash31(floor(d * 320.0));
  col += vec3(0.9, 0.95, 1.0) * step(0.9978, st) * smoothstep(0.02, 0.35, h) * 0.9;
  // clouds
  if (h > 0.0) {
    vec2 uv = d.xz / (h + 0.20) * 1.4;
    float cl = fbm2(uv * 1.2 + vec2(uTime * 0.004, 0.0));
    cl = smoothstep(0.50, 0.80, cl) * smoothstep(0.0, 0.10, h) * (1.0 - smoothstep(0.40, 0.80, h));
    col = mix(col, vec3(0.42, 0.40, 0.55), cl * 0.45);
  }
  // mist at the horizon
  float mist = exp(-abs(h) * 7.0);
  col = mix(col, vec3(0.42, 0.52, 0.68), mist * 0.55);
  gl_FragColor = vec4(col, 1.0);
}
`,qd=`
precision highp float;
uniform float uTime;
uniform vec3 uHousePos;
varying vec3 vLocal;
varying vec3 vWorldPos;
varying vec3 vNormalW;
${xe}
void main() {
  vec3 N = normalize(vNormalW);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(vec3(-0.45, 0.75, -0.48));
  float ndl = max(dot(N, L), 0.0);
  float n = fbm3(vLocal * 26.0);
  float n2 = fbm3(vLocal * 70.0);
  vec3 snow = mix(vec3(0.42, 0.54, 0.76), vec3(0.97, 0.99, 1.0), n);
  snow = mix(snow, vec3(0.62, 0.72, 0.90), smoothstep(0.50, 0.9, n2) * 0.5);
  float dune = smoothstep(0.35, 0.75, fbm2(vLocal.xz * 6.0));
  snow = mix(snow, vec3(0.55, 0.65, 0.85), dune * 0.35);
  vec3 col = snow * (vec3(0.16, 0.20, 0.36) + vec3(0.98, 0.94, 0.88) * ndl);
  float sp = step(0.995, hash31(floor(vLocal * 420.0)));
  col += vec3(1.0) * sp * 1.0;
  float d = length(vLocal.xz - uHousePos.xz);
  col += vec3(1.0, 0.70, 0.35) * exp(-d * 4.5) * 0.55;
  float rim = pow(max(1.0 - max(dot(N, V), 0.0), 0.0), 2.0);
  col += vec3(0.35, 0.45, 0.7) * rim * 0.25;
  gl_FragColor = vec4(col, 1.0);
}
`,hi=`
varying vec3 vLocal;
varying vec3 vWorldPos;
varying vec3 vNormalW;
void main() {
  vLocal = position;
  vNormalW = normalize(mat3(modelMatrix) * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Yd=`
precision highp float;
uniform float uTime;
uniform vec3 uHousePos;
varying vec3 vLocal;
varying vec3 vWorldPos;
varying vec3 vNormalW;
${xe}
void main() {
  vec3 N = normalize(vNormalW);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float n = fbm2(vLocal.xz * 18.0);
  float n2 = fbm2(vLocal.xz * 50.0);
  vec3 col = mix(vec3(0.22, 0.40, 0.62), vec3(0.70, 0.86, 1.0), n);
  float crack = smoothstep(0.88, 1.0, abs(sin(vLocal.x * 22.0 + n * 9.0) * cos(vLocal.z * 19.0 - n * 7.0)));
  col += vec3(1.0) * crack * 0.40;
  float crack2 = smoothstep(0.92, 1.0, abs(sin(vLocal.x * 48.0 - n2 * 5.0) * cos(vLocal.z * 44.0 + n2 * 4.0)));
  col += vec3(0.9, 0.97, 1.0) * crack2 * 0.30;
  float d = length(vLocal.xz - uHousePos.xz);
  col += vec3(1.0, 0.70, 0.35) * exp(-d * 3.5) * 0.45;
  float rim = pow(max(1.0 - max(dot(N, V), 0.0), 0.0), 2.0);
  col += vec3(0.5, 0.7, 1.0) * rim * 0.4;
  gl_FragColor = vec4(col, 1.0);
}
`,jd=`
precision highp float;
uniform float uTime;
varying vec2 vUv;
varying vec3 vWorldPos;
${xe}
void main() {
  float edge = smoothstep(0.0, 0.25, vUv.x) * (1.0 - smoothstep(0.75, 1.0, vUv.x));
  float vert = smoothstep(0.0, 0.35, vUv.y) * (1.0 - smoothstep(0.55, 1.0, vUv.y));
  float n = fbm2(vec2(vUv.x * 4.0 + uTime * 0.01, vUv.y * 2.0));
  float a = edge * vert * (0.3 + 0.7 * n);
  gl_FragColor = vec4(vec3(0.62, 0.72, 0.88), a * 0.30);
}
`,Qd=`
varying vec2 vUv;
varying vec3 vWorldPos;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Xd=`
uniform float uTime;
uniform float uSpeed;
attribute float aSeed;
attribute float aSize;
varying float vA;
void main() {
  vec3 p = position;
  float fall = uTime * (0.030 + aSeed * 0.030);
  float y = mod(p.y - fall + aSeed * 10.0, 0.70) - 0.30;
  p.y = y;
  p.x += sin(uTime * 0.5 + aSeed * 6.28) * 0.020;
  p.z += cos(uTime * 0.4 + aSeed * 6.28) * 0.020;
  float sw = uSpeed * 0.045;
  p.x += sin(uTime * 3.0 + aSeed * 6.28) * sw;
  p.y += cos(uTime * 2.5 + aSeed * 6.28) * sw;
  p.z += sin(uTime * 2.2 + aSeed * 4.0) * sw * 0.6;
  vA = smoothstep(-0.30, -0.25, y) * (1.0 - smoothstep(0.35, 0.40, y));
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = aSize * 300.0 / max(-mv.z, 0.1);
  gl_Position = projectionMatrix * mv;
}
`,Zd=`
precision highp float;
varying float vA;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r = length(p);
  float a = (1.0 - smoothstep(0.0, 1.0, r)) * vA;
  gl_FragColor = vec4(vec3(0.98, 0.99, 1.0), a * 0.95);
}
`,Kd=`
uniform float uTime;
attribute float aSeed;
attribute float aSize;
varying float vA;
void main() {
  vec3 p = position;
  float h = mod(aSeed * 10.0 + uTime * 0.05, 0.22);
  p.y += h;
  p.x += sin(uTime * 0.6 + aSeed * 6.28) * h * 0.12;
  p.z += cos(uTime * 0.5 + aSeed * 6.28) * h * 0.12;
  float size = aSize * (0.6 + h * 3.0);
  vA = smoothstep(0.0, 0.02, h) * (1.0 - smoothstep(0.14, 0.22, h));
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = size * 300.0 / max(-mv.z, 0.1);
  gl_Position = projectionMatrix * mv;
}
`,Jd=`
precision highp float;
varying float vA;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r = length(p);
  float a = (1.0 - smoothstep(0.1, 1.0, r)) * vA;
  gl_FragColor = vec4(vec3(0.75, 0.78, 0.85), a * 0.22);
}
`;function tf(){const o=[],e=new Kt(.008,.011,.05,5);e.translate(0,.025,0),co(e,4860442),o.push(e);for(let t=0;t<3;t++){const n=.075-t*.018,a=.075-t*.01,s=.06+t*.045,r=new pe(n,a,7);r.translate(0,s,0),co(r,2775626),o.push(r);const i=new pe(n*.86,a*.72,7);i.translate(0,s+a*.18,0),co(i,16055039),o.push(i)}return rn(o)}function ef(o){const e=o.quality==="high",t=ao(o.seed*83+29),n=new Ct,a=new w(.12,hn,.02),s=new it({uniforms:{uTime:{value:0}},vertexShader:ra,fragmentShader:$d,side:Ee,depthWrite:!0}),r=ia(Hd,s,e?64:48);r.userData.noFit=!0,n.add(r);const i=new Ue(.38,e?64:48);i.rotateX(-Math.PI/2);const c=i.attributes.position;for(let et=0;et<c.count;et++){const Tt=c.getX(et),Q=c.getZ(et),St=Math.hypot(Tt,Q);c.setY(et,Math.sin(Tt*18)*Math.cos(Q*15)*.006*(1-St/.38))}i.computeVertexNormals();const l=new it({uniforms:{uTime:{value:0},uHousePos:{value:a.clone()}},vertexShader:hi,fragmentShader:qd,side:Lt}),u=new $(i,l);u.position.y=hn,n.add(u);const d=tf(),h=Ve({color:16777215,vertexColors:!0,lightDir:new w(-.45,.75,-.48),lightColor:15266559,ambient:4872826,rim:14217471,rimStrength:.9,spec:.4,shininess:20,detail:40,noiseStrength:.25,fogColor:9085120,fogNear:1.6,fogFar:3.4}),p=[],f=[{z:-.24,n:e?9:6,s0:.55,s1:.75},{z:-.13,n:e?9:6,s0:.75,s1:1},{z:0,n:e?6:4,s0:.95,s1:1.1}];for(const et of f)for(let Tt=0;Tt<et.n;Tt++){const Q=-.28+Tt/(et.n-1)*.56+(t()-.5)*.04,St=et.z+(t()-.5)*.05;Math.hypot(Q-a.x,St-a.z)<.13||Math.hypot(Q+.14,St-.1)<.14||p.push({x:Q,z:St,s:et.s0+t()*(et.s1-et.s0),rot:t()*Math.PI*2})}const m=new Ut(d,h,p.length),v=new se,g=new Ft,x=new w,S=new w;for(let et=0;et<p.length;et++){const Tt=p[et];g.setFromAxisAngle(new w(0,1,0),Tt.rot),x.set(Tt.x,hn,Tt.z),S.set(Tt.s*(.82+t()*.36),Tt.s*(.9+t()*.35),Tt.s*(.82+t()*.36)),v.compose(x,g,S),m.setMatrixAt(et,v)}m.instanceMatrix.needsUpdate=!0,m.frustumCulled=!1,n.add(m);const z=new Ct;z.position.copy(a),z.rotation.y=-.25;const M=Ve({color:9067066,lightDir:new w(-.45,.75,-.48),lightColor:16769200,ambient:2767450,rim:12577023,rimStrength:.4,detail:50,noiseStrength:.3}),y=new $(new Gt(.1,.07,.09),M);y.position.y=.035,z.add(y);const P=Ve({color:4858402,lightDir:new w(-.45,.75,-.48),lightColor:16769200,ambient:2767450,rim:12577023,rimStrength:.4,detail:40,noiseStrength:.3}),C=new $(new pe(.085,.06,4),P);C.position.y=.1,C.rotation.y=Math.PI/4,z.add(C);const A=new $(new pe(.088,.045,4),Ve({color:15792383,lightDir:new w(-.45,.75,-.48),lightColor:16777215,ambient:4872826,rim:16777215,rimStrength:.5}));A.position.y=.108,A.rotation.y=Math.PI/4,z.add(A);const L=new $(new Gt(.018,.045,.018),M);L.position.set(.03,.12,-.02),z.add(L);const F=new ee({color:16765286});for(const et of[-.028,.028]){const Tt=new $(new le(.018,.02),F);Tt.position.set(et,.045,.0455),z.add(Tt);const Q=new $(new le(.024,.026),new ee({color:2759184}));Q.position.set(et,.045,.0452),z.add(Q)}const R=new $(new le(.02,.035),new ee({color:3809296}));R.position.set(0,.018,.0455),z.add(R);const k=new $(new kt(.008,8,6),new ee({color:16769184}));k.position.set(.045,.06,.05),z.add(k),n.add(z);const W=fo(16760928,.16,.5);W.position.copy(a).add(new w(0,.06,.05)),n.add(W);const O=fo(16765286,.07,.6);O.position.copy(a).add(new w(.045,.06,.06)),n.add(O);const ct=new it({transparent:!0,depthWrite:!1,blending:Dt,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`precision highp float; varying vec2 vUv;
      void main(){ vec2 p = vUv*2.0-1.0; float r = length(p); float a = (1.0-smoothstep(0.0,1.0,r)); a *= a; gl_FragColor = vec4(vec3(1.0,0.72,0.38)*a*0.5, a*0.5); }`}),j=new $(new Ue(.16,32),ct);j.rotation.x=-Math.PI/2,j.position.copy(a).add(new w(0,.004,.06)),n.add(j);const rt=new Ue(.1,e?48:24);rt.rotateX(-Math.PI/2);const mt=new it({uniforms:{uTime:{value:0},uHousePos:{value:a.clone()}},vertexShader:hi,fragmentShader:Yd,side:Lt}),Pt=new $(rt,mt);Pt.position.set(-.14,hn+.004,.1),n.add(Pt);const yt=new $(new L0(.098,.115,40),Ve({color:15267071,lightDir:new w(-.45,.75,-.48),lightColor:16777215,ambient:4872826,rim:16777215,rimStrength:.5}));yt.rotation.x=-Math.PI/2,yt.position.set(-.14,hn+.005,.1),n.add(yt);const zt=[];for(let et=0;et<3;et++){const Tt=-.24+et*.09,Q=new le(.6,.14);Q.translate(0,hn+.09,Tt),zt.push(Q)}const ut=rn(zt),gt=new it({uniforms:{uTime:{value:0}},vertexShader:Qd,fragmentShader:jd,transparent:!0,depthWrite:!1,side:Lt}),J=new $(ut,gt);J.renderOrder=2,n.add(J);const pt=e?620:190,Mt=new Float32Array(pt*3),H=new Float32Array(pt),_=new Float32Array(pt);for(let et=0;et<pt;et++){const Tt=t()*Math.PI*2,Q=Math.sqrt(t())*.34;Mt[et*3]=Math.cos(Tt)*Q,Mt[et*3+1]=-.3+t()*.6,Mt[et*3+2]=Math.sin(Tt)*Q,H[et]=t(),_[et]=.02+t()*.022}const G=new Nt;G.setAttribute("position",new nt(Mt,3)),G.setAttribute("aSeed",new nt(H,1)),G.setAttribute("aSize",new nt(_,1));const q=new it({uniforms:{uTime:{value:0},uSpeed:{value:0}},vertexShader:Xd,fragmentShader:Zd,transparent:!0,depthWrite:!1}),D=new be(G,q);D.frustumCulled=!1,D.renderOrder=4,n.add(D);const tt=new Ct,V=Ve({color:16055039,lightDir:new w(-.45,.75,-.48),lightColor:16777215,ambient:4872826,rim:14217471,rimStrength:.6,detail:60,noiseStrength:.15}),Z=new $(new kt(.03,16,12),V);Z.position.y=.03,tt.add(Z);const st=new $(new kt(.022,16,12),V);st.position.y=.072,tt.add(st);const vt=new $(new kt(.016,16,12),V);vt.position.y=.104,tt.add(vt);const ft=new $(new pe(.004,.02,6),new ee({color:16742954}));ft.rotation.x=Math.PI/2,ft.position.set(0,.104,.022),tt.add(ft);const T=new ee({color:1710618});for(const et of[-.006,.006]){const Tt=new $(new kt(.0025,6,5),T);Tt.position.set(et,.11,.014),tt.add(Tt)}const K=new $(new Cn(.017,.005,6,16),new ee({color:12597818}));K.rotation.x=Math.PI/2,K.position.y=.088,tt.add(K);const ot=new $(new Kt(.012,.012,.02,12),new ee({color:1710626}));ot.position.y=.128,tt.add(ot);const b=new $(new Kt(.02,.02,.004,16),new ee({color:1710626}));b.position.y=.118,tt.add(b),tt.position.set(-.02,hn,.16),tt.rotation.y=.3,n.add(tt);const N=e?26:12,E=new Float32Array(N*3),U=new Float32Array(N),X=new Float32Array(N),lt=a.clone().add(new w(.03,.14,-.02));for(let et=0;et<N;et++)E[et*3]=lt.x+(t()-.5)*.01,E[et*3+1]=lt.y,E[et*3+2]=lt.z+(t()-.5)*.01,U[et]=t(),X[et]=.02+t()*.02;const wt=new Nt;wt.setAttribute("position",new nt(E,3)),wt.setAttribute("aSeed",new nt(U,1)),wt.setAttribute("aSize",new nt(X,1));const xt=new it({uniforms:{uTime:{value:0}},vertexShader:Kd,fragmentShader:Jd,transparent:!0,depthWrite:!1}),ht=new be(wt,xt);return ht.frustumCulled=!1,ht.renderOrder=3,n.add(ht),{group:n,update(et,Tt,Q){s.uniforms.uTime.value=et,l.uniforms.uTime.value=et,mt.uniforms.uTime.value=et,gt.uniforms.uTime.value=et,q.uniforms.uTime.value=et,q.uniforms.uSpeed.value=Q,xt.uniforms.uTime.value=et,h.uniforms.uTime.value=et,M.uniforms.uTime.value=et,P.uniforms.uTime.value=et,n.rotation.y=Math.sin(et*.08)*.04,W.material.opacity=.45+Math.sin(et*1.7)*.06,F.color.setHSL(.11,.85,.62+Math.sin(et*2.3)*.04)},dispose(){n.traverse(et=>{const Tt=et;Tt.geometry&&Tt.geometry.dispose();const Q=Tt.material;Array.isArray(Q)?Q.forEach(St=>St.dispose()):Q&&Q.dispose()})}}}const Sr=.485,of=.445,nf=.05,af=`
precision highp float;
uniform float uTime;
varying vec3 vLocal;
varying vec3 vWorldPos;
varying vec3 vNormalW;
${xe}
void main() {
  vec3 N = normalize(vNormalW);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float r = length(vLocal.xy);
  float band = r * 62.0 + fbm2(vLocal.xy * 9.0) * 4.0 + fbm2(vLocal.xy * 30.0) * 1.5;
  float b = fract(band);
  vec3 c1 = vec3(0.86, 0.79, 0.68);
  vec3 c2 = vec3(0.58, 0.30, 0.19);
  vec3 c3 = vec3(0.22, 0.09, 0.30);
  vec3 c4 = vec3(0.98, 0.94, 0.88);
  vec3 col = mix(c1, c2, smoothstep(0.0, 0.42, b));
  col = mix(col, c3, smoothstep(0.42, 0.72, b));
  col = mix(col, c4, smoothstep(0.72, 0.92, b));
  vec3 L = normalize(vec3(-0.45, 0.70, 0.55));
  float ndl = max(dot(N, L), 0.0);
  col *= 0.38 + 0.62 * ndl;
  vec3 H = normalize(L + V);
  float spec = pow(max(dot(N, H), 0.0), 90.0);
  col += vec3(1.0, 0.95, 0.90) * spec * 0.9;
  float inner = smoothstep(0.425, 0.395, r);
  col += vec3(0.55, 0.25, 1.0) * inner * 0.55;
  float rim = pow(max(1.0 - max(dot(N, V), 0.0), 0.0), 2.0);
  col += vec3(0.7, 0.4, 1.0) * rim * 0.25;
  gl_FragColor = vec4(col, 1.0);
}
`,sf=`
varying vec3 vLocal;
varying vec3 vWorldPos;
varying vec3 vNormalW;
void main() {
  vLocal = position;
  vNormalW = normalize(mat3(modelMatrix) * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,rf=`
precision highp float;
uniform float uTime;
varying vec3 vLocal;
varying vec3 vWorldPos;
${xe}
void main() {
  vec3 d = normalize(vLocal);
  float n = fbm3(vLocal * 9.0);
  float n2 = fbm3(vLocal * 26.0);
  vec3 col = mix(vec3(0.012, 0.004, 0.028), vec3(0.06, 0.015, 0.12), n);
  col = mix(col, vec3(0.10, 0.03, 0.20), smoothstep(0.55, 0.9, n2) * 0.5);
  float depth = pow(max(0.0, -d.z), 2.0);
  col += vec3(0.22, 0.07, 0.45) * depth * 0.5;
  gl_FragColor = vec4(col, 1.0);
}
`,cf=`
varying vec3 vLocal;
varying vec3 vWorldPos;
varying vec3 vNormalW;
void main() {
  vLocal = position;
  vec3 n = normal;
  vec4 p = vec4(position, 1.0);
  #ifdef USE_INSTANCING
    p = instanceMatrix * p;
    n = mat3(instanceMatrix) * n;
  #endif
  vec4 wp = modelMatrix * p;
  vWorldPos = wp.xyz;
  vNormalW = normalize(mat3(modelMatrix) * n);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,lf=`
precision highp float;
uniform float uTime;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uLightPos;
varying vec3 vLocal;
varying vec3 vWorldPos;
varying vec3 vNormalW;
${xe}
void main() {
  #ifdef FLAT_SHADED
    vec3 N = normalize(cross(dFdx(vWorldPos), dFdy(vWorldPos)));
  #else
    vec3 N = normalize(vNormalW);
  #endif
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(uLightPos - vWorldPos);
  float t = clamp(vLocal.y + 0.5, 0.0, 1.0);
  vec3 base = mix(uColorA, uColorB, t * t);
  float ndl = max(dot(N, L), 0.0);
  vec3 col = base * (0.20 + 0.80 * ndl);
  col += uColorB * 0.12;
  col += uColorB * smoothstep(0.60, 1.0, t) * 1.1;
  float rim = pow(max(1.0 - max(dot(N, V), 0.0), 0.0), 2.0);
  col += uColorB * rim * 0.65;
  float sp = step(0.992, hash31(floor(vWorldPos * 420.0)));
  col += vec3(1.0) * sp * 0.7;
  gl_FragColor = vec4(col, 1.0);
}
`,uf=`
uniform float uTime;
attribute float aSeed;
attribute float aSize;
varying float vA;
void main() {
  vec3 p = position;
  float tw = sin(uTime * (1.5 + aSeed * 3.0) + aSeed * 40.0);
  vA = smoothstep(0.2, 1.0, tw);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = aSize * (0.6 + vA) * 300.0 / max(-mv.z, 0.1);
  gl_Position = projectionMatrix * mv;
}
`,df=`
precision highp float;
varying float vA;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r = length(p);
  float core = 1.0 - smoothstep(0.0, 0.35, r);
  float cross = (1.0 - smoothstep(0.0, 0.08, abs(p.x))) * (1.0 - smoothstep(0.0, 1.0, abs(p.y)))
              + (1.0 - smoothstep(0.0, 0.08, abs(p.y))) * (1.0 - smoothstep(0.0, 1.0, abs(p.x)));
  float a = (core + cross * 0.6) * vA;
  gl_FragColor = vec4(vec3(0.95, 0.85, 1.0) * 1.6, a);
}
`;function ff(o){const e=o.quality==="high",t=ao(o.seed*97+31),n=new Ct,a=new it({uniforms:{uTime:{value:0}},vertexShader:ra,fragmentShader:rf,side:Ee,depthWrite:!0});n.add(ia(Sr,a,e?64:48));const s=new it({uniforms:{uTime:{value:0}},vertexShader:sf,fragmentShader:af}),r=new $(new Cn(of,nf,e?24:12,e?128:64),s);n.add(r);const i=new pe(1,1,5,1);i.translate(0,.5,0);const c=new it({uniforms:{uTime:{value:0},uColorA:{value:new I(2755146)},uColorB:{value:new I(12618751)},uLightPos:{value:new w(0,0,0)}},vertexShader:cf,fragmentShader:lf,defines:{FLAT_SHADED:""}}),l=e?900:260,u=new Ut(i,c,l);u.frustumCulled=!1,n.add(u);const d=new se,h=new Ft,p=new w(0,1,0),f=new w,m=new w,v=new w,g=[],x=e?46:16,S=[];for(let j=0;j<x;j++){let rt=t()*2-1,mt=t()*2-1,Pt=t()*2-1;const yt=Math.hypot(rt,mt,Pt)||1;rt/=yt,mt/=yt,Pt/=yt,Pt>.2&&(Pt=-Pt*.5);const zt=Math.hypot(rt,mt,Pt)||1;S.push(new w(rt/zt,mt/zt,Pt/zt))}for(let j=0;j<l;j++){const Pt=S[Math.floor(t()*S.length)].clone().add(new w((t()-.5)*.16,(t()-.5)*.16,(t()-.5)*.16)).normalize().clone().multiplyScalar(Sr);m.copy(Pt).multiplyScalar(-1/Sr),m.add(new w((t()-.5)*.3,(t()-.5)*.3,(t()-.5)*.3)).normalize();const yt=.02+t()*t()*.075,zt=.003+t()*.006;f.copy(Pt).addScaledVector(m,yt*.5),h.setFromUnitVectors(p,m),v.set(zt,yt,zt),d.compose(f,h,v),u.setMatrixAt(j,d),g.push(Pt.clone().addScaledVector(m,yt))}u.instanceMatrix.needsUpdate=!0;const z=e?14:7,y=z+(e?16:7),P=new Ut(i,c,y);P.frustumCulled=!1,n.add(P);for(let j=0;j<y;j++){let rt;if(j<z){const yt=j/z*Math.PI*2+t()*.5,zt=.3+t()*.06;rt=new w(Math.cos(yt)*zt,Math.sin(yt)*zt,.18+t()*.1)}else{const yt=t()*Math.PI*2,zt=.04+t()*.2;rt=new w(Math.cos(yt)*zt,Math.sin(yt)*zt,-.34-t()*.1)}m.copy(rt).multiplyScalar(-1/rt.length());const mt=.1+t()*.09,Pt=.012+t()*.01;f.copy(rt).addScaledVector(m,mt*.5),h.setFromUnitVectors(p,m),v.set(Pt,mt,Pt),d.compose(f,h,v),P.setMatrixAt(j,d),g.push(rt.clone().addScaledVector(m,mt))}P.instanceMatrix.needsUpdate=!0;const C=e?260:90,A=new Float32Array(C*3),L=new Float32Array(C),F=new Float32Array(C);for(let j=0;j<C;j++){const rt=g[Math.floor(t()*g.length)];A[j*3]=rt.x+(t()-.5)*.01,A[j*3+1]=rt.y+(t()-.5)*.01,A[j*3+2]=rt.z+(t()-.5)*.01,L[j]=t(),F[j]=.008+t()*.014}const R=new Nt;R.setAttribute("position",new nt(A,3)),R.setAttribute("aSeed",new nt(L,1)),R.setAttribute("aSize",new nt(F,1));const k=new it({uniforms:{uTime:{value:0}},vertexShader:uf,fragmentShader:df,transparent:!0,depthWrite:!1,blending:Dt}),W=new be(R,k);W.frustumCulled=!1,W.renderOrder=4,n.add(W);const O=fo(9063423,.3,.28);O.position.set(0,0,-.2),n.add(O);const ct=fo(14201087,.18,.42);return ct.position.set(0,0,-.05),n.add(ct),{group:n,update(j){s.uniforms.uTime.value=j,a.uniforms.uTime.value=j,c.uniforms.uTime.value=j,k.uniforms.uTime.value=j,n.rotation.z=Math.sin(j*.1)*.03,n.rotation.y=Math.sin(j*.07)*.04,O.material.opacity=.24+Math.sin(j*1.1)*.05,ct.material.opacity=.38+Math.sin(j*1.7+1)*.08},dispose(){n.traverse(j=>{const rt=j;rt.geometry&&rt.geometry.dispose();const mt=rt.material;Array.isArray(mt)?mt.forEach(Pt=>Pt.dispose()):mt&&mt.dispose()})}}}const Ke=`
float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}
float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float hash31(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}
vec3 hash33(vec3 p3) {
  p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yxz + 33.33);
  return fract((p3.xxy + p3.yxx) * p3.zyx);
}
float noise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
             mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x), u.y);
}
float noise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);
  float n000 = hash31(i);
  float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
  float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
  float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
  float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
  float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
  float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
  float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
  return mix(mix(mix(n000, n100, u.x), mix(n010, n110, u.x), u.y),
             mix(mix(n001, n101, u.x), mix(n011, n111, u.x), u.y), u.z);
}
float fbm2(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise2(p);
    p = p * 2.03 + vec2(17.3, 9.1);
    a *= 0.5;
  }
  return v;
}
float fbm3(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise3(p);
    p = p * 2.02 + vec3(17.3, 9.1, 5.7);
    a *= 0.5;
  }
  return v;
}
float ridge3(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    float n = 1.0 - abs(2.0 * noise3(p) - 1.0);
    v += a * n * n;
    p = p * 2.05 + vec3(11.7, 3.1, 7.9);
    a *= 0.5;
  }
  return v;
}
vec3 hsv2rgb(vec3 c) {
  vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
  vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
  return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
}
vec3 cosPalette(float t, vec3 a, vec3 b, vec3 c, vec3 d) {
  return a + b * cos(6.2831853 * (c * t + d));
}
mat2 rot2(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}
`,hf=`
uniform vec3 uCamLocal;
varying vec3 vLocal;
varying vec3 vDir;
varying vec3 vCamLocal;
varying vec3 vWorld;
void main() {
  vLocal = position;
  vDir = normalize(position);
  vCamLocal = uCamLocal;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;function ca(o){const e=o.radius??.47,t=o.segments??48,n={uCamLocal:{value:new w},uTime:{value:0},...o.uniforms},a=new it({uniforms:n,vertexShader:hf,fragmentShader:o.fragment,side:Ee,depthWrite:!0,depthTest:!0,glslVersion:o.glsl3?kc:null,...o.defines?{defines:o.defines}:{}}),s=new kt(e,t,Math.max(16,Math.floor(t*.6))),r=new $(s,a);return r.frustumCulled=!1,r.renderOrder=-10,r.onBeforeRender=(i,c,l)=>{const u=n.uCamLocal.value;u.copy(l.position),r.worldToLocal(u)},r}function la(o,e){return{group:o,update:e,dispose:()=>Oc(o)}}let He=null;function qc(){if(He)return He;const o=64,e=new Uint8Array(o*o*o),t=An(90210),n=new Float32Array(o*o*o);let a=.5,s=4;for(let l=0;l<3;l++){const u=new Float32Array(s*s*s);for(let h=0;h<u.length;h++)u[h]=t();const d=(h,p,f)=>u[h%s+p%s*s+f%s*s*s];for(let h=0;h<o;h++){const p=h/o*s,f=Math.floor(p),m=p-f,v=m*m*(3-2*m);for(let g=0;g<o;g++){const x=g/o*s,S=Math.floor(x),z=x-S,M=z*z*(3-2*z);for(let y=0;y<o;y++){const P=y/o*s,C=Math.floor(P),A=P-C,L=A*A*(3-2*A),F=d(C,S,f)+(d(C+1,S,f)-d(C,S,f))*L,R=d(C,S+1,f)+(d(C+1,S+1,f)-d(C,S+1,f))*L,k=d(C,S,f+1)+(d(C+1,S,f+1)-d(C,S,f+1))*L,W=d(C,S+1,f+1)+(d(C+1,S+1,f+1)-d(C,S+1,f+1))*L,O=F+(R-F)*M,ct=k+(W-k)*M;n[y+g*o+h*o*o]+=(O+(ct-O)*v)*a}}}a*=.5,s*=2}let r=1/0,i=-1/0;for(let l=0;l<n.length;l++)n[l]<r&&(r=n[l]),n[l]>i&&(i=n[l]);const c=255/Math.max(1e-6,i-r);for(let l=0;l<n.length;l++)e[l]=Math.round((n[l]-r)*c);return He=new Dc(e,o,o,o),He.format=lu,He.type=po,He.minFilter=ie,He.magFilter=ie,He.wrapS=uo,He.wrapT=uo,He.wrapR=uo,He.unpackAlignment=1,He.needsUpdate=!0,He.userData.shared=!0,He}function Mn(o){return e=>{const t=e.getRenderTarget(),n=t?t.height:e.domElement.height;o.uniforms.uViewportHeight.value=n}}const Js=.145,tr=.78,Yc=2.15;function zr(o,e,t){const n=e+o*Yc*Math.PI*2,a=Math.sin(o*Math.PI)*.045;return t.set(Math.cos(n)*Js+a,-tr/2+o*tr,Math.sin(n)*Js+a*.5)}const pf=`
precision highp float;
out vec4 outColor;
uniform sampler3D uNoise3D;
uniform float uTime;
varying vec3 vLocal;
varying vec3 vDir;
varying vec3 vCamLocal;
varying vec3 vWorld;

float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float noise3T(vec3 p) { return texture(uNoise3D, p).r; }
float fbm3T(vec3 p) {
  float v = 0.0;
  v += noise3T(p) * 0.5;
  v += noise3T(p * 2.03 + vec3(0.17, 0.31, 0.11)) * 0.25;
  v += noise3T(p * 4.01 + vec3(0.53, 0.07, 0.41)) * 0.125;
  return v;
}
vec2 raySphere(vec3 ro, vec3 rd, float r) {
  float b = dot(ro, rd);
  float c = dot(ro, ro) - r * r;
  float h = b * b - c;
  if (h < 0.0) return vec2(-1.0);
  h = sqrt(h);
  return vec2(-b - h, -b + h);
}
float density(vec3 p) {
  float r = length(p);
  float env = smoothstep(0.47, 0.30, r);
  vec3 q = p * 3.4 + vec3(0.0, uTime * 0.012, 0.0);
  float n = fbm3T(q);
  float n2 = noise3T(q * 2.3 + vec3(0.0, uTime * 0.02, 0.0));
  float d = smoothstep(0.28, 0.72, n * 0.75 + n2 * 0.25);
  float shaft = pow(max(0.0, 1.0 - abs(p.x + p.z * 0.35) * 2.4), 2.0);
  d *= 0.22 + 0.9 * shaft * smoothstep(-0.35, 0.35, p.y);
  return d * env;
}
void main() {
  vec3 ro = vCamLocal;
  vec3 rd = normalize(vLocal - vCamLocal);
  vec2 hit = raySphere(ro, rd, 0.47);
  float t0 = max(hit.x, 0.0);
  float t1 = hit.y;
  float steps = float(STEPS);
  float dt = (t1 - t0) / steps;
  float jitter = hash21(gl_FragCoord.xy);
  vec3 lightDir = normalize(vec3(-0.35, 0.9, 0.25));
  vec3 acc = vec3(0.0);
  float trans = 1.0;
  for (int i = 0; i < STEPS; i++) {
    float t = t0 + (float(i) + jitter) * dt;
    vec3 p = ro + rd * t;
    float d = density(p);
    if (d > 0.002) {
      float light = 0.30 + 0.70 * smoothstep(-0.35, 0.55, p.y);
      light *= 0.55 + 0.45 * noise3T(p * 5.0 + lightDir * 0.15);
      float glow = exp(-length(p - vec3(0.0, 0.05, -0.12)) * 4.0);
      vec3 c = mix(vec3(0.015, 0.14, 0.14), vec3(0.30, 0.95, 0.82), light);
      c += vec3(0.25, 0.90, 0.72) * glow * 0.8;
      acc += trans * c * d * dt * 8.0;
      trans *= exp(-d * dt * 6.0);
    }
  }
  float h = rd.y;
  vec3 bg = mix(vec3(0.002, 0.012, 0.020), vec3(0.015, 0.13, 0.14), smoothstep(-0.9, 0.9, h));
  bg += vec3(0.04, 0.28, 0.26) * pow(max(dot(rd, lightDir), 0.0), 7.0);
  float ang = atan(rd.z, rd.x);
  float curve = ang + rd.y * 5.2;
  float ghost = smoothstep(0.05, 0.0, abs(sin(curve * 1.6))) * smoothstep(0.6, 0.12, abs(rd.y));
  bg += vec3(0.05, 0.24, 0.22) * ghost * 0.45;
  vec3 col = acc + trans * bg;
  col *= 0.6 + 0.4 * smoothstep(1.1, 0.1, length(rd.xy));
  col += (hash21(gl_FragCoord.xy) - 0.5) * 0.004;
  outColor = vec4(col, 1.0);
}
`,pi=`
attribute float aT;
attribute float aStrand;
attribute float aRand;
varying vec3 vN;
varying vec3 vW;
varying float vT;
varying float vStrand;
varying float vRand;
void main() {
  vT = aT;
  vStrand = aStrand;
  vRand = aRand;
  mat4 im = instanceMatrix;
  vec4 wp = modelMatrix * im * vec4(position, 1.0);
  vW = wp.xyz;
  vN = normalize(mat3(modelMatrix) * mat3(im) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,vf=`
precision highp float;
uniform float uTime;
uniform vec3 uBlue;
uniform vec3 uCoral;
uniform vec3 uLightDir;
varying vec3 vN;
varying vec3 vW;
varying float vT;
varying float vStrand;
varying float vRand;
void main() {
  vec3 N = normalize(vN);
  vec3 V = normalize(cameraPosition - vW);
  vec3 base = mix(uBlue, uCoral, vStrand);
  vec3 coreCol = mix(vec3(0.75, 1.0, 1.0), vec3(1.0, 0.86, 0.72), vStrand);
  base = mix(base, coreCol, 0.12 + 0.12 * vRand);
  float pulse = exp(-pow(fract(vT - uTime * 0.11) - 0.5, 2.0) * 36.0);
  float ndl = max(dot(N, uLightDir), 0.0);
  vec3 H = normalize(uLightDir + V);
  float spec = pow(max(dot(N, H), 0.0), 48.0);
  float fres = pow(max(1.0 - max(dot(N, V), 0.0), 0.0), 2.0);
  float core = pow(max(dot(N, V), 0.0), 3.0);
  vec3 col = base * (0.14 + 0.55 * ndl);
  col += base * pulse * (1.35 + 0.65 * vRand);
  col += coreCol * core * 0.55;
  col += vec3(1.0, 0.98, 0.92) * spec * 1.8;
  col += base * fres * 1.05;
  gl_FragColor = vec4(col, 1.0);
}
`,mf=`
precision highp float;
uniform vec3 uBlue;
uniform vec3 uCoral;
varying vec3 vN;
varying vec3 vW;
varying float vT;
varying float vStrand;
varying float vRand;
void main() {
  vec3 N = normalize(vN);
  vec3 V = normalize(cameraPosition - vW);
  vec3 base = mix(uBlue, uCoral, vStrand);
  float fres = pow(max(1.0 - abs(dot(N, V)), 0.0), 2.2);
  float a = fres * (0.26 + 0.16 * vRand);
  gl_FragColor = vec4(base * a * 1.6, a);
}
`,gf=`
attribute float aT;
varying float vT;
varying vec3 vN;
varying vec3 vW;
void main() {
  vT = aT;
  mat4 im = instanceMatrix;
  vec4 wp = modelMatrix * im * vec4(position, 1.0);
  vW = wp.xyz;
  vN = normalize(mat3(modelMatrix) * mat3(im) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,wf=`
precision highp float;
uniform float uTime;
uniform vec3 uColor;
varying float vT;
varying vec3 vN;
varying vec3 vW;
void main() {
  vec3 N = normalize(vN);
  vec3 V = normalize(cameraPosition - vW);
  float pulse = exp(-pow(fract(vT - uTime * 0.11) - 0.5, 2.0) * 36.0);
  float fres = pow(max(1.0 - abs(dot(N, V)), 0.0), 1.5);
  vec3 col = uColor * (0.22 + 0.55 * fres) + vec3(0.75, 1.0, 1.0) * pulse * 1.8;
  gl_FragColor = vec4(col, 0.14 + 0.50 * pulse);
}
`,xf=`
attribute float aT;
attribute float aStrand;
attribute float aSize;
attribute float aRand;
uniform float uTime;
uniform float uViewportHeight;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uRadius;
uniform float uHeight;
uniform float uTurns;
uniform vec3 uOffset;
uniform float uScale;
uniform float uAlpha;
varying vec3 vColor;
varying float vAlpha;
void main() {
  float t = aT;
  float a = aStrand * 3.14159265 + t * uTurns * 6.2831853;
  vec3 p = vec3(cos(a) * uRadius, -uHeight * 0.5 + t * uHeight, sin(a) * uRadius);
  p = p * uScale + uOffset;
  p.y += sin(uTime * 0.3 + aRand * 6.28) * 0.012;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(aSize * uViewportHeight * projectionMatrix[1][1] * 0.5 / max(0.05, -mv.z), 1.0, 80.0);
  vColor = mix(uColorA, uColorB, aRand);
  vAlpha = uAlpha * (0.45 + 1.1 * aRand);
}
`,yf=`
precision highp float;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c) * 2.0;
  float a = exp(-d * d * 3.0) * vAlpha;
  gl_FragColor = vec4(vColor * a, a);
}
`,Mf=`
${Ke}
attribute float aT;
attribute float aStrand;
attribute float aSpeed;
attribute float aSize;
attribute float aRand;
uniform float uTime;
uniform float uViewportHeight;
uniform float uRadius;
uniform float uHeight;
uniform float uTurns;
varying vec3 vColor;
varying float vAlpha;
void main() {
  float t = fract(aT + uTime * aSpeed);
  float a = aStrand * 3.14159265 + t * uTurns * 6.2831853;
  vec3 p = vec3(cos(a) * uRadius, -uHeight * 0.5 + t * uHeight, sin(a) * uRadius);
  p += (hash33(vec3(aRand * 10.0)) - 0.5) * 0.016;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(aSize * uViewportHeight * projectionMatrix[1][1] * 0.5 / max(0.05, -mv.z), 1.0, 30.0);
  vColor = mix(vec3(0.55, 1.0, 0.98), vec3(1.0, 0.86, 0.62), aRand);
  vAlpha = 0.45 + 0.55 * sin(uTime * 3.0 + aRand * 20.0);
}
`,bf=`
precision highp float;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c) * 2.0;
  float a = exp(-d * d * 5.0) * vAlpha;
  gl_FragColor = vec4(vColor * a * 1.8, a);
}
`,Sf=`
attribute float aSize;
attribute float aRand;
uniform float uTime;
uniform float uViewportHeight;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec3 p = position;
  p.y += sin(uTime * 0.2 + aRand * 6.28) * 0.035;
  p.x += cos(uTime * 0.15 + aRand * 4.0) * 0.025;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(aSize * uViewportHeight * projectionMatrix[1][1] * 0.5 / max(0.05, -mv.z), 1.0, 20.0);
  vColor = vec3(0.45, 0.88, 0.82);
  vAlpha = 0.10 + 0.18 * aRand;
}
`,zf=`
precision highp float;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c) * 2.0;
  float a = exp(-d * d * 4.0) * vAlpha;
  gl_FragColor = vec4(vColor * a, a);
}
`;function Cf(o){const e=o.quality==="high",t=ao(o.seed*31+7),n=new Ct,a=ca({quality:o.quality,fragment:pf,glsl3:!0,defines:{STEPS:e?"22":"12"},uniforms:{uTime:{value:0},uNoise3D:{value:qc()}}});n.add(a);const s=new Ct;s.rotation.set(.1,0,.22),n.add(s);const r=new w(-.45,.75,.5).normalize(),i=e?300:180,c=new kt(1,e?10:7,e?8:5),l=new it({uniforms:{uTime:{value:0},uBlue:{value:new I(5232895)},uCoral:{value:new I(16739179)},uLightDir:{value:r}},vertexShader:pi,fragmentShader:vf}),u=new Ut(c,l,i);u.frustumCulled=!1;const d=new Float32Array(i),h=new Float32Array(i),p=new Float32Array(i),f=new se,m=new Ft,v=new w,g=new w,x=i/2;for(let b=0;b<i;b++){const N=b%2,E=Math.floor(b/2)/(x-1);zr(E,N*Math.PI,g);const U=.009+t()*.0062;v.setScalar(U),f.compose(g,m,v),u.setMatrixAt(b,f),d[b]=E,h[b]=N,p[b]=t()}c.setAttribute("aT",new Pa(d,1)),c.setAttribute("aStrand",new Pa(h,1)),c.setAttribute("aRand",new Pa(p,1)),u.instanceMatrix.needsUpdate=!0,s.add(u);const S=new kt(1,e?8:6,e?6:4),z=new it({uniforms:{uBlue:{value:new I(5232895)},uCoral:{value:new I(16739179)}},vertexShader:pi,fragmentShader:mf,transparent:!0,depthWrite:!1,blending:Dt}),M=new Ut(S,z,i);M.frustumCulled=!1;for(let b=0;b<i;b++)u.getMatrixAt(b,f),f.decompose(g,m,v),v.multiplyScalar(2.2),f.compose(g,m,v),M.setMatrixAt(b,f);M.instanceMatrix.needsUpdate=!0,s.add(M);const y=e?26:16,P=new Kt(1,1,1,5,1,!0),C=new it({uniforms:{uTime:{value:0},uColor:{value:new I(3129599)}},vertexShader:gf,fragmentShader:wf,transparent:!0,depthWrite:!1,blending:Dt,side:Lt}),A=new Ut(P,C,y);A.frustumCulled=!1;const L=new Float32Array(y),F=new w,R=new w,k=new w,W=new w,O=new w(0,1,0);for(let b=0;b<y;b++){const N=(b+.5)/y;zr(N,0,F),zr(N,Math.PI,R),k.copy(F).add(R).multiplyScalar(.5),W.copy(R).sub(F);const E=W.length();m.setFromUnitVectors(O,W.normalize()),v.set(.0013,E,.0013),f.compose(k,m,v),A.setMatrixAt(b,f),L[b]=N}P.setAttribute("aT",new Pa(L,1)),A.instanceMatrix.needsUpdate=!0,s.add(A);const ct=[{offset:new w(-.19,-.04,-.16),scale:.9,turns:1.7,colorA:2792090,colorB:4903112,size:.04,alpha:.3},{offset:new w(.21,.08,-.26),scale:.66,turns:2.6,colorA:2062984,colorB:3848368,size:.034,alpha:.26},{offset:new w(.02,-.02,.18),scale:1,turns:1.4,colorA:1727078,colorB:2787976,size:.085,alpha:.12}];for(const b of ct){const N=e?300:160,E=new Nt;E.setAttribute("position",new nt(new Float32Array(N*3),3));const U=new Float32Array(N),X=new Float32Array(N),lt=new Float32Array(N),wt=new Float32Array(N);for(let et=0;et<N;et++)U[et]=t(),X[et]=et%2,lt[et]=b.size*(.7+t()*.7),wt[et]=t();E.setAttribute("aT",new nt(U,1)),E.setAttribute("aStrand",new nt(X,1)),E.setAttribute("aSize",new nt(lt,1)),E.setAttribute("aRand",new nt(wt,1));const xt=new it({uniforms:{uTime:{value:0},uViewportHeight:{value:900},uColorA:{value:new I(b.colorA)},uColorB:{value:new I(b.colorB)},uRadius:{value:Js},uHeight:{value:tr},uTurns:{value:b.turns},uOffset:{value:b.offset},uScale:{value:b.scale},uAlpha:{value:b.alpha}},vertexShader:xf,fragmentShader:yf,transparent:!0,depthWrite:!1,blending:Dt}),ht=new be(E,xt);ht.frustumCulled=!1,ht.onBeforeRender=Mn(xt),s.add(ht)}const j=e?460:240,rt=new Nt;rt.setAttribute("position",new nt(new Float32Array(j*3),3));const mt=new Float32Array(j),Pt=new Float32Array(j),yt=new Float32Array(j),zt=new Float32Array(j),ut=new Float32Array(j);for(let b=0;b<j;b++)mt[b]=t(),Pt[b]=b%2,yt[b]=.02+t()*.06,zt[b]=.007+t()*.012,ut[b]=t();rt.setAttribute("aT",new nt(mt,1)),rt.setAttribute("aStrand",new nt(Pt,1)),rt.setAttribute("aSpeed",new nt(yt,1)),rt.setAttribute("aSize",new nt(zt,1)),rt.setAttribute("aRand",new nt(ut,1));const gt=new it({uniforms:{uTime:{value:0},uViewportHeight:{value:900},uRadius:{value:Js},uHeight:{value:tr},uTurns:{value:Yc}},vertexShader:Mf,fragmentShader:bf,transparent:!0,depthWrite:!1,blending:Dt}),J=new be(rt,gt);J.frustumCulled=!1,J.onBeforeRender=Mn(gt),s.add(J);const pt=e?260:140,Mt=new Nt,H=new Float32Array(pt*3),_=new Float32Array(pt),G=new Float32Array(pt);for(let b=0;b<pt;b++){const N=t()*2-1,E=t()*Math.PI*2,U=Math.cbrt(t())*.42,X=Math.sqrt(1-N*N);H[b*3]=Math.cos(E)*X*U,H[b*3+1]=N*U,H[b*3+2]=Math.sin(E)*X*U,_[b]=.004+t()*.009,G[b]=t()}Mt.setAttribute("position",new nt(H,3)),Mt.setAttribute("aSize",new nt(_,1)),Mt.setAttribute("aRand",new nt(G,1));const q=new it({uniforms:{uTime:{value:0},uViewportHeight:{value:900}},vertexShader:Sf,fragmentShader:zf,transparent:!0,depthWrite:!1,blending:Dt}),D=new be(Mt,q);D.frustumCulled=!1,D.onBeforeRender=Mn(q),n.add(D);const tt=qe(3137728,.34,.16);tt.position.set(0,.02,-.1),n.add(tt);const V=qe(14221300,.18,.2);V.position.set(0,.02,-.12),n.add(V);const Z=e?26:14,st=new Nt,vt=new Float32Array(Z*3),ft=new Float32Array(Z),T=new Float32Array(Z);for(let b=0;b<Z;b++){const N=t()*2-1,E=t()*Math.PI*2,U=.14+t()*.16,X=Math.sqrt(1-N*N);vt[b*3]=Math.cos(E)*X*U,vt[b*3+1]=N*U,vt[b*3+2]=.12+t()*.14,ft[b]=.02+t()*.02,T[b]=t()}st.setAttribute("position",new nt(vt,3)),st.setAttribute("aSize",new nt(ft,1)),st.setAttribute("aRand",new nt(T,1));const K=new it({uniforms:{uViewportHeight:{value:900}},vertexShader:`
      attribute float aSize;
      attribute float aRand;
      uniform float uViewportHeight;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(aSize * uViewportHeight * projectionMatrix[1][1] * 0.5 / max(0.05, -mv.z), 1.0, 90.0);
        vColor = mix(vec3(0.35, 0.85, 1.0), vec3(1.0, 0.45, 0.45), step(0.5, aRand));
        vAlpha = 0.10 + 0.10 * aRand;
      }
    `,fragmentShader:`
      precision highp float;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c) * 2.0;
        float a = exp(-d * d * 2.6) * vAlpha;
        gl_FragColor = vec4(vColor * a, a);
      }
    `,transparent:!0,depthWrite:!1,blending:Dt}),ot=new be(st,K);return ot.frustumCulled=!1,ot.onBeforeRender=Mn(K),n.add(ot),la(n,b=>{a.material.uniforms.uTime.value=b,l.uniforms.uTime.value=b,C.uniforms.uTime.value=b,gt.uniforms.uTime.value=b,q.uniforms.uTime.value=b,s.rotation.y=b*.22,s.rotation.x=.1+Math.sin(b*.23)*.06,s.rotation.z=.22+Math.cos(b*.19)*.05})}const Cr=`
varying vec3 vN;
varying vec3 vW;
varying vec3 vL;
void main() {
  vL = position;
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vW = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,vi=`
varying vec3 vN;
varying vec3 vW;
varying vec3 vL;
void main() {
  #ifdef USE_INSTANCING
    mat4 im = instanceMatrix;
  #else
    mat4 im = mat4(1.0);
  #endif
  vL = position;
  vN = normalize(mat3(modelMatrix) * mat3(im) * normal);
  vec4 wp = modelMatrix * im * vec4(position, 1.0);
  vW = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Ja=`
${Ke}
uniform vec3 uLightDir;
uniform float uTime;
vec3 studio(vec3 d) {
  float up = d.y * 0.5 + 0.5;
  vec3 c = mix(vec3(0.012, 0.008, 0.005), vec3(0.28, 0.19, 0.10), up);
  c += vec3(1.0, 0.86, 0.62) * pow(max(dot(d, normalize(vec3(-0.5, 0.7, 0.5))), 0.0), 9.0) * 2.2;
  c += vec3(1.0, 0.92, 0.78) * pow(max(dot(d, normalize(vec3(0.6, 0.4, -0.7))), 0.0), 18.0) * 1.6;
  c += vec3(0.50, 0.70, 1.00) * pow(max(dot(d, normalize(vec3(0.7, -0.3, 0.5))), 0.0), 36.0) * 1.1;
  c += vec3(1.0, 0.50, 0.20) * exp(-abs(d.y) * 5.0) * 0.16;
  c += vec3(1.0, 0.92, 0.78) * pow(max(dot(d, normalize(vec3(0.0, 0.0, -1.0))), 0.0), 4.0) * 0.9;
  c += vec3(0.35, 0.45, 0.65) * pow(max(dot(d, normalize(vec3(0.2, -0.9, -0.3))), 0.0), 6.0) * 0.5;
  return c;
}
`,Tf=`
precision highp float;
${Ja}
uniform vec3 uColor;
varying vec3 vN;
varying vec3 vW;
varying vec3 vL;
void main() {
  vec3 N = normalize(vN);
  vec3 V = normalize(cameraPosition - vW);
  float ang = atan(vL.y, vL.x);
  float rad = length(vL.xy);
  // a very slight dome so the highlight sweeps across the face
  N = normalize(N + vec3(vL.x, vL.y, 0.0) * 0.55 * smoothstep(0.75, 1.0, N.z));
  vec3 L = uLightDir;
  float ndl = max(dot(N, L), 0.0);
  vec3 H = normalize(L + V);
  float spec = pow(max(dot(N, H), 0.0), 110.0);
  float brush = noise2(vec2(ang * 80.0, rad * 300.0)) * 0.5 + 0.5;
  brush = mix(0.70, 1.0, brush);
  float b1 = noise2(vec2(ang * 80.0 + 0.06, rad * 300.0));
  float b2 = noise2(vec2(ang * 80.0 - 0.06, rad * 300.0));
  N = normalize(N + vec3(b1 - b2, 0.0, 0.0) * 0.6);
  float band = exp(-pow((vW.x + vW.y * 0.6) * 5.0 - sin(uTime * 0.4) * 1.4, 2.0) * 2.0);
  float ao = smoothstep(0.0, 0.20, rad) * 0.45 + 0.55;
  float rimLight = pow(max(dot(N, normalize(vec3(0.6, -0.5, 0.6))), 0.0), 3.0) * 0.35;
  vec3 base = uColor * (0.18 + 0.75 * ndl) * brush * ao;
  base += uColor * band * 0.45;
  base += uColor * rimLight;
  vec3 R = reflect(-V, N);
  vec3 env = studio(R);
  float sheen = pow(max(dot(N, H), 0.0), 10.0) * 0.25;
  vec3 col = base + env * (0.25 + 0.70 * spec) + vec3(1.0, 0.93, 0.78) * (spec * 4.0 + sheen);
  float fres = pow(max(1.0 - max(dot(N, V), 0.0), 0.0), 3.0);
  col += uColor * fres * 0.55;
  float bevel = smoothstep(0.15, 0.55, abs(N.z)) * (1.0 - smoothstep(0.80, 0.97, abs(N.z)));
  col += vec3(1.0, 0.95, 0.85) * bevel * (0.25 + 0.9 * spec);
  col *= mix(0.62, 1.0, smoothstep(-0.06, 0.09, vW.z));
  gl_FragColor = vec4(col, 1.0);
}
`,Pf=`
precision highp float;
${Ja}
uniform vec3 uColor;
varying vec3 vN;
varying vec3 vW;
varying vec3 vL;
void main() {
  vec3 N = normalize(vN);
  vec3 V = normalize(cameraPosition - vW);
  float ndl = max(dot(N, uLightDir), 0.0);
  float ang = atan(vL.y, vL.x);
  float rad = length(vL.xy);
  float rings = sin(rad * 460.0) * 0.5 + 0.5;
  float radial = sin(ang * 150.0) * 0.5 + 0.5;
  float guilloche = rings * 0.55 + radial * 0.45;
  vec2 pg = vL.xy * 26.0;
  vec2 pf = fract(pg) - 0.5;
  float pd = length(pf);
  float perlage = smoothstep(0.5, 0.42, pd) * smoothstep(0.28, 0.40, pd);
  float brush = noise2(vec2(ang * 90.0, rad * 340.0));
  vec3 base = uColor * (0.28 + 0.65 * ndl) * (0.80 + 0.20 * brush);
  base *= 0.86 + 0.14 * guilloche;
  base *= 0.92 + 0.08 * perlage;
  float edge = smoothstep(0.24, 0.27, rad);
  base += uColor * edge * 0.7;
  vec3 H = normalize(uLightDir + V);
  float spec = pow(max(dot(N, H), 0.0), 70.0);
  base += vec3(1.0, 0.85, 0.6) * spec * 0.6;
  gl_FragColor = vec4(base, 1.0);
}
`,Af=`
precision highp float;
${Ke}
uniform vec3 uLightDir;
varying vec3 vN;
varying vec3 vW;
varying vec3 vL;
void main() {
  vec3 N = normalize(vN);
  vec3 V = normalize(cameraPosition - vW);
  float fres = pow(max(1.0 - max(dot(N, V), 0.0), 0.0), 2.0);
  vec3 H = normalize(uLightDir + V);
  float spec = pow(max(dot(N, H), 0.0), 160.0);
  vec3 col = vec3(0.20, 0.006, 0.022);
  col += vec3(0.90, 0.05, 0.12) * fres * 1.0;
  col += vec3(1.0, 0.40, 0.40) * spec * 2.4;
  col += vec3(0.35, 0.01, 0.03) * 0.5;
  gl_FragColor = vec4(col, 1.0);
}
`,Nf=`
precision highp float;
${Ja}
uniform vec3 uColor;
varying vec3 vN;
varying vec3 vW;
varying vec3 vL;
void main() {
  vec3 N = normalize(vN);
  vec3 V = normalize(cameraPosition - vW);
  float ndl = max(dot(N, uLightDir), 0.0);
  vec3 H = normalize(uLightDir + V);
  float spec = pow(max(dot(N, H), 0.0), 140.0);
  vec3 col = uColor * (0.16 + 0.6 * ndl);
  col += vec3(0.6, 0.75, 1.0) * spec * 2.0;
  float fres = pow(max(1.0 - max(dot(N, V), 0.0), 0.0), 3.0);
  col += uColor * fres * 0.5;
  float top = smoothstep(0.45, 0.5, vL.z);
  float slot = smoothstep(0.07, 0.035, abs(vL.x)) * top;
  col = mix(col, vec3(0.01, 0.015, 0.04), slot * 0.85);
  gl_FragColor = vec4(col, 1.0);
}
`,Lf=`
uniform float uWind;
varying vec3 vN;
varying vec3 vW;
varying vec3 vL;
void main() {
  vec3 p = position;
  float r = length(p.xy);
  float a = uWind * (1.0 - smoothstep(0.0, 0.075, r));
  float c = cos(a), s = sin(a);
  p.xy = mat2(c, -s, s, c) * p.xy;
  vL = p;
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vW = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Rf=`
precision highp float;
${Ja}
uniform vec3 uColor;
varying vec3 vN;
varying vec3 vW;
varying vec3 vL;
void main() {
  vec3 N = normalize(vN);
  vec3 V = normalize(cameraPosition - vW);
  float ndl = max(dot(N, uLightDir), 0.0);
  vec3 H = normalize(uLightDir + V);
  float spec = pow(max(dot(N, H), 0.0), 90.0);
  vec3 col = uColor * (0.18 + 0.65 * ndl);
  col += vec3(0.7, 0.8, 1.0) * spec * 1.8;
  float fres = pow(max(1.0 - max(dot(N, V), 0.0), 0.0), 2.0);
  col += uColor * fres * 0.6;
  gl_FragColor = vec4(col, 1.0);
}
`,_f=`
precision highp float;
${Ke}
uniform float uTime;
varying vec3 vLocal;
varying vec3 vDir;
varying vec3 vCamLocal;
varying vec3 vWorld;
void main() {
  vec3 d = normalize(vLocal);
  vec3 col = mix(vec3(0.016, 0.006, 0.003), vec3(0.11, 0.045, 0.014), smoothstep(-0.9, 0.9, d.y));
  float glow = exp(-length(d - normalize(vec3(0.0, 0.05, -1.0))) * 2.0);
  col += vec3(0.95, 0.42, 0.10) * glow * 1.7;
  float glow2 = exp(-length(d - normalize(vec3(-0.55, 0.5, -0.6))) * 3.5);
  col += vec3(0.35, 0.14, 0.03) * glow2 * 0.5;
  float dust = smoothstep(0.93, 1.0, noise2(d.xz * 46.0 + vec2(uTime * 0.01, 0.0)));
  col += vec3(1.0, 0.7, 0.3) * dust * 0.4;
  float vig = smoothstep(1.1, 0.15, length(d.xy));
  col *= 0.55 + 0.45 * vig;
  col += (hash21(gl_FragCoord.xy) - 0.5) * 0.004;
  gl_FragColor = vec4(col, 1.0);
}
`;function Ef(o,e,t,n=!0){const a=Math.max(.004,e*.085),s=e-a*.5,r=e+a*.5,i=new l0,c=Math.PI*2/o;let l=!0;for(let m=0;m<o;m++){const v=m*c-c*.5,g=[[s,v],[s,v+c*.16],[r*.96,v+c*.34],[r,v+c*.5],[r*.96,v+c*.66],[s,v+c*.84],[s,v+c]];for(const[x,S]of g){const z=Math.cos(S)*x,M=Math.sin(S)*x;l?(i.moveTo(z,M),l=!1):i.lineTo(z,M)}}i.closePath();const u=o>=18?5:o>=11?4:3,d=e*.2,h=e*.72;for(let m=0;m<u;m++){const v=m/u*Math.PI*2+.03,g=(m+1)/u*Math.PI*2-.03,x=new oi;x.absarc(0,0,h,v,g,!1),x.absarc(0,0,d,g,v,!0),x.closePath(),i.holes.push(x)}const p=new oi;p.absarc(0,0,d*.3,0,Math.PI*2,!0),i.holes.push(p);const f=new Zs(i,{depth:t,bevelEnabled:n,bevelThickness:t*.85,bevelSize:t*.85,bevelSegments:n?3:1,curveSegments:n?8:4});return f.translate(0,0,-t/2),f.computeVertexNormals(),f}function kf(o,e,t,n,a){const s=[],r=[],i=[];for(let l=0;l<=a;l++){const u=l/a,d=u*o*Math.PI*2,h=e+(t-e)*u,p=Math.cos(d)*h,f=Math.sin(d)*h,m=t-e,v=-Math.sin(d)*h+Math.cos(d)*m/(o*Math.PI*2),g=Math.cos(d)*h+Math.sin(d)*m/(o*Math.PI*2),x=Math.hypot(v,g)||1,S=-g/x,z=v/x,M=n*(.5+.5*u);if(s.push(p+S*M,f+z*M,0,p-S*M,f-z*M,0),i.push(u,0,u,1),l<a){const y=l*2;r.push(y,y+1,y+2,y+1,y+3,y+2)}}const c=new Nt;return c.setAttribute("position",new Et(s,3)),c.setAttribute("uv",new Et(i,2)),c.setIndex(r),c.computeVertexNormals(),c}const $e=[{r:.11,teeth:48,parent:-1,angle:0,z:-.03,metal:0},{r:.075,teeth:34,parent:0,angle:.35,z:-.03,metal:1},{r:.055,teeth:24,parent:1,angle:-.5,z:-.03,metal:0},{r:.04,teeth:18,parent:2,angle:.6,z:.03,metal:2},{r:.06,teeth:28,parent:0,angle:1.9,z:-.03,metal:1},{r:.045,teeth:20,parent:4,angle:-.7,z:.03,metal:0},{r:.07,teeth:32,parent:1,angle:1.2,z:.03,metal:0},{r:.04,teeth:18,parent:6,angle:.5,z:.07,metal:1},{r:.03,teeth:14,parent:7,angle:-1,z:.07,metal:2},{r:.05,teeth:24,parent:4,angle:2.6,z:.07,metal:0},{r:.028,teeth:12,parent:9,angle:-.4,z:.07,metal:1},{r:.035,teeth:16,parent:6,angle:1.6,z:.07,metal:2},{r:.03,teeth:14,parent:4,angle:1.3,z:.07,metal:2},{r:.022,teeth:12,parent:12,angle:2.3,z:.07,metal:1},{r:.026,teeth:14,parent:9,angle:1.6,z:.07,metal:2},{r:.02,teeth:12,parent:14,angle:2.6,z:.07,metal:1},{r:.03,teeth:16,parent:6,angle:2.2,z:.02,metal:0},{r:.022,teeth:12,parent:16,angle:3.2,z:.02,metal:2}];function Df(){const o=[];for(let a=0;a<$e.length;a++){const s=$e[a];if(s.parent<0)o.push(new ve(-.13,-.1));else{const r=o[s.parent],i=$e[s.parent].r+s.r;o.push(new ve(r.x+Math.cos(s.angle)*i,r.y+Math.sin(s.angle)*i))}}const e=new ve;for(const a of o)e.add(a);e.multiplyScalar(1/o.length);for(const a of o)a.sub(e).multiplyScalar(1.14).add(new ve(0,.035));const t=[],n=[];for(let a=0;a<$e.length;a++){const s=$e[a];if(s.parent<0)t.push(0),n.push(.5);else{const r=o[s.parent],i=o[a],c=Math.atan2(r.y-i.y,r.x-i.x),l=$e[s.parent].teeth,u=s.teeth,d=t[s.parent],h=c-(Math.PI-l*(c+Math.PI-d))/u;t.push(h),n.push(-n[s.parent]*l/u)}}return{positions:o,phases:t,speeds:n}}function If(o){const e=o.quality==="high",t=ao(o.seed*71+13),n=new Ct;n.rotation.set(.34,-.24,.08);const a=ca({quality:o.quality,fragment:_f,uniforms:{uTime:{value:0}}});n.add(a);const s=new w(-.5,.7,.55).normalize(),i=[15253616,14260832,11581632].map(V=>new it({uniforms:{uColor:{value:new I(V)},uLightDir:{value:s},uTime:{value:0}},vertexShader:Cr,fragmentShader:Tf,side:Lt})),c=new it({uniforms:{uColor:{value:new I(13674592)},uLightDir:{value:s},uTime:{value:0}},vertexShader:Cr,fragmentShader:Pf,side:Lt}),l=new it({uniforms:{uLightDir:{value:s}},vertexShader:vi,fragmentShader:Af,side:Lt}),u=new it({uniforms:{uColor:{value:new I(2767498)},uLightDir:{value:s},uTime:{value:0}},vertexShader:vi,fragmentShader:Nf,side:Lt}),d=new it({uniforms:{uColor:{value:new I(4877024)},uLightDir:{value:s},uTime:{value:0},uWind:{value:0}},vertexShader:Lf,fragmentShader:Rf,side:Lt}),h=new Kt(.27,.27,.02,e?96:48);h.rotateX(Math.PI/2);const p=new $(h,c);p.position.z=-.15,n.add(p);const f=new $(new Cn(.395,.012,8,e?96:48),i[0]);f.position.z=-.04,n.add(f);const{positions:m,phases:v,speeds:g}=Df(),x=[];for(let V=0;V<$e.length;V++){const Z=$e[V],st=.014+Z.r*.05,vt=Ef(Z.teeth,Z.r,st,e),ft=new $(vt,i[Z.metal]);ft.position.set(m[V].x,m[V].y,Z.z),ft.rotation.z=v[V],n.add(ft),x.push(ft)}const S=new Vs(1,0),z=new Ut(S,l,$e.length);z.frustumCulled=!1;const M=new se,y=new Ft,P=new w;for(let V=0;V<$e.length;V++){const Z=$e[V];P.setScalar(.008+Z.r*.022),y.setFromEuler(new _e(t()*3,t()*3,t()*3)),M.compose(new w(m[V].x,m[V].y,Z.z+.014),y,P),z.setMatrixAt(V,M)}z.instanceMatrix.needsUpdate=!0,n.add(z);const C=new Kt(.009,.009,.007,12);C.rotateX(Math.PI/2);const A=new Ut(C,u,10);A.frustumCulled=!1;for(let V=0;V<10;V++){const Z=V/10*Math.PI*2+.3,st=.355+t()*.02;y.setFromEuler(new _e(0,0,Z)),M.compose(new w(Math.cos(Z)*st,Math.sin(Z)*st,-.13),y,new w(1,1,1)),A.setMatrixAt(V,M)}A.instanceMatrix.needsUpdate=!0,n.add(A);const L=`
precision highp float;
${Ja}
uniform vec3 uColor;
varying vec3 vN;
varying vec3 vW;
varying vec3 vL;
void main() {
  vec3 N = normalize(vN);
  vec3 V = normalize(cameraPosition - vW);
  float ndl = max(dot(N, uLightDir), 0.0);
  float stripe = sin((vL.x * 0.75 + vL.y * 0.66) * 95.0) * 0.5 + 0.5;
  stripe = smoothstep(0.25, 0.75, stripe);
  vec3 base = uColor * (0.20 + 0.62 * ndl) * (0.82 + 0.18 * stripe);
  vec3 H = normalize(uLightDir + V);
  float spec = pow(max(dot(N, H), 0.0), 80.0);
  base += vec3(1.0, 0.9, 0.7) * spec * 0.8;
  float fres = pow(max(1.0 - max(dot(N, V), 0.0), 0.0), 3.0);
  base += uColor * fres * 0.4;
  gl_FragColor = vec4(base, 1.0);
}
`,F=new it({uniforms:{uColor:{value:new I(14727264)},uLightDir:{value:s},uTime:{value:0}},vertexShader:Cr,fragmentShader:L,side:Lt}),R=new l0;R.moveTo(-.335,-.015),R.bezierCurveTo(-.335,-.085,-.285,-.145,-.205,-.14),R.bezierCurveTo(-.155,-.137,-.145,-.105,-.18,-.088),R.bezierCurveTo(-.235,-.055,-.305,.03,-.335,-.015),new Zs(R,{depth:.01,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:2,curveSegments:14}).dispose();const W=new it({uniforms:{},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        #ifdef USE_INSTANCING
          mat4 im = instanceMatrix;
        #else
          mat4 im = mat4(1.0);
        #endif
        gl_Position = projectionMatrix * viewMatrix * modelMatrix * im * vec4(position, 1.0);
      }
    `,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      void main() {
        float d = length(vUv - 0.5) * 2.0;
        float a = smoothstep(1.0, 0.10, d) * 0.50;
        gl_FragColor = vec4(0.0, 0.0, 0.0, a);
      }
    `,transparent:!0,depthWrite:!1,side:Lt}),O=new Ue(1,24),ct=new Ut(O,W,$e.length);ct.frustumCulled=!1;for(let V=0;V<$e.length;V++){const Z=$e[V];M.compose(new w(m[V].x+.016,m[V].y-.016,-.132),new Ft,new w(Z.r*1.35,Z.r*1.35,1)),ct.setMatrixAt(V,M)}ct.instanceMatrix.needsUpdate=!0,n.add(ct);const j=new Ct;j.position.set(.14,.28,.1),n.add(j);const rt=new $(new Cn(.098,.006,8,e?72:36),i[0]);j.add(rt);for(let V=0;V<3;V++){const Z=new $(new Gt(.005,.094,.005),i[0]);Z.position.y=.047;const st=new Ct;st.rotation.z=V/3*Math.PI*2,st.add(Z),j.add(st)}const mt=new Kt(.013,.013,.014,16);mt.rotateX(Math.PI/2);const Pt=new $(mt,i[1]);j.add(Pt);const yt=new $(kf(5,.022,.086,.0022,e?300:160),d);yt.position.z=.004,j.add(yt);const zt=new $(new Vs(.01,0),l);zt.position.z=.014,j.add(zt);const ut=new l0;ut.moveTo(.175,.43),ut.lineTo(.195,.43),ut.bezierCurveTo(.2,.37,.19,.31,.17,.29),ut.lineTo(.15,.29),ut.bezierCurveTo(.16,.31,.165,.37,.16,.43),ut.closePath();const gt=new Zs(ut,{depth:.008,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:2,curveSegments:12}),J=new $(gt,F);J.position.z=.14,J.visible=!1,n.add(J);const pt=new $(new Vs(.009,0),l);pt.position.set(.16,.285,.152),pt.visible=!1,n.add(pt);const Mt=e?160:80,H=new Float32Array(Mt*3),_=new Float32Array(Mt),G=new Float32Array(Mt);for(let V=0;V<Mt;V++){const Z=t()*2-1,st=t()*Math.PI*2,vt=Math.cbrt(t())*.4,ft=Math.sqrt(1-Z*Z);H[V*3]=Math.cos(st)*ft*vt,H[V*3+1]=Z*vt,H[V*3+2]=Math.sin(st)*ft*vt,_[V]=.003+t()*.006,G[V]=t()}const q=new Nt;q.setAttribute("position",new nt(H,3)),q.setAttribute("aSize",new nt(_,1)),q.setAttribute("aRand",new nt(G,1));const D=new it({uniforms:{uTime:{value:0},uViewportHeight:{value:900}},vertexShader:`
      attribute float aSize;
      attribute float aRand;
      uniform float uTime;
      uniform float uViewportHeight;
      varying float vAlpha;
      void main() {
        vec3 p = position;
        p.y += sin(uTime * 0.15 + aRand * 6.28) * 0.03;
        p.x += cos(uTime * 0.1 + aRand * 4.0) * 0.02;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(aSize * uViewportHeight * projectionMatrix[1][1] * 0.5 / max(0.05, -mv.z), 1.0, 14.0);
        vAlpha = 0.15 + 0.25 * aRand;
      }
    `,fragmentShader:`
      precision highp float;
      varying float vAlpha;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c) * 2.0;
        float a = exp(-d * d * 4.0) * vAlpha;
        gl_FragColor = vec4(vec3(1.0, 0.75, 0.4) * a, a);
      }
    `,transparent:!0,depthWrite:!1,blending:Dt}),tt=new be(q,D);return tt.frustumCulled=!1,tt.onBeforeRender=Mn(D),n.add(tt),la(n,V=>{a.material.uniforms.uTime.value=V;for(const st of i)st.uniforms.uTime.value=V;c.uniforms.uTime.value=V,F.uniforms.uTime.value=V,u.uniforms.uTime.value=V,d.uniforms.uTime.value=V,D.uniforms.uTime.value=V;for(let st=0;st<x.length;st++)x[st].rotation.z=v[st]+V*g[st];const Z=Math.sin(V*Math.PI*2*1.4);j.rotation.z=Z*2,d.uniforms.uWind.value=Z*.55})}const mi=`
varying vec3 vN;
varying vec3 vW;
varying vec3 vL;
varying vec2 vUv;
void main() {
  vUv = uv;
  vL = position;
  #ifdef USE_INSTANCING
    mat4 im = instanceMatrix;
  #else
    mat4 im = mat4(1.0);
  #endif
  vN = normalize(mat3(modelMatrix) * mat3(im) * normal);
  vec4 wp = modelMatrix * im * vec4(position, 1.0);
  vW = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Ff=`
precision highp float;
${Ke}
uniform float uTime;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uLightDir;
varying vec3 vN;
varying vec3 vW;
varying vec3 vL;
varying vec2 vUv;
void main() {
  vec3 N = normalize(vN);
  vec3 V = normalize(cameraPosition - vW);
  vec3 L = uLightDir;
  float u = vUv.x;
  float v = vUv.y;

  // a rich two-colour gradient along the ribbon
  float t = smoothstep(0.0, 1.0, u + 0.06 * sin(u * 9.0 + uTime * 0.1));
  vec3 base = mix(uColorA, uColorB, t);
  // a brighter core along the middle of the ribbon
  float core = exp(-pow((v - 0.5) * 3.4, 2.0));
  base = mix(base, vec3(1.0, 0.97, 0.92), core * 0.08);

  // fine white filaments wrapped around the ribbon
  float l1 = smoothstep(0.94, 1.0, sin(v * 6.2831853 * 2.0 + u * 30.0));
  float l2 = smoothstep(0.965, 1.0, sin(v * 6.2831853 * 5.0 - u * 19.0 + 1.3));
  float lines = l1 * 0.5 + l2 * 0.3;

  // soft lengthwise streaks
  float streak = noise2(vec2(v * 7.0, u * 70.0)) * 0.5 + 0.5;
  base *= 0.88 + 0.12 * streak;

  float edge = pow(abs(v - 0.5) * 2.0, 2.0);
  base *= 0.85 + 0.15 * (1.0 - edge);
  float ndl = max(dot(N, L), 0.0);
  float back = pow(max(dot(-N, L), 0.0), 2.0);
  float fres = pow(max(1.0 - max(dot(N, V), 0.0), 0.0), 2.0);
  vec3 H = normalize(L + V);
  float spec = pow(max(dot(N, H), 0.0), 240.0);

  vec3 col = base * (0.34 + 0.58 * ndl);
  col += base * back * 0.9;
  col += base * fres * 1.3;
  col += base * core * 0.12;
  col += vec3(1.0, 0.98, 0.94) * lines * (0.5 + 0.5 * fres);
  col += vec3(1.0) * spec * 3.2;
  col += vec3(1.0, 0.97, 0.92) * pow(fres, 3.0) * 0.25;
  float alpha = 0.62 + 0.30 * fres + lines * 0.08;
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
}
`,Wf=`
precision highp float;
${Ke}
uniform float uTime;
varying vec3 vLocal;
varying vec3 vDir;
varying vec3 vCamLocal;
varying vec3 vWorld;
void main() {
  vec3 d = normalize(vLocal);
  float h = d.y;
  vec3 col = mix(vec3(0.030, 0.040, 0.060), vec3(0.18, 0.22, 0.28), smoothstep(-0.9, 0.9, h));
  // warm light from above
  vec3 L = normalize(vec3(-0.3, 0.9, 0.25));
  col += vec3(1.0, 0.88, 0.68) * pow(max(dot(d, L), 0.0), 3.0) * 0.25;
  // cool depth below
  col += vec3(0.10, 0.20, 0.28) * smoothstep(0.0, -0.9, h) * 0.4;
  // caustic shimmer
  float ca = fbm2(d.xz * 7.0 + vec2(uTime * 0.02, uTime * 0.013));
  float cb = fbm2(d.xy * 9.0 - vec2(uTime * 0.017, 0.0));
  col += vec3(0.25, 0.32, 0.34) * smoothstep(0.55, 0.95, ca) * 0.22;
  col += vec3(0.18, 0.26, 0.30) * smoothstep(0.6, 0.95, cb) * 0.16;
  // a bright window behind the ribbons
  float g = exp(-length(d - normalize(vec3(0.05, 0.1, -1.0))) * 2.6);
  col += vec3(1.0, 0.96, 0.88) * g * 0.15;
  // vignette
  float vig = smoothstep(1.15, 0.1, length(d.xy));
  col *= 0.50 + 0.50 * vig;
  col += (hash21(gl_FragCoord.xy) - 0.5) * 0.004;
  gl_FragColor = vec4(col, 1.0);
}
`,Gf=`
precision highp float;
uniform vec3 uLightDir;
varying vec3 vN;
varying vec3 vW;
varying vec3 vL;
varying vec2 vUv;
void main() {
  vec3 N = normalize(vN);
  vec3 V = normalize(cameraPosition - vW);
  float fres = pow(max(1.0 - abs(dot(N, V)), 0.0), 2.0);
  vec3 H = normalize(uLightDir + V);
  float spec = pow(max(dot(N, H), 0.0), 160.0);
  vec3 col = mix(vec3(0.55, 0.70, 0.78), vec3(1.0), fres);
  col += vec3(1.0) * spec * 2.0;
  gl_FragColor = vec4(col, 0.18 + fres * 0.6 + spec * 0.5);
}
`;function Vf(o,e,t,n,a,s,r,i,c){const l=[],u=[],d=[],h=new w,p=new w,f=new w,m=new w,v=new w,g=new w,x=new w,S=new w,z=new w,M=(P,C)=>{const A=o+P*e*Math.PI*2,L=t*Math.pow(Math.sin(Math.PI*P),.7);return C.set(Math.cos(A)*L,-n/2+P*n,Math.sin(A)*L)};for(let P=0;P<=i;P++){const C=P/i;M(C,h),M(Math.min(1,C+.002),p),f.copy(p).sub(h).normalize();const A=o+C*e*Math.PI*2;m.set(Math.cos(A),0,Math.sin(A)),v.crossVectors(f,m).normalize(),g.crossVectors(v,f).normalize();const L=r*C;x.copy(g).multiplyScalar(Math.cos(L)).addScaledVector(v,Math.sin(L)).normalize(),S.crossVectors(f,x).normalize();const F=a*(.22+.78*Math.sin(Math.PI*C)),R=s*(.5+.5*Math.sin(Math.PI*C));for(let k=0;k<=c;k++){const W=k/c*Math.PI*2;z.copy(x).multiplyScalar(Math.cos(W)*F).addScaledVector(S,Math.sin(W)*R),l.push(h.x+z.x,h.y+z.y,h.z+z.z),u.push(C,k/c)}}for(let P=0;P<i;P++)for(let C=0;C<c;C++){const A=P*(c+1)+C,L=A+c+1;d.push(A,L,A+1,L,L+1,A+1)}const y=new Nt;return y.setAttribute("position",new Et(l,3)),y.setAttribute("uv",new Et(u,2)),y.setIndex(d),y.computeVertexNormals(),y}function Uf(o){const e=o.quality==="high",t=ao(o.seed*91+23),n=new Ct,a=ca({quality:o.quality,fragment:Wf,uniforms:{uTime:{value:0}}});n.add(a);const s=new w(-.35,.8,.5).normalize(),r=[],i=5,c=[[15223402,16757575],[16757575,16771248],[3131568,4885759],[8019199,15228104],[4885759,6086888]];for(let v=0;v<i;v++){const g=new it({uniforms:{uTime:{value:0},uColorA:{value:new I(c[v][0])},uColorB:{value:new I(c[v][1])},uLightDir:{value:s}},vertexShader:mi,fragmentShader:Ff,transparent:!0,depthWrite:!0,side:Lt}),x=Vf(v/i*Math.PI*2,.95+v*.04,.205,.92,.046,.018,2.1,e?150:80,e?10:6),S=new $(x,g);S.renderOrder=2+v,n.add(S),r.push(g)}const l=new it({uniforms:{uLightDir:{value:s}},vertexShader:mi,fragmentShader:Gf,transparent:!0,depthWrite:!1,side:Lt}),u=new kt(1,e?12:8,e?10:6),d=new Ut(u,l,e?16:9);d.frustumCulled=!1;const h=new se,p=new Ft,f=new w;for(let v=0;v<d.count;v++){const g=t()*2-1,x=t()*Math.PI*2,S=Math.cbrt(t())*.4,z=Math.sqrt(1-g*g),M=.004+t()*.01;f.setScalar(M),h.compose(new w(Math.cos(x)*z*S,g*S,Math.sin(x)*z*S),p,f),d.setMatrixAt(v,h)}d.instanceMatrix.needsUpdate=!0,n.add(d);const m=new Ao(new Po({map:sn(),color:16774368,transparent:!0,opacity:.22,depthWrite:!1,blending:Dt}));return m.scale.set(.5,.5,1),m.position.z=-.08,n.add(m),la(n,v=>{a.material.uniforms.uTime.value=v;for(const g of r)g.uniforms.uTime.value=v;n.rotation.y=v*.12,n.rotation.x=Math.sin(v*.21)*.05})}const Of=.47*.47,wn={value:new w},ts=`if (dot(vClipWorld - uCenter, vClipWorld - uCenter) > ${Of.toFixed(6)}) discard;`;function gi(o){return o.onBeforeCompile=e=>{e.uniforms.uCenter=wn,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vClipWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
vClipWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uCenter;
varying vec3 vClipWorld;`).replace("void main() {",`void main() {
${ts}`)},o.customProgramCacheKey=()=>"aurora-clip",o}function wi(o){return o.onBeforeCompile=e=>{e.uniforms.uCenter=wn,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vClipWorld;`).replace("gl_Position = projectionMatrix * mvPosition;",`vClipWorld = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
	gl_Position = projectionMatrix * mvPosition;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uCenter;
varying vec3 vClipWorld;`).replace("void main() {",`void main() {
${ts}`)},o.customProgramCacheKey=()=>"aurora-clip-sprite",o}const Bf=`
varying vec3 vDir;
varying vec3 vClipWorld;
void main() {
  vDir = normalize(position);
  vClipWorld = (modelMatrix * vec4(position, 1.0)).xyz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Hf=`
precision highp float;
uniform float uTime;
uniform vec3 uGreen;
uniform vec3 uTurquoise;
uniform vec3 uViolet;
uniform float uPhase;
uniform float uBottom;
uniform float uGain;
uniform vec3 uCenter;
varying vec3 vDir;
varying vec3 vClipWorld;
void main() {
  ${ts}
  vec3 d = normalize(vDir);
  float az = atan(d.z, d.x) / 6.2831853 + 0.5;
  float y = d.y;
  float t = uTime * 0.055 + uPhase;
  // the curtain's lower edge is a slow, folding wave
  float w1 = sin(az * 44.0 + t * 1.3) * 0.5 + 0.5;
  float w2 = sin(az * 119.0 - t * 0.9 + 1.7) * 0.5 + 0.5;
  float w3 = sin(az * 257.0 + t * 0.6 + 3.1) * 0.5 + 0.5;
  float bottom = uBottom + w1 * 0.10 + w2 * 0.05 + w3 * 0.02;
  float h = y - bottom;
  if (h < 0.0) discard;

  // a soft curtain glow plus fine vertical rays that fold and drift
  float fold = sin(az * 23.0 + t * 0.8) * 0.5 + 0.5;
  fold *= sin(az * 9.0 - t * 0.5 + uPhase) * 0.5 + 0.5;
  float ray = sin(az * 340.0 + sin(az * 60.0 + t * 1.5) * 7.0 + t * 2.0);
  ray = pow(0.5 + 0.5 * ray, 4.0);
  float ray2 = sin(az * 620.0 - t * 1.2 + uPhase) * 0.5 + 0.5;
  float rays = ray * (0.15 + 0.85 * fold) * (0.55 + 0.45 * ray2);
  float glow = exp(-h * 2.4) * (0.30 + 0.70 * fold);
  float intensity = (glow * 0.70 + rays * 0.90) * uGain;

  // the colour: green at the bottom, turquoise, violet at the top
  vec3 col = mix(uGreen, uTurquoise, smoothstep(0.0, 0.32, h));
  col = mix(col, uViolet, smoothstep(0.28, 0.80, h));
  float fade = smoothstep(0.0, 0.015, h) * (0.35 + 0.65 * exp(-h * 0.8)) * smoothstep(1.0, 0.92, y);
  float alpha = intensity * fade;
  vec3 outCol = col * (0.5 + 1.4 * intensity) * fade;
  outCol += uGreen * smoothstep(0.0, 0.03, h) * exp(-h * 7.0) * 0.8 * uGain;
  gl_FragColor = vec4(outCol, alpha);
}
`,$f=`
varying vec3 vNormalW;
varying vec3 vWorldPos;
varying vec3 vLocalPos;
varying vec3 vClipWorld;
void main() {
  vLocalPos = position;
  vNormalW = normalize(mat3(modelMatrix) * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vClipWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,qf=`
precision highp float;
uniform vec3 uAurora;
uniform float uSnow;
uniform vec3 uCenter;
varying vec3 vNormalW;
varying vec3 vWorldPos;
varying vec3 vLocalPos;
varying vec3 vClipWorld;
void main() {
  ${ts}
  vec3 N = normalize(vNormalW);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float h = vLocalPos.y;
  float snow = smoothstep(uSnow * 0.55, uSnow, h);
  float n = fract(sin(dot(vWorldPos.xz, vec2(12.9898, 78.233))) * 43758.5453);
  vec3 rock = mix(vec3(0.010, 0.014, 0.026), vec3(0.045, 0.055, 0.085), N.y * 0.5 + 0.5);
  rock *= 0.75 + 0.5 * n;
  vec3 snowCol = vec3(0.40, 0.50, 0.66);
  vec3 col = mix(rock, snowCol, snow);
  // the aurora lights the peaks from above
  float top = smoothstep(0.0, 0.09, h);
  col += uAurora * top * (0.20 + 0.80 * max(N.y, 0.0)) * 0.55;
  // a cold rim
  float rim = pow(max(1.0 - max(dot(N, V), 0.0), 0.0), 3.0);
  col += vec3(0.30, 0.42, 0.72) * rim * 0.22;
  gl_FragColor = vec4(col, 1.0);
}
`,Yf=`
varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vClipWorld;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vClipWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,jf=`
precision highp float;
uniform float uTime;
uniform vec3 uGreen;
uniform vec3 uTurquoise;
uniform vec3 uViolet;
uniform vec3 uCenter;
varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vClipWorld;
void main() {
  ${ts}
  vec2 p = vUv;
  // still water: a barely-there ripple
  float wave = sin(p.x * 14.0 + uTime * 0.15) * 0.002 + sin(p.x * 33.0 - uTime * 0.10) * 0.001;
  float y = p.y + wave;
  // the aurora reflected: green near the shore, turquoise, violet above
  float a = exp(-y * 2.2) * (0.60 + 0.40 * sin(p.x * 16.0 + uTime * 0.12));
  vec3 col = mix(uViolet, uTurquoise, smoothstep(0.0, 0.45, y));
  col = mix(col, uGreen, smoothstep(0.45, 0.95, y));
  col *= a * 1.05;
  // the mountains reflected as a dark, wavy silhouette
  float shore = 0.58 + 0.03 * sin(p.x * 10.0) + 0.015 * sin(p.x * 27.0);
  float m = smoothstep(shore, shore + 0.02, y);
  col *= 1.0 - 0.62 * m;
  // the lake itself
  col += vec3(0.006, 0.010, 0.022);
  float glint = pow(max(0.0, sin(p.x * 110.0 + uTime * 0.4)), 40.0) * exp(-y * 1.8) * 0.12;
  col += vec3(0.5, 0.7, 0.8) * glint;
  gl_FragColor = vec4(col, 1.0);
}
`;function Qf(o,e,t,n,a){let s=n>>>0;const r=()=>{s|=0,s=s+1831565813|0;let u=Math.imul(s^s>>>15,1|s);return u=u+Math.imul(u^u>>>7,61|u)^u,((u^u>>>14)>>>0)/4294967296},i=new le(o,e,72,36);i.rotateX(-Math.PI/2);const c=i.attributes.position,l=[];for(let u=0;u<t;u++)l.push({x:(r()-.5)*o*.9,z:-e*.1-r()*e*.75,h:a*(.45+r()*.55),r:o*(.07+r()*.09)});for(let u=0;u<c.count;u++){const d=c.getX(u),h=c.getZ(u);let p=0;for(const f of l){const m=d-f.x,v=h-f.z;p+=f.h*Math.exp(-(m*m+v*v)/(f.r*f.r))}p+=.02*Math.sin(d*34+h*21)*Math.sin(d*19-h*27),p+=.01*Math.sin(d*61-h*43)*Math.sin(d*23+h*57),c.setY(u,p)}return i.computeVertexNormals(),i}function Xf(o){const e=o.quality==="high";let t=o.seed*101+37>>>0;const n=()=>{t|=0,t=t+1831565813|0;let C=Math.imul(t^t>>>15,1|t);return C=C+Math.imul(C^C>>>7,61|C)^C,((C^C>>>14)>>>0)/4294967296},a=new Ct;a.userData.noFit=!0;const s=rr(.488,{top:197644,bottom:395800,glow:670256,glowDir:[0,.08,-1],glowPower:2.5,stars:1.8,starScale:44,nebula:.18,nebulaColor:662074,nebulaColor2:1706538,band:.25,bandColor:1054760});s.userData.noFit=!0,a.add(s);const r=new I(2817968),i=new I(3203280),c=new I(9067775),l=[],u=[{r:.39,phase:0,bottom:0,gain:.7},{r:.34,phase:2.1,bottom:.08,gain:.85},{r:.29,phase:4.2,bottom:.16,gain:1}];for(const C of u){const A=new it({uniforms:{uTime:{value:0},uGreen:{value:r.clone()},uTurquoise:{value:i.clone()},uViolet:{value:c.clone()},uPhase:{value:C.phase},uBottom:{value:C.bottom},uGain:{value:C.gain},uCenter:wn},vertexShader:Bf,fragmentShader:Hf,transparent:!0,depthWrite:!1,side:Ee,blending:Dt}),L=new kt(C.r,e?96:40,e?48:24),F=new $(L,A);F.frustumCulled=!1,a.add(F),l.push(A)}const d=new it({uniforms:{uAurora:{value:new I(2817968)},uSnow:{value:.055},uCenter:wn},vertexShader:$f,fragmentShader:qf}),h=d.clone();h.uniforms.uAurora.value=new I(1739370),h.uniforms.uSnow.value=.045,h.uniforms.uCenter=wn;const p=[{z:-.16,w:1.25,d:.55,h:.085,peaks:9,mat:h},{z:-.04,w:1.05,d:.45,h:.065,peaks:7,mat:d}];for(let C=0;C<p.length;C++){const A=p[C],L=Qf(A.w,A.d,A.peaks,o.seed*300+C*17,A.h),F=new $(L,A.mat);F.position.set(0,-.075,A.z),a.add(F)}const f=new it({uniforms:{uTime:{value:0},uGreen:{value:r.clone()},uTurquoise:{value:i.clone()},uViolet:{value:c.clone()},uCenter:wn},vertexShader:Yf,fragmentShader:jf}),m=Xo(new le(.95,.55),f);m.rotation.x=-Math.PI/2,m.position.set(0,-.095,.12),a.add(m);const v=Xo(new kt(.016,24,16),gi(new ee({color:16774360})));v.position.set(.18,.22,-.25),a.add(v);const g=qe(16773320,.09,.45);g.position.copy(v.position),wi(g.material),a.add(g);const x=qe(1739370,.9,.16);x.position.set(0,-.02,-.3),wi(x.material),a.add(x);const S=new Float32Array((e?40:16)*3);for(let C=0;C<S.length/3;C++){const A=n()*2-1,L=n()*Math.PI*2,F=Math.sqrt(1-A*A),R=.36;S[C*3]=Math.cos(L)*F*R,S[C*3+1]=Math.abs(A)*R*.8+.05,S[C*3+2]=Math.sin(L)*F*R}const z=new Nt;z.setAttribute("position",new nt(S,3));const M=gi(new Xs({color:14674175,size:.012,sizeAttenuation:!0,transparent:!0,opacity:.9,depthWrite:!1,blending:Dt})),y=new be(z,M);y.frustumCulled=!1,a.add(y);const P=new w;return{group:a,update(C){a.getWorldPosition(P),wn.value.copy(P);for(const A of l)A.uniforms.uTime.value=C;f.uniforms.uTime.value=C,s.material.uniforms.uTime.value=C,d.uniforms.uAurora.value.setRGB(.16+Math.sin(C*.4)*.04,.9,.6),h.uniforms.uAurora.value.setRGB(.1,.55+Math.sin(C*.3)*.05,.42),g.material.opacity=.45+Math.sin(C*.7)*.08},dispose(){a.traverse(C=>{const A=C;A.geometry&&A.geometry.dispose();const L=A.material;L&&L.dispose()})}}}const Zf=.485,Kf=`
precision highp float;
uniform float uTime;
varying vec3 vLocal;
varying vec3 vWorldPos;
${xe}
void main() {
  vec3 d = normalize(vLocal);
  vec3 col = mix(vec3(0.006, 0.010, 0.028), vec3(0.015, 0.03, 0.055), smoothstep(-0.6, 0.6, d.y));
  float haze = exp(-abs(d.y) * 6.0);
  col = mix(col, vec3(0.05, 0.06, 0.10), haze * 0.5);
  // the lotus reflection, warm and pink, below the flower
  float g = exp(-length(vLocal.xy) * 2.4) * smoothstep(0.05, -0.35, vLocal.y);
  col += vec3(0.40, 0.14, 0.25) * g * 0.28;
  col += vec3(0.80, 0.45, 0.22) * g * g * 0.22;
  // still-water ripples
  float r = length(vLocal.xy);
  float rip = sin(r * 55.0 - uTime * 1.2) * 0.5 + 0.5;
  col += vec3(0.15, 0.22, 0.30) * rip * 0.10 * smoothstep(0.0, 0.4, r);
  // soft bokeh in the depth
  float b = hash31(floor(d * 40.0));
  col += vec3(0.5, 0.4, 0.2) * step(0.995, b) * 0.4;
  gl_FragColor = vec4(col, 1.0);
}
`,xi=`
varying vec2 vUv;
varying vec3 vNormalW;
varying vec3 vWorldPos;
void main() {
  vUv = uv;
  vNormalW = normalize(mat3(modelMatrix) * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Jf=`
precision highp float;
uniform vec3 uBaseColor;
uniform vec3 uTipColor;
uniform vec3 uGlowColor;
uniform vec3 uLightPos;
uniform float uTime;
varying vec2 vUv;
varying vec3 vNormalW;
varying vec3 vWorldPos;
${xe}
void main() {
  vec3 N = normalize(vNormalW);
  // soft wrinkles so the petal is not a flat sheet
  N = normalize(N + vec3(sin(vUv.x * 34.0 + vUv.y * 9.0), 0.0, cos(vUv.y * 26.0 - vUv.x * 5.0)) * 0.14);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(uLightPos - vWorldPos);
  float t = clamp(vUv.y, 0.0, 1.0);
  vec3 col = mix(uBaseColor, uTipColor, smoothstep(0.0, 1.0, t));
  // veins radiating from the base
  float vein = smoothstep(0.80, 1.0, sin(vUv.x * 46.0 + t * 8.0) * 0.5 + 0.5);
  col = mix(col, uTipColor * 0.70, vein * 0.28);
  // fine texture
  float n = fbm2(vUv * vec2(18.0, 30.0));
  col *= 0.90 + 0.16 * n;
  // diffuse from the golden heart
  float ndl = max(dot(N, L), 0.0);
  col *= 0.55 + 0.65 * ndl;
  // translucency: light from the golden heart
  float back = pow(max(dot(-N, L), 0.0), 2.0);
  col += uGlowColor * back * 0.75;
  // glowing edge
  float edge = pow(max(1.0 - abs(dot(N, V)), 0.0), 2.0);
  col += uGlowColor * edge * 0.55;
  // dew sparkle
  float sp = step(0.997, hash21(floor(vUv * 220.0)));
  col += vec3(1.0) * sp * 0.6;
  float alpha = mix(1.0, 0.90, t);
  gl_FragColor = vec4(col, alpha);
}
`,th=`
precision highp float;
uniform float uTime;
varying vec3 vNormalW;
varying vec3 vWorldPos;
void main() {
  vec3 N = normalize(vNormalW);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float rim = pow(max(1.0 - max(dot(N, V), 0.0), 0.0), 2.0);
  vec3 col = vec3(1.0, 0.72, 0.22) * (0.7 + 0.3 * N.y);
  col += vec3(1.0, 0.9, 0.5) * rim * 0.8;
  col += vec3(1.0, 0.85, 0.4) * (0.5 + 0.5 * sin(uTime * 2.0)) * 0.15;
  gl_FragColor = vec4(col, 1.0);
}
`,eh=`
precision highp float;
uniform float uTime;
varying vec3 vNormalW;
varying vec3 vWorldPos;
varying vec2 vUv;
${xe}
void main() {
  vec3 N = normalize(vNormalW);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float n = fbm2(vUv * 12.0);
  vec3 col = mix(vec3(0.02, 0.08, 0.05), vec3(0.06, 0.20, 0.11), n);
  float vein = smoothstep(0.9, 1.0, abs(sin(atan(vUv.y - 0.5, vUv.x - 0.5) * 9.0)));
  col += vec3(0.15, 0.35, 0.2) * vein * 0.35;
  float rim = pow(max(1.0 - max(dot(N, V), 0.0), 0.0), 2.0);
  col += vec3(0.4, 0.7, 0.5) * rim * 0.5;
  gl_FragColor = vec4(col, 1.0);
}
`,oh=`
varying vec3 vNormalW;
varying vec3 vWorldPos;
varying vec2 vUv;
void main() {
  vUv = uv;
  vNormalW = normalize(mat3(modelMatrix) * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,nh=`
precision highp float;
uniform float uTime;
uniform float uPhase;
varying vec2 vUv;
void main() {
  float r = length(vUv - 0.5) * 2.0;
  float ring = smoothstep(0.28, 0.34, r) * (1.0 - smoothstep(0.34, 0.46, r));
  float a = ring * (1.0 - uPhase) * 0.9;
  gl_FragColor = vec4(vec3(0.7, 0.85, 1.0) * a, a);
}
`,ah=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,sh=`
uniform float uTime;
attribute float aSeed;
attribute float aSize;
varying float vA;
void main() {
  vec3 p = position;
  p.x += sin(uTime * 0.3 + aSeed * 6.28) * 0.05;
  p.y += sin(uTime * 0.5 + aSeed * 4.0) * 0.04;
  p.z += cos(uTime * 0.25 + aSeed * 5.0) * 0.05;
  float bl = sin(uTime * (1.0 + aSeed * 2.0) + aSeed * 30.0);
  vA = smoothstep(0.0, 0.8, bl);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = aSize * (0.7 + vA) * 300.0 / max(-mv.z, 0.1);
  gl_Position = projectionMatrix * mv;
}
`,rh=`
precision highp float;
varying float vA;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r = length(p);
  float a = (1.0 - smoothstep(0.0, 1.0, r)) * vA;
  gl_FragColor = vec4(vec3(1.0, 0.85, 0.4) * 1.5, a);
}
`;function ih(o,e){const t=new le(o,e,8,16),n=t.attributes.position;for(let a=0;a<n.count;a++){const s=n.getX(a),r=n.getY(a),i=Math.min(1,Math.max(0,(r+e/2)/e)),c=.06+.94*Math.pow(Math.max(0,Math.sin(i*Math.PI)),.35);n.setX(a,s*c),n.setY(a,r+e/2);const l=Math.pow(Math.abs(s)/(o*.5),2)*.28,u=Math.sin(i*Math.PI)*.08;n.setZ(a,l+u)}return t.computeVertexNormals(),t}function ch(o){const e=new Ue(o,28,.25,Math.PI*2-.5);e.rotateX(-Math.PI/2);const t=e.attributes.position;for(let n=0;n<t.count;n++){const a=t.getX(n),s=t.getZ(n),r=Math.hypot(a,s)/o;t.setY(n,Math.sin(r*Math.PI)*.012)}return e.computeVertexNormals(),e}function lh(o){const e=o.quality==="high",t=ao(o.seed*127+43),n=new Ct,a=new it({uniforms:{uTime:{value:0}},vertexShader:ra,fragmentShader:Kf,side:Ee,depthWrite:!0});n.add(ia(Zf,a,e?64:48));const s=new Ct;s.position.y=-.06,s.scale.setScalar(.95),n.add(s);const r=new w(0,.02,0),i=[{count:14,tilt:.38,scale:1,y:0,base:11542640,tip:16752335},{count:13,tilt:.28,scale:.86,y:.01,base:13122184,tip:16759004},{count:12,tilt:.2,scale:.72,y:.02,base:14506654,tip:16765160},{count:11,tilt:.13,scale:.58,y:.03,base:15764152,tip:16769264},{count:10,tilt:.07,scale:.22,y:.04,base:16759e3,tip:16774394}],c=[],l=[];for(let L=0;L<i.length;L++){const F=i[L],R=new it({uniforms:{uBaseColor:{value:new I(F.base)},uTipColor:{value:new I(F.tip)},uGlowColor:{value:new I(16765286)},uLightPos:{value:r.clone()},uTime:{value:0}},vertexShader:xi,fragmentShader:Jf,side:Lt,transparent:!0,depthWrite:!1}),k=new Ct;k.position.y=F.y;for(let W=0;W<F.count;W++){const O=new $(ih(.034*F.scale,.36*F.scale),R),ct=W/F.count*Math.PI*2+L*.35,j=new Ct;j.rotation.y=ct,O.rotation.x=-F.tilt-(t()-.5)*.1,O.rotation.z=(t()-.5)*.1,j.add(O),k.add(j),c.push({mesh:O,baseTilt:F.tilt,phase:L*.7})}s.add(k),l.push(R)}const u=new it({uniforms:{uTime:{value:0}},vertexShader:xi,fragmentShader:th}),d=new $(new kt(.024,20,14),u);d.position.y=.2,s.add(d);const h=new ee({color:16765286});for(let L=0;L<14;L++){const F=L/14*Math.PI*2,R=new $(new Kt(.0015,.0015,.03,4),h);R.position.set(Math.cos(F)*.045,.055,Math.sin(F)*.045),R.rotation.z=Math.cos(F)*.4,R.rotation.x=-Math.sin(F)*.4,s.add(R);const k=new $(new kt(.004,6,5),new ee({color:16773280}));k.position.set(Math.cos(F)*.052,.072,Math.sin(F)*.052),s.add(k)}const p=fo(16760896,.34,1);p.position.set(0,.2,0),s.add(p);const f=fo(16743096,.5,.24);f.position.set(0,.02,0),s.add(f);const m=new it({uniforms:{uTime:{value:0}},vertexShader:oh,fragmentShader:eh,side:Lt}),v=[[-.22,-.16,.1,.4],[.2,-.14,.085,1.2],[-.1,.16,.075,2],[.26,.1,.065,.8],[-.28,.06,.06,1.6],[.06,-.24,.07,2.4]];for(const[L,F,R,k]of v){const W=new $(ch(R),m);W.position.set(L,-.16+t()*.02,F),W.rotation.y=k,n.add(W)}const g=[],x=[];for(let L=0;L<3;L++){const F=new it({uniforms:{uTime:{value:0},uPhase:{value:0}},vertexShader:ah,fragmentShader:nh,transparent:!0,depthWrite:!1,blending:Dt,side:Lt}),R=new $(new le(.4,.4),F);R.rotation.x=-Math.PI/2,R.position.set(0,-.155,0),R.renderOrder=3,n.add(R),g.push(F),x.push(R)}const S=e?26:12,z=new Float32Array(S*3),M=new Float32Array(S),y=new Float32Array(S);for(let L=0;L<S;L++){const F=t()*Math.PI*2,R=.12+t()*.2;z[L*3]=Math.cos(F)*R,z[L*3+1]=-.1+t()*.3,z[L*3+2]=Math.sin(F)*R,M[L]=t(),y[L]=.024+t()*.026}const P=new Nt;P.setAttribute("position",new nt(z,3)),P.setAttribute("aSeed",new nt(M,1)),P.setAttribute("aSize",new nt(y,1));const C=new it({uniforms:{uTime:{value:0}},vertexShader:sh,fragmentShader:rh,transparent:!0,depthWrite:!1,blending:Dt}),A=new be(P,C);return A.frustumCulled=!1,A.renderOrder=4,n.add(A),{group:n,update(L){a.uniforms.uTime.value=L,u.uniforms.uTime.value=L,m.uniforms.uTime.value=L,C.uniforms.uTime.value=L;for(const R of l)R.uniforms.uTime.value=L;for(const R of g)R.uniforms.uTime.value=L;const F=Math.sin(L*.45)*.5+.5;for(const R of c)R.mesh.rotation.x=-(R.baseTilt*(.55+F*.62));s.rotation.y=Math.sin(L*.12)*.08,s.position.y=-.06+Math.sin(L*.6)*.006,p.material.opacity=.75+Math.sin(L*1.8)*.1,f.material.opacity=.18+Math.sin(L*1.3)*.04;for(let R=0;R<g.length;R++){const k=(L*.12+R/g.length)%1;g[R].uniforms.uPhase.value=k;const W=.5+k*.8;x[R].scale.setScalar(W)}},dispose(){n.traverse(L=>{const F=L;F.geometry&&F.geometry.dispose();const R=F.material;Array.isArray(R)?R.forEach(k=>k.dispose()):R&&R.dispose()})}}}const uh=.485,xo=-.28,dh=`
precision highp float;
uniform float uTime;
varying vec3 vLocal;
varying vec3 vWorldPos;
${xe}
void main() {
  vec3 d = normalize(vLocal);
  float h = d.y;
  vec3 zenith = vec3(0.025, 0.010, 0.09);
  vec3 mid = vec3(0.11, 0.035, 0.24);
  vec3 horizon = vec3(0.50, 0.16, 0.32);
  vec3 col = mix(horizon, mid, smoothstep(0.0, 0.30, h));
  col = mix(col, zenith, smoothstep(0.20, 0.80, h));
  vec3 sunDir = normalize(vec3(-0.60, 0.02, -0.80));
  float g = max(dot(d, sunDir), 0.0);
  col += vec3(1.0, 0.45, 0.25) * pow(g, 5.0) * 0.50;
  col += vec3(1.0, 0.70, 0.40) * pow(g, 40.0) * 0.40;
  float st = hash31(floor(d * 300.0));
  col += vec3(0.9, 0.9, 1.0) * step(0.998, st) * smoothstep(0.05, 0.40, h) * 0.8;
  if (h > 0.0) {
    vec2 uv = d.xz / (h + 0.20) * 1.5;
    float cl = fbm2(uv * 1.2 + vec2(uTime * 0.005, 0.0));
    cl = smoothstep(0.50, 0.80, cl) * smoothstep(0.0, 0.10, h) * (1.0 - smoothstep(0.40, 0.80, h));
    col = mix(col, vec3(0.45, 0.22, 0.42), cl * 0.45);
  }
  float haze = exp(-abs(h) * 6.0);
  col = mix(col, vec3(0.40, 0.15, 0.30), haze * 0.50);
  gl_FragColor = vec4(col, 1.0);
}
`,fh=`
attribute vec3 aSize;
varying vec3 vLocal;
varying vec3 vWorldPos;
varying vec3 vNormalW;
varying vec3 vSize;
void main() {
  vLocal = position;
  vSize = aSize;
  vec3 n = normal;
  vec4 p = vec4(position, 1.0);
  #ifdef USE_INSTANCING
    p = instanceMatrix * p;
    n = mat3(instanceMatrix) * n;
  #endif
  vec4 wp = modelMatrix * p;
  vWorldPos = wp.xyz;
  vNormalW = normalize(mat3(modelMatrix) * n);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,hh=`
precision highp float;
uniform float uTime;
uniform vec3 uBase;
uniform vec3 uWindowA;
uniform vec3 uWindowB;
uniform vec3 uNeon;
varying vec3 vLocal;
varying vec3 vWorldPos;
varying vec3 vNormalW;
varying vec3 vSize;
${xe}
void main() {
  vec3 N = normalize(vNormalW);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec2 uv;
  if (abs(N.y) > 0.5) {
    uv = vLocal.xz * vSize.xz * 70.0;
  } else if (abs(N.x) > 0.5) {
    uv = vec2(vLocal.z * vSize.z, vLocal.y * vSize.y) * 70.0;
  } else {
    uv = vec2(vLocal.x * vSize.x, vLocal.y * vSize.y) * 70.0;
  }
  vec2 cell = floor(uv);
  vec2 f = fract(uv);
  float win = step(0.16, f.x) * step(f.x, 0.84) * step(0.20, f.y) * step(f.y, 0.80);
  float lit = step(0.34, hash21(cell + floor(uTime * 0.08)));
  vec3 winCol = mix(uWindowA, uWindowB, hash21(cell * 1.7));
  vec3 col = uBase;
  col = mix(col, winCol, win * lit);
  // neon edge on some towers
  float side = step(0.5, abs(N.x));
  float strip = step(0.88, hash31(floor(vWorldPos * 3.0))) * smoothstep(0.40, 0.50, abs(vLocal.x)) * side;
  col += uNeon * strip * 0.9;
  // roof line
  float roof = smoothstep(0.92, 1.0, vLocal.y);
  col += uNeon * roof * 0.35;
  float rim = pow(max(1.0 - max(dot(N, V), 0.0), 0.0), 2.0);
  col += vec3(0.40, 0.20, 0.60) * rim * 0.55;
  float fog = smoothstep(1.4, 3.4, length(cameraPosition - vWorldPos));
  col = mix(col, vec3(0.20, 0.08, 0.25), fog);
  gl_FragColor = vec4(col, 1.0);
}
`,ph=`
precision highp float;
uniform float uTime;
varying vec3 vLocal;
varying vec3 vWorldPos;
${xe}
void main() {
  vec2 p = vLocal.xz;
  vec2 g = abs(fract(p * 11.0) - 0.5);
  float street = smoothstep(0.40, 0.50, max(g.x, g.y));
  vec3 col = mix(vec3(0.015, 0.015, 0.04), vec3(0.05, 0.04, 0.09), street);
  float lane = smoothstep(0.46, 0.50, max(g.x, g.y));
  col += vec3(1.0, 0.6, 0.2) * lane * 0.25;
  float trail = pow(fract(p.x * 2.5 - uTime * 0.45), 10.0);
  col += vec3(1.0, 0.8, 0.4) * trail * street * 0.6;
  float trail2 = pow(fract(p.y * 2.5 + uTime * 0.35), 10.0);
  col += vec3(0.4, 0.8, 1.0) * trail2 * street * 0.6;
  float sl = step(0.985, hash21(floor(p * 26.0)));
  col += vec3(1.0, 0.7, 0.3) * sl * 0.9;
  gl_FragColor = vec4(col, 1.0);
}
`,vh=`
varying vec3 vLocal;
varying vec3 vWorldPos;
void main() {
  vLocal = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,mh=`
precision highp float;
uniform float uTime;
varying vec2 vUv;
varying vec3 vWorldPos;
${xe}
void main() {
  float n = fbm2(vec2(vUv.x * 8.0, vUv.y * 30.0 - uTime * 0.2));
  vec3 col = mix(vec3(0.008, 0.008, 0.03), vec3(0.03, 0.03, 0.08), n);
  float s = pow(fbm2(vec2(vUv.x * 20.0, vUv.y * 2.0)), 3.0);
  col += vec3(1.0, 0.5, 0.2) * s * 0.8;
  float s2 = pow(fbm2(vec2(vUv.x * 30.0 + 5.0, vUv.y * 2.0)), 4.0);
  col += vec3(0.3, 0.7, 1.0) * s2 * 0.6;
  float s3 = pow(fbm2(vec2(vUv.x * 24.0 + 11.0, vUv.y * 2.0)), 5.0);
  col += vec3(0.9, 0.3, 0.8) * s3 * 0.5;
  gl_FragColor = vec4(col, 1.0);
}
`,gh=`
varying vec2 vUv;
varying vec3 vWorldPos;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;function Tr(o){return Math.sin(o*7)*.1+Math.sin(o*13+1)*.03}function wh(o){const e=o.quality==="high",t=ao(o.seed*113+41),n=new Ct,a=new it({uniforms:{uTime:{value:0}},vertexShader:ra,fragmentShader:dh,side:Ee,depthWrite:!0});n.add(ia(uh,a,e?64:48));const s=new Ue(.34,e?64:48);s.rotateX(-Math.PI/2);const r=new it({uniforms:{uTime:{value:0}},vertexShader:vh,fragmentShader:ph,side:Lt}),i=new $(s,r);i.position.y=xo,n.add(i);const c=[],l=e?40:20;for(let G=0;G<l;G++){const q=-.34+G/l*.62,D=-.34+(G+1)/l*.62,tt=Tr(q),V=Tr(D),Z=.038,st=new le(1,1),vt=st.attributes.position,ft=st.attributes.uv,T=tt-Z,K=tt+Z,ot=V-Z,b=V+Z;vt.setXYZ(0,T,0,q),ft.setXY(0,0,G/l),vt.setXYZ(1,K,0,q),ft.setXY(1,1,G/l),vt.setXYZ(2,ot,0,D),ft.setXY(2,0,(G+1)/l),vt.setXYZ(3,b,0,D),ft.setXY(3,1,(G+1)/l),st.setIndex([0,2,1,1,2,3]),st.computeVertexNormals(),st.translate(0,xo+.003,0),c.push(st)}const u=xh(c),d=new it({uniforms:{uTime:{value:0}},vertexShader:gh,fragmentShader:mh,side:Lt}),h=new $(u,d);n.add(h);const p=(()=>{const G=[],q=[{w:1,h:.55,y:0},{w:.8,h:.28,y:.55},{w:.58,h:.17,y:.83}];for(const D of q){const tt=new Gt(D.w,D.h,D.w);tt.translate(0,D.y+D.h/2,0),G.push(tt)}return rn(G)})(),f=new it({uniforms:{uTime:{value:0},uBase:{value:new I(657944)},uWindowA:{value:new I(16765286)},uWindowB:{value:new I(2282478)},uNeon:{value:new I(16735457)}},vertexShader:fh,fragmentShader:hh}),m=[],v=[{z:-.26,n:e?14:9,s:.55},{z:-.2,n:e?14:9,s:.7},{z:-.14,n:e?13:8,s:.85},{z:-.08,n:e?12:8,s:1},{z:-.02,n:e?11:7,s:1.15},{z:.02,n:e?9:6,s:1.3}];for(const G of v)for(let q=0;q<G.n;q++){const D=-.28+q/(G.n-1)*.56+(t()-.5)*.03,tt=G.z+(t()-.5)*.03;if(Math.abs(D-Tr(tt))<.055)continue;const V=(.03+t()*.03)*G.s,Z=(.03+t()*.03)*G.s,st=(.06+t()*.16)*G.s;m.push({x:D,z:tt,w:V,d:Z,h:st})}const g=new Ut(p,f,m.length),x=new Float32Array(m.length*3),S=new se,z=new Ft,M=new w,y=new w;for(let G=0;G<m.length;G++){const q=m[G];M.set(q.x,xo+q.h/2,q.z),y.set(q.w,q.h,q.d),S.compose(M,z,y),g.setMatrixAt(G,S),x[G*3]=q.w,x[G*3+1]=q.h,x[G*3+2]=q.d}p.setAttribute("aSize",new Pa(x,3)),g.instanceMatrix.needsUpdate=!0,g.frustumCulled=!1,n.add(g);const P=new Gt(1,1,1),C=Ve({color:1315880,lightDir:new w(-.4,.7,.5),lightColor:16747098,ambient:1708080,rim:11032055,rimStrength:.5,fogColor:3806528,fogNear:1.4,fogFar:3.4}),A=m.filter((G,q)=>q%2===0),L=new Ut(P,C,A.length);for(let G=0;G<A.length;G++){const q=A[G],D=q.w*.5,tt=.012+t()*.02;M.set(q.x+(t()-.5)*q.w*.3,xo+q.h+tt/2,q.z+(t()-.5)*q.d*.3),y.set(D,tt,D),S.compose(M,z,y),L.setMatrixAt(G,S)}L.instanceMatrix.needsUpdate=!0,L.frustumCulled=!1,n.add(L);const F=new Kt(.0012,.0012,1,4);F.translate(0,.5,0);const R=new ee({color:2763332}),k=m.filter((G,q)=>q%3===0),W=new Ut(F,R,k.length),O=[];for(let G=0;G<k.length;G++){const q=k[G],D=.03+t()*.05;M.set(q.x,xo+q.h,q.z),y.set(1,D,1),S.compose(M,z,y),W.setMatrixAt(G,S),O.push(new w(q.x,xo+q.h+D,q.z))}W.instanceMatrix.needsUpdate=!0,W.frustumCulled=!1,n.add(W);const ct=new ee({color:16726586}),j=new Ut(new kt(.0025,6,5),ct,O.length);for(let G=0;G<O.length;G++)S.makeTranslation(O[G].x,O[G].y,O[G].z),j.setMatrixAt(G,S);j.instanceMatrix.needsUpdate=!0,j.frustumCulled=!1,n.add(j);const rt=e?26:12,mt=new Gt(.01,.004,.004),Pt=new ee({color:16773312}),yt=new Ut(mt,Pt,rt);yt.frustumCulled=!1,n.add(yt);const zt=[];for(let G=0;G<rt;G++)zt.push({axis:G%2,lane:Math.floor(t()*7)-3,offset:t(),speed:.05+t()*.08});const ut=new it({transparent:!0,depthWrite:!1,side:Lt,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`precision highp float; varying vec2 vUv;
      void main(){ float a = smoothstep(0.0,0.5,vUv.y) * (1.0-smoothstep(0.5,1.0,vUv.y)); gl_FragColor = vec4(vec3(0.35,0.12,0.30), a*0.25); }`}),gt=new $(new le(.6,.2),ut);gt.position.set(0,xo+.1,-.2),gt.renderOrder=2,n.add(gt);const J=fo(16734858,.28,.16);J.position.set(0,xo+.05,-.05),n.add(J);const pt=new se,Mt=new Ft,H=new w,_=new w(1,1,1);return{group:n,update(G){a.uniforms.uTime.value=G,r.uniforms.uTime.value=G,d.uniforms.uTime.value=G,f.uniforms.uTime.value=G,n.rotation.y=Math.sin(G*.06)*.03,J.material.opacity=.14+Math.sin(G*.9)*.03;for(let q=0;q<rt;q++){const D=zt[q],tt=(G*D.speed+D.offset)%1,V=D.lane*.055;if(D.axis===0){const Z=-.36+tt*.72;H.set(Z,xo+.006,V),Mt.setFromAxisAngle(new w(0,1,0),0)}else{const Z=-.34+tt*.62;H.set(V,xo+.006,Z),Mt.setFromAxisAngle(new w(0,1,0),Math.PI/2)}pt.compose(H,Mt,_),yt.setMatrixAt(q,pt)}yt.instanceMatrix.needsUpdate=!0},dispose(){n.traverse(G=>{const q=G;q.geometry&&q.geometry.dispose();const D=q.material;Array.isArray(D)?D.forEach(tt=>tt.dispose()):D&&D.dispose()})}}}function xh(o){let e=0;for(const i of o)e+=i.attributes.position.count;const t=new Float32Array(e*3),n=new Float32Array(e*3),a=new Float32Array(e*2);let s=0;for(const i of o){const c=i.attributes.position;i.attributes.normal;const l=i.attributes.uv;for(let u=0;u<c.count;u++){const d=(s+u)*3;t[d]=c.getX(u),t[d+1]=c.getY(u),t[d+2]=c.getZ(u),n[d+1]=1,a[(s+u)*2]=l.getX(u),a[(s+u)*2+1]=l.getY(u)}s+=c.count}const r=new Nt;return r.setAttribute("position",new nt(t,3)),r.setAttribute("normal",new nt(n,3)),r.setAttribute("uv",new nt(a,2)),r}const fs=`
varying vec3 vN;
varying vec3 vW;
varying vec3 vL;
varying vec2 vUv;
void main() {
  vUv = uv;
  vL = position;
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vW = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,yh=`
varying vec3 vN;
varying vec3 vW;
varying vec3 vL;
varying vec2 vUv;
void main() {
  #ifdef USE_INSTANCING
    mat4 im = instanceMatrix;
  #else
    mat4 im = mat4(1.0);
  #endif
  vUv = uv;
  vL = position;
  vN = normalize(mat3(modelMatrix) * mat3(im) * normal);
  vec4 wp = modelMatrix * im * vec4(position, 1.0);
  vW = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Mh=`
precision highp float;
${Ke}
uniform vec3 uLightDir;
varying vec3 vN;
varying vec3 vW;
varying vec3 vL;
varying vec2 vUv;
void main() {
  vec3 N = normalize(vN);
  vec3 V = normalize(cameraPosition - vW);
  float ndl = max(dot(N, uLightDir), 0.0);
  float fres = pow(max(1.0 - max(dot(N, V), 0.0), 0.0), 2.5);
  // dark scaled skin
  vec2 g = vUv * 42.0;
  g.x += mod(floor(g.y), 2.0) * 0.5;
  vec2 f = fract(g) - 0.5;
  float d = length(f * vec2(1.0, 1.35));
  float scale = smoothstep(0.52, 0.30, d);
  vec3 col = mix(vec3(0.030, 0.010, 0.006), vec3(0.16, 0.055, 0.020), ndl);
  col *= 0.75 + 0.25 * scale;
  col += vec3(0.55, 0.10, 0.03) * scale * 0.10;
  // veins
  float veins = smoothstep(0.72, 0.92, noise2(vUv * 34.0));
  col = mix(col, vec3(0.45, 0.04, 0.02), veins * 0.35);
  col += vec3(1.0, 0.25, 0.08) * fres * 0.35;
  gl_FragColor = vec4(col, 1.0);
}
`,bh=`
precision highp float;
${Ke}
uniform float uTime;
uniform float uPupil;
uniform vec2 uGaze;
uniform vec3 uLightDir;
varying vec3 vN;
varying vec3 vW;
varying vec3 vL;
varying vec2 vUv;
void main() {
  vec2 p = vL.xy / 0.194;
  p -= uGaze * 0.10;
  float r = length(p);
  float a = atan(p.y, p.x);

  // hundreds of fine radial fibres, with a wandering, branching character
  float wander = noise2(vec2(a * 3.0, r * 5.0)) * 2.2 + noise2(vec2(a * 11.0, r * 13.0)) * 1.1;
  float f1 = sin(a * 150.0 + wander + r * 6.0);
  float f2 = sin(a * 310.0 - wander * 1.7 - r * 14.0);
  float f3 = sin(a * 61.0 + r * 22.0 + wander * 0.5);
  float fibres = f1 * 0.45 + f2 * 0.30 + f3 * 0.25;
  float grain = noise2(vec2(a * 40.0, r * 30.0));

  // gold, amber and green
  vec3 deep = vec3(0.32, 0.075, 0.010);
  vec3 amber = vec3(0.95, 0.42, 0.04);
  vec3 gold = vec3(1.0, 0.78, 0.22);
  vec3 green = vec3(0.20, 0.62, 0.16);
  vec3 col = mix(deep, amber, smoothstep(0.05, 0.55, r));
  col = mix(col, gold, smoothstep(0.35, 0.85, r) * (0.45 + 0.35 * fibres));
  col = mix(col, green, smoothstep(0.72, 1.0, r) * 0.55);
  col *= 0.55 + 0.45 * (fibres * 0.5 + 0.5);
  col *= 0.85 + 0.15 * grain;

  // collarette
  float coll = exp(-pow((r - 0.34) * 7.0, 2.0));
  col += vec3(1.0, 0.82, 0.30) * coll * (0.35 + 0.25 * fibres);

  // limbal ring
  col *= 1.0 - smoothstep(0.80, 1.0, r) * 0.85;
  col += vec3(0.10, 0.30, 0.08) * smoothstep(0.85, 1.0, r) * 0.4;

  // a slim pointed slit: two arcs that meet in points at the top and bottom
  float slitH = 0.46;
  float yy = clamp(p.y / slitH, -1.0, 1.0);
  float halfW = uPupil * pow(max(0.0, 1.0 - yy * yy), 0.60);
  float ax = abs(p.x);
  float pupil = smoothstep(halfW, halfW * 0.55, ax) * smoothstep(slitH, slitH * 0.90, abs(p.y));
  // a thin glowing edge around the slit
  float edge = exp(-pow((ax - halfW) / 0.012, 2.0)) * smoothstep(slitH, slitH * 0.85, abs(p.y));
  col += vec3(1.0, 0.62, 0.16) * edge * 0.9;
  col = mix(col, vec3(0.004, 0.002, 0.0), pupil);

  // deep relief: perturb the normal with the fibre gradient
  vec3 N = normalize(vN);
  vec3 V = normalize(cameraPosition - vW);
  vec3 T = normalize(vec3(-sin(a), cos(a), 0.0));
  N = normalize(N + T * f1 * 0.22 + vec3(0.0, 0.0, 1.0) * f2 * 0.05);
  float ndl = max(dot(N, uLightDir), 0.0);
  vec3 H = normalize(uLightDir + V);
  float spec = pow(max(dot(N, H), 0.0), 90.0);
  col *= 0.45 + 0.65 * ndl;
  col += vec3(1.0, 0.9, 0.6) * spec * 0.8;
  float fres = pow(max(1.0 - max(dot(N, V), 0.0), 0.0), 2.0);
  col += vec3(1.0, 0.6, 0.15) * fres * 0.35;

  gl_FragColor = vec4(col, 1.0);
}
`,Sh=`
precision highp float;
uniform vec3 uLightDir;
varying vec3 vN;
varying vec3 vW;
varying vec3 vL;
varying vec2 vUv;
void main() {
  vec3 N = normalize(vN);
  vec3 V = normalize(cameraPosition - vW);
  float fres = pow(max(1.0 - max(dot(N, V), 0.0), 0.0), 3.0);
  vec3 H = normalize(uLightDir + V);
  float spec = pow(max(dot(N, H), 0.0), 420.0);
  float spec2 = pow(max(dot(N, normalize(vec3(0.6, 0.5, 0.6) + V)), 0.0), 90.0);
  vec3 col = vec3(0.75, 0.88, 1.0) * fres * 0.35;
  col += vec3(1.0) * spec * 3.2;
  col += vec3(0.8, 0.9, 1.0) * spec2 * 0.25;
  gl_FragColor = vec4(col, clamp(fres * 0.22 + spec * 0.9 + spec2 * 0.08, 0.0, 1.0));
}
`,yi=`
precision highp float;
${Ke}
uniform vec3 uLightDir;
varying vec3 vN;
varying vec3 vW;
varying vec3 vL;
varying vec2 vUv;
void main() {
  vec3 N = normalize(vN);
  vec3 V = normalize(cameraPosition - vW);
  float ndl = max(dot(N, uLightDir), 0.0);
  float fres = pow(max(1.0 - max(dot(N, V), 0.0), 0.0), 2.5);
  vec2 g = vUv * 30.0;
  g.x += mod(floor(g.y), 2.0) * 0.5;
  vec2 f = fract(g) - 0.5;
  float d = length(f * vec2(1.0, 1.35));
  float scale = smoothstep(0.52, 0.28, d);
  vec3 col = mix(vec3(0.045, 0.014, 0.008), vec3(0.26, 0.085, 0.030), ndl);
  col *= 0.65 + 0.35 * scale;
  col += vec3(0.75, 0.18, 0.05) * scale * 0.16;
  col += vec3(1.0, 0.35, 0.12) * fres * 0.60;
  gl_FragColor = vec4(col, 1.0);
}
`,zh=`
precision highp float;
${Ke}
uniform float uTime;
varying vec3 vLocal;
varying vec3 vDir;
varying vec3 vCamLocal;
varying vec3 vWorld;
void main() {
  vec3 d = normalize(vLocal);
  vec3 col = mix(vec3(0.008, 0.0015, 0.0015), vec3(0.075, 0.010, 0.004), smoothstep(-0.9, 0.9, d.y));
  float glow = exp(-length(d - normalize(vec3(0.0, 0.05, -1.0))) * 2.4);
  col += vec3(0.70, 0.13, 0.02) * glow * 0.75;
  float glow2 = exp(-length(d - normalize(vec3(-0.5, 0.5, -0.7))) * 4.0);
  col += vec3(0.35, 0.05, 0.01) * glow2 * 0.4;
  // scaled far wall
  vec2 g = d.xz * 14.0;
  g.x += mod(floor(g.y), 2.0) * 0.5;
  vec2 f = fract(g) - 0.5;
  float sd = length(f * vec2(1.0, 1.35));
  float scale = smoothstep(0.52, 0.30, sd);
  col += vec3(0.10, 0.015, 0.005) * scale * 0.5;
  // embers
  float em = smoothstep(0.965, 1.0, noise2(d.xz * 60.0 + vec2(uTime * 0.03, uTime * 0.05)));
  col += vec3(1.0, 0.45, 0.08) * em * 0.8;
  float vig = smoothstep(1.1, 0.15, length(d.xy));
  col *= 0.55 + 0.45 * vig;
  gl_FragColor = vec4(col, 1.0);
}
`,Ch=`
${Ke}
attribute float aSize;
attribute float aRand;
attribute float aSpeed;
uniform float uTime;
uniform float uViewportHeight;
varying float vAlpha;
varying vec3 vColor;
void main() {
  vec3 p = position;
  p.y = mod(p.y + 0.45 + uTime * aSpeed, 0.9) - 0.45;
  p.x += sin(uTime * 0.5 + aRand * 6.28) * 0.05;
  p.z += cos(uTime * 0.4 + aRand * 4.0) * 0.04;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(aSize * uViewportHeight * projectionMatrix[1][1] * 0.5 / max(0.05, -mv.z), 1.0, 22.0);
  vAlpha = 0.25 + 0.75 * (0.5 + 0.5 * sin(uTime * 2.2 + aRand * 20.0));
  vColor = mix(vec3(1.0, 0.35, 0.04), vec3(1.0, 0.80, 0.20), aRand);
}
`,Th=`
precision highp float;
varying float vAlpha;
varying vec3 vColor;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c) * 2.0;
  float a = exp(-d * d * 4.5) * vAlpha;
  gl_FragColor = vec4(vColor * a * 1.8, a);
}
`;function Ph(o){const e=o.quality==="high",t=ao(o.seed*113+41),n=new Ct,a=ca({quality:o.quality,fragment:zh,uniforms:{uTime:{value:0}}});n.add(a);const s=new w(-.4,.7,.6).normalize(),r=new Ct;r.rotation.set(.05,0,0),n.add(r);const i=new it({uniforms:{uLightDir:{value:s}},vertexShader:fs,fragmentShader:Mh}),c=new $(new kt(.32,e?48:28,e?32:18),i);r.add(c);const l=new it({uniforms:{uTime:{value:0},uPupil:{value:.16},uGaze:{value:new ve},uLightDir:{value:s}},vertexShader:fs,fragmentShader:bh}),u=new Ct;r.add(u);const d=new kt(.321,e?96:48,e?48:24,0,Math.PI*2,0,.65);d.rotateX(Math.PI/2);const h=new $(d,l);u.add(h);const p=new kt(.325,e?48:28,e?24:14,0,Math.PI*2,0,.7);p.rotateX(Math.PI/2);const f=new it({uniforms:{uLightDir:{value:s}},vertexShader:fs,fragmentShader:Sh,transparent:!0,depthWrite:!1,side:Lt}),m=new $(p,f);m.renderOrder=4,r.add(m);const v=new it({uniforms:{uLightDir:{value:s}},vertexShader:fs,fragmentShader:yi,side:Lt}),g=new kt(.338,e?48:28,e?24:14,0,Math.PI*2,0,Math.PI/2),x=new kt(.338,e?48:28,e?24:14,0,Math.PI*2,Math.PI/2,Math.PI/2),S=new $(g,v),z=new $(x,v);r.add(S,z);const M=new kt(1,e?10:6,e?8:5,0,Math.PI*2,0,Math.PI*.55),y=new it({uniforms:{uLightDir:{value:s}},vertexShader:yh,fragmentShader:yi,side:Lt}),P=e?96:54,C=new Ut(M,y,P);C.frustumCulled=!1;const A=new se,L=new Ft,F=new w,R=new w(0,1,0),k=new w,W=[{tilt:.74,n:.3,w:.02},{tilt:.94,n:.34,w:.024},{tilt:1.14,n:.38,w:.028}];let O=0;for(let J=0;J<W.length;J++){const pt=W[J];for(let Mt=0;Mt<pt.n&&!(O>=P);Mt++){const H=Mt/pt.n*Math.PI*2+J*.35;k.set(Math.cos(H)*Math.sin(pt.tilt),Math.sin(H)*Math.sin(pt.tilt),Math.cos(pt.tilt)).normalize();const _=k.clone().multiplyScalar(.336);L.setFromUnitVectors(R,k);const G=pt.w*(.85+t()*.3);F.set(G,G*1.3,G*.5),A.compose(_,L,F),C.setMatrixAt(O,A),O++}}C.count=O,C.instanceMatrix.needsUpdate=!0,r.add(C);const ct=e?220:110,j=new Nt,rt=new Float32Array(ct*3),mt=new Float32Array(ct),Pt=new Float32Array(ct),yt=new Float32Array(ct);for(let J=0;J<ct;J++){const pt=t()*2-1,Mt=t()*Math.PI*2,H=.18+t()*.26,_=Math.sqrt(1-pt*pt);rt[J*3]=Math.cos(Mt)*_*H,rt[J*3+1]=pt*H,rt[J*3+2]=Math.sin(Mt)*_*H,mt[J]=.004+t()*.01,Pt[J]=t(),yt[J]=.01+t()*.03}j.setAttribute("position",new nt(rt,3)),j.setAttribute("aSize",new nt(mt,1)),j.setAttribute("aRand",new nt(Pt,1)),j.setAttribute("aSpeed",new nt(yt,1));const zt=new it({uniforms:{uTime:{value:0},uViewportHeight:{value:900}},vertexShader:Ch,fragmentShader:Th,transparent:!0,depthWrite:!1,blending:Dt}),ut=new be(j,zt);ut.frustumCulled=!1,ut.onBeforeRender=Mn(zt),n.add(ut);const gt=new Ao(new Po({map:sn(),color:16734736,transparent:!0,opacity:.3,depthWrite:!1,blending:Dt}));return gt.scale.set(.5,.5,1),gt.position.z=-.1,n.add(gt),la(n,J=>{a.material.uniforms.uTime.value=J,l.uniforms.uTime.value=J,zt.uniforms.uTime.value=J;const pt=.5+.5*Math.sin(J*.55);l.uniforms.uPupil.value=.07+pt*.16,l.uniforms.uGaze.value.set(Math.sin(J*.31)*.7,Math.sin(J*.23+1)*.5),u.rotation.y=Math.sin(J*.31)*.1,u.rotation.x=Math.sin(J*.23+1)*.07;const H=.72*(1-Math.pow(Math.max(0,Math.sin(J*.62)),60));S.rotation.x=-H,z.rotation.x=H;const _=1+Math.sin(J*.8)*.006;r.scale.setScalar(1.2*_)})}const Ah=`
precision highp float;
out vec4 outColor;
uniform sampler3D uNoise3D;
uniform float uTime;
varying vec3 vLocal;
varying vec3 vDir;
varying vec3 vCamLocal;
varying vec3 vWorld;

float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
vec3 hash33(vec3 p3) {
  p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yxz + 33.33);
  return fract((p3.xxy + p3.yxx) * p3.zyx);
}
float noise3T(vec3 p) { return texture(uNoise3D, p).r; }
float fbm3T(vec3 p) {
  float v = 0.0;
  v += noise3T(p) * 0.5;
  v += noise3T(p * 2.03 + vec3(0.17, 0.31, 0.11)) * 0.25;
  v += noise3T(p * 4.01 + vec3(0.53, 0.07, 0.41)) * 0.125;
  return v;
}
vec2 raySphere(vec3 ro, vec3 rd, float r) {
  float b = dot(ro, rd);
  float c = dot(ro, ro) - r * r;
  float h = b * b - c;
  if (h < 0.0) return vec2(-1.0);
  h = sqrt(h);
  return vec2(-b - h, -b + h);
}

float density(vec3 p) {
  float r = length(p);
  float env = smoothstep(0.44, 0.30, r);
  float a = uTime * 0.22 + (0.44 - r) * 3.2;
  float c = cos(a), s = sin(a);
  vec3 q = p;
  q.xz = mat2(c, -s, s, c) * q.xz;
  float swirl = atan(q.z, q.x) + 2.2 * (0.44 - r);
  q.xz = vec2(cos(swirl), sin(swirl)) * length(q.xz);
  float n = fbm3T(q * 2.6 + vec3(0.0, uTime * 0.03, 0.0));
  float stream = 1.0 - abs(2.0 * n - 1.0);
  stream = pow(stream, 2.4);
  float band = smoothstep(0.03, 0.15, r) * smoothstep(0.42, 0.30, r);
  float ang = atan(q.z, q.x);
  float arms = 0.45 + 0.55 * sin(ang * 3.0 + r * 16.0 - uTime * 0.25);
  float d = stream * band * (0.45 + 0.9 * arms) * 1.15;
  return d * env;
}

void main() {
  vec3 ro = vCamLocal;
  vec3 rd = normalize(vLocal - vCamLocal);
  vec2 hit = raySphere(ro, rd, 0.44);
  float t0 = max(hit.x, 0.0);
  float t1 = hit.y;
  float steps = float(STEPS);
  float dt = (t1 - t0) / steps;
  float jitter = hash21(gl_FragCoord.xy);
  vec3 lightDir = normalize(vec3(-0.45, 0.75, 0.5));
  vec3 acc = vec3(0.0);
  float trans = 1.0;
  for (int i = 0; i < STEPS; i++) {
    float t = t0 + (float(i) + jitter) * dt;
    vec3 p = ro + rd * t;
    float d = density(p);
    if (d > 0.001) {
      float r = length(p);
      float center = 1.0 / (1.0 + 16.0 * r * r);
      float dir = max(dot(normalize(p + 0.0001), lightDir), 0.0);
      float sh = density(p + lightDir * 0.07) + density(p + lightDir * 0.14) * 0.6;
      float shadow = exp(-sh * 1.6);
      float light = center * 1.25 + dir * 0.55 * shadow;
      vec3 c = mix(vec3(0.14, 0.06, 0.006), vec3(1.0, 0.62, 0.18), light);
      c += vec3(1.0, 0.85, 0.45) * pow(light, 3.0) * 0.5;
      acc += trans * c * d * dt * 2.2;
      trans *= exp(-d * dt * 6.0);
    }
  }
  vec3 bg = mix(vec3(0.006, 0.002, 0.0005), vec3(0.030, 0.012, 0.002), smoothstep(-0.9, 0.9, rd.y));
  bg += vec3(0.30, 0.12, 0.02) * exp(-length(rd - normalize(vec3(0.0, 0.08, -1.0))) * 2.6) * 0.4;
  vec3 col = acc + trans * bg;
  col *= 0.55 + 0.45 * smoothstep(1.1, 0.1, length(rd.xy));
  col += (hash21(gl_FragCoord.xy) - 0.5) * 0.004;
  outColor = vec4(col, 1.0);
}
`,Nh=`
${Ke}
attribute float aSize;
attribute float aRand;
attribute float aSpeed;
attribute vec3 aNormal;
uniform float uTime;
uniform float uViewportHeight;
uniform vec3 uLightDir;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec3 p = position;
  // the streams turn together, with a small per-flake wobble
  float a = uTime * 0.12 + aRand * 0.05;
  float c = cos(a), s = sin(a);
  p.xz = mat2(c, -s, s, c) * p.xz;
  p.y += sin(uTime * 0.4 + aRand * 6.28) * 0.012;
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vec4 mv = viewMatrix * wp;
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(aSize * uViewportHeight * projectionMatrix[1][1] * 0.5 / max(0.05, -mv.z), 1.0, 26.0);
  vec3 V = normalize(cameraPosition - wp.xyz);
  vec3 N = normalize(aNormal);
  float flash = pow(max(dot(reflect(-uLightDir, N), V), 0.0), 26.0);
  float twinkle = 0.5 + 0.5 * sin(uTime * 2.0 + aRand * 30.0);
  vColor = mix(vec3(1.0, 0.62, 0.12), vec3(1.0, 0.95, 0.75), flash);
  vAlpha = 0.18 + 0.65 * flash + 0.22 * twinkle;
}
`,Lh=`
precision highp float;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  // a small diamond flake with a bright core
  float d = abs(c.x) * 1.6 + abs(c.y) * 1.1;
  float a = smoothstep(0.5, 0.05, d) * vAlpha;
  float core = smoothstep(0.25, 0.0, d) * vAlpha;
  gl_FragColor = vec4(vColor * (a * 1.4 + core * 0.8), a);
}
`;function Rh(o){const e=o.quality==="high",t=ao(o.seed*41+11),n=new Ct,a=ca({quality:o.quality,fragment:Ah,glsl3:!0,defines:{STEPS:e?"40":"16"},uniforms:{uTime:{value:0},uNoise3D:{value:qc()}}});n.add(a);const s=new w(-.45,.75,.5).normalize(),r=e?6e3:2400,i=new Nt,c=new Float32Array(r*3),l=new Float32Array(r),u=new Float32Array(r),d=new Float32Array(r),h=new Float32Array(r*3);for(let g=0;g<r;g++){const x=g%3,S=Math.pow(t(),.8),z=S*Math.PI*2*1.6+x*Math.PI*2/3,M=.04+S*.32,y=(x-1)*.07+Math.sin(S*Math.PI*2+x)*.035+(t()-.5)*.02,P=.008+.012*(1-S);c[g*3]=Math.cos(z)*M+(t()-.5)*P,c[g*3+1]=y,c[g*3+2]=Math.sin(z)*M+(t()-.5)*P,l[g]=.006+Math.pow(t(),2)*.022,u[g]=t(),d[g]=.05+t()*.25;const C=t()*2-1,A=t()*2-1,L=t()*2-1,F=Math.hypot(C,A,L)||1;h[g*3]=C/F,h[g*3+1]=A/F,h[g*3+2]=L/F}i.setAttribute("position",new nt(c,3)),i.setAttribute("aSize",new nt(l,1)),i.setAttribute("aRand",new nt(u,1)),i.setAttribute("aSpeed",new nt(d,1)),i.setAttribute("aNormal",new nt(h,3));const p=new it({uniforms:{uTime:{value:0},uViewportHeight:{value:900},uLightDir:{value:s}},vertexShader:Nh,fragmentShader:Lh,transparent:!0,depthWrite:!1,blending:Dt}),f=new be(i,p);f.frustumCulled=!1,f.onBeforeRender=Mn(p),n.add(f);const m=new Ao(new Po({map:sn(),color:16756800,transparent:!0,opacity:.35,depthWrite:!1,blending:Dt}));m.scale.set(.55,.55,1),n.add(m);const v=new Ao(new Po({map:sn(),color:16773312,transparent:!0,opacity:.3,depthWrite:!1,blending:Dt}));return v.scale.set(.18,.18,1),n.add(v),la(n,g=>{a.material.uniforms.uTime.value=g,p.uniforms.uTime.value=g,n.rotation.y=g*.08,n.rotation.z=.1+Math.sin(g*.2)*.04})}const ir=`
${Ke}
uniform float uTime;
vec3 envColor(vec3 d) {
  float theta = atan(d.z, d.x);
  float phi = acos(clamp(d.y, -1.0, 1.0));
  float t = theta / 6.2831853 + phi / 3.14159265 * 0.5;
  vec3 col = hsv2rgb(vec3(fract(t * 1.35 + uTime * 0.010), 0.95, 1.0));
  float band = pow(abs(sin(phi * 5.0 + theta * 2.0 + uTime * 0.08)), 3.0);
  col *= 0.50 + 0.50 * band;
  col += vec3(1.0) * pow(max(dot(d, normalize(vec3(-0.3, 0.5, 0.8))), 0.0), 120.0) * 4.0;
  col += vec3(1.0) * pow(max(dot(d, normalize(vec3(0.6, -0.2, 0.7))), 0.0), 60.0) * 2.0;
  return col;
}
`,_h=`
precision highp float;
${ir}
varying vec3 vLocal;
varying vec3 vDir;
varying vec3 vCamLocal;
varying vec3 vWorld;
void main() {
  vec3 d = normalize(vLocal);
  float t = uTime * 0.03;
  // twelve mirrored sectors around the view axis
  vec3 front = normalize(vec3(0.0, 0.0, 1.0));
  float cosT = clamp(dot(d, front), -1.0, 1.0);
  float theta = acos(cosT);
  float az = atan(d.y, d.x);
  float sector = 6.2831853 / 12.0;
  float a = mod(az, sector) / sector;
  a = abs(a * 2.0 - 1.0);
  // a kaleidoscope pattern in the folded (a, theta) space
  vec2 p = vec2(a * 3.0, theta * 2.2);
  p = rot2(t * 0.5) * p;
  float r = length(p);
  float ang = atan(p.y, p.x);
  float petals = 0.5 + 0.5 * cos(ang * 6.0 + r * 4.0 - t * 2.0);
  float rings = 0.5 + 0.5 * sin(r * 8.0 - t * 3.0);
  float pattern = petals * rings;
  // full jewel colours that drift slowly
  float hue = fract(a * 0.50 + r * 0.15 + ang * 0.06 + t * 0.10);
  vec3 col = hsv2rgb(vec3(hue, 0.92, 1.0));
  col *= 0.35 + 0.65 * pattern;
  // bright facets
  col += vec3(1.0, 0.95, 0.9) * pow(pattern, 6.0) * 0.8;
  // dark veins between the petals
  col *= 0.55 + 0.45 * smoothstep(0.0, 0.25, pattern);
  // a warm glow at the centre
  col += vec3(1.0, 0.7, 0.3) * exp(-r * 2.0) * 0.3;
  gl_FragColor = vec4(col, 1.0);
}
`,Mi=`
varying vec3 vN;
varying vec3 vW;
varying vec3 vL;
void main() {
  vL = position;
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vW = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Eh=`
precision highp float;
${ir}
uniform vec3 uLightDir;
varying vec3 vN;
varying vec3 vW;
varying vec3 vL;
void main() {
  vec3 N = normalize(vN);
  vec3 V = normalize(cameraPosition - vW);
  vec3 I = -V;
  vec3 rr = refract(I, N, 1.0 / 2.40);
  vec3 gg = refract(I, N, 1.0 / 2.42);
  vec3 bb = refract(I, N, 1.0 / 2.44);
  vec3 refr;
  if (dot(rr, rr) < 0.0001) {
    vec3 R = reflect(I, N);
    refr = envColor(R) * 0.8;
  } else {
    refr = vec3(envColor(rr).r, envColor(gg).g, envColor(bb).b);
  }
  // clear glass body with rainbow fire inside
  vec3 col = vec3(0.30, 0.33, 0.40) + refr * 0.75;
  // sharp facet edges
  float edge = pow(max(1.0 - abs(dot(N, V)), 0.0), 2.0);
  col += vec3(0.95, 0.97, 1.0) * edge * 1.6;
  // Fresnel mirror
  float fres = pow(max(1.0 - max(dot(N, V), 0.0), 0.0), 3.0);
  vec3 R = reflect(I, N);
  col = mix(col, envColor(R) * 0.9, fres * 0.6);
  // white sparkle
  vec3 H = normalize(uLightDir + V);
  float spec = pow(max(dot(N, H), 0.0), 300.0);
  col += vec3(1.0) * spec * 10.0;
  gl_FragColor = vec4(col, 1.0);
}
`,kh=`
precision highp float;
${ir}
uniform vec3 uLightDir;
varying vec3 vN;
varying vec3 vW;
varying vec3 vL;
void main() {
  vec3 N = normalize(vN);
  vec3 V = normalize(cameraPosition - vW);
  float fres = pow(max(1.0 - abs(dot(N, V)), 0.0), 1.6);
  float h = fract(N.x * 0.6 + N.y * 0.4 + N.z * 0.3 + uTime * 0.05);
  vec3 col = hsv2rgb(vec3(h, 0.85, 1.0));
  vec3 H = normalize(uLightDir + V);
  float spec = pow(max(dot(N, H), 0.0), 120.0);
  col += vec3(1.0) * spec * 2.0;
  col += vec3(1.0) * fres * 0.8;
  gl_FragColor = vec4(col, 0.25 + fres * 0.55);
}
`,Dh=`
precision highp float;
${ir}
varying vec2 vUv;
void main() {
  float a = smoothstep(0.0, 0.25, vUv.x) * smoothstep(1.0, 0.75, vUv.x) * smoothstep(0.0, 0.4, vUv.y) * smoothstep(1.0, 0.6, vUv.y);
  vec3 col = hsv2rgb(vec3(vUv.x + uTime * 0.03, 0.85, 1.0));
  gl_FragColor = vec4(col, a * 0.30);
}
`;function Ih(o,e,t,n,a){const s=[],r=(h,p,f)=>{s.push(h.x,h.y,h.z,p.x,p.y,p.z,f.x,f.y,f.z)},i=[],c=[];for(let h=0;h<a;h++){const p=h/a*Math.PI*2;i.push(new w(Math.cos(p)*o,Math.sin(p)*o,0));const f=p+Math.PI/a;c.push(new w(Math.cos(f)*e,Math.sin(f)*e,t))}const l=new w(0,0,-.2),u=new w(0,0,t);for(let h=0;h<a;h++){const p=(h+1)%a;r(i[h],i[p],c[p]),r(i[h],c[p],c[h]),r(i[h],i[p],l),r(u,c[h],c[p])}const d=new Nt;return d.setAttribute("position",new Et(s,3)),d.computeVertexNormals(),d}function Fh(o){const e=o.quality==="high",t=ao(o.seed*53+5),n=new Ct,a=ca({quality:o.quality,fragment:_h,uniforms:{uTime:{value:0}}});n.add(a);const s=new w(-.35,.6,.7).normalize(),r=new it({uniforms:{uTime:{value:0},uLightDir:{value:s}},vertexShader:Mi,fragmentShader:Eh,side:Lt}),i=new $(Ih(.16,.035,.14,.2,16),r);i.rotation.set(-.55,.35,.1),n.add(i);const c=new $(new no(.01,1),new ee({color:16777215}));c.position.set(0,0,.142),i.add(c);const l=new it({uniforms:{uTime:{value:0},uLightDir:{value:s}},vertexShader:Mi,fragmentShader:kh,transparent:!0,depthWrite:!1,side:Lt,blending:Dt}),u=[new Vs(1,0),new uu(1,0),new no(1,0)],d=[],h=e?9:6;for(let C=0;C<h;C++){const A=u[C%u.length],L=new $(A,l),F=t()*2-1,R=t()*Math.PI*2,k=.2+Math.pow(t(),.7)*.2,W=Math.sqrt(1-F*F);L.position.set(Math.cos(R)*W*k,F*k,Math.sin(R)*W*k);const O=.016+t()*.024;L.scale.setScalar(O),L.rotation.set(t()*6.28,t()*6.28,t()*6.28),L.userData.spin=new w((t()-.5)*1.2,(t()-.5)*1.2,(t()-.5)*1.2),n.add(L),d.push({mesh:L,spin:L.userData.spin,phase:t()*6.28})}const p=new it({uniforms:{uTime:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,fragmentShader:Dh,transparent:!0,depthWrite:!1,side:Lt,blending:Dt}),f=[];for(let C=0;C<6;C++){const A=new $(new le(.62,.035),p);A.rotation.z=C/6*Math.PI+.2,A.rotation.y=.25,A.position.z=-.05,A.visible=!1,n.add(A),f.push(A)}const m=e?360:160,v=new Nt,g=new Float32Array(m*3),x=new Float32Array(m),S=new Float32Array(m);for(let C=0;C<m;C++){const A=t()*2-1,L=t()*Math.PI*2,F=Math.cbrt(t())*.4,R=Math.sqrt(1-A*A);g[C*3]=Math.cos(L)*R*F,g[C*3+1]=A*F,g[C*3+2]=Math.sin(L)*R*F,x[C]=.004+t()*.01,S[C]=t()}v.setAttribute("position",new nt(g,3)),v.setAttribute("aSize",new nt(x,1)),v.setAttribute("aRand",new nt(S,1));const z=new it({uniforms:{uTime:{value:0},uViewportHeight:{value:900}},vertexShader:`
      attribute float aSize;
      attribute float aRand;
      uniform float uTime;
      uniform float uViewportHeight;
      varying float vAlpha;
      varying vec3 vColor;
      void main() {
        vec3 p = position;
        p.y += sin(uTime * 0.3 + aRand * 6.28) * 0.02;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(aSize * uViewportHeight * projectionMatrix[1][1] * 0.5 / max(0.05, -mv.z), 1.0, 16.0);
        vAlpha = 0.3 + 0.7 * (0.5 + 0.5 * sin(uTime * 2.5 + aRand * 30.0));
        vColor = mix(vec3(0.7, 0.9, 1.0), vec3(1.0, 0.8, 1.0), aRand);
      }
    `,fragmentShader:`
      precision highp float;
      varying float vAlpha;
      varying vec3 vColor;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c) * 2.0;
        float a = exp(-d * d * 5.0) * vAlpha;
        gl_FragColor = vec4(vColor * a * 1.6, a);
      }
    `,transparent:!0,depthWrite:!1,blending:Dt}),M=new be(v,z);M.frustumCulled=!1,n.add(M);const y=new Ao(new Po({map:sn(),color:16777215,transparent:!0,opacity:.35,depthWrite:!1,blending:Dt}));y.scale.set(.4,.4,1),y.position.z=-.1,n.add(y);const P=new Ao(new Po({map:sn(),color:16777215,transparent:!0,opacity:.65,depthWrite:!1,blending:Dt}));return P.scale.set(.1,.1,1),P.position.set(0,.06,.1),n.add(P),la(n,(C,A)=>{a.material.uniforms.uTime.value=C,r.uniforms.uTime.value=C,l.uniforms.uTime.value=C,p.uniforms.uTime.value=C,z.uniforms.uTime.value=C,i.rotation.y=.35+C*.18,i.rotation.x=-.55+Math.sin(C*.3)*.08;for(const L of d)L.mesh.rotation.x+=L.spin.x*A,L.mesh.rotation.y+=L.spin.y*A,L.mesh.rotation.z+=L.spin.z*A,L.mesh.position.y+=Math.sin(C*.5+L.phase)*4e-4;for(let L=0;L<f.length;L++)f[L].rotation.z=L/6*Math.PI+.2+C*.05;n.rotation.y=C*.06})}const u0=[{id:"galaxy",name:"Spiral Galaxy",color:"#7b6cff",scale:1.12,build:Gu},{id:"ling",name:"Ling 3.3 Flash",color:"#2b59ff",landscape:!0,scale:1,build:Ju},{id:"blackhole",name:"Black Hole",color:"#ff8a3a",scale:1.22,build:id},{id:"planet",name:"Ringed Planet",color:"#ffb347",scale:1.18,build:ad},{id:"nebula",name:"Violet Nebula",color:"#ff6bd6",scale:1.02,build:pd},{id:"plasma",name:"Plasma Ball",color:"#66e0ff",scale:1.22,build:xd},{id:"ocean",name:"Ocean World",color:"#2fd4ff",scale:1,landscape:!0,build:_d},{id:"volcano",name:"Volcano Island",color:"#ff5a2a",scale:1,landscape:!0,build:Bd},{id:"snowglobe",name:"Snow Globe",color:"#bfe8ff",scale:1,landscape:!0,build:ef},{id:"geode",name:"Amethyst Geode",color:"#b06bff",scale:1,build:ff},{id:"dna",name:"DNA Helix",color:"#2fe0c0",build:Cf},{id:"clockwork",name:"Golden Clockwork",color:"#ffb347",build:If},{id:"cateye",name:"Cat's Eye",color:"#ff7ab8",build:Uf},{id:"aurora",name:"Northern Lights",color:"#5cffd0",scale:1.18,landscape:!0,build:Xf},{id:"lotus",name:"Lotus Flower",color:"#ff9ecf",scale:1,build:lh},{id:"city",name:"Midnight City",color:"#ffcf5c",scale:1,landscape:!0,build:wh},{id:"dragoneye",name:"Dragon's Eye",color:"#ff6a2a",build:Ph},{id:"golddust",name:"Golden Swirl",color:"#ffc24d",build:Rh},{id:"kaleidoscope",name:"Kaleidoscope",color:"#a06bff",build:Fh}],Zt=u0.map(({id:o,name:e,color:t})=>({id:o,name:e,color:t}));function Wh(o){return u0.find(e=>e.id===o)??u0[0]}const es=`
void discBasis(vec3 cv, out vec3 r, out vec3 u, out vec3 d) {
  d = normalize(-cv);
  r = normalize(cross(vec3(0.0, 1.0, 0.0), d));
  u = cross(d, r);
}
vec3 discNormal(vec3 cv, vec2 off) {
  vec3 r, u, d;
  discBasis(cv, r, u, d);
  return (r * off.x + u * off.y + d * sqrt(max(0.25 - dot(off, off), 0.0))) * 2.0;
}
`,Gh=`
uniform mat4 uRefractMatrix;
varying vec3 vCenter;
varying vec4 vRefractUv;
varying vec2 vOff;
${es}
void main() {
  vec3 center = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  vec4 cv = viewMatrix * vec4(center, 1.0);
  // A billboard at the front depth must be smaller than the sphere's great
  // circle, or it would cover more than the marble's silhouette.
  float dist = length(cv.xyz);
  float s = (dist - 0.5) * 0.5 / sqrt(max(dist * dist - 0.25, 1e-4));
  vec2 off = position.xy;
  vec3 dr, du, dd;
  discBasis(cv.xyz, dr, du, dd);
  vec3 viewPos = cv.xyz + (dr * off.x + du * off.y) * (2.0 * s) + dd * 0.5;
  // the front point is only needed to project the refraction UV
  float rr = dot(off, off);
  vec3 nView = discNormal(cv.xyz, off);
  mat3 vm = mat3(viewMatrix);
  vec3 nWorld = vec3(dot(vm[0], nView), dot(vm[1], nView), dot(vm[2], nView));
  vec3 front = center + nWorld * 0.5;
  vCenter = center;
  vRefractUv = uRefractMatrix * vec4(front, 1.0);
  vOff = off;
  gl_Position = projectionMatrix * vec4(viewPos, 1.0);
}
`,jc=`
#if defined(ENV_CUBE)
uniform samplerCube uEnv;
#elif defined(ENV_EQUIRECT)
uniform sampler2D uEnv;
#endif

vec3 sampleEnv(vec3 d) {
  #if defined(ENV_CUBE)
    return textureCube(uEnv, d).rgb;
  #elif defined(ENV_EQUIRECT)
    float u = atan(d.z, d.x) / 6.2831853 + 0.5;
    float v = asin(clamp(d.y, -1.0, 1.0)) / 3.14159265 + 0.5;
    return texture2D(uEnv, vec2(u, v)).rgb;
  #else
    float h = clamp(d.y * 0.5 + 0.5, 0.0, 1.0);
    return mix(vec3(0.95, 0.78, 0.58), vec3(0.32, 0.52, 0.78), pow(h, 0.8));
  #endif
}

float hash31(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.11, 0.27, 0.43));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

// A soft studio light in a direction: a soft elliptical patch with a bright core.
float softbox(vec3 d, vec3 axis, float halfW, float halfH) {
  float a = dot(d, axis);
  if (a < 0.0) return 0.0;
  vec3 t = normalize(cross(axis, vec3(0.0, 1.0, 0.0)));
  vec3 b = cross(axis, t);
  float x = dot(d, t) / a;
  float y = dot(d, b) / a;
  float r = length(vec2(x / halfW, y / halfH));
  return smoothstep(1.0, 0.0, r) * smoothstep(0.0, 0.35, a);
}
`,Vh=`
precision highp float;
uniform sampler2D uRefractTex;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uTint;
uniform vec3 uRimColor;
uniform float uTime;
uniform float uUseRT;
varying vec3 vCenter;
varying vec4 vRefractUv;
varying vec2 vOff;

${jc}
${es}

void main() {
  if (dot(vOff, vOff) > 0.25) discard;
  // analytic sphere normal, per fragment (a per-vertex normal would average
  // to zero in the middle of the quad)
  float rr = dot(vOff, vOff);
  vec3 nView = discNormal((viewMatrix * vec4(vCenter, 1.0)).xyz, vOff);
  mat3 vm = mat3(viewMatrix);
  vec3 N = normalize(vec3(dot(vm[0], nView), dot(vm[1], nView), dot(vm[2], nView)));
  vec3 vWorldPos = vCenter + N * 0.5;
  vec3 V = normalize(cameraPosition - vWorldPos);
  float NdV = clamp(dot(N, V), 0.0, 1.0);
  float inv = 1.0 - NdV;
  float fres = pow(inv, 5.0);
  vec3 R = reflect(-V, N);
  vec3 env = sampleEnv(R);
  vec3 refr = refract(-V, N, 0.66);
  vec3 envR = sampleEnv(refr);

  // the glass is thick at the silhouette: a dark, dense edge with a bright line
  float edge = smoothstep(0.82, 1.0, inv);
  float rim = smoothstep(0.965, 1.0, inv);

  // a crisp window highlight and a soft second reflection below it
  vec3 winAxis = normalize(vec3(-0.55, 0.62, 0.56));
  float win = softbox(R, winAxis, 0.045, 0.075);
  float winSoft = softbox(R, winAxis, 0.17, 0.23);
  float win2 = softbox(R, normalize(vec3(0.58, -0.42, 0.70)), 0.10, 0.13);

  vec3 H = normalize(V + uSunDir);
  float ndh = max(dot(N, H), 0.0);
  float spec = pow(ndh, 4000.0) * 10.0;
  float glow = pow(ndh, 120.0) * 0.16;

  // fine dust / tiny specks, static in world space
  float marks = smoothstep(0.9972, 1.0, hash31(floor(vWorldPos * 340.0))) * 0.5;

  vec3 glassCol = uTint * (0.004 + 0.014 * inv);
  glassCol += env * (0.030 + 0.50 * fres);
  glassCol += envR * 0.030 * uTint;
  glassCol += vec3(1.0, 0.97, 0.92) * (win * 1.10 + winSoft * 0.09 + win2 * 0.14);
  glassCol += uSunColor * (spec + glow);
  glassCol += mix(uRimColor, vec3(1.0), 0.72) * rim * 1.05;
  glassCol += vec3(marks) * 0.030;
  glassCol *= 1.0 - 0.22 * edge;

  float alpha = 0.012 + fres * 0.60 + spec * 0.30 + rim * 0.30 + win * 0.14 + winSoft * 0.03;

  if (uUseRT > 0.5) {
    vec2 uv = vRefractUv.xy / max(vRefractUv.w, 0.0001);
    uv = uv * 0.5 + 0.5;
    // magnify the world, then bend it like a thick lens, harder at the edge
    vec2 c = uv - 0.5;
    float r2 = dot(c, c);
    uv = 0.5 + c * (0.94 - 0.12 * smoothstep(0.0, 0.22, r2));
    uv += nView.xy * 0.022;
    vec4 rt = texture2D(uRefractTex, clamp(uv, 0.002, 0.998));
    vec3 rtCol = rt.rgb / max(rt.a, 0.001);
    rtCol *= mix(vec3(1.0), uTint, 0.06) * (1.0 - 0.26 * edge);
    glassCol = rtCol * 0.98 + glassCol * 0.34;
    alpha = max(rt.a, alpha);
  }

  gl_FragColor = vec4(glassCol, clamp(alpha, 0.0, 1.0));
}
`,Uh=`
precision highp float;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uTint;
uniform vec3 uRimColor;
uniform float uTime;
varying vec3 vCenter;
varying vec4 vRefractUv;
varying vec2 vOff;

${jc}
${es}

void main() {
  if (dot(vOff, vOff) > 0.25) discard;
  float rr = dot(vOff, vOff);
  vec3 nView = discNormal((viewMatrix * vec4(vCenter, 1.0)).xyz, vOff);
  mat3 vm = mat3(viewMatrix);
  vec3 N = normalize(vec3(dot(vm[0], nView), dot(vm[1], nView), dot(vm[2], nView)));
  vec3 vWorldPos = vCenter + N * 0.5;
  vec3 V = normalize(cameraPosition - vWorldPos);
  float NdV = clamp(dot(N, V), 0.0, 1.0);
  float inv = 1.0 - NdV;
  // the glass edge: a soft dark band in the gap, a thin bright fresnel line
  // at the very outside, and almost nothing over the little world
  float edge = smoothstep(0.62, 1.0, inv);
  float rim = smoothstep(0.86, 1.0, inv);
  float fres = pow(inv, 5.0);
  vec3 R = reflect(-V, N);
  vec3 env = sampleEnv(R);
  vec3 H = normalize(V + uSunDir);
  float spec = pow(max(dot(N, H), 0.0), 3000.0) * 8.0;
  float glow = pow(max(dot(N, H), 0.0), 120.0) * 0.10;
  vec3 col = uTint * (0.004 + 0.008 * inv);
  col += env * (0.006 + 0.12 * fres);
  col += mix(uRimColor, vec3(1.0), 0.75) * rim * 0.85;
  col += uSunColor * (spec + glow);
  col *= 1.0 - 0.35 * edge;
  float alpha = fres * 0.22 + rim * 0.45 + edge * 0.26;
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
}
`,Oh=`
varying vec3 vWorldPos;
varying vec3 vNormalW;
void main() {
  #ifdef USE_INSTANCING
    mat4 im = instanceMatrix;
  #else
    mat4 im = mat4(1.0);
  #endif
  vec4 wp = modelMatrix * im * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vNormalW = normalize(mat3(modelMatrix) * mat3(im) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Bh=`
precision highp float;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uTime;
varying vec3 vWorldPos;
varying vec3 vNormalW;
void main() {
  vec3 N = normalize(vNormalW);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float ndv = abs(dot(N, V));
  float fres = pow(max(1.0 - ndv, 0.0), 2.2);
  vec3 H = normalize(V + uSunDir);
  float spec = pow(max(dot(N, H), 0.0), 220.0);
  // a tiny lens: dark centre, bright thin rim, one hard glint
  vec3 col = mix(vec3(0.015, 0.022, 0.035), vec3(0.85, 0.92, 1.0), fres);
  col += uSunColor * spec * 3.0;
  float alpha = 0.06 + fres * 0.45 + spec * 0.45;
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
}
`,Hh=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,$h=`
precision highp float;
uniform float uTime;
uniform vec3 uColor;
varying vec2 vUv;
void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  float a = atan(p.y, p.x);
  // thin bright ring at the contact edge, a softer second ring, and filaments
  float ring = exp(-pow((r - 0.60) / 0.050, 2.0));
  float ring2 = exp(-pow((r - 0.82) / 0.085, 2.0)) * 0.45;
  float fil = 0.0;
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float w = sin(a * (3.0 + fi * 2.0) + fi * 2.1 + uTime * 0.12) * 0.5 + 0.5;
    float rr = 0.26 + 0.17 * fi + w * 0.10;
    fil += exp(-pow((r - rr) / 0.030, 2.0)) * (0.32 - fi * 0.07);
  }
  float fade = smoothstep(1.0, 0.12, r);
  vec3 col = uColor * (ring * 0.9 + ring2 * 0.5 + fil * 0.7);
  float alpha = (ring * 0.50 + ring2 * 0.28 + fil * 0.32) * fade;
  gl_FragColor = vec4(col, alpha);
}
`;class qh{group=new Ct;shellFront;bubbles;caustic;rt;rtCamera;quality;layer;shellMat;bubbleMat;causticMat;shared;rtDirty={value:!0};tmpPos=new w;tmpCamPos=new w;tmpDir=new w;tmpColor=new I;refractMatrix=new se;invRot=new Ft;flatQuat=new Ft().setFromEuler(new _e(-Math.PI/2,0,0));down=new w(0,-.5,0);envMap=null;rtSize;constructor(e){const{quality:t,layer:n,tint:a,rim:s,seed:r}=e;this.quality=t,this.layer=n,this.rtSize=t==="high"?512:0;const i=t==="high";this.shared={uEnv:{value:null},uSunDir:{value:Bc.clone()},uSunColor:{value:Lu.clone()},uTint:{value:a.clone()},uRimColor:{value:s.clone()},uTime:{value:0},uUseRT:{value:i?1:0},uRefractTex:{value:null},uRefractMatrix:{value:this.refractMatrix}},this.shellMat=new it({uniforms:{...this.shared},vertexShader:Gh,fragmentShader:i?Vh:Uh,transparent:!0,depthWrite:!1,depthTest:!0,side:ta,blending:Vo}),this.bubbleMat=new it({uniforms:{uSunDir:this.shared.uSunDir,uSunColor:this.shared.uSunColor,uTime:this.shared.uTime},vertexShader:Oh,fragmentShader:Bh,transparent:!0,depthWrite:!1,depthTest:!0,side:ta,blending:Vo}),this.causticMat=new it({uniforms:{uTime:this.shared.uTime,uColor:{value:new I(16770744)}},vertexShader:Hh,fragmentShader:$h,transparent:!0,depthWrite:!1,depthTest:!0,side:Lt,blending:Dt});const c=new le(1,1);this.shellFront=new $(c,this.shellMat),this.shellFront.renderOrder=10,this.shellFront.layers.set(0),this.shellFront.frustumCulled=!1;const l=An(r*7919+17),u=i?14:7,d=new no(1,1);this.bubbles=new Ut(d,this.bubbleMat,u),this.bubbles.renderOrder=5,this.bubbles.layers.set(i?n:0),this.bubbles.frustumCulled=!1;const h=new se,p=new Ft,f=new w,m=new w;for(let g=0;g<u;g++){let x=l()*2-1,S=l()*2-1,z=l()*2-1;const M=Math.hypot(x,S,z)||1;x/=M,S/=M,z/=M;const y=.4+l()*.075;f.set(x*y,S*y,z*y);const P=.003+l()*l()*.012;m.set(P,P,P),p.setFromEuler(new _e(l()*6.28,l()*6.28,l()*6.28)),h.compose(f,p,m),this.bubbles.setMatrixAt(g,h)}this.bubbles.instanceMatrix.needsUpdate=!0,this.caustic=new $(new Ue(.42,48),this.causticMat),this.caustic.renderOrder=2,this.caustic.layers.set(0),this.caustic.frustumCulled=!1,this.group.add(this.shellFront,this.bubbles,this.caustic),this.rt=i?new Za(this.rtSize,this.rtSize,{minFilter:ie,magFilter:ie,format:Ze,type:po,depthBuffer:!0,stencilBuffer:!1,samples:4}):null,this.rt&&(this.rt.texture.name="marble-refraction",this.shared.uRefractTex.value=this.rt.texture),this.rtCamera=new R0(2*Math.atan(.5/3)*180/Math.PI,1,.1,10),this.rtCamera.layers.set(n);const v=(g,x,S)=>{if(!this.rt||!this.rtDirty.value||S===this.rtCamera)return;this.rtDirty.value=!1,this.group.getWorldPosition(this.tmpPos),S.getWorldPosition(this.tmpCamPos),this.tmpDir.subVectors(this.tmpCamPos,this.tmpPos);const z=this.tmpDir.length();if(z<1e-4)return;this.tmpDir.multiplyScalar(1/z),this.rtCamera.position.copy(this.tmpPos).addScaledVector(this.tmpDir,3),this.rtCamera.up.set(0,1,0),Math.abs(this.tmpDir.y)>.94&&this.rtCamera.up.set(0,0,1),this.rtCamera.lookAt(this.tmpPos),this.rtCamera.updateMatrixWorld(),this.rtCamera.updateProjectionMatrix(),this.refractMatrix.multiplyMatrices(this.rtCamera.projectionMatrix,this.rtCamera.matrixWorldInverse);const M=g.getRenderTarget(),y=g.getClearColor(this.tmpColor),P=g.getClearAlpha(),C=g.toneMapping,A=x.background,L=x.fog,F=g.shadowMap.autoUpdate,R=g.xr.enabled;g.shadowMap.autoUpdate=!1,g.xr.enabled=!1,g.toneMapping=_0,g.setClearColor(0,1),x.background=null,x.fog=null,g.setRenderTarget(this.rt),g.clear(),g.render(x,this.rtCamera),g.setRenderTarget(M),g.setClearColor(y,P),g.toneMapping=C,x.background=A,x.fog=L,g.shadowMap.autoUpdate=F,g.xr.enabled=R};this.shellFront.onBeforeRender=(g,x,S)=>{v(g,x,S)}}setEnvironment(e){this.envMap=e;const t={};e.mapping===Ic||e.mapping===du?t.ENV_CUBE="":e.mapping===fu&&(t.ENV_EQUIRECT="");for(const n of[this.shellMat]){const a=JSON.stringify(n.defines??{})!==JSON.stringify(t);n.defines=t,n.uniforms.uEnv.value=e,a&&(n.needsUpdate=!0)}}setRenderTargetSize(e){!this.rt||this.rtSize===e||(this.rtSize=e,this.rt.setSize(e,e),this.shared.uRefractTex.value=this.rt.texture,this.rtDirty.value=!0)}update(e,t,n,a){this.group.quaternion.copy(n),this.shared.uTime.value=e,this.invRot.copy(n).invert(),this.caustic.position.copy(this.down).applyQuaternion(this.invRot),this.caustic.quaternion.copy(this.invRot).multiply(this.flatQuat),this.quality==="high"&&(this.rtDirty.value=!0)}dispose(){this.shellFront.geometry.dispose(),this.bubbles.geometry.dispose(),this.caustic.geometry.dispose(),this.shellMat.dispose(),this.bubbleMat.dispose(),this.causticMat.dispose(),this.rt?.dispose(),this.envMap=null}}const d0=new Set;function Yh(){for(let o=1;o<=30;o++)if(!d0.has(o))return d0.add(o),o;return 1}function jh(o){let e=2166136261;for(let t=0;t<o.length;t++)e^=o.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}class Qh{seed;landscape;prevRot=new Ft;inv=new Ft;dq=new Ft;tilt=new ve;tiltVel=new ve;lastDir=new ve(0,1);euler=new _e;init=!1;constructor(e,t){this.seed=e,this.landscape=t}update(e,t,n,a,s){this.init||(this.prevRot.copy(n),this.init=!0),this.inv.copy(this.prevRot).invert(),this.dq.copy(n).multiply(this.inv),this.prevRot.copy(n);const r=eo.clamp(this.dq.w,-1,1),i=2*Math.acos(r),c=Math.sqrt(Math.max(0,1-r*r));let l=0,u=0;c>1e-5&&t>1e-5&&(l=this.dq.x/c*(i/t),u=this.dq.z/c*(i/t));let d=u,h=-l;const p=Math.hypot(d,h);p>1e-4&&this.lastDir.set(d/p,h/p);const f=this.landscape?.1:.28,m=this.landscape?.004:.01;let v=-this.lastDir.x*a*m,g=-this.lastDir.y*a*m;const x=Math.hypot(v,g);x>f&&(v*=f/x,g*=f/x);const S=this.landscape?140:55,z=this.landscape?22:8;this.tiltVel.x+=(v-this.tilt.x)*S*t,this.tiltVel.y+=(g-this.tilt.y)*S*t,this.tiltVel.multiplyScalar(Math.exp(-z*t)),this.tilt.addScaledVector(this.tiltVel,t);const M=this.tilt.length();M>f&&this.tilt.multiplyScalar(f/M),this.euler.set(this.tilt.y,0,-this.tilt.x,"XYZ"),s.quaternion.setFromEuler(this.euler),s.position.set(0,0,0)}}const Xh={galaxy:{high:1.0719999470000774,race:1.0719999470000774},ling:{high:1.0029598807699345,race:1.0029598807699345},blackhole:{high:null,race:null},planet:{high:1.0941413660374208,race:1.0941413660374208},nebula:{high:1.81185913190688,race:1.81185913190688},plasma:{high:1.1677142306821,race:1.1677142306821},ocean:{high:.9281383846787783,race:.9531100265967942},volcano:{high:.9670102801020429,race:.967010272023859},snowglobe:{high:.9266730145179739,race:.9394394353073062},geode:{high:.9474747212709743,race:.9474747212709743},dna:{high:.997872308283075,race:.997872308283075},clockwork:{high:.997872308283075,race:.997872308283075},cateye:{high:.9978723082830747,race:.9978723082830747},aurora:{high:null,race:null},lotus:{high:.9670102801020429,race:.9670102720238591},city:{high:.9649642945307715,race:.967010272023859},dragoneye:{high:.997872308283075,race:.997872308283075},golddust:{high:.9978723082830748,race:.9978723082830748},kaleidoscope:{high:.9978723082830748,race:.9978723082830748}};function Bs(o,e="high"){const t=Wh(o),n=jh(o),a=new I(t.color),s=a.clone().lerp(new I(16777215),.62),r=a.clone().lerp(new I(16777215),.62),i=Yh(),c=new qh({quality:e,layer:i,tint:s,rim:r,seed:n}),l=t.scale??1,u=t.build({quality:e,seed:n,color:a,scale:l});let d=1/0;const h=Xh[t.id];if(h){const x=h[e];d=x===null?1/0:x,u.update(0,0,0)}else if(!u.group.userData.noFit)for(let x=0;x<=12;x+=.5)u.update(x,0,0),d=Math.min(d,_u(u.group,.469));const p=Math.min(l,d);u.group.scale.setScalar(p),p!==1&&u.group.traverse(x=>{x!==u.group&&x.userData.noFit&&x.scale.setScalar(1/p)}),e==="high"&&u.group.traverse(x=>x.layers.set(i));const f=new Ct;f.name="interior",f.add(u.group);const m=new Ct;m.name=`marble-${o}`,m.add(c.group,f);const v=new Qh(n,!!t.landscape);let g=!1;return{group:m,upright:!!t.landscape,update(x,S,z,M,y){g||(c.update(x,S,z,M),v.update(x,Math.max(S,0),z,M,f),u.update(x,S,M))},setEnvironment(x){c.setEnvironment(x)},dispose(){g||(g=!0,d0.delete(i),u.dispose(),c.dispose())},setRenderTargetSize(x){c.setRenderTargetSize(x)}}}const Zh=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
}
`,Kh=`
precision highp float;
uniform vec3 uSunDir;
varying vec3 vDir;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(17.3, 9.1);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 zenith = vec3(0.16, 0.36, 0.68);
  vec3 mid = vec3(0.55, 0.68, 0.82);
  vec3 horizon = vec3(1.0, 0.80, 0.58);
  vec3 ground = vec3(0.42, 0.31, 0.22);

  vec3 col = mix(horizon, mid, smoothstep(0.0, 0.22, h));
  col = mix(col, zenith, smoothstep(0.18, 0.75, h));
  col = mix(ground, col, smoothstep(-0.10, 0.015, h));

  // warm late-afternoon sun
  float sun = max(dot(d, uSunDir), 0.0);
  col += vec3(1.0, 0.80, 0.52) * pow(sun, 1200.0) * 14.0;
  col += vec3(1.0, 0.68, 0.38) * pow(sun, 18.0) * 0.45;
  col += vec3(1.0, 0.55, 0.28) * pow(sun, 3.0) * 0.10;

  // soft high clouds
  if (h > 0.0) {
    vec2 uv = d.xz / (h + 0.22) * 0.55;
    float cl = fbm(uv * 1.6 + vec2(3.1, 1.7));
    cl = smoothstep(0.52, 0.78, cl) * smoothstep(0.0, 0.18, h) * (1.0 - smoothstep(0.55, 0.95, h));
    vec3 cloudCol = mix(vec3(1.0, 0.86, 0.74), vec3(1.0, 0.97, 0.92), smoothstep(0.0, 0.5, h));
    col = mix(col, cloudCol, cl * 0.55);
  }

  gl_FragColor = vec4(col, 1.0);
}
`,bi=new WeakMap;function Jh(o){const e=bi.get(o);if(e)return e;const t=new an,n=new kt(100,48,24),a=new it({uniforms:{uSunDir:{value:Bc.clone()}},vertexShader:Zh,fragmentShader:Kh,side:Ee,depthWrite:!1}),s=new $(n,a);t.add(s);const r=new le(300,300),i=new ee({color:13215864}),c=new $(r,i);c.rotation.x=-Math.PI/2,c.position.y=-2,t.add(c);const l=new hu(256,{generateMipmaps:!0,minFilter:Pn,magFilter:ie}),u=new pu(.1,200,l);u.position.set(0,1,0);const d=o.toneMapping;o.toneMapping=_0,u.update(o,t),o.toneMapping=d;const h=l.texture;return h.mapping=Ic,h.name="marble-sky-environment",n.dispose(),a.dispose(),r.dispose(),i.dispose(),bi.set(o,h),h}const tp=`
precision highp float;
varying vec2 vUv;
void main() {
  vec2 p = vUv - 0.5;
  float r = length(p);
  vec3 col = mix(vec3(0.07, 0.09, 0.16), vec3(0.01, 0.01, 0.02), smoothstep(0.0, 0.75, r));
  col += vec3(0.30, 0.18, 0.09) * exp(-r * r * 7.0) * 0.55;
  gl_FragColor = vec4(col, 1.0);
}
`,ep=`
precision highp float;
varying vec2 vUv;
void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float grain = sin(p.x * 70.0 + sin(p.y * 9.0) * 2.5) * 0.5 + 0.5;
  vec3 col = mix(vec3(0.72, 0.56, 0.38), vec3(0.86, 0.72, 0.52), grain * 0.5);
  col *= 0.75 + 0.25 * (1.0 - length(p));
  gl_FragColor = vec4(col, 1.0);
}
`,op=`
precision highp float;
varying vec2 vUv;
void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  float a = smoothstep(1.0, 0.1, r) * 0.55;
  gl_FragColor = vec4(0.0, 0.0, 0.0, a);
}
`,Pr=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Si=new Map;function np(o,e,t){const n=`${e}:${t}`,a=Si.get(n);if(a){const y=document.createElement("canvas");return y.width=t,y.height=t,y.getContext("2d").drawImage(a,0,0),y}const s=document.createElement("canvas");s.width=t,s.height=t;const r=s.getContext("2d");r.fillStyle="#05060a",r.fillRect(0,0,t,t);const i=new an,c=new R0(30,1,.1,100);c.position.set(.55,.45,2),c.lookAt(0,0,0);const l=new $(new le(12,12),new it({vertexShader:Pr,fragmentShader:tp,depthWrite:!1}));l.position.z=-4,i.add(l);const u=new $(new Ue(1.4,64),new it({vertexShader:Pr,fragmentShader:ep}));u.rotation.x=-Math.PI/2,u.position.y=-.5,i.add(u);const d=new $(new Ue(.55,32),new it({vertexShader:Pr,fragmentShader:op,transparent:!0,depthWrite:!1}));d.rotation.x=-Math.PI/2,d.position.y=-.49,i.add(d);const h=Bs(e,"high");h.setEnvironment(Jh(o)),h.setRenderTargetSize?.(t*2);const p=new Ft().setFromEuler(new _e(.4,.6,.2));h.update(1.2,0,p,0,c),i.add(h.group);const f=t*2,m=new Za(f,f,{minFilter:ie,magFilter:ie,format:Ze,type:po,depthBuffer:!0,samples:4});m.texture.colorSpace=ae;const v=o.getRenderTarget(),g=o.getClearColor(new I),x=o.getClearAlpha();o.setRenderTarget(m),o.setClearColor(329226,1),o.clear(),o.render(i,c);const S=new Uint8Array(f*f*4);o.readRenderTargetPixels(m,0,0,f,f,S),o.setRenderTarget(v),o.setClearColor(g,x);const z=r.createImageData(t,t);for(let y=0;y<t;y++){const P=(t-1-y)*2;for(let C=0;C<t;C++){const A=C*2,L=(y*t+C)*4;let F=0,R=0,k=0;for(let W=0;W<2;W++)for(let O=0;O<2;O++){const ct=((P+W)*f+(A+O))*4;F+=S[ct],R+=S[ct+1],k+=S[ct+2]}z.data[L]=F>>2,z.data[L+1]=R>>2,z.data[L+2]=k>>2,z.data[L+3]=255}}r.putImageData(z,0,0),h.dispose(),l.geometry.dispose(),l.material.dispose(),u.geometry.dispose(),u.material.dispose(),d.geometry.dispose(),d.material.dispose(),m.dispose();const M=document.createElement("canvas");return M.width=t,M.height=t,M.getContext("2d").drawImage(s,0,0),Si.set(n,M),s}const f0=512,h0=300,ap=f0/h0;function hs(o,e,t,n,a){o.beginPath(),o.ellipse(e+n/2,t+a/2,n/2,a/2,0,0,Math.PI*2)}function sp(o){const{width:e,chain:t=.35,anisotropy:n=4}=o,a=e/ap,s=document.createElement("canvas");s.width=f0,s.height=h0;const r=s.getContext("2d"),i=new Ka(s);i.colorSpace=ae,i.anisotropy=n,i.minFilter=Pn,i.magFilter=ie,i.generateMipmaps=!0;const c=new Ct;c.name="brass-tag";const l=new Ct;l.name="brass-tag-swing",c.add(l);const u=new le(1,1),d=new oe({map:i,transparent:!0,alphaTest:.02,side:Lt,metalness:.62,roughness:.3,envMapIntensity:1.15}),h=new $(u,d);h.scale.set(e,a,1),h.position.set(0,-t-a/2,0),h.renderOrder=6,l.add(h);const p=new Kt(.008,.008,t,6,1),f=new oe({color:13214554,metalness:1,roughness:.28}),m=new $(p,f);m.position.set(0,-t/2,0),m.renderOrder=5,l.add(m);const v=new Cn(e*.035,e*.009,5,14),g=new oe({color:14267242,metalness:1,roughness:.24});for(const z of[0,-t]){const M=new $(v,g);M.position.set(0,z,0),M.renderOrder=7,l.add(M)}let x="";function S(z){const M=f0,y=h0;r.clearRect(0,0,M,y);const P=r.createLinearGradient(0,0,M*.4,y);P.addColorStop(0,"#f2dcaa"),P.addColorStop(.32,"#ddb971"),P.addColorStop(.68,"#bb8c48"),P.addColorStop(1,"#96692f"),hs(r,8,8,M-16,y-16),r.fillStyle=P,r.fill(),r.save(),hs(r,8,8,M-16,y-16),r.clip();const C=r.createLinearGradient(0,8,0,y-8);C.addColorStop(0,"rgba(255,250,230,0.6)"),C.addColorStop(.3,"rgba(255,242,205,0.1)"),C.addColorStop(.65,"rgba(90,58,24,0.04)"),C.addColorStop(1,"rgba(70,44,16,0.3)"),r.fillStyle=C,r.fillRect(0,0,M,y),r.restore(),hs(r,8,8,M-16,y-16),r.lineWidth=6,r.strokeStyle="rgba(84,54,20,0.85)",r.stroke(),hs(r,17,17,M-34,y-34),r.lineWidth=2,r.strokeStyle="rgba(255,246,218,0.5)",r.stroke(),r.beginPath(),r.arc(M/2,46,11,0,Math.PI*2),r.fillStyle="#2a1a0c",r.fill(),r.lineWidth=4,r.strokeStyle="#e2bd78",r.stroke();const A=z.length>0?z:"—";let L=104;r.font=`600 ${L}px "Outfit Variable", "Outfit", sans-serif`;const F=M-150,R=r.measureText(A).width;R>F&&(L=Math.floor(L*F/R),r.font=`600 ${L}px "Outfit Variable", "Outfit", sans-serif`),r.textAlign="center",r.textBaseline="middle",r.fillStyle="rgba(255,246,218,0.5)",r.fillText(A,M/2,y/2+22+2),r.fillStyle="#2b1a0b",r.fillText(A,M/2,y/2+22),i.needsUpdate=!0}return S(""),{group:c,swing:l,setName(z){z!==x&&(x=z,S(z))},redraw(){S(x)},dispose(){u.dispose(),d.dispose(),i.dispose(),p.dispose(),f.dispose(),v.dispose(),g.dispose()}}}function rp(o){const e=document.createElement("div");e.className="choose",e.innerHTML=`
    <div class="choose__scrim choose__scrim--top"></div>
    <div class="choose__scrim choose__scrim--bottom"></div>
    <h1 class="choose__title"><span class="choose__title-maker">LING 3.3 FLASH</span><span class="choose__title-game">MARBLE RUN</span></h1>
    <p class="choose__credit"><b>Built by Ling 3.3 Flash</b><span>Finishing touches by Claude</span><span>Access sponsored by Ant Ling</span></p>
    <button class="choose__nav choose__nav--left" type="button" aria-label="Previous marble">
      <svg viewBox="0 0 96 24" aria-hidden="true">
        <path d="M94 12H12" />
        <path d="M22 4l-9 8 9 8" />
      </svg>
    </button>
    <button class="choose__nav choose__nav--right" type="button" aria-label="Next marble">
      <svg viewBox="0 0 96 24" aria-hidden="true">
        <path d="M2 12h82" />
        <path d="M74 4l9 8-9 8" />
      </svg>
    </button>
    <div class="choose__design">
      <div class="choose__design-name">Saturnine</div>
      <div class="choose__name-row">
        <div class="choose__name-line">
          <span class="choose__hint">Your name</span>
          <span class="choose__text"></span>
          <span class="choose__caret"></span>
          <input class="choose__input" type="text" maxlength="15" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" aria-label="Your name" />
        </div>
        <button class="choose__add" type="button">Add player</button>
      </div>
    </div>
    <button class="choose__race" type="button">Race</button>
  `,o.appendChild(e),e.querySelector(".choose__title");const t=e.querySelector(".choose__design-name"),n=e.querySelector(".choose__name-line"),a=e.querySelector(".choose__text"),s=e.querySelector(".choose__input"),r=e.querySelector(".choose__add"),i=e.querySelector(".choose__race"),c=e.querySelector(".choose__nav--left"),l=e.querySelector(".choose__nav--right");let u=!1,d=0,h=!1;const p={root:e,onAdd:null,onRace:null,onName:null,onNav:null,onChar:null,onBackspace:null,onFirstTouch:null,setActive(){u||h||(u=!0,e.classList.add("is-active"))},setDesign(C,A){t.textContent=C,e.style.setProperty("--accent",A)},setName(C){const A=C.slice(0,14);a.textContent=A,e.classList.toggle("has-text",A.length>0),s.value!==A&&(s.value=A),s.setAttribute("aria-label",A.length>0?`Your name, ${A}`:"Your name")},getName(){return s.value},focusName(){h||s.focus({preventScroll:!0})},show(){h||(window.clearTimeout(d),e.classList.remove("is-hidden"))},hide(){return h?Promise.resolve():(e.classList.add("is-hidden"),new Promise(C=>{d=window.setTimeout(C,340)}))},dispose(){h||(h=!0,window.clearTimeout(d),window.removeEventListener("keydown",f),s.removeEventListener("keydown",m),s.removeEventListener("input",v),s.removeEventListener("focus",g),s.removeEventListener("blur",x),e.removeEventListener("pointerdown",S),r.removeEventListener("click",z),i.removeEventListener("click",M),c.removeEventListener("click",y),l.removeEventListener("click",P),e.remove())}};function f(C){if(h)return;const A=C.target;if(A!==s&&!(A&&A.tagName==="BUTTON"&&(C.key==="Enter"||C.key===" "))&&!(C.metaKey||C.ctrlKey||C.altKey)){if(p.onFirstTouch?.(),C.key==="Enter"){C.preventDefault(),p.onAdd?.();return}if(C.key==="ArrowLeft"||C.key==="ArrowUp"){C.preventDefault(),p.onNav?.(-1);return}if(C.key==="ArrowRight"||C.key==="ArrowDown"){C.preventDefault(),p.onNav?.(1);return}if(C.key==="Backspace"){C.preventDefault(),p.onBackspace?.();return}C.key.length===1&&(C.preventDefault(),p.onChar?.(C.key),p.focusName())}}function m(C){C.key==="Enter"?(C.preventDefault(),p.onAdd?.()):C.key==="ArrowLeft"||C.key==="ArrowUp"?(C.preventDefault(),p.onNav?.(-1)):C.key==="ArrowRight"||C.key==="ArrowDown"?(C.preventDefault(),p.onNav?.(1)):C.key==="Escape"&&s.blur()}function v(){p.onName?.(s.value.slice(0,14))}function g(){n.classList.add("is-focused"),p.onFirstTouch?.()}function x(){n.classList.remove("is-focused")}function S(){p.onFirstTouch?.()}function z(){p.onFirstTouch?.(),p.onAdd?.()}function M(){p.onFirstTouch?.(),p.onRace?.()}function y(){p.onFirstTouch?.(),p.onNav?.(-1)}function P(){p.onFirstTouch?.(),p.onNav?.(1)}return window.addEventListener("keydown",f),s.addEventListener("keydown",m),s.addEventListener("input",v),s.addEventListener("focus",g),s.addEventListener("blur",x),e.addEventListener("pointerdown",S),r.addEventListener("click",z),i.addEventListener("click",M),c.addEventListener("click",y),l.addEventListener("click",P),p}const na=55,Ho=.95,Ro=2.75,zi=.05,er=-.3,bo=-1.45,Se=2.5,ip=er+Se,p0=5.6,cp=p0/na,Aa=103.5,Ga=91,Ar=2.2,Ce=.875;function os(o,e){return e.set(na*Math.sin(o),0,na*(Math.cos(o)-1))}function Qc(o,e){return e.set(Math.sin(o),0,Math.cos(o))}function Nr(o,e,t,n,a){const s=o.length,r=n+1,i=new Float32Array(r*s*3),c=new Float32Array(r*s*2),l=new w,u=new w;let d=0,h=0;for(let m=0;m<r;m++){const v=e+(t-e)*m/n;os(v,l),Qc(v,u);for(let g=0;g<s;g++){const x=o[g];i[d++]=l.x+u.x*x.offset,i[d++]=x.y,i[d++]=l.z+u.z*x.offset,c[h++]=(v-e)*na/a,c[h++]=g/(s-1)}}const p=[];for(let m=0;m<n;m++)for(let v=0;v<s-1;v++){const g=m*s+v,x=m*s+v+1,S=(m+1)*s+v,z=(m+1)*s+v+1;p.push(g,x,S,x,z,S)}const f=new Nt;return f.setAttribute("position",new nt(i,3)),f.setAttribute("uv",new nt(c,2)),f.setIndex(p),f.computeVertexNormals(),f}function lp(o,e){const t=new Ct;t.name="groove";const n=[],a=[{offset:-Ro,y:-.18},{offset:-2.72,y:0},{offset:-2.35,y:zi},{offset:-2.05,y:-.02},{offset:-1.95,y:er},{offset:1.95,y:er},{offset:2.05,y:-.02},{offset:2.35,y:zi},{offset:2.72,y:0},{offset:Ro,y:-.18}],s=Nr(a,-Ho,Ho,260,7),r=new $(s,o);r.name="groove-top",r.receiveShadow=!0,t.add(r),n.push(s);const c=Nr([{offset:Ro,y:-.18},{offset:Ro,y:bo}],-Ho,Ho,260,7),l=new $(c,o);l.name="groove-fascia",l.receiveShadow=!0,t.add(l),n.push(c);const u=[{offset:Ro,y:bo},{offset:Ro-.08,y:bo-.1},{offset:Ro-.24,y:bo-.18},{offset:Ro-.46,y:bo-.22}],d=Nr(u,-Ho,Ho,260,7),h=new $(d,o);h.name="groove-bottom",t.add(h),n.push(d);const p=[{offset:-2.72,y:.02,r:.035},{offset:2.72,y:.02,r:.035},{offset:Ro-.46,y:bo-.22,r:.04}];for(const f of p){const m=[];for(let S=0;S<=90;S++){const z=-Ho+2*Ho*S/90,M=os(z,new w),y=Qc(z,new w);m.push(new w(M.x+y.x*f.offset,f.y,M.z+y.z*f.offset))}const v=new Ya(m),g=new Wa(v,300,f.r,6,!1),x=new $(g,e);x.name="groove-brass",t.add(x),n.push(g)}return{group:t,dispose(){n.forEach(f=>f.dispose())}}}function up(o,e){const t=new Ct;t.name="groove-posts";const n=[],a=new Kt(.34,.42,30,14,1),s=new Kt(.46,.46,.22,14,1),r=new Kt(.5,.36,.5,14,1);n.push(a,s,r);for(const i of[-1,1]){const c=Math.asin(14*i/na),l=os(c,new w),u=new $(a,o);u.position.set(l.x,bo-15,l.z),u.castShadow=!1,u.receiveShadow=!0,t.add(u);const d=new $(r,e);d.position.set(l.x,bo-.1,l.z),t.add(d);for(const h of[-2.2,-26]){const p=new $(s,e);p.position.set(l.x,bo+h,l.z),t.add(p)}}return{group:t,dispose(){n.forEach(i=>i.dispose())}}}function dp(o,e){const t=new Ct;t.name="second-groove";const n=[],a=27,s=new Gt(a,.5,2.4),r=new $(s,o);r.position.y=-.25,r.receiveShadow=!0,t.add(r),n.push(s);const i=new Gt(a,.34,.22),c=new Gt(a,.045,.07);n.push(i,c);for(const d of[-1,1]){const h=new $(i,o);h.position.set(0,.1,d*1.09),h.castShadow=!1,h.receiveShadow=!0,t.add(h);const p=new $(c,e);p.position.set(0,.285,d*1.2),t.add(p)}const l=new Gt(a,.05,.06),u=new $(l,e);return u.position.set(0,-.48,1.22),t.add(u),n.push(l),{group:t,dispose(){n.forEach(d=>d.dispose())}}}function fp(o){const e=new Ct;e.name="hangers";const t=new Kt(.07,.07,1,8,1),n=[t],a=new w,s=new w,r=new w,i=new w,c=new w(0,1,0);for(const l of[-1,1]){const u=Math.asin(5.6*l/na),d=os(u,new w);a.set(d.x,108+bo-.05,Ga-1.5),s.set(5.6*l,Aa+.3,Ga-1.25),r.addVectors(a,s).multiplyScalar(.5),i.subVectors(s,a);const h=i.length(),p=new $(t,o);p.position.copy(r),p.quaternion.setFromUnitVectors(c,i.normalize()),p.scale.set(1,h,1),e.add(p)}return{group:e,dispose(){n.forEach(l=>l.dispose())}}}function hp(){const t=document.createElement("canvas");t.width=1024,t.height=256;const n=t.getContext("2d");function a(){const r=An(9137);n.clearRect(0,0,1024,256);const i=n.createLinearGradient(0,0,0,256);i.addColorStop(0,"#f6efe2"),i.addColorStop(.45,"#efe3cd"),i.addColorStop(1,"#e6d6ba"),n.fillStyle=i,n.fillRect(0,0,1024,256);for(let c=0;c<300;c++){const l=r()*256,u=1+r()*5,d=.004+r()*.012,h=r()*Math.PI*2,p=.02+r()*.07,f=r()>.45;n.beginPath();for(let m=0;m<=1024;m+=8){const v=l+Math.sin(m*d+h)*u+Math.sin(m*.05+h*2)*.6;m===0?n.moveTo(m,v):n.lineTo(m,v)}n.strokeStyle=f?`rgba(158,128,92,${p})`:`rgba(255,252,242,${p*.9})`,n.lineWidth=.6+r()*1.8,n.stroke()}for(let c=0;c<4;c++){const l=r()*1024,u=r()*256,d=3+r()*6;for(let h=0;h<4;h++)n.beginPath(),n.ellipse(l,u,d+h*2.4,(d+h*2.4)*.42,0,0,Math.PI*2),n.strokeStyle=`rgba(140,102,58,${.09-h*.016})`,n.lineWidth=1,n.stroke()}for(let c=0;c<1600;c++){const l=r()*1024,u=r()*256;n.fillStyle=`rgba(120,86,48,${.025+r()*.045})`,n.fillRect(l,u,1+r()*3,.7)}}a();const s=new Ka(t);return s.colorSpace=ae,s.wrapS=uo,s.wrapT=E0,s.anisotropy=8,s.minFilter=Pn,s.magFilter=ie,s.userData.redraw=()=>{a(),s.needsUpdate=!0},s}function pp(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");function n(){t.clearRect(0,0,128,128);const s=t.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);s.addColorStop(0,"rgba(24,12,2,0.5)"),s.addColorStop(.4,"rgba(24,12,2,0.28)"),s.addColorStop(.75,"rgba(24,12,2,0.07)"),s.addColorStop(1,"rgba(24,12,2,0)"),t.fillStyle=s,t.fillRect(0,0,128,128)}n();const a=new Ka(e);return a.colorSpace=ae,a.userData.redraw=()=>{n(),a.needsUpdate=!0},a}const Xc={galaxy:["Andromeda","Vela"],planet:["Saturnine","Kepler"],blackhole:["Singularity","Umbra"],nebula:["Violet Hour","Rosette"],plasma:["Ion","Corona"],ocean:["Pelagic","Tidewatcher"],volcano:["Old Ember","Caldera"],snowglobe:["First Snow","Winterkeep"],geode:["Amethyst","Quiet Cache"],dna:["Helix","Double Strand"],clockwork:["Escapement","Gilded Hour"],cateye:["Night Pupil","Chatoyant"],aurora:["Greenfire","Borealis"],lotus:["Padma","Still Water"],city:["Midnight Bell","Neon Rain"],dragoneye:["Ember Eye","Wyrm"],golddust:["Aurum","Gilded Dust"],kaleidoscope:["Prism","Turnwise"],ling:["Ling 3.3 Flash","Ling 3.3 Flash"]},vp=Object.keys(Xc);function Hs(o){const e=Xc[o];return e?vp.indexOf(o)%2===0?e:[e[1],e[0]]:["Wanderer","Stranger"]}function or(o,e=0){return Hs(o)[0]}const yo=12,mp=30,Lr=new w(0,110.4,113.5),gp=new w(0,108.7,92),wp=55,Rr=new w(0,112,104),xp=new w(0,108,92),yp=new w(0,0,1),Ci=new w(0,1,0),Mp=new w(1,0,0),Ti="marble-run:players:v1",Pi="marble-run:name:v1",ps=15,_r=new w(0,108,92),bp=`
varying vec3 vN;
varying vec3 vV;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vN = normalize(mat3(modelMatrix) * normal);
  vV = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Sp=`
precision highp float;
uniform vec3 uColor;
varying vec3 vN;
varying vec3 vV;
void main() {
  vec3 N = normalize(vN);
  vec3 V = normalize(vV);
  float ndv = abs(dot(N, V));
  float fres = pow(1.0 - ndv, 2.2);
  vec3 H = normalize(V + normalize(vec3(-0.55, 0.7, 0.45)));
  float spec = pow(max(dot(N, H), 0.0), 90.0);
  vec3 col = uColor * (0.3 + 0.7 * fres);
  col += vec3(1.0, 0.97, 0.9) * spec * 1.8;
  gl_FragColor = vec4(col, 0.9);
}
`,zp=`
uniform mat4 uRefractMatrix;
uniform float uScale;
varying vec3 vCenter;
varying vec4 vRefractUv;
varying vec2 vOff;
${es}
void main() {
  vec3 center = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  vec4 cv = viewMatrix * vec4(center, 1.0);
  float dist = length(cv.xyz);
  float rad = 0.5 * uScale;
  float s = (dist - rad) * rad / sqrt(max(dist * dist - rad * rad, 1e-4));
  vec2 off = position.xy;
  vec3 dr, du, dd;
  discBasis(cv.xyz, dr, du, dd);
  vec3 viewPos = cv.xyz + (dr * off.x + du * off.y) * (2.0 * s) + dd * rad;
  float rr = dot(off, off);
  vec3 nView = discNormal(cv.xyz, off);
  mat3 vm = mat3(viewMatrix);
  vec3 nWorld = vec3(dot(vm[0], nView), dot(vm[1], nView), dot(vm[2], nView));
  vec3 front = center + nWorld * (0.5 * uScale);
  vCenter = center;
  vRefractUv = uRefractMatrix * vec4(front, 1.0);
  vOff = off;
  gl_Position = projectionMatrix * vec4(viewPos, 1.0);
}
`,Cp=`
#if defined(ENV_CUBE)
uniform samplerCube uEnv;
#elif defined(ENV_EQUIRECT)
uniform sampler2D uEnv;
#endif

vec3 sampleEnv(vec3 d) {
  #if defined(ENV_CUBE)
    return textureCube(uEnv, d).rgb;
  #elif defined(ENV_EQUIRECT)
    float u = atan(d.z, d.x) / 6.2831853 + 0.5;
    float v = asin(clamp(d.y, -1.0, 1.0)) / 3.14159265 + 0.5;
    return texture2D(uEnv, vec2(u, v)).rgb;
  #else
    float h = clamp(d.y * 0.5 + 0.5, 0.0, 1.0);
    return mix(vec3(0.95, 0.78, 0.58), vec3(0.32, 0.52, 0.78), pow(h, 0.8));
  #endif
}

float hash31(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.11, 0.27, 0.43));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float softbox(vec3 d, vec3 axis, float halfW, float halfH) {
  float a = dot(d, axis);
  if (a < 0.0) return 0.0;
  vec3 t = normalize(cross(axis, vec3(0.0, 1.0, 0.0)));
  vec3 b = cross(axis, t);
  float x = dot(d, t) / a;
  float y = dot(d, b) / a;
  float r = length(vec2(x / halfW, y / halfH));
  return smoothstep(1.0, 0.0, r) * smoothstep(0.0, 0.35, a);
}
`,Tp=`
precision highp float;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uTint;
uniform vec3 uRimColor;
uniform float uTime;
uniform float uScale;
varying vec3 vCenter;
varying vec4 vRefractUv;
varying vec2 vOff;

${Cp}
${es}

void main() {
  if (dot(vOff, vOff) > 0.25) discard;
  float rr = dot(vOff, vOff);
  vec3 nView = discNormal((viewMatrix * vec4(vCenter, 1.0)).xyz, vOff);
  mat3 vm = mat3(viewMatrix);
  vec3 N = normalize(vec3(dot(vm[0], nView), dot(vm[1], nView), dot(vm[2], nView)));
  vec3 vWorldPos = vCenter + N * 0.5 * uScale;
  vec3 V = normalize(cameraPosition - vWorldPos);
  float NdV = clamp(dot(N, V), 0.0, 1.0);
  float inv = 1.0 - NdV;
  float edge = smoothstep(0.86, 1.0, inv);
  float rim = smoothstep(0.95, 1.0, inv);
  float fres = pow(inv, 5.0);
  vec3 R = reflect(-V, N);
  vec3 env = sampleEnv(R);
  vec3 H = normalize(V + uSunDir);
  float spec = pow(max(dot(N, H), 0.0), 3000.0) * 8.0;
  float glow = pow(max(dot(N, H), 0.0), 120.0) * 0.10;
  vec3 col = uTint * (0.004 + 0.008 * inv);
  col += env * (0.02 + 0.35 * fres);
  col += mix(uRimColor, vec3(1.0), 0.75) * rim * 0.9;
  col += uSunColor * (spec + glow);
  col *= 1.0 - 0.18 * edge;
  float alpha = fres * 0.30 + rim * 0.5 + edge * 0.2;
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
}
`;function Er(o){let e=null;return o.group.traverse(t=>{const n=t,a=n?.material;if(!a?.isShaderMaterial||!a.vertexShader.includes("uRefractMatrix")||!a.fragmentShader.includes("uSunDir")||a.userData.chooseGlass)return;const s=new it({uniforms:{...a.uniforms,uScale:{value:1}},vertexShader:zp,fragmentShader:Tp,defines:{...a.defines},transparent:!0,depthWrite:!1,depthTest:!0,side:ta,blending:Vo});s.userData.chooseGlass=!0,n.material=s,n.onBeforeRender=()=>{},e=s}),e}function Pp(o,e,t,n,a){const s=Math.min(8,o.capabilities.getMaxAnisotropy()),r=o.domElement;r.style.touchAction="none",r.style.userSelect="none",r.style.cursor="grab";const i=t.scene,c=t.camera,l=t.picture,u=hp(),d=pp(),h=sn(),p=new vu({map:u,bumpMap:u,bumpScale:.02,roughness:.34,clearcoat:.6,clearcoatRoughness:.24,color:16777215,envMapIntensity:.7}),f=new oe({color:13674846,metalness:1,roughness:.24,envMapIntensity:1.25}),m=new Ct;m.name="choose",i.add(m);const v=lp(p,f);v.group.position.copy(_r),m.add(v.group);const g=up(p,f);v.group.add(g.group);const x=dp(p,f);x.group.position.set(0,Aa,Ga),m.add(x.group);const S=fp(f);m.add(S.group);const z=new Us(16767408,2.6);z.position.set(-90,-30,140),z.target.position.set(0,120,0),m.add(z,z.target);const M=[],y=[],P=new kt(Se*1.06,12,8),C=new ee({visible:!1}),A=new le(1,1),L=new le(1,1);let F=e;function R(B){const Y=M[B];if(!Y||Y.taken)return null;if(Y.marble)return Y.marble;const at=Bs(Y.design,"high");return at.setEnvironment(F),at.setRenderTargetSize?.(4),at.group.scale.setScalar(Se/.5),at.group.traverse(dt=>{dt.castShadow=!1,dt.layers.set(0)}),Y.shellMat=Er(at),Y.group.add(at.group),Y.marble=at,at}for(let B=0;B<Zt.length;B++){const Y=Zt[B],at=new Ct;at.name=`groove-${Y.id}`;const dt=new $(P,C);dt.userData={kind:"groove",index:B},at.add(dt),y.push(dt);const bt=new ee({map:d,transparent:!0,depthWrite:!1,opacity:.55}),Wt=new $(A,bt);Wt.rotation.x=-Math.PI/2,Wt.renderOrder=1,at.add(Wt);const ce=new ee({map:h,color:Y.color,transparent:!0,depthWrite:!1,opacity:.16,blending:Dt}),Vt=new $(L,ce);Vt.rotation.x=-Math.PI/2,Vt.renderOrder=2,at.add(Vt),v.group.add(at),M.push({design:Y.id,marble:null,group:at,shellMat:null,hit:dt,shadow:Wt,shadowMat:bt,glow:Vt,glowMat:ce,taken:!1})}let k=1;const W=[],O=Zt.slice(0,yo).map(B=>B.id),ct=new Map,j=new Map,rt=new kt(Ce*1.12,10,8),mt=document.createElement("div");mt.className="choose__start-names",n.appendChild(mt);function Pt(B){let Y=ct.get(B);if(!Y){Y=Bs(B,"race"),Y.setEnvironment(e),Y.group.scale.setScalar(Ce/.5);const at=Er(Y);at&&(at.uniforms.uScale.value=Ce/.5,j.set(B,at)),ct.set(B,Y)}return Y}for(let B=0;B<yo;B++){const Y=O[B],at=Zt.find(jt=>jt.id===Y).color,dt=new Ct;dt.name=`start-${B}`,x.group.add(dt);const bt=Pt(Y);bt.group.position.set(0,Ce,0),dt.add(bt.group);const Wt=new $(rt,C);Wt.position.set(0,Ce,0),Wt.userData={kind:"start",index:B},dt.add(Wt),y.push(Wt);const ce=new ee({map:d,transparent:!0,depthWrite:!1,opacity:.5}),Vt=new $(A,ce);Vt.rotation.x=-Math.PI/2,Vt.position.y=.02,Vt.scale.setScalar(Ce*2.6),Vt.renderOrder=1,dt.add(Vt);const ye=new ee({map:h,color:at,transparent:!0,depthWrite:!1,opacity:.18,blending:Dt}),$t=new $(L,ye);$t.rotation.x=-Math.PI/2,$t.position.y=.03,$t.scale.setScalar(Ce*3.4),$t.renderOrder=2,dt.add($t);const It=document.createElement("div");It.className="choose__start-name",mt.appendChild(It),W.push({design:Y,player:null,group:dt,marbleGroup:bt.group,hit:Wt,shadow:Vt,shadowMat:ce,glow:$t,glowMat:ye,nameEl:It})}const yt=sp({width:1.1,chain:.3,anisotropy:s});m.add(yt.group);const zt=new Cn(1,.012,6,64),ut=new oe({color:14267242,metalness:1,roughness:.22,envMapIntensity:1.2}),gt=new $(zt,ut);gt.rotation.x=-Math.PI/2,m.add(gt);const J=rp(n),pt=J.root.querySelector(".choose__title"),Mt=J.root.querySelector(".choose__design-name"),H=J.root.querySelector(".choose__name-row");ru();let _=1,G=1,q=!1,D=0,tt=0,V=0,Z=0,st=!0,vt=!1,ft=!1,T=[],K="",ot=0,b=0,N=0,E=null,U=8,X=0;const lt=new w,wt=new Ft,xt=new Ft,ht=new w,et=new w;let Tt=!1,Q=!1,St=!1,At=0,_t=0,Bt=200,Rt=-1;const Jt=new mu,te=new ve;function ne(){try{localStorage.setItem(Ti,JSON.stringify(T))}catch{}}function ue(){try{const B=localStorage.getItem(Ti);if(!B)return[];const Y=JSON.parse(B);if(!Array.isArray(Y))return[];const at=[],dt=new Set;for(const bt of Y)if(!(!bt||typeof bt.name!="string"||typeof bt.design!="string")&&Zt.some(Wt=>Wt.id===bt.design)&&!dt.has(bt.design)&&(dt.add(bt.design),at.push({name:bt.name.slice(0,ps),design:bt.design}),at.length>=yo))break;return at}catch{return[]}}function ke(){try{localStorage.setItem(Pi,K)}catch{}}function de(){try{return(localStorage.getItem(Pi)||"").slice(0,ps)}catch{return""}}function Yt(){const B=c.position.distanceTo(ht.set(0,Aa,Ga)),Y=c.fov*Math.PI/180,at=2*Math.atan(Math.tan(Y/2)*c.aspect),dt=2*B*Math.tan(at/2),bt=q?6:yo,Wt=q?2:1,ce=bt*Ar,Vt=dt*(q?.92:.72);k=eo.clamp(Vt/(ce+Ce*2),.18,1.2),x.group.scale.set(k,1,1);const ye=q?0:-dt*.115;x.group.position.set(ye,q?Aa-1.5:Aa,Ga),S.group.position.x=ye,S.group.visible=!q;const $t=q?.42:.86;for(const It of j.values())It.uniforms.uScale.value=Ce/.5*$t;for(let It=0;It<yo;It++){const jt=W[It],to=It%bt,fe=Math.floor(It/bt),xr=(to-(bt-1)/2)*Ar,yr=q?(fe-(Wt-1)/2)*Ar:0;jt.group.position.set(xr,0,yr);const pa=q?.42:.86;jt.group.scale.set(pa/k,pa,pa)}}function Xt(){c.updateMatrixWorld();const B=ht.set(0,_r.y+ip,_r.z),Y=B.clone().project(c),at=B.clone().add(et.set(Se,0,0)).project(c),dt=(Y.x*.5+.5)*_,bt=(-Y.y*.5+.5)*G,Wt=Math.abs(at.x-Y.x)*.5*_;J.root.style.setProperty("--marble-x",`${dt.toFixed(1)}px`),J.root.style.setProperty("--marble-y",`${bt.toFixed(1)}px`),J.root.style.setProperty("--marble-r",`${Wt.toFixed(1)}px`),J.root.classList.toggle("is-portrait",q)}function Fe(){c.updateMatrixWorld();let B=80;if(W.length>1){const at=W[0].group.getWorldPosition(ht).clone(),dt=W[1].group.getWorldPosition(et).clone(),bt=at.project(c),Wt=dt.project(c);B=Math.abs(Wt.x-bt.x)*.5*_}const Y=G/(2*Math.tan(c.fov*Math.PI/360));for(let at=0;at<yo;at++){const dt=W[at],bt=dt.group.localToWorld(ht.set(0,Ce,0)),Wt=Math.max(1,c.position.distanceTo(bt)),ce=Ce*k/Wt*Y,Vt=bt.project(c),ye=(Vt.x*.5+.5)*_,$t=(-Vt.y*.5+.5)*G;dt.nameEl.style.left=`${(ye-B/2).toFixed(1)}px`,dt.nameEl.style.top=`${($t+ce+5).toFixed(1)}px`,dt.nameEl.style.width=`${B.toFixed(1)}px`;const It=q?Math.max(7.5,Math.min(8,B*.19)):Math.max(15,Math.min(19,B*.115));dt.nameEl.style.fontSize=`${(It+(dt.player?2:0)).toFixed(1)}px`}mt.classList.toggle("is-compact",!0),mt.classList.toggle("is-portrait",q)}function We(B){const Y=Math.sin(B*Math.PI*2/8)*.1;q?(c.position.set(Rr.x+Y*.4,Rr.y+Y,Rr.z),c.fov=wp,c.lookAt(xp)):(c.position.set(Lr.x+Y*.4,Lr.y+Y,Lr.z),c.fov=mp,c.lookAt(gp)),c.updateProjectionMatrix()}function vo(B,Y){vt||(_=Math.max(1,B),G=Math.max(1,Y),q=_/G<.8,t.setSize(_,G),We(0),Yt(),Xt(),Fe())}function so(B){if(!vt){F=B;for(const Y of M)Y.marble?.setEnvironment(B);for(const Y of ct.values())Y.setEnvironment(B)}}function Oo(){vt||(u.userData.redraw?.(),d.userData.redraw?.(),yt.redraw(),so(e))}r.addEventListener("webglcontextrestored",Oo);function da(){return K.length>0?K:Hs(Zt[D].id)[0]}function Bo(B,Y){for(let at=1;at<Zt.length;at++){const dt=B+Y*at;if(dt<0||dt>=Zt.length)break;if(!M[dt].taken)return dt}return B}function Be(B){const Y=Math.max(0,Math.min(Zt.length-1,B));if(!M[Y].taken)return Y;for(let at=1;at<Zt.length;at++){const dt=Y-at,bt=Y+at;if(dt>=0&&!M[dt].taken)return dt;if(bt<Zt.length&&!M[bt].taken)return bt}return Y}function Ye(B,Y=!0){if(B===D||M[B].taken)return;D=B;const at=Zt[B];J.setDesign(at.name,at.color),yt.setName(Hs(at.id)[0]),b+=.5,Y&&a.onSound("step")}function un(B){Ye(Bo(D,B))}function dn(B,Y=!0){const at=B.slice(0,ps);at!==K&&(K=at,J.setName(K),ke(),Y&&a.onSound("key"))}function fa(B){K.length>=ps||dn(K+B)}function ss(){K.length!==0&&dn(K.slice(0,-1))}function fn(){for(let B=0;B<W.length;B++){const Y=W[B],at=Y.player?Y.player.name:or(Y.design,B);Y.nameEl.textContent=at,Y.nameEl.title=at,Y.nameEl.classList.toggle("is-player",!!Y.player)}}function rs(B,Y,at,dt,bt,Wt){E&&ha();const ce=new kt(.5,24,16),Vt=new it({uniforms:{uColor:{value:new I(bt)}},vertexShader:bp,fragmentShader:Sp,transparent:!0,depthWrite:!1}),ye=new $(ce,Vt);ye.renderOrder=8,ye.position.copy(B),ye.scale.setScalar(at),i.add(ye),E={mesh:ye,mat:Vt,geo:ce,from:B.clone(),to:Y.clone(),t:0,dur:.72,fromScale:at,toScale:dt,onDone:Wt}}function ha(){E&&(i.remove(E.mesh),E.geo.dispose(),E.mat.dispose(),E=null)}function hr(B){if(!E)return;E.t+=B;const Y=Math.min(1,E.t/E.dur),at=Y*Y*(3-2*Y);E.mesh.position.lerpVectors(E.from,E.to,at),E.mesh.position.y+=Math.sin(Math.PI*at)*1.2;const dt=eo.lerp(E.fromScale,E.toScale,at)*(1+Math.sin(Math.PI*at)*.08);if(E.mesh.scale.setScalar(dt),E.mesh.rotation.z=-at*7,E.mesh.rotation.x=at*2.2,Y>=1){const bt=E.onDone;ha(),bt?.()}}function pr(){if(T.length>=yo)return;const B=Zt[D].id;if(T.some(jt=>jt.design===B))return;const Y=W.find(jt=>jt.design===B&&!jt.player)??W.find(jt=>!jt.player);if(!Y)return;const at={name:da(),design:B},dt=M.find(jt=>jt.design===B),bt=dt.group.getWorldPosition(new w),Wt=dt.group.getWorldScale(new w).x;dt.marble&&(dt.group.remove(dt.marble.group),dt.marble.dispose(),dt.marble=null),dt.shellMat=null,dt.group.visible=!1,dt.taken=!0;const ce=Y.marbleGroup;ce&&ce.removeFromParent();const Vt=Pt(B);Vt.group.position.set(0,Ce,0),Vt.group.visible=!1,Y.group.add(Vt.group),Y.marbleGroup=Vt.group,Y.design=B,Y.player=at,Y.glowMat.color.set(Zt.find(jt=>jt.id===B).color),Y.shadowMat.opacity=.5,T.push(at),ne(),fn();const ye=Bo(D,1);Ye(ye);const $t=Y.group.localToWorld(new w(0,Ce,0)),It=Y.group.getWorldScale(new w).x;rs(bt,$t,Wt*(Se/.5),It*(Ce/.5),Zt.find(jt=>jt.id===B).color,()=>{Vt.group.visible=!0}),a.onSound("take"),J.setActive()}function vr(B){const Y=new Set;for(let bt=0;bt<yo;bt++)bt!==B&&!W[bt].player&&Y.add(W[bt].design);const at=new Set(T.map(bt=>bt.design)),dt=O[B];if(!Y.has(dt)&&!at.has(dt))return dt;for(const bt of Zt)if(!Y.has(bt.id)&&!at.has(bt.id))return bt.id;return dt}function mr(B){const Y=W[B],at=Y.player;if(!at)return;const dt=at.design,bt=M.find(fe=>fe.design===dt),Wt=Y.group.localToWorld(new w(0,Ce,0)),ce=Y.group.getWorldScale(new w).x*(Ce/.5),Vt=Bs(dt,"high");Vt.setEnvironment(F),Vt.setRenderTargetSize?.(4),Vt.group.scale.setScalar(Se/.5),Vt.group.traverse(fe=>{fe.castShadow=!1,fe.layers.set(0)}),bt.shellMat=Er(Vt),bt.group.add(Vt.group),bt.marble=Vt,Vt.group.visible=!1,bt.taken=!1,T=T.filter(fe=>fe!==at);const ye=vr(B),$t=Y.marbleGroup;$t&&$t.removeFromParent();const It=Pt(ye);It.group.position.set(0,Ce,0),It.group.visible=!0,Y.group.add(It.group),Y.marbleGroup=It.group,Y.design=ye,Y.player=null,Y.glowMat.color.set(Zt.find(fe=>fe.id===ye).color),ne(),fn(),Ye(M.indexOf(bt));const jt=bt.group.getWorldPosition(new w),to=bt.group.getWorldScale(new w).x*(Se/.5);rs(Wt,jt,ce,to,Zt.find(fe=>fe.id===dt).color,()=>{Vt.group.visible=!0}),a.onSound("take")}function gr(B){for(const Y of B){if(T.length>=yo)break;const at=M.find(ce=>ce.design===Y.design);if(!at||at.taken)continue;const dt=W.find(ce=>!ce.player);if(!dt)break;at.marble&&(at.group.remove(at.marble.group),at.marble.dispose(),at.marble=null),at.shellMat=null,at.group.visible=!1,at.taken=!0;const bt=dt.marbleGroup;bt&&bt.removeFromParent();const Wt=Pt(Y.design);Wt.group.position.set(0,Ce,0),Wt.group.visible=!0,dt.group.add(Wt.group),dt.marbleGroup=Wt.group,dt.design=Y.design,dt.player=Y,dt.glowMat.color.set(Zt.find(ce=>ce.id===Y.design).color),T.push(Y)}fn()}function $0(B,Y){return Y.copy(M[B].group.position).project(c),Y}function Jl(){const B=$0(D,lt).clone(),Y=$0(Bo(D,1),lt).clone(),at=(B.x*.5+.5)*_,dt=(Y.x*.5+.5)*_;Bt=Math.max(70,Math.abs(dt-at))}function q0(B,Y){const at=r.getBoundingClientRect();te.set((B-at.left)/at.width*2-1,-((Y-at.top)/at.height)*2+1),Jt.setFromCamera(te,c);const dt=Jt.intersectObjects(y,!1);for(const bt of dt){const Wt=bt.object.userData;if(!(Wt.kind==="groove"&&M[Wt.index].taken))return Wt}return null}function Y0(B){if(!(vt||!st)&&!(B.pointerType==="mouse"&&B.button!==0)){J.setActive(),Tt=!0,Q=!1,St=!1,At=B.clientX,_t=tt,Rt=B.pointerId,Jl();try{r.setPointerCapture(B.pointerId)}catch{}B.preventDefault()}}function j0(B){if(vt||!st)return;if(!Tt||B.pointerId!==Rt){if(B.pointerType==="mouse"){const at=q0(B.clientX,B.clientY);r.style.cursor=at?"pointer":"grab"}return}const Y=B.clientX-At;!St&&Math.abs(Y)>6&&(St=!0),St&&(Q=!0,tt=_t+Y/Bt*2.2,V=0,r.style.cursor="grabbing")}function Q0(B){if(!(vt||!st)&&B.pointerId===Rt){Tt=!1;try{r.releasePointerCapture(B.pointerId)}catch{}if(Q){Q=!1;const Y=Be(Math.round(tt));Ye(Y)}else{const Y=q0(B.clientX,B.clientY);Y&&(Y.kind==="groove"?Ye(Y.index):Y.kind==="start"&&W[Y.index].player&&mr(Y.index))}r.style.cursor="grab"}}function X0(B){if(vt||!st||B.pointerId!==Rt)return;Tt=!1,Q=!1;const Y=Be(Math.round(tt));Ye(Y),r.style.cursor="grab"}function Z0(B){vt||!st||(B.preventDefault(),J.setActive(),!(N>0)&&(N=.24,un(B.deltaY>0?1:-1)))}function K0(B){B.preventDefault()}if(r.addEventListener("pointerdown",Y0),r.addEventListener("pointermove",j0),r.addEventListener("pointerup",Q0),r.addEventListener("pointercancel",X0),r.addEventListener("wheel",Z0,{passive:!1}),r.addEventListener("contextmenu",K0),J.onAdd=()=>pr(),J.onRace=()=>{a.onStart(T.map(B=>({...B})))},J.onName=B=>dn(B),J.onNav=B=>un(B),J.onChar=B=>fa(B),J.onBackspace=()=>ss(),J.onFirstTouch=()=>J.setActive(),K=de(),J.setName(K),gr(ue()),D=2,M[D].taken){for(let B=0;B<Zt.length;B++)if(!M[B].taken){D=B;break}}tt=D,V=0;for(let B=Math.max(0,D-3);B<=Math.min(M.length-1,D+3);B++)R(B);J.setDesign(Zt[D].name,Zt[D].color),yt.setName(Hs(Zt[D].id)[0]),fn(),vo(r.clientWidth||window.innerWidth,r.clientHeight||window.innerHeight),t.world.focusShadow(ht.set(0,108,92),22),document.fonts?.ready&&document.fonts.ready.then(()=>{vt||yt.redraw()});let J0=0;function tu(B,Y){if(vt)return;Z=B;const at=Math.min(Math.max(Y,0),.05);if(!st)return;if(J0++,N=Math.max(0,N-at),!Q){const $t=(D-tt)*120-V*16;V+=$t*at,tt+=V*at}if(J0>3){let $t=-1,It=1/0;for(let jt=0;jt<M.length;jt++){const to=M[jt];if(!to.taken&&!to.marble){const fe=Math.abs(jt-D);fe<It&&(It=fe,$t=jt)}}$t>=0&&R($t)}for(let $t=0;$t<M.length;$t++){const It=M[$t];if(It.taken){It.group.visible=!1;continue}const jt=$t-tt;if(!It.marble&&Math.abs(jt)<=3.5&&R($t),!It.marble){It.group.visible=!1;continue}It.group.visible=!0;const to=jt*cp;os(to,lt);const fe=1/(1+.3*Math.abs(jt)),xr=er+Se*fe;It.group.position.set(lt.x,xr,lt.z),It.group.scale.setScalar(fe);const yr=($t-tt)*p0/Se,pa=Z*.1+$t*.7;wt.setFromAxisAngle(yp,yr),xt.setFromAxisAngle(Ci,pa),wt.multiply(xt),It.marble.update(Z,at,wt,V*p0,c),It.shellMat&&(It.shellMat.uniforms.uScale.value=fe*(Se/.5)),It.shadow.position.set(0,-Se*fe+.02,0),It.shadow.scale.set(Se*2.6*fe,Se*2.6*fe,1),It.glow.position.set(0,-Se*fe+.03,0),It.glow.scale.set(Se*3.4*fe,Se*3.4*fe,1);const ti=1-Math.min(.55,Math.abs(jt)*.13);It.shadowMat.opacity=.55*ti,It.glowMat.opacity=.16*ti}for(let $t=0;$t<yo;$t++){const It=W[$t],jt=Z*.16+$t*.9;wt.setFromAxisAngle(Ci,jt),xt.setFromAxisAngle(Mp,Math.sin(jt*.7)*.18),wt.multiply(xt);const to=ct.get(It.design);to&&to.group.parent===It.group&&to.update(Z,at,wt,0,c)}const dt=M[D],bt=dt.group.scale.x,Wt=dt.group.getWorldPosition(ht),ce=Wt.y-.3*Se*bt;gt.position.set(Wt.x,ce,Wt.z),gt.scale.setScalar(.954*Se*bt),gt.visible=!dt.taken&&!ft;const Vt=et.set(Wt.x+.675*Se*bt,ce,Wt.z+.675*Se*bt);yt.group.position.copy(Vt),yt.group.rotation.y=Math.atan2(c.position.x-Vt.x,c.position.z-Vt.z);const ye=eo.clamp(-V*.9,-2.2,2.2);b+=(-ot*120-b*7+ye)*at,ot+=b*at,ot=eo.clamp(ot,-.38,.38),yt.swing.rotation.z=ot+Math.sin(Z*.8)*.012,yt.swing.rotation.x=Math.sin(Z*.6)*.02,yt.group.visible=!dt.taken&&!ft,hr(at),We(Z),U=c.position.distanceTo(Wt),l.setFocus(U,.5),t.update(B,at),Xt(),X+=at,X>.1&&(X=0,Fe())}function eu(){vt||(st=!0,J.show(),mt.classList.remove("is-hidden"),m.visible=!0)}function ou(){return vt?Promise.resolve():(st=!1,mt.classList.add("is-hidden"),J.hide())}function nu(){ft=!0,x.group.visible=!1,mt.classList.add("is-hidden"),yt.group.visible=!1,gt.visible=!1,J.root.classList.add("is-hidden")}function au(){return{position:c.position.clone(),quaternion:c.quaternion.clone(),fov:c.fov,focus:U}}function su(){if(!vt){vt=!0,r.removeEventListener("pointerdown",Y0),r.removeEventListener("pointermove",j0),r.removeEventListener("pointerup",Q0),r.removeEventListener("pointercancel",X0),r.removeEventListener("wheel",Z0),r.removeEventListener("contextmenu",K0),r.removeEventListener("webglcontextrestored",Oo),ha(),J.dispose(),mt.remove();for(const B of M)B.marble?.dispose(),B.shadowMat.dispose(),B.glowMat.dispose();for(const B of W)B.shadowMat.dispose(),B.glowMat.dispose();for(const B of ct.values())B.dispose();for(const B of j.values())B.dispose();yt.dispose(),zt.dispose(),ut.dispose(),P.dispose(),C.dispose(),A.dispose(),L.dispose(),rt.dispose(),v.dispose(),g.dispose(),x.dispose(),S.dispose(),u.dispose(),d.dispose(),p.dispose(),f.dispose(),m.removeFromParent()}}function wr(B,Y){B.classList.toggle("is-dark-ink",Y),B.classList.toggle("is-light-ink",!Y)}function ru(){wr(pt,!1),wr(Mt,!0),wr(H,!0)}return{scene:i,camera:c,update:tu,setSize:vo,setEnvironment:so,show:eu,hide:ou,beginFlight:nu,cameraPose:au,dispose:su}}const Ap=45.3701090460036,Np={position:[18.370793567565023,148,-15.033956183532219],direction:[.8105678888886004,0,.5856446853704707]},Lp=[{id:"tray"},{id:"funnel",connectors:[{radius:17,turn:-85,slope:.13}]},{id:"pegs",connectors:[{radius:12,turn:-105,slope:.115}]},{id:"jump",connectors:[{radius:14,turn:-105,slope:.13}]},{id:"drum",connectors:[{radius:12,turn:-125,slope:.115}]},{id:"turntable",connectors:[{radius:14,turn:-105,slope:.13}]},{id:"spiral",connectors:[{radius:14,turn:-25,slope:.115}]},{id:"fork",connectors:[{radius:14,turn:25,slope:.115},{radius:12,turn:-125,slope:.13}]},{id:"hammers",connectors:[{radius:12,turn:-125,slope:.13}]},{id:"stairs",connectors:[{radius:17,turn:-25,slope:.13}]},{id:"twins",connectors:[{radius:14,turn:-25,slope:.115}]},{id:"finish",connectors:[{radius:12,turn:-85,slope:.115}]}],Zc={cost:Ap,start:Np,parts:Lp};function Ie(o){let e=o>>>0;return function(){e|=0,e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function No(o,e,t){return o<e?e:o>t?t:o}function me(o,e,t){return o+(e-o)*t}function Ot(o,e,t){const n=No((t-o)/(e-o),0,1);return n*n*(3-2*n)}function $o(o,e,t){let n=Math.imul(o,374761393)^Math.imul(e,668265263)^Math.imul(t,2147483647);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function Kc(o,e,t){const n=Math.floor(o),a=Math.floor(e),s=Math.floor(t),r=o-n,i=e-a,c=t-s,l=r*r*(3-2*r),u=i*i*(3-2*i),d=c*c*(3-2*c),h=$o(n,a,s),p=$o(n+1,a,s),f=$o(n,a+1,s),m=$o(n+1,a+1,s),v=$o(n,a,s+1),g=$o(n+1,a,s+1),x=$o(n,a+1,s+1),S=$o(n+1,a+1,s+1),z=h+(p-h)*l,M=f+(m-f)*l,y=v+(g-v)*l,P=x+(S-x)*l,C=z+(M-z)*u,A=y+(P-y)*u;return C+(A-C)*d}function Ht(o,e,t,n=4,a=2.03,s=.5){let r=0,i=.5,c=0;for(let l=0;l<n;l++)r+=i*Kc(o,e,t),c+=i,o*=a,e*=a,t*=a,i*=s;return r/c}function ja(o,e,t,n=4){let a=0,s=.5,r=0;for(let i=0;i<n;i++){const c=1-Math.abs(Kc(o,e,t)*2-1);a+=s*c*c,r+=s,o*=2.07,e*=2.07,t*=2.07,s*=.5}return a/r}const I0=`
float hash21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float hash31(vec3 p){ p = fract(p*0.1031); p += dot(p, p.yzx+33.33); return fract((p.x+p.y)*p.z); }
vec2 hash22(vec2 p){
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return fract(sin(p) * 43758.5453);
}
float pnoise2(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f*f*(3.0-2.0*f);
  float a = dot(hash22(i), f);
  float b = dot(hash22(i+vec2(1.0,0.0)), f-vec2(1.0,0.0));
  float c = dot(hash22(i+vec2(0.0,1.0)), f-vec2(0.0,1.0));
  float d = dot(hash22(i+vec2(1.0,1.0)), f-vec2(1.0,1.0));
  return mix(mix(a,b,u.x), mix(c,d,u.x), u.y);
}
float pfbm2(vec2 p){
  float v = 0.0, a = 0.5;
  for(int i=0;i<4;i++){ v += a*pnoise2(p); p = p*2.07 + vec2(13.7, 7.3); a *= 0.5; }
  return v;
}
float vnoise2(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.0-2.0*f);
  float a = hash21(i), b = hash21(i+vec2(1.0,0.0));
  float c = hash21(i+vec2(0.0,1.0)), d = hash21(i+vec2(1.0,1.0));
  return mix(mix(a,b,f.x), mix(c,d,f.x), f.y);
}
float fbm2(vec2 p){
  float v = 0.0, a = 0.5;
  for(int i=0;i<5;i++){ v += a*vnoise2(p); p = p*2.03 + vec2(17.1, 9.2); a *= 0.5; }
  return v;
}
float vnoise3(vec3 p){
  vec3 i = floor(p), f = fract(p);
  f = f*f*(3.0-2.0*f);
  float n000 = hash31(i);
  float n100 = hash31(i+vec3(1,0,0));
  float n010 = hash31(i+vec3(0,1,0));
  float n110 = hash31(i+vec3(1,1,0));
  float n001 = hash31(i+vec3(0,0,1));
  float n101 = hash31(i+vec3(1,0,1));
  float n011 = hash31(i+vec3(0,1,1));
  float n111 = hash31(i+vec3(1,1,1));
  return mix(mix(mix(n000,n100,f.x), mix(n010,n110,f.x), f.y),
             mix(mix(n001,n101,f.x), mix(n011,n111,f.x), f.y), f.z);
}
float fbm3(vec3 p){
  float v = 0.0, a = 0.5;
  for(int i=0;i<4;i++){ v += a*vnoise3(p); p = p*2.02 + vec3(11.3, 7.7, 5.1); a *= 0.5; }
  return v;
}
`;class Rp{scene=new an;camera=new k0(-1,1,1,-1,0,1);mesh;geo;constructor(){this.geo=new Nt,this.geo.setAttribute("position",new nt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.geo.setAttribute("uv",new nt(new Float32Array([0,0,2,0,0,2]),2)),this.mesh=new $(this.geo,new ee),this.mesh.frustumCulled=!1,this.scene.add(this.mesh)}render(e,t,n){this.mesh.material=t,e.setRenderTarget(n),e.render(this.scene,this.camera)}dispose(){this.geo.dispose(),this.mesh.material.dispose()}}function ns(o){const e=document.createElement("canvas");e.width=o,e.height=o;const t=e.getContext("2d");return[e,t]}function vs(o,e,t){let n=Math.imul(o,374761393)^Math.imul(e,668265263)^Math.imul(t,1442695041);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function _p(o,e,t,n){const a=Math.floor(o),s=Math.floor(e),r=o-a,i=e-s,c=r*r*(3-2*r),l=i*i*(3-2*i),u=m=>(m%t+t)%t,d=vs(u(a),u(s),n),h=vs(u(a+1),u(s),n),p=vs(u(a),u(s+1),n),f=vs(u(a+1),u(s+1),n);return(d+(h-d)*c)*(1-l)+(p+(f-p)*c)*l}function Ep(o=512){const e=new Uint8Array(o*o*4),t=[4,8,16,32];for(let a=0;a<4;a++){const s=t[a],r=17+a*31;for(let i=0;i<o;i++){const c=i/o*s;for(let l=0;l<o;l++){const u=l/o*s,d=_p(u,c,s,r);e[(i*o+l)*4+a]=Math.max(0,Math.min(255,Math.round(d*255)))}}}const n=new sa(e,o,o,Ze,po);return n.wrapS=n.wrapT=uo,n.minFilter=Pn,n.magFilter=ie,n.generateMipmaps=!0,n.needsUpdate=!0,n}const F0=`
float fbm2(vec2 p){ return dot(texture2D(uNoise, p), vec4(0.5, 0.25, 0.125, 0.0625)); }
float fbm2o(vec2 p, float o){ return dot(texture2D(uNoise, p + o), vec4(0.5, 0.25, 0.125, 0.0625)); }
`;function ln(o,e=!0){const t=new Ka(o);return e&&(t.colorSpace=ae),t.wrapS=t.wrapT=E0,t.minFilter=Pn,t.magFilter=ie,t.generateMipmaps=!0,t.anisotropy=4,t}function Jc(){const[e,t]=ns(256),n=Ie(9182);t.clearRect(0,0,256,256);const a=[];for(let s=0;s<82;s++){const r=n()*Math.PI*2,i=Math.pow(n(),.58)*256*.42,c=256*.5+Math.cos(r)*i,l=256*.52+Math.sin(r)*i*.92,u=256*(.038+n()*.055),d=n()*Math.PI,h=.72+n()*.28;a.push({x:c,y:l,r:u,a:d,l:h})}a.sort((s,r)=>s.y-r.y);for(const s of a){t.save(),t.translate(s.x,s.y),t.rotate(s.a);const r=t.createRadialGradient(-s.r*.25,-s.r*.3,s.r*.1,0,0,s.r),i=Math.round(255*s.l);r.addColorStop(0,`rgba(${i},${i},${i},1)`),r.addColorStop(.62,`rgba(${Math.round(i*.94)},${Math.round(i*.94)},${Math.round(i*.94)},0.98)`),r.addColorStop(1,"rgba(210,210,210,0)"),t.fillStyle=r,t.beginPath(),t.ellipse(0,0,s.r*1.12,s.r*.82,0,0,Math.PI*2),t.fill(),t.restore()}t.globalCompositeOperation="destination-out";for(let s=0;s<26;s++){const r=256*(.18+n()*.64),i=256*(.18+n()*.64),c=256*(.012+n()*.03);t.beginPath(),t.arc(r,i,c,0,Math.PI*2),t.fill()}return t.globalCompositeOperation="source-over",ln(e)}function tl(){const[e,t]=ns(128),n=Ie(7311);t.clearRect(0,0,128,128);for(let s=0;s<34;s++){const r=128*(.28+n()*.44),i=128*(.45+n()*.5),c=(n()-.5)*128*.35,l=1.2+n()*2.2,u=165+Math.round(n()*75),d=t.createLinearGradient(0,128,0,128-i);d.addColorStop(0,`rgba(${Math.round(u*.78)},${Math.round(u*.92)},${Math.round(u*.55)},1)`),d.addColorStop(.6,`rgba(${u},${Math.round(u*1.04)},${Math.round(u*.68)},1)`),d.addColorStop(1,`rgba(${Math.round(u*1.06)},${Math.round(u*1.1)},${Math.round(u*.8)},0.95)`),t.strokeStyle=d,t.lineWidth=l,t.lineCap="round",t.beginPath(),t.moveTo(r,128),t.quadraticCurveTo(r+c*.3,128-i*.55,r+c,128-i),t.stroke()}for(let s=0;s<7;s++){const r=128*(.3+n()*.4),i=128*(.1+n()*.3);t.fillStyle="rgba(210,200,140,0.9)",t.beginPath(),t.ellipse(r,i,2.2,5.5,(n()-.5)*.6,0,Math.PI*2),t.fill()}const a=ln(e);return a.wrapS=a.wrapT=E0,a}function kp(){const[e,t]=ns(256),n=Ie(6123);t.fillStyle="#e8e8e0",t.fillRect(0,0,256,256);for(let s=0;s<2600;s++){const r=n()*256,i=n()*256,c=3+n()*9,l=.7+n()*1.3,u=150+Math.round(n()*90);t.strokeStyle=`rgba(${u},${u+4},${Math.round(u*.86)},${.25+n()*.45})`,t.lineWidth=l,t.beginPath(),t.moveTo(r,i),t.lineTo(r+(n()-.5)*3,i-c),t.stroke()}for(let s=0;s<500;s++){const r=n()*256,i=n()*256,c=120+Math.round(n()*80);t.fillStyle=`rgba(${c},${c+6},${Math.round(c*.8)},${.15+n()*.25})`,t.beginPath(),t.arc(r,i,.6+n()*1.4,0,Math.PI*2),t.fill()}const a=ln(e);return a.wrapS=a.wrapT=uo,a.repeat.set(48,48),a.anisotropy=8,a}function Dp(){const[e,t]=ns(128),n=128/2,a=128/2;t.clearRect(0,0,128,128);for(let r=0;r<5;r++){const i=r/5*Math.PI*2-Math.PI/2,c=n+Math.cos(i)*128*.2,l=a+Math.sin(i)*128*.2,u=t.createRadialGradient(c,l,0,c,l,128*.2);u.addColorStop(0,"rgba(255,255,255,1)"),u.addColorStop(.7,"rgba(255,252,248,0.98)"),u.addColorStop(1,"rgba(255,250,245,0)"),t.fillStyle=u,t.beginPath(),t.ellipse(c,l,128*.19,128*.15,i,0,Math.PI*2),t.fill()}const s=t.createRadialGradient(n,a,0,n,a,128*.1);return s.addColorStop(0,"rgba(255,236,150,1)"),s.addColorStop(.6,"rgba(250,210,90,1)"),s.addColorStop(1,"rgba(240,190,60,0)"),t.fillStyle=s,t.beginPath(),t.arc(n,a,128*.1,0,Math.PI*2),t.fill(),ln(e)}function Ip(){const t=document.createElement("canvas");t.width=128,t.height=256;const n=t.getContext("2d"),a=Ie(5511);n.clearRect(0,0,128,256),n.strokeStyle="rgba(96,120,58,0.95)",n.lineWidth=2.2,n.beginPath(),n.moveTo(128*.5,0);for(let s=0;s<=256;s+=8)n.lineTo(128*.5+Math.sin(s*.05)*6,s);n.stroke();for(let s=0;s<22;s++){const r=10+a()*236,i=a()>.5?1:-1,c=128*.5+Math.sin(r*.05)*6+i*(4+a()*10),l=7+a()*9,u=n.createRadialGradient(c,r-l*.3,0,c,r,l);u.addColorStop(0,"rgba(150,178,92,1)"),u.addColorStop(.7,"rgba(104,136,64,1)"),u.addColorStop(1,"rgba(80,110,50,0)"),n.fillStyle=u,n.beginPath(),n.ellipse(c,r,l*1.2,l*.8,i*.5,0,Math.PI*2),n.fill()}return ln(t)}function Fp(){const[e,t]=ns(64);t.clearRect(0,0,64,64);const n=t.createRadialGradient(64*.42,64*.38,0,64*.5,64*.5,64*.46);return n.addColorStop(0,"rgba(255,235,240,1)"),n.addColorStop(.6,"rgba(255,190,205,1)"),n.addColorStop(1,"rgba(255,170,190,0)"),t.fillStyle=n,t.beginPath(),t.ellipse(64*.5,64*.5,64*.44,64*.3,.4,0,Math.PI*2),t.fill(),ln(e)}function Wp(){const t=document.createElement("canvas");t.width=256,t.height=512;const n=t.getContext("2d"),a=Ie(3311);n.fillStyle="#5a4a3a",n.fillRect(0,0,256,512);for(let r=0;r<260;r++){const i=a()*256,c=1+a()*5,l=40+a()*70;n.strokeStyle=`rgba(${Math.round(l*1.1)},${Math.round(l*.92)},${Math.round(l*.74)},${.18+a()*.35})`,n.lineWidth=c,n.beginPath(),n.moveTo(i,-10);for(let u=0;u<=522;u+=16)n.lineTo(i+Math.sin(u*.02+r)*5+(a()-.5)*3,u);n.stroke()}for(let r=0;r<40;r++){const i=a()*256,c=a()*512;n.fillStyle=`rgba(30,24,18,${.15+a()*.25})`,n.beginPath(),n.ellipse(i,c,2+a()*5,4+a()*10,a(),0,Math.PI*2),n.fill()}for(let r=0;r<120;r++){const i=a()*256,c=a()*512;n.fillStyle=`rgba(150,150,120,${.04+a()*.08})`,n.beginPath(),n.arc(i,c,2+a()*7,0,Math.PI*2),n.fill()}const s=ln(t);return s.wrapS=s.wrapT=uo,s}function Gp(){const t=document.createElement("canvas");t.width=512,t.height=512;const n=t.getContext("2d"),a=Ie(7717);n.fillStyle="#b08a5a",n.fillRect(0,0,512,512);for(let i=0;i<900;i++){const c=a()*512,l=120+a()*90;n.strokeStyle=`rgba(${Math.round(l*1.05)},${Math.round(l*.78)},${Math.round(l*.48)},${.06+a()*.16})`,n.lineWidth=.6+a()*2.2,n.beginPath(),n.moveTo(-10,c);for(let u=0;u<=522;u+=24)n.lineTo(u,c+Math.sin(u*.02+i)*3+(a()-.5)*2);n.stroke()}const s=8;for(let i=1;i<s;i++){const c=i/s*512;n.fillStyle="rgba(70,44,22,0.55)",n.fillRect(0,c-1.5,512,3),n.fillStyle="rgba(255,236,196,0.20)",n.fillRect(0,c+1.5,512,1.5)}for(let i=0;i<40;i++){const c=a()*512,l=a()*512;n.fillStyle="rgba(90,70,40,0.5)",n.beginPath(),n.arc(c,l,1.4,0,Math.PI*2),n.fill()}const r=ln(t);return r.wrapS=r.wrapT=uo,r.anisotropy=8,r}const v0={uTime:{value:0},uWind:{value:new ve(1,.42)}};function Vp(o){v0.uTime.value=o}const el=`
vec4 triNoise(vec3 p, vec3 n, float s){
  vec3 w = abs(n);
  w = w * w;
  w /= max(w.x + w.y + w.z, 0.0001);
  vec4 nx = texture2D(uNoise, p.zy * s);
  vec4 ny = texture2D(uNoise, p.xz * s);
  vec4 nz = texture2D(uNoise, p.xy * s);
  return nx * w.x + ny * w.y + nz * w.z;
}
`;function ol(o,e,t=""){const n=e==="up"?"max(0.0, position.y)":"max(0.0, -position.y)";return a=>{a.uniforms.uTime=v0.uTime,a.uniforms.uWind=v0.uWind,a.uniforms.uSway={value:o},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;
uniform vec2 uWind;
uniform float uSway;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 iPos = instanceMatrix[3].xyz;
        #else
          vec3 iPos = vec3(0.0);
        #endif
        float ph = iPos.x * 1.7 + iPos.z * 2.3 + iPos.y * 0.6;
        float sw = sin(uTime * 1.35 + ph) * 0.6 + sin(uTime * 2.4 + ph * 1.7) * 0.3;
        float h = ${n};
        transformed.x += sw * uSway * h * uWind.x;
        transformed.z += sw * uSway * h * uWind.y;
        transformed.z += sin(uTime * 5.0 + ph * 3.0 + position.x * 4.0) * 0.035 * h * h;`)}}function cr(o,e,t="up",n=""){o.onBeforeCompile=ol(e,t,n),o.customProgramCacheKey=()=>`wind-${e}-${t}-${n}`}function nl(o,e={}){const t=e.bump??.85,n=e.moss??1,a=new oe({color:16777215,vertexColors:!0,roughness:.94,metalness:0,envMapIntensity:.22});return a.onBeforeCompile=s=>{s.uniforms.uNoise={value:o},s.uniforms.uBump={value:t},s.uniforms.uMossAmount={value:n},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vViewPos;`).replace("#include <project_vertex>",`#include <project_vertex>
        vec4 wp = modelMatrix * vec4(transformed, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * objectNormal);
        vViewPos = -mvPosition.xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uNoise;
        uniform float uBump;
        uniform float uMossAmount;
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        varying vec3 vViewPos;
        ${F0}
        ${el}
        vec4 gN1; vec4 gN2; vec4 gN3;
        void rockNoise(vec3 p, vec3 n){
          gN1 = triNoise(p, n, 0.026);
          gN2 = triNoise(p, n, 0.085);
          gN3 = triNoise(p, n, 0.34);
        }
        // one layer's pale colour, chosen from a hash of the layer index
        vec3 layerColor(float li){
          // smooth pale layers: sand, cream, rose and warm grey drift into
          // each other, so the bands never read as a stack of pancakes
          float t = 0.5 + 0.5 * sin(li * 5.0 + 0.7);
          float t2 = 0.5 + 0.5 * sin(li * 9.0 + 2.1);
          vec3 sand = vec3(0.320, 0.250, 0.160);
          vec3 cream = vec3(0.460, 0.380, 0.270);
          vec3 rose = vec3(0.420, 0.280, 0.240);
          vec3 grey = vec3(0.320, 0.300, 0.270);
          vec3 c = mix(sand, cream, t);
          c = mix(c, rose, t2 * 0.50);
          c = mix(c, grey, (1.0 - t) * t2 * 0.40);
          return c;
        }
        vec3 rockAlbedo(vec3 p, vec3 n){
          rockNoise(p, n);
          // horizontal layers: broad, slightly different pale colours, no seams
          float warp = (gN1.g - 0.5) * 0.55 + (gN2.b - 0.5) * 0.20;
          float layer = p.y * 0.18 + warp;
          float li = floor(layer);
          float lf = fract(layer);
          // each layer keeps its pale colour, with a soft drift into the next
          float blend = smoothstep(0.30, 0.70, lf);
          vec3 col = mix(layerColor(li), layerColor(li + 1.0), blend);
          // a soft value change at the layer boundary, never a dark line
          col *= 0.960 + 0.040 * smoothstep(0.0, 0.10, lf) * (1.0 - smoothstep(0.90, 1.0, lf));
          // fine laminae inside the layer
          float lamina = 0.5 + 0.5 * sin(p.y * 2.4 + gN2.r * 6.0 + gN1.b * 2.0);
          col *= 0.960 + 0.050 * lamina;
          // broad mottling so the layers are not flat paint
          col *= 0.94 + 0.12 * gN1.r;
          // fine cracks, mostly upright, soft and dark
          float ang = atan(p.z, p.x);
          float wander = (gN2.g - 0.5) * 0.30 + (gN1.g - 0.5) * 0.10;
          float c1 = abs(sin(ang * 6.0 + wander + p.y * 0.004));
          float c2 = abs(sin(ang * 11.0 + wander * 1.7 - p.y * 0.003));
          float csoft = smoothstep(0.955, 0.999, c1) * 0.10 + smoothstep(0.975, 0.9995, c2) * 0.05;
          col = mix(col, vec3(0.230, 0.190, 0.160), clamp(csoft, 0.0, 1.0));
          float crack = smoothstep(0.985, 0.9995, c1) * 0.60 + smoothstep(0.992, 0.9998, c2) * 0.35;
          crack *= 0.55 + 0.45 * smoothstep(0.30, 0.70, gN2.g);
          col = mix(col, vec3(0.150, 0.120, 0.100), clamp(crack, 0.0, 1.0) * 0.65);
          // the underside of a ledge is a little darker
          col *= 0.91 + 0.09 * smoothstep(-0.40, 0.40, n.y);
          // warm pale edges on up-facing ledges
          float edge = smoothstep(0.45, 0.90, n.y) * smoothstep(0.40, 0.85, gN3.a);
          col = mix(col, vec3(0.800, 0.720, 0.580), edge * 0.30);
          // moss only on flat places
          float up = smoothstep(0.60, 0.92, n.y);
          float moss = up * smoothstep(0.60, 0.82, gN1.b) * 0.70 * uMossAmount;
          col = mix(col, vec3(0.115, 0.170, 0.060), clamp(moss, 0.0, 1.0));
          // grain only from near, so the far rock stays calm
          float near = 1.0 - smoothstep(12.0, 42.0, length(vViewPos));
          float grain = gN3.r * 0.6 + gN2.b * 0.4;
          col *= 1.0 + (grain - 0.5) * 0.22 * near;
          // bright in the sun, a little warmer
          float sun = max(dot(n, normalize(vec3(-0.75, 0.42, 0.5))), 0.0);
          col *= 0.90 + 0.20 * sun;
          col += vec3(0.012, 0.010, 0.0) * sun;
          return col;
        }
        float rockHeight(vec3 p){
          float warp = (gN1.g - 0.5) * 1.2 + (gN2.b - 0.5) * 0.4;
          float layer = p.y * 0.18 + warp;
          float lf = fract(layer);
          float step = smoothstep(0.0, 0.10, lf) * (1.0 - smoothstep(0.90, 1.0, lf));
          float ang = atan(p.z, p.x);
          float wander = (gN2.g - 0.5) * 0.30;
          float c1 = abs(sin(ang * 6.0 + wander + p.y * 0.004));
          float crack = smoothstep(0.985, 0.9995, c1);
          return gN1.r * 0.22 + gN2.r * 0.22 + gN3.r * 0.18 - crack * 0.08;
        }`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 rockCol = rockAlbedo(vWorldPos, normalize(vWorldNormal));
        diffuseColor.rgb = rockCol * vColor.rgb;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        float rh = rockHeight(vWorldPos);
        vec3 rdx = dFdx(vViewPos);
        vec3 rdy = dFdy(vViewPos);
        float rhx = dFdx(rh);
        float rhy = dFdy(rh);
        vec3 rr1 = cross(rdy, normal);
        vec3 rr2 = cross(normal, rdx);
        float rdet = dot(rdx, rr1);
        vec3 rgrad = sign(rdet) * (rhx * rr1 + rhy * rr2);
        normal = normalize(abs(rdet) * normal - rgrad * uBump);`)},a.customProgramCacheKey=()=>`rock-${t}-${n}-${e.key??""}`,a}function m0(o,e={}){const t=kp(),n=new oe({color:16777215,map:t,vertexColors:!0,roughness:.97,metalness:0,envMapIntensity:.16});return n.userData.tex=t,n.onBeforeCompile=a=>{a.uniforms.uNoise={value:o},a.uniforms.uBump={value:.28},a.uniforms.uPaths={value:(e.paths??[]).slice(0,12).map(r=>new gu(r[0],r[1],r[2],r[3]))},a.uniforms.uPathCount={value:Math.min(12,(e.paths??[]).length)},a.uniforms.uLake={value:new w(e.lake?.x??0,e.lake?.z??0,e.lake?.r??0)},a.uniforms.uFinish={value:new w(e.finish?.x??0,e.finish?.z??0,e.finish?.r??0)},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vViewPos;`).replace("#include <project_vertex>",`#include <project_vertex>
        vec4 wp = modelMatrix * vec4(transformed, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * objectNormal);
        vViewPos = -mvPosition.xyz;`);const s=e.meadow?`
        float pathD = 1e9;
        for (int i = 0; i < 12; i++){
          if (i >= uPathCount) break;
          vec4 s = uPaths[i];
          vec2 pa = s.xy; vec2 ba = s.zw - s.xy;
          float hh = clamp(dot(vWorldPos.xz - pa, ba) / max(dot(ba, ba), 0.0001), 0.0, 1.0);
          pathD = min(pathD, length(vWorldPos.xz - pa - ba * hh));
        }
        float path = 1.0 - smoothstep(0.55, 1.55, pathD);
        float pathCore = 1.0 - smoothstep(0.0, 0.55, pathD);
        vec3 dirt = mix(vec3(0.40, 0.33, 0.22), vec3(0.50, 0.42, 0.29), pathCore);
        col = mix(col, dirt, path * 0.82);
        float ld = length(vWorldPos.xz - uLake.xy);
        float lake = 1.0 - smoothstep(uLake.z * 0.70, uLake.z * 1.02, ld);
        col = mix(col, vec3(0.075, 0.115, 0.075), lake * 0.88);
        float shore = smoothstep(uLake.z * 0.86, uLake.z * 1.04, ld) * (1.0 - smoothstep(uLake.z * 1.04, uLake.z * 1.30, ld));
        col = mix(col, vec3(0.46, 0.40, 0.27), shore * 0.50);
        `:"";a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uNoise;
        uniform float uBump;
        uniform vec4 uPaths[12];
        uniform int uPathCount;
        uniform vec3 uLake;
        uniform vec3 uFinish;
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        varying vec3 vViewPos;
        ${F0}
        ${el}
        vec4 gN1; vec4 gN2; vec4 gN3;
        vec3 grassAlbedo(vec3 p, vec3 n){
          gN1 = triNoise(p, n, 0.035);
          gN2 = triNoise(p, n, 0.14);
          gN3 = triNoise(p, n, 0.55);
          // soft meadow: three sizes of variation, no hard patches.  The shade
          // is warm and light (sky and clouds), the sun a little yellow.
          vec3 deep = vec3(0.080, 0.120, 0.042);
          vec3 mid = vec3(0.150, 0.215, 0.072);
          vec3 light = vec3(0.250, 0.315, 0.100);
          vec3 dry = vec3(0.340, 0.305, 0.125);
          vec3 col = mix(deep, mid, smoothstep(0.15, 0.85, gN1.r));
          col = mix(col, light, smoothstep(0.25, 0.90, gN2.g) * 0.80);
          col = mix(col, dry, smoothstep(0.60, 0.95, gN3.b) * 0.30);
          // fine grain so the surface never reads as flat paint
          float grain = gN3.a * 0.5 + gN2.b * 0.3 + gN1.g * 0.2;
          col *= 0.84 + 0.34 * grain;
          // tiny distant flowers: sparse soft dots, denser near the finish
          float dot1 = smoothstep(0.88, 0.96, gN3.r) * smoothstep(0.50, 0.72, gN2.b);
          col = mix(col, vec3(0.90, 0.86, 0.68), dot1 * 0.40);
          float fd = length(vWorldPos.xz - uFinish.xy);
          float finish = 1.0 - smoothstep(uFinish.z * 0.55, uFinish.z, fd);
          float dot2 = smoothstep(0.84, 0.94, gN3.r) * smoothstep(0.42, 0.68, gN2.b);
          col = mix(col, vec3(0.92, 0.86, 0.72), dot2 * finish * 0.55);
          ${s}
          // warm sun side, warm sky in the hollows
          float sun = max(dot(n, normalize(vec3(-0.75, 0.42, 0.5))), 0.0);
          col *= 0.94 + 0.14 * sun;
          col += vec3(0.030, 0.026, 0.0) * sun;
          col += vec3(0.012, 0.013, 0.008) * (1.0 - sun);
          return col;
        }`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 grassCol = grassAlbedo(vWorldPos, normalize(vWorldNormal));
        diffuseColor.rgb = grassCol * vColor.rgb;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        float gh = gN1.r * 0.5 + gN2.r * 0.3 + gN3.r * 0.2;
        vec3 gdx = dFdx(vViewPos);
        vec3 gdy = dFdy(vViewPos);
        float ghx = dFdx(gh);
        float ghy = dFdy(gh);
        vec3 gr1 = cross(gdy, normal);
        vec3 gr2 = cross(normal, gdx);
        float gdet = dot(gdx, gr1);
        vec3 ggrad = sign(gdet) * (ghx * gr1 + ghy * gr2);
        normal = normalize(abs(gdet) * normal - ggrad * uBump);`)},n.customProgramCacheKey=()=>`grass-${e.meadow?1:0}-${e.key??""}`,n}function al(o,e,t={}){const n=t.sway??.06,a=new oe({color:16777215,map:o,alphaTest:.36,alphaToCoverage:!0,side:Lt,roughness:.8,metalness:0,envMapIntensity:.24,emissive:1714700,emissiveIntensity:.55}),s=ol(n,"up",t.key??"leaf");return a.onBeforeCompile=r=>{s(r),r.uniforms.uSunDir={value:e.clone()},r.uniforms.uTransColor={value:new I(1,.94,.74)},r.uniforms.uTransStrength={value:.85},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLeafViewPos;`).replace("#include <project_vertex>",`#include <project_vertex>
        vLeafViewPos = -mvPosition.xyz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunDir;
uniform vec3 uTransColor;
uniform float uTransStrength;
varying vec3 vLeafViewPos;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        vec3 lV = normalize(vLeafViewPos);
        vec3 lL = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz);
        float back = pow(max(dot(lV, -lL), 0.0), 2.0);
        totalEmissiveRadiance += (vColor.rgb * 1.7 + 0.05) * uTransColor * back * uTransStrength;`)},a.customProgramCacheKey=()=>`leaf-${n}-${t.key??""}`,a}function sl(o="foliage"){const e=new oe({color:16777215,vertexColors:!0,flatShading:!1,roughness:.88,metalness:0,envMapIntensity:.2,emissive:1450506,emissiveIntensity:.45});return cr(e,.035,"up",o),e}function rl(o){const e=Wp(),t=new oe({color:16777215,map:e,roughness:.94,metalness:0,envMapIntensity:.15});return cr(t,.018,"up","bark"),t.userData.bark=e,t}const Up=`
varying vec3 vWorldPos;
void main(){
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Op=`
precision highp float;
uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uHorizon;
uniform vec3 uZenith;
uniform vec3 uDeep;
uniform vec3 uShallow;
uniform sampler2D uNoise;
uniform vec3 uImpacts[4];
uniform int uImpactCount;
varying vec3 vWorldPos;
${F0}

vec3 skyRef(vec3 d){
  float h = clamp(d.y, -1.0, 1.0);
  vec3 col = mix(uHorizon, uZenith, smoothstep(-0.05, 0.65, h));
  float s = max(dot(d, uSunDir), 0.0);
  col += uSunColor * (pow(s, 8.0) * 0.25 + pow(s, 90.0) * 0.8);
  return col;
}

void main(){
  vec2 uv = vWorldPos.xz * 0.055;
  float t = uTime * 0.012;
  float n0 = fbm2(uv + vec2(t, t * 0.7));
  float nx = fbm2(uv + vec2(0.012, 0.0) + vec2(t, t * 0.7));
  float nz = fbm2(uv + vec2(0.0, 0.012) + vec2(t, t * 0.7));
  float n2 = fbm2(uv * 3.1 - vec2(t * 1.7, t));
  vec3 N = normalize(vec3((n0 - nx) * 5.0 + (n2 - 0.5) * 0.08, 1.0, (n0 - nz) * 5.0 + (n2 - 0.5) * 0.08));
  vec3 V = normalize(cameraPosition - vWorldPos);
  float F = 0.025 + 0.975 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
  vec3 R = reflect(-V, N);
  vec3 refl = skyRef(R);
  vec3 base = mix(uDeep, uShallow, smoothstep(0.35, 0.75, n0));
  vec3 col = mix(base, refl, F);
  float spec = pow(max(dot(R, uSunDir), 0.0), 260.0);
  col += uSunColor * spec * 3.5;
  float foam = 0.0;
  for (int i = 0; i < 4; i++){
    if (i >= uImpactCount) break;
    vec3 ip = uImpacts[i];
    float d = length(vWorldPos.xz - ip.xz);
    float ring = 0.5 + 0.5 * sin(d * 4.5 - uTime * 3.2);
    foam += (1.0 - smoothstep(0.0, 3.2, d)) * (0.45 + 0.55 * ring) * exp(-d * 0.22);
  }
  foam *= 0.35 + 0.65 * fbm2(vWorldPos.xz * 0.9 + uTime * 0.05);
  col = mix(col, vec3(0.86, 0.92, 0.96), clamp(foam, 0.0, 1.0) * 0.22);
  gl_FragColor = vec4(col, 0.94);
}
`;function il(o,e){return new it({uniforms:{uTime:{value:0},uSunDir:{value:e.clone()},uSunColor:{value:new I(16773328)},uHorizon:{value:new I(16767400)},uZenith:{value:new I(6983872)},uDeep:{value:new I(1194552)},uShallow:{value:new I(3836538)},uNoise:{value:o},uImpacts:{value:[new w,new w,new w,new w]},uImpactCount:{value:0}},vertexShader:Up,fragmentShader:Op,transparent:!0,depthWrite:!1,side:ta})}function cl(){const o=Dp(),e=new oe({color:16777215,map:o,alphaTest:.4,alphaToCoverage:!0,side:Lt,roughness:.7,metalness:0,emissive:2760724,emissiveIntensity:.3,envMapIntensity:.3});return cr(e,.05,"up","flower"),e.userData.tex=o,e}function Bp(){const o=Fp(),e=new oe({color:16777215,map:o,alphaTest:.35,side:Lt,roughness:.7,metalness:0,emissive:5579315,emissiveIntensity:.35,envMapIntensity:.3});return e.userData.tex=o,e}function Hp(){const o=Ip(),e=new oe({color:16777215,map:o,alphaTest:.4,alphaToCoverage:!0,side:Lt,roughness:.9,metalness:0,emissive:1714704,emissiveIntensity:.4,envMapIntensity:.2});return cr(e,.1,"down","vine"),e.userData.tex=o,e}let Va=null,Ai=null;function ua(){return Va||(Va=Ep(512)),Va}function $p(){Va?.dispose(),Ai?.dispose(),Va=null,Ai=null}const g0=new w(-.75,.42,.5).normalize(),qp=`
varying vec3 vDir;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vDir = normalize(wp.xyz - cameraPosition);
  gl_Position = projectionMatrix * viewMatrix * wp;
  gl_Position.z = gl_Position.w * 0.999999;
}
`,ll=`
uniform vec3 uSunDir;
uniform float uMood;
uniform vec3 uTopDay, uHorizonDay, uSunDay, uHazeDay;
uniform vec3 uTopEve, uHorizonEve, uSunEve, uHazeEve;

vec3 skyColor(vec3 dir) {
  float h = dir.y;
  float sunDot = dot(dir, uSunDir);
  float sunSide = pow(max(sunDot, 0.0), 2.0);

  vec3 top = mix(uTopDay, uTopEve, uMood);
  vec3 horizon = mix(uHorizonDay, uHorizonEve, uMood);
  vec3 sunCol = mix(uSunDay, uSunEve, uMood);
  vec3 haze = mix(uHazeDay, uHazeEve, uMood);

  // Wide, smooth bands: warm gold at the horizon, pale blue in the middle,
  // soft blue at the zenith.  The same bands continue below the horizon.
  vec3 mid = mix(vec3(0.33, 0.52, 0.76), vec3(0.62, 0.40, 0.55), uMood);
  vec3 low = mix(vec3(0.80, 0.78, 0.78), vec3(0.98, 0.60, 0.42), uMood);
  vec3 col = mix(horizon, low, smoothstep(-0.015, 0.045, h));
  col = mix(col, mid, smoothstep(0.02, 0.16, h));
  col = mix(col, top, smoothstep(0.12, 0.55, h));

  // Warm haze band at the horizon, stronger on the sun side.
  float band = exp(-abs(h) * 10.0);
  col += haze * band * (0.10 + 0.22 * sunSide);
  vec2 dh = dir.xz;
  float dl = length(dh);
  float sunAz = max(dot(dh, normalize(uSunDir.xz)) / max(dl, 1e-4), 0.0);
  col += haze * exp(-abs(h) * 6.0) * pow(sunAz, 3.0) * 0.30;
  // The anti-sun horizon is pale rose by day, pale blue in the evening.
  float anti = pow(1.0 - sunAz, 2.0);
  vec3 antiCol = mix(vec3(0.90, 0.72, 0.74), vec3(0.70, 0.72, 0.90), uMood);
  col = mix(col, antiCol, anti * exp(-abs(h) * 7.0) * 0.32);

  // Soft wide halo around the sun, then a tighter corona.
  float mu = max(sunDot, 0.0);
  float glow = pow(mu, 1.5) * 0.035
             + pow(mu, 2.0) * 0.075
             + pow(mu, 8.0) * 0.18
             + pow(mu, 32.0) * 0.30
             + pow(mu, 256.0) * 0.60
             + pow(mu, 2048.0) * 1.2;
  col += sunCol * glow;

  // Below the horizon: the same haze, a little cooler and darker.
  col = mix(col, col * vec3(0.90, 0.93, 1.02), 1.0 - smoothstep(-0.30, 0.0, h));
  return col;
}
`,Yp=`
precision highp float;
uniform float uTime;
uniform sampler2D uNoise2;
${ll}
${I0}
varying vec3 vDir;

void main() {
  vec3 dir = normalize(vDir);
  float h = dir.y;
  float sunDot = dot(dir, uSunDir);
  float sunSide = pow(max(sunDot, 0.0), 2.0);
  vec3 sunCol = mix(uSunDay, uSunEve, uMood);
  vec3 col = skyColor(dir);

  // Thin high cirrus: a flat layer of the shared noise, projected from the
  // direction.  No angles, no abs, no fract on the coordinates; the layer
  // fades out near the horizon and at the zenith.
  if (h > 0.0) {
    vec2 p = dir.xz / (h + 0.15) * 0.55;
    float lod = clamp(log2(max(length(p), 0.001)) * 0.6, 0.0, 3.0);
    float w = textureLod(uNoise2, p * 0.06 + vec2(uTime * 0.0015, 0.0), lod).r;
    float c1 = textureLod(uNoise2, p * 0.16 + w * 0.04 + vec2(uTime * 0.003, 0.0), lod).g;
    float c2 = textureLod(uNoise2, p * 0.34 - w * 0.03 + vec2(uTime * 0.005, 0.0), lod).b;
    float cir = smoothstep(0.44, 0.66, c1 * 0.65 + c2 * 0.35);
    float mask = smoothstep(0.0, 0.12, h) * (1.0 - smoothstep(0.30, 0.98, h));
    vec3 cirCol = mix(vec3(1.0, 0.96, 0.92), sunCol, 0.50) * (0.50 + 0.50 * sunSide);
    col = mix(col, cirCol, cir * mask * 0.32);
  }

  // The sun disc.
  float disc = smoothstep(0.99935, 0.99975, sunDot);
  col += sunCol * disc * 6.0;

  // First stars, only in the evening, high in the sky.
  if (uMood > 0.01 && h > 0.04) {
    vec2 suv = vec2(atan(dir.z, dir.x) / 6.2831853 + 0.5, asin(clamp(h, -1.0, 1.0)) / 3.1415926 + 0.5);
    vec2 g = suv * vec2(520.0, 260.0);
    vec2 id = floor(g);
    vec2 f = fract(g);
    float rnd = hash21(id);
    vec2 spos = vec2(hash21(id + 1.37), hash21(id + 2.71));
    float d = length(f - spos);
    float star = smoothstep(0.09, 0.0, d) * step(0.986, rnd);
    float tw = 0.55 + 0.45 * sin(uTime * 2.1 + rnd * 40.0);
    col += vec3(0.82, 0.87, 1.0) * star * tw * smoothstep(0.04, 0.30, h) * uMood * 0.85;
  }

  // Gentle dither to keep the gradient clean.
  col += (hash21(gl_FragCoord.xy) - 0.5) * 0.004;

  gl_FragColor = vec4(col, 1.0);
}
`,Na={top:new I(6000850),horizon:new I(16243906),sun:new I(16773848),haze:new I(16764838)},La={top:new I(4871552),horizon:new I(16756864),sun:new I(16756864),haze:new I(16752768)};function ul(){return{uSunDir:{value:g0.clone()},uMood:{value:0},uTopDay:{value:Na.top},uHorizonDay:{value:Na.horizon},uSunDay:{value:Na.sun},uHazeDay:{value:Na.haze},uTopEve:{value:La.top},uHorizonEve:{value:La.horizon},uSunEve:{value:La.sun},uHazeEve:{value:La.haze}}}function jp(){const o={...ul(),uTime:{value:0},uNoise2:{value:ua()}},e=new kt(1800,96,64),t=new it({uniforms:o,vertexShader:qp,fragmentShader:Yp,side:Ee,depthWrite:!1,depthTest:!1,fog:!1}),n=new $(e,t);return n.frustumCulled=!1,n.renderOrder=-1e3,n.name="world-sky",{mesh:n,uniforms:o,setMood(a){o.uMood.value=No(a,0,1)},update(a){o.uTime.value=a},dispose(){e.dispose(),t.dispose()}}}function Ni(o,e,t){const n=new wu(o);n.compileEquirectangularShader();const a=new an,s=e.mesh.clone();s.material=e.mesh.material.clone(),s.material.uniforms=Fc.clone(e.uniforms),s.material.uniforms.uMood.value=t,s.material.uniforms.uTime.value=0,a.add(s);const r=n.fromScene(a,.02,.1,2e3);return s.material.dispose(),n.dispose(),r.texture}function Qp(o,e){return e.copy(Na.horizon).lerp(La.horizon,o),e}function lr(o){const e=o.points.length;if(e<2)return[];const t=[0];for(let i=1;i<e;i++)t.push(t[i-1]+o.points[i].distanceTo(o.points[i-1]));const n=new w(0,1,0),a=[];for(let i=0;i<e;i++){const c=new w;i===0?c.subVectors(o.points[1],o.points[0]):i===e-1?c.subVectors(o.points[e-1],o.points[e-2]):c.subVectors(o.points[i+1],o.points[i-1]),c.normalize();const l=new w().crossVectors(n,c).normalize(),u=o.bank?o.bank(t[i]):0;u!==0&&l.applyQuaternion(new Ft().setFromAxisAngle(c,u));const d=new w().crossVectors(c,l).normalize();d.y<0&&(d.negate(),l.negate()),a.push({p:o.points[i],t:c,r:l,u:d,s:t[i]})}const s=[],r=o.surface??"wood";for(let i=0;i<e-1;i++){const c=a[i],l=a[i+1],u=Li(o.width(c.s),o.wallHeight(c.s)),d=Li(o.width(l.s),o.wallHeight(l.s));for(let h=0;h<5;h++){const p=[ms(c,u[h]),ms(c,u[h+1]),ms(l,d[h]),ms(l,d[h+1])],f=[u[h+1][0]-u[h][0],u[h+1][1]-u[h][1]],m=[d[h+1][0]-d[h][0],d[h+1][1]-d[h][1]],v=Math.hypot(f[0],f[1]),g=Math.hypot(m[0],m[1]),x=[f[1]/v,-f[0]/v],S=[m[1]/g,-m[0]/g],z=[gs(c,p[0],x),gs(c,p[1],x),gs(l,p[2],S),gs(l,p[3],S)];s.push({corners:[...p,...z],surface:r,role:h===2?"floor":"wall",tag:o.tag})}}return s}function Li(o,e){const t=o/2,n=Math.min(.8,e*.5);return[[-t-.2,e],[-t,n],[-t+.9,0],[t-.9,0],[t,n],[t+.2,e]]}function ms(o,e){return o.p.clone().addScaledVector(o.r,e[0]).addScaledVector(o.u,e[1])}function gs(o,e,t){return e.clone().addScaledVector(o.r,t[0]*.5).addScaledVector(o.u,t[1]*.5)}function Oe(o){const e=o.points.length;if(e<2)return[];const t=[0];for(let i=1;i<e;i++)t.push(t[i-1]+o.points[i].distanceTo(o.points[i-1]));const n=new w(0,1,0),a=[];for(let i=0;i<e;i++){const c=new w;i===0?c.subVectors(o.points[1],o.points[0]):i===e-1?c.subVectors(o.points[e-1],o.points[e-2]):c.subVectors(o.points[i+1],o.points[i-1]),c.normalize();const l=new w().crossVectors(n,c).normalize(),u=new w().crossVectors(c,l).normalize();u.y<0&&(u.negate(),l.negate()),a.push({p:o.points[i],t:c,r:l,u,s:t[i]})}const s=[],r=o.surface??"wood";for(let i=0;i<e-1;i++){const c=a[i],l=a[i+1],u=o.width(c.s)/2,d=o.width(l.s)/2,h=o.wallHeight(c.s),p=o.wallHeight(l.s),f=(v,g)=>c.p.clone().addScaledVector(c.r,v).addScaledVector(c.u,g),m=(v,g)=>l.p.clone().addScaledVector(l.r,v).addScaledVector(l.u,g);s.push({corners:[f(-u,0),f(u,0),m(d,0),m(-d,0),f(-u,-.5),f(u,-.5),m(d,-.5),m(-d,-.5)],surface:r,role:"floor",tag:o.tag});for(const v of[-1,1])s.push({corners:[f(v*u,0),f(v*(u+.5),0),m(v*(d+.5),0),m(v*d,0),f(v*u,h),f(v*(u+.5),h),m(v*(d+.5),p),m(v*d,p)],surface:r,role:"wall",tag:o.tag})}return s}function Je(o){const e=o+.8,t=o,n=[],a=(c,l,u)=>new w(c,l,u),s=c=>c<=-1?e:e+(t-e)*(c+1),r=2;for(let c=0;c<r;c++){const l=-1+c/r,u=-1+(c+1)/r,d=s(l),h=s(u),p=[a(-d/2,0,l),a(d/2,0,l),a(h/2,0,u),a(-h/2,0,u)];n.push({corners:[...p,...p.map(f=>f.clone().add(new w(0,-.5,0)))],surface:"wood",role:"floor",tag:"joint"})}const i=3;for(let c=0;c<i;c++){const l=-2+c*2/i,u=-2+(c+1)*2/i,d=s(l),h=s(u);for(const p of[-1,1])n.push({corners:[a(p*(d/2),0,l),a(p*(d/2+.5),0,l),a(p*(h/2+.5),0,u),a(p*(h/2),0,u),a(p*(d/2),2.5,l),a(p*(d/2+.5),2.5,l),a(p*(h/2+.5),2.5,u),a(p*(h/2),2.5,u)],surface:"wood",role:"wall",tag:"joint"})}return n.push({corners:[a(-e/2,-.5,-2),a(e/2,-.5,-2),a(e/2,0,-2),a(-e/2,0,-2),a(-e/2,-.5,-2.5),a(e/2,-.5,-2.5),a(e/2,0,-2.5),a(-e/2,0,-2.5)],surface:"wood",role:"wall",tag:"joint"}),n}const dl=Math.PI/180,kr=6,Xp=4,Zp=25*dl,Ri=12,Kp=20;function _i(o){const e=Math.max(0,Math.min(1,o));return e*e*(3-2*e)}function Jp(o,e,t){const n=`connector_${o}_${e}_${t}`,a=e*dl,s=o*Math.abs(a),r=Math.max(2,Math.round(s)),i=o*Math.sign(a||1),c=[new w(0,0,0)];let l=0;for(let f=1;f<=r;f++){const m=a*f/r,v=new w(i*(1-Math.cos(m)),-t*(s*f/r),i*Math.sin(m));l+=v.distanceTo(c[c.length-1]),c.push(v)}const u=l,d=Math.min(Zp,Math.atan(Ri*Ri/(o*Kp))),h=f=>-Math.sign(a||1)*d*_i(f/6)*_i((u-f)/6);return{id:n,name:`Connector ${o}/${e}/${t}`,build(f){const m=[...Je(kr),...lr({points:c,width:()=>kr,wallHeight:()=>Xp,bank:h,surface:"wood",tag:"connector"})];m.forEach((S,z)=>S.index=z);const v=c[c.length-1],g=c[c.length-2],x=v.clone().sub(g).setY(0).normalize();return{pieces:m,machines:[],path:c,outlet:{position:v.clone(),direction:x,width:kr},damping:.05}}}}const Ei=Math.PI/180,t1=15,$s=Math.PI/2,Dr=t1*$s,Ir=6,e1=2.5,o1=[{length:10,turn:0,slope:7,bank:0},{length:Dr,turn:$s,slope:9,bank:-25},{length:10,turn:0,slope:7,bank:0},{length:Dr,turn:-$s,slope:9,bank:25},{length:10,turn:0,slope:7,bank:0},{length:Dr,turn:$s,slope:9,bank:-25},{length:10,turn:0,slope:7,bank:0}];function ki(o){const e=Math.max(0,Math.min(1,o));return e*e*(3-2*e)}function n1(){const o=[new w(0,0,0)],e=[{s:0,b:0}];let t=0,n=0,a=0,s=0,r=0;for(const c of o1){const l=c.slope*Ei,u=Math.cos(l),d=Math.sin(l),h=c.turn/c.length,p=Math.max(1,Math.round(c.length)),f=c.length/p;for(let v=1;v<=p;v++){const g=v*f;let x,S;if(Math.abs(h)<1e-9)x=t+Math.sin(s)*u*g,S=a+Math.cos(s)*u*g;else{const y=s+h*g;x=t+u*(Math.cos(s)-Math.cos(y))/h,S=a+u*(Math.sin(y)-Math.sin(s))/h}const z=n-d*g,M=new w(x,z,S);r+=M.distanceTo(o[o.length-1]),o.push(M),e.push({s:r,b:c.bank*Ei*ki(g/6)*ki((c.length-g)/6)})}const m=c.length;if(Math.abs(h)<1e-9)t+=Math.sin(s)*u*m,a+=Math.cos(s)*u*m;else{const v=s+h*m;t+=u*(Math.cos(s)-Math.cos(v))/h,a+=u*(Math.sin(v)-Math.sin(s))/h}n-=d*m,s+=c.turn}return{points:o,bankAt:c=>{let l=0,u=e.length-1;for(;l+1<u;){const f=l+u>>1;e[f].s<=c?l=f:u=f}const d=e[l],h=e[u],p=h.s>d.s?(c-d.s)/(h.s-d.s):0;return d.b+(h.b-d.b)*p}}}const a1={id:"curves",name:"Three banked curves",build(o){const{points:e,bankAt:t}=n1(),n=[...Je(Ir),...lr({points:e,width:()=>Ir,wallHeight:()=>e1,bank:t,surface:"wood"})];n.forEach((i,c)=>i.index=c);const a=e[e.length-1],s=e[e.length-2],r=a.clone().sub(s).setY(0).normalize();return{pieces:n,machines:[],path:e,outlet:{position:a.clone(),direction:r,width:Ir},damping:.05}}},s1=Math.PI/180,Ra=4*s1,Ge=4.2,ws=.4,Rn=18,xs=28,Di=7,Ii=.5,r1=1.4,ys=o=>{const e=Math.max(0,Math.min(1,o));return e*e*(3-2*e)},va=Math.tan(Ra),pn=6,i1={id:"drum",name:"The Mill",build(){const o=[...Je(6)],e=[],t=[];for(let y=0;y<=pn+.6;y+=.6)e.push(new w(0,-y*va,y));o.push(...Oe({points:e,width:y=>6-2*ys(y/5),wallHeight:y=>2.5-.3*ys(y/5)}));const n=new w(0,-Math.sin(Ra),Math.cos(Ra)),a=new w(0,Math.cos(Ra),Math.sin(Ra)),s=new w(1,0,0),r=new w(0,-pn*va-1.6+Ge,pn+.1),i=r.clone().addScaledVector(n,Rn/2),c=(y,P,C)=>new w().addScaledVector(s,Math.sin(y)*P).addScaledVector(a,-Math.cos(y)*P).addScaledVector(n,C-Rn/2),l=[];for(let y=0;y<xs;y++){const P=y/xs*2*Math.PI,C=(y+1)/xs*2*Math.PI,A=1/Math.cos(Math.PI/xs);l.push({corners:[0,Rn].flatMap(L=>[c(P,Ge*A,L),c(C,Ge*A,L),c(P,(Ge+ws)*A,L),c(C,(Ge+ws)*A,L)]),surface:"glass",role:"floor",tag:"drum"})}for(let y=0;y<Di;y++){const P=y/Di*2*Math.PI,C=.55/Ge;l.push({corners:[.2,Rn-.2].flatMap(A=>[c(P-C,Ge+.05,A),c(P+C,Ge+.05,A),c(P-C*.3,Ge-Ii,A),c(P+C*.3,Ge-Ii,A)]),surface:"brass",role:"extra",tag:"paddle",index:y})}const u={id:"drum",pieces:l,position:i,pose:y=>({position:i,quaternion:new Ft().setFromAxisAngle(n,r1*y)})},d=-Ge+1.6-.55,h=-Ge+1.6+2.3,p=2.55,f=Ge+ws+.1,m=[...Array.from({length:32},(y,P)=>P/32*2*Math.PI-Math.PI),...[[p,d],[p,h],[-p,h],[-p,d]].map(([y,P])=>Math.atan2(P,y))].sort((y,P)=>y-P),v=y=>{const P=Math.cos(y),C=Math.sin(y),A=Math.min(Math.abs(P)>1e-6?p/Math.abs(P):1e9,Math.abs(C)>1e-6?(C>0?h:d)/C:1e9);return Math.min(f-.02,A)};for(let y=0;y<m.length;y++){const P=m[y],C=y+1<m.length?m[y+1]:m[0]+2*Math.PI;if(C-P<.001)continue;const A=[];for(const L of[pn-.3,pn])for(const[F,R]of[[P,v(P)],[C,v(C)],[P,f],[C,f]])A.push(new w(Math.cos(F)*R,r.y+Math.sin(F)*R-(L-pn)*va,L));o.push({corners:A,surface:"wood",role:"wall",tag:"plate"})}const g=r.clone().addScaledVector(n,Rn).addScaledVector(a,-Ge),x=g.y-ws-.35,S=g.z-1.2,z=[],M=12;for(let y=0;y<=M;y++)z.push(new w(0,x-y*va,S+y));o.push(...Oe({points:z,width:y=>9.4-3.4*ys((y-3)/(M-4)),wallHeight:y=>.3+2.6*ys((y-1.3)/.6)}));for(let y=0;y<pn;y++)t.push(new w(0,-y*va,y));for(let y=0;y<=Rn;y++)t.push(r.clone().addScaledVector(n,y).addScaledVector(a,-Ge));for(let y=2;y<=M;y++)t.push(z[y].clone());return o.forEach((y,P)=>y.index??=P),{pieces:o,machines:[u],path:t,outlet:{position:z[M].clone(),direction:new w(0,0,1),width:6},damping:.2}}},c1=Math.PI/180,l1=7*c1,Ms=Math.tan(l1),Fr=26,Wr=9,_n=.95,bs=6,u1=2.6,d1=4,Fi=o=>{const e=Math.max(0,Math.min(1,o));return e*e*(3-2*e)},f1={id:"hammers",name:"The Hammers",build(){const o=[];for(let s=0;s<=Fr;s++)o.push(new w(0,-s*Ms,s));const e=[...Je(6),...Oe({points:o,width:s=>6+(Wr-6)*(Fi(s/4)-Fi((s-Fr+5)/5)),wallHeight:()=>2.5})],t=[],n=Math.asin((Wr/2-1.4-_n)/bs),a=new w(0,0,1);for(let s=0;s<d1;s++){const r=5.5+s*4.6,i=new w(0,-r*Ms+.15+_n+bs,r),c=[],l=[];for(let h=0;h<60;h++){const p=1-2*(h+.5)/60,f=Math.sqrt(1-p*p),m=h*2.39996;l.push(new w(f*Math.cos(m)*_n,p*_n-bs,f*Math.sin(m)*_n))}c.push({corners:l,surface:"brass",role:"extra",tag:"hammer",index:s}),c.push({corners:[-bs+_n*.9,.2].flatMap(h=>[[-.12,-.12],[.12,-.12],[-.12,.12],[.12,.12]].map(([p,f])=>new w(p,h,f))),surface:"wood",role:"extra",tag:"arm",index:s}),t.push({id:`hammer${s}`,pieces:c,position:i,pose:h=>({position:i,quaternion:new Ft().setFromAxisAngle(a,n*Math.sin(2*Math.PI*h/u1+s*1.3))})});const u=(h,p,f,m)=>e.push({corners:[-.25,.25].flatMap(v=>[[h,f],[p,f],[h,m],[p,m]].map(([g,x])=>new w(g,x,r+v))),surface:"wood",role:"extra",tag:"frame"}),d=Wr/2+.55;u(-d-.5,d+.5,i.y+.25,i.y+.75),u(-d-.5,-d,-r*Ms-.5,i.y+.25),u(d,d+.5,-r*Ms-.5,i.y+.25)}return e.forEach((s,r)=>s.index??=r),{pieces:e,machines:t,path:o,outlet:{position:o[Fr].clone(),direction:new w(0,0,1),width:6},damping:.2}}},Uo=Math.PI/180,To=Math.PI*2,ze=new w(-3,-2.2,10),jn=6,Ua=1,h1=1.2,Fo=24,p1=5*Uo,Tn=Math.tan(p1),ma=6.12,ga=6.62,as=ze.y-jn*Tn,v1=as-.8,Wi=as+1,m1=as+2.4,Gr=24*Uo,g1=-70*Uo,w1=32*Uo,fl=10,x1=5*Uo,hl=Math.tan(x1),w0=7.5,bn=20,Qn=6.15,y1=3.15,Gi=as-.4,x0=Math.tan(5*Uo),Vr=18,M1=Math.tan(20*Uo),Xn=o=>o<=Vr?Gi-(o-w0)*x0:Gi-(Vr-w0)*x0-(o-Vr)*M1,pl=6,vl=2.5,b1=.05,S1=-1.5,z1=new w(0,1,0);function Vi(o,e,t,n,a){const s=[],r=e-o,i=(ma+ga)/2,c=Math.max(1,Math.ceil(r*i/1)),l=(u,d,h)=>new w(ze.x+u*Math.cos(d),h,ze.z+u*Math.sin(d));for(let u=0;u<c;u++){const d=o+r*u/c,h=o+r*(u+1)/c;s.push({corners:[l(ma,d,t),l(ga,d,t),l(ga,h,t),l(ma,h,t),l(ma,d,n),l(ga,d,n),l(ga,h,n),l(ma,h,n)],surface:"wood",role:"wall",tag:a})}return s}function C1(){const o=Vi(Gr,To-Gr,v1,Wi,"wall"),e=Vi(Gr,g1-w1+To,Wi,m1,"wall");return[...o,...e]}function T1(){const o=[],e=(s,r,i)=>new w(s*Math.cos(r),i,s*Math.sin(r)),t=-Ua*Tn,n=-jn*Tn,a=To/Fo/2;for(let s=0;s<Fo;s++){const r=To*s/Fo+a,i=To*(s+1)/Fo+a,c=[e(Ua,r,t),e(Ua,i,t),e(jn,i,n),e(jn,r,n)],l=c.map(u=>u.clone().add(new w(0,-.5,0)));o.push({corners:[...c,...l],surface:"wood",role:"floor",tag:"floor",index:s})}return o}function P1(){const o=(r,i,c)=>new w(r*Math.cos(i),c,r*Math.sin(i)),e=-Ua*Tn,t=e+h1,n=.15,a=[],s=To/Fo/2;for(let r=0;r<Fo;r++){const i=To*r/Fo+s;a.push(o(Ua,i,e))}for(let r=0;r<Fo;r++){const i=To*r/Fo+s;a.push(o(n,i,t))}return{corners:a,surface:"brass",role:"extra",tag:"cap",index:0}}function A1(){const o=[],a=30*Uo,s=[[-.4/2,0],[.4/2,0],[.4/2,.35-.2],[.4*.35,.35-.06],[0,.35],[-.4*.35,.35-.06],[-.4/2,.35-.2]],r=i=>{const c=Math.max(0,Math.min(1,i));return c*c*(3-2*c)};for(let i=0;i<4;i++){const c=(45+90*i)*Uo,l=4,u=d=>{const h=(d-c)/a,p=h<.25?.35+.65*r(h/.25):h>.75?.35+.65*r((1-h)/.25):1;return s.map(([f,m])=>{const v=4.4+f,g=-v*Tn+m*p;return new w(v*Math.cos(d),g,v*Math.sin(d))})};for(let d=0;d<l;d++){const h=c+a*d/l,p=c+a*(d+1)/l;o.push({corners:[...u(h),...u(p)],surface:"wood",role:"extra",tag:"paddle",index:i})}}return o}function N1(){return{id:"turntable",pieces:[...T1(),P1(),...A1()],position:ze.clone(),pose(e){return{position:ze.clone(),quaternion:new Ft().setFromAxisAngle(z1,S1*e)}}}}function L1(){const o=[];for(let e=0;e<=fl;e+=1)o.push(new w(0,-e*hl,e));return Oe({points:o,width:()=>pl,wallHeight:()=>vl,surface:"wood",tag:"entry"})}function R1(){const o=[];for(let d=w0;d<=bn;d+=1)o.push(new w(Qn,Xn(d),d));const e=Oe({points:o,width:()=>pl,wallHeight:()=>vl,surface:"wood",tag:"exit"}),t=[],n=6;for(let d=0;d<o.length-1;d++)t.push(e[3*d]),t.push(e[3*d+2]),d>=n&&t.push(e[3*d+1]);const a=(d,h,p)=>new w(d,h,p),s=Xn(bn),r=s-.2*x0,i=bn,c=bn+.2,l=Qn-2.5,u=Qn+2.5;return t.push({corners:[a(l,s,i),a(u,s,i),a(u,r,c),a(l,r,c),a(l,s-.5,i),a(u,s-.5,i),a(u,r-.5,c),a(l,r-.5,c)],surface:"wood",role:"floor",tag:"exit"}),t}function _1(){const o=[];for(let s=0;s<=fl;s+=1)o.push(new w(0,-s*hl,s));const e=3,t=ze.y-e*Tn;o.push(new w(ze.x+e,t,ze.z));const n=3,a=Math.round(n*To*4.5);for(let s=1;s<=a;s++){const r=s/a,i=To*n*r,c=e+(5.9-e)*r;o.push(new w(ze.x+c*Math.cos(i),ze.y-c*Tn,ze.z+c*Math.sin(i)))}o.push(new w(ze.x+jn,as,ze.z)),o.push(new w(y1+.35,Xn(ze.z),ze.z)),o.push(new w(Qn,Xn(ze.z),ze.z));for(let s=ze.z+1;s<=bn;s+=1)o.push(new w(Qn,Xn(s),s));return o}const E1={id:"turntable",name:"The turning floor",build(o){const e=[];e.push(...Je(6)),e.push(...L1()),e.push(...C1()),e.push(...R1());const t=N1();e.forEach((a,s)=>a.index=s);const n=_1();return{pieces:e,machines:[t],path:n,outlet:{position:new w(Qn,Xn(bn),bn),direction:new w(0,0,1),width:6},damping:b1,measure:{kind:"rounds",center:ze.clone(),radius:jn+1,yMin:-1}}}},ml=Math.PI/180,qs=6,Ss=8,y0=6,En=26,gl=6*ml,k1=Math.tan(gl),zs=2.5,wa=18,Ui=.4,xa=4,Ne=7.5,je=33.5,D1=1,I1=10*ml,Io=3.5,ya=48,Ur=10,Or=12,Cs=4,Ts=1.2,Oi=2.5,F1=[1.8,1.2,.7];function Bi(o){const e=Math.max(0,Math.min(1,o));return e*e*(3-2*e)}function Ps(o){return o<=0?qs:o<4?qs+(Ss-qs)*Bi(o/4):o<=20?Ss:o<22?Ss+(y0-Ss)*Bi((o-20)/2):y0}function kn(o){return-o*k1}function W1(){const o=[],e=wa-Ui,t=wa+Ui,n=[];for(let c=0;c<=En;c++)c!==wa&&n.push(c);n.push(e,t),n.sort((c,l)=>c-l);for(let c=0;c<n.length-1;c++){const l=n[c],u=n[c+1],d=Ps(l),h=Ps(u),p=kn(l),f=kn(u),m=l>=e-1e-9&&u<=t+1e-9;for(let v=0;v<xa;v++){const g=-d/2+v*d/xa,x=-d/2+(v+1)*d/xa,S=-h/2+v*h/xa,z=-h/2+(v+1)*h/xa,M=[new w(g,p,l),new w(x,p,l),new w(z,f,u),new w(S,f,u)],y=M.map(P=>new w(P.x,P.y-.5,P.z));o.push({corners:[...M,...y],surface:m&&v%2===0?"brass":"wood",role:"floor",tag:m?"line":void 0})}}for(let c=0;c<En;c++){const l=c,u=c+1,d=Ps(l),h=Ps(u),p=kn(l),f=kn(u);for(const m of[-1,1]){const v=m*d/2,g=m*h/2,x=m*(d/2+.5),S=m*(h/2+.5);o.push({corners:[new w(v,p,l),new w(x,p,l),new w(S,f,u),new w(g,f,u),new w(v,p+zs,l),new w(x,p+zs,l),new w(S,f+zs,u),new w(g,f+zs,u)],surface:"wood",role:"wall"})}}const a=[];for(let c=0;c<=En;c++)a.push(new w(0,kn(c),c));let s=0;for(let c=1;c<a.length;c++){const l=a[c-1],u=a[c];if(u.z>=wa){const d=(wa-l.z)/(u.z-l.z);s+=l.distanceTo(u)*d;break}s+=l.distanceTo(u)}const r=En/Math.cos(gl),i={position:new w(0,kn(En),En),direction:new w(0,0,1),width:y0};return{pieces:o,path:a,lineDistance:s,finishDampingAfter:r,outlet:i}}function Br(o,e){const t=Ne*Math.tan(I1)/2;return e<=Io?o-t*(1-(Io/Ne)**2):o-t*(1-(e/Ne)**2)}function G1(o){const e=o-D1,t=[];for(let p=0;p<Ur;p++){const f=Ne-(Ne-Io)*p/Ur,m=Ne-(Ne-Io)*(p+1)/Ur,v=Br(e,f),g=Br(e,m);for(let x=0;x<ya;x++){const S=2*Math.PI*x/ya,z=2*Math.PI*(x+1)/ya,M=[new w(f*Math.cos(S),v,je+f*Math.sin(S)),new w(f*Math.cos(z),v,je+f*Math.sin(z)),new w(m*Math.cos(S),g,je+m*Math.sin(S)),new w(m*Math.cos(z),g,je+m*Math.sin(z))],y=M.map(P=>new w(P.x,P.y-.5,P.z));t.push({corners:[...M,...y],surface:"wood",role:"floor",tag:"bowl"})}}const n=Br(e,Io),a=[],s=[];for(let p=0;p<ya;p++){const f=2*Math.PI*p/ya;a.push(new w(Io*Math.cos(f),n,je+Io*Math.sin(f))),s.push(new w(Io*Math.cos(f),n-.5,je+Io*Math.sin(f)))}t.push({corners:[...a,...s],surface:"wood",role:"floor",tag:"bowl"});const r=Math.asin(3.5/Ne),i=-Math.PI/2+r,c=2*Math.PI-2*r,l=Math.max(8,Math.ceil(c*Ne/1)),u=c/l,d=e-.3,h=e+2;for(let p=0;p<l;p++){const f=i+p*u,m=i+(p+1)*u,v=(g,x,S)=>new w(g*Math.cos(x),S,je+g*Math.sin(x));t.push({corners:[v(Ne,f,d),v(Ne,m,d),v(Ne+.5,f,d),v(Ne+.5,m,d),v(Ne,f,h),v(Ne,m,h),v(Ne+.5,f,h),v(Ne+.5,m,h)],surface:"wood",role:"wall",tag:"rim"})}return{pieces:t,center:new w(0,e,je),rimY:e}}function V1(o){const e=[],t=(l,u,d)=>new w(l,u,d),a=[],s=[];for(let l=0;l<48;l++){const u=2*Math.PI*l/48;a.push(t(Or+Cs*Math.cos(u),o,je+Cs*Math.sin(u))),s.push(t(Or+Cs*Math.cos(u),o-.5,je+Cs*Math.sin(u)))}e.push({corners:[...a,...s],surface:"wood",role:"floor",tag:"podium"});const r=[],i=32,c=[0,-Oi,Oi];for(let l=0;l<3;l++){const u=Or+c[l],d=F1[l],h=[],p=[];for(let f=0;f<i;f++){const m=2*Math.PI*f/i;h.push(t(u+Ts*Math.cos(m),o+d,je+Ts*Math.sin(m))),p.push(t(u+Ts*Math.cos(m),o,je+Ts*Math.sin(m)))}e.push({corners:[...h,...p],surface:"wood",role:"extra",tag:"step",index:l}),r.push(t(u,o+d+.5,je))}return{pieces:e,positions:r}}const On=W1(),W0=G1(On.outlet.position.y),wl=V1(W0.rimY),U1=On.lineDistance,l2=wl.positions;W0.center.clone();const O1={id:"finish",name:"The finish line and the resting bowl",build(o){const e=[...Je(qs),...On.pieces,...W0.pieces,...wl.pieces];e.forEach((n,a)=>{n.index===void 0&&(n.index=a)});const t=On.path;return{pieces:e,machines:[],path:t,outlet:On.outlet,damping:.2,restAfter:On.finishDampingAfter,restDamping:.8}}},xl=Math.PI/180,Hi=Math.tan(7*xl),Dn=10,$i=28,Hr=15,B1=5.5,H1=9,$1=1.9,qi=7,Yi=3.8,ji=o=>{const e=Math.max(0,Math.min(1,o));return e*e*(3-2*e)},q1={id:"fork",name:"The Fork",build(){const o=(v,g,x)=>{const S=[];for(let z=0;z<=x;z++)S.push(new w(0,g-z*Hi,v+z));return S},e=o(0,0,Dn),t=8.6,n=[...Je(6),...Oe({points:e,width:v=>6+(t-6)*ji(v/5),wallHeight:()=>2.5})],a=v=>-v*Hi,s=[];for(const[v,g]of[[0,6.2],[-.16,6.45],[.16,6.45],[-.45,Dn+.6],[.45,Dn+.6]])s.push(new w(v,a(g)-.3,g),new w(v,a(g)+3,g));n.push({corners:s,surface:"brass",role:"wall",tag:"wedge"});const r=e[Dn].y-.45,i=(t/2+.45)/2+.05,c=(v,g)=>{const x=[];for(let z=0;z<=34;z++){const M=z/34;x.push(new w(v*(i+((v<0?B1:H1)-i)*Math.sin(Math.PI*M)**1.5),r-qi*g(M),Dn-.6+($i+.6)*M))}return x},l=v=>1-(1-v)**$1*.8-.2*(1-v),u=v=>1-l(1-v),d=c(-1,l),h=c(1,u),p=v=>v.slice(1).reduce((g,x,S)=>g+x.distanceTo(v[S]),0);for(const[v,g,x]of[[d,"bold",-1],[h,"safe",1]]){const S=p(v);n.push(...lr({points:v,width:()=>Yi,wallHeight:()=>2.2,bank:z=>x*16*xl*Math.sin(Math.PI*z/S)**2,surface:g==="bold"?"glass":"wood",tag:g}))}const f=o(Dn+$i-.8,r-qi-.55,Hr);n.push(...Oe({points:f,width:v=>6+(2*(i+Yi/2)+.9-6)*(1-ji((v-2)/(Hr-4))),wallHeight:()=>2.8,tag:"join"}));const m=[...e];for(let v=1;v<34;v++)m.push(new w(0,(d[v].y+h[v].y)/2,d[v].z));return m.push(...f.slice(1)),n.forEach((v,g)=>v.index??=g),{pieces:n,machines:[],path:m,outlet:{position:f[Hr].clone(),direction:new w(0,0,1),width:6},damping:.1}}};function G0(o,e,t,n,a=8){const s=[[o,0]];for(let r=1;r<=a;r++){const i=(t+(n-t)*(r-.5)/a)*Math.PI/180,c=o-(o-e)*r/a,l=s[r-1][1]-(s[r-1][0]-c)*Math.tan(i);s.push([c,l])}return s}function M0(o){const e=o.segments??64,t=o.rings??8,n=o.surface??"glass",a=o.tag,s=o.wallTag??a,r=G0(o.rimRadius,o.holeRadius,o.slopeOuter,o.slopeInner,t),i=(l,u,d)=>new w(o.center.x+l*Math.cos(d),o.center.y+u,o.center.z+l*Math.sin(d)),c=[];for(let l=0;l<e;l++){const u=2*Math.PI*l/e,d=2*Math.PI*(l+1)/e;for(let v=0;v<t;v++){const[g,x]=r[v],[S,z]=r[v+1],M=[i(g,x,u),i(g,x,d),i(S,z,u),i(S,z,d)],y=[i(g,x-.5,u),i(g,x-.5,d),i(S,z-.5,u),i(S,z-.5,d)];c.push({corners:[...M,...y],surface:n,role:"floor",tag:a})}const h=((u+d)/2+Math.PI)%(2*Math.PI)-Math.PI,p=o.wallHeight(h),f=[i(o.rimRadius,-.3,u),i(o.rimRadius,-.3,d),i(o.rimRadius,p,u),i(o.rimRadius,p,d)],m=[i(o.rimRadius+.5,-.3,u),i(o.rimRadius+.5,-.3,d),i(o.rimRadius+.5,p,u),i(o.rimRadius+.5,p,d)];c.push({corners:[...f,...m],surface:n,role:"wall",tag:s})}return c}const yl=Math.PI/180,Ma=11,$r=1.8,As=4,_a=16,Qi=5*yl,Xi=1.7,Zi=18,Ki=40,Y1=.1,Ji=12*yl,Ys=_a-4,Ml=16,Ns=Ys+Ml,ba=6,vn=2.5;function j1(o){const e=Math.max(0,Math.min(1,o));return e*e*(3-2*e)}function Q1(o){return e=>{if(e>=o[0][0])return 0;for(let t=0;t<o.length-1;t++){const[n,a]=o[t],[s,r]=o[t+1];if(e<=n&&e>=s){const i=(n-e)/(n-s);return a+(r-a)*i}}return o[o.length-1][1]}}const X1={id:"funnel",name:"Entry, bowl and chute",build(o){const e=[],n=-_a*Math.tan(Qi)-Xi,a=new w(-9,n,_a),s=G0(Ma,$r,Zi,Ki,7),r=Q1(s),i=n+s[s.length-1][1];e.push(...Je(ba));const c=[];for(let M=0;M<=_a;M+=1)c.push(new w(0,-M*Math.tan(Qi),M));e.push(...Oe({points:c,width:M=>M<4?ba+(As-ba)*j1(M/4):As,wallHeight:()=>vn,surface:"wood"}));const l=Math.acos(1-As/Ma);e.push(...M0({center:a,rimRadius:Ma,holeRadius:$r,slopeOuter:Zi,slopeInner:Ki,segments:48,rings:7,wallHeight:M=>M<.15&&M>-l-.15?Xi-.6:vn,surface:"glass",wallTag:"rim"}));const u=i-2.5,d=[new w(a.x,u,Ys),new w(a.x,u-Ml*Math.tan(Ji),Ns)];e.push(...Oe({points:d,width:()=>ba,wallHeight:()=>vn,surface:"wood"}));const h=a.x,p=Ys;e.push({corners:[new w(h-3,u,p),new w(h+3,u,p),new w(h+3,u+vn,p),new w(h-3,u+vn,p),new w(h-3,u,p-.5),new w(h+3,u,p-.5),new w(h+3,u+vn,p-.5),new w(h-3,u+vn,p-.5)],surface:"wood",role:"wall"}),e.forEach((M,y)=>M.index=y);const f=[];for(const M of c)f.push(M.clone());const m=Ma-As/2,v=n+r(m);f.push(new w(0,v,_a));const g=8,x=Math.round(g*2*Math.PI*5.5);for(let M=1;M<=x;M++){const y=M/x,P=g*2*Math.PI*y,C=m+($r-m)*y;f.push(new w(a.x+C*Math.cos(P),n+r(C),a.z+C*Math.sin(P)))}const S=M=>u-(M-Ys)*Math.tan(Ji);f.push(new w(a.x,S(a.z),a.z));for(let M=a.z+1;M<=Ns;M+=1)f.push(new w(a.x,S(M),M));const z=new w(a.x,S(Ns),Ns);return{pieces:e,machines:[],path:f,outlet:{position:z,direction:new w(0,0,1),width:ba},damping:Y1,measure:{kind:"rounds",center:a.clone(),radius:Ma,yMin:i-.5}}}},tn=Math.PI/180;function tc(o,e,t,n){return{corners:o,surface:e,role:t,tag:n}}function qr(o,e,t,n,a,s,r,i,c){const l=(u,d,h)=>new w(u,d,h);return{corners:[l(o,t,a),l(e,t,a),l(e,t,s),l(o,t,s),l(o,n,a),l(e,n,a),l(e,n,s),l(o,n,s)],surface:r,role:i,tag:c}}function Z1(o,e,t,n,a,s,r){const i=[];for(let c=0;c<a;c++){const l=2*Math.PI*c/a,u=2*Math.PI*(c+1)/a,d=[];for(const h of[o.z-n/2,o.z+n/2])for(const[p,f]of[[e,l],[e,u],[t,u],[t,l]])d.push(new w(o.x+p*Math.cos(f),o.y+p*Math.sin(f),h));i.push({corners:d,surface:s,role:"extra",tag:r})}return i}const Qe=20,zo=2,Zn=3,b0=3,xn=20*tn,Ls=8*tn,ec=6,K1=2.5,J1=0,tv=5,Yr=11,ev=4,ov=[20*tn,10*tn,8*tn],Oa=[6,4,8],jr=10,nv=Oa[0]+Oa[1]+Oa[2],bl=6,av=4,sv=4.7,rv=.5,iv=24,cv=.28,lv=15;function S0(o){const e=Math.max(0,Math.min(1,o));return e*e*(3-2*e)}function uv(o){if(o<=Qe)return xn;if(o<=Qe+zo)return xn-(xn-Ls)*S0((o-Qe)/zo);if(o<=Qe+zo+Zn)return Ls;if(o<=Qe+zo+Zn+b0){const e=(o-Qe-zo-Zn)/b0;return Ls-(Ls+xn)*S0(e)}return-xn}function Ea(o){let e=0;const t=.05;for(let n=0;n<o;n+=t){const a=Math.min(o,n+t);e-=Math.tan(uv((n+a)/2))*(a-n)}return e}const en=Qe+zo+Zn+b0,V0=Ea(en),dv=en-J1,fv=V0-tv;function hv(){const o=[];let e=dv,t=fv,n=0,a=1;const s=.05;o.push(new w(0,t,e));for(let r=0;r<Oa.length;r++){const i=ov[r],c=n+Oa[r];for(;n<c-1e-9;){const l=Math.min(s,c-n);e+=l*Math.cos(i),t-=l*Math.sin(i),n+=l,n>=a-1e-9&&(o.push(new w(0,t,e)),a+=1)}}return o}const So=hv(),Sl=So[So.length-1];function nr(o){if(o<=So[0].z)return So[0].y;for(let e=1;e<So.length;e++)if(o<=So[e].z){const t=So[e-1],n=So[e],a=(o-t.z)/(n.z-t.z);return t.y+(n.y-t.y)*a}return Sl.y}function pv(o){return o<=jr?Yr:Yr+(bl-Yr)*S0((o-jr)/(nv-jr))}function vv(){const o=lv,e=0,t=o*Math.sin(xn),n=o*Math.cos(xn),a=new w(0,V0,en),s=c=>new w(a.x+e*c,a.y+t*c-10*c*c,a.z+n*c);let r=0;for(let c=0;c<4;c+=.002){const l=s(c);if(l.y<=nr(l.z)){r=c;break}}const i=s(r);return i.y=nr(i.z),{at:s,tLand:r,land:i}}const Bn=vv(),Qo=(en+Bn.land.z)/2,Rs=nr((en+Bn.land.z)/2)+6,Qr=nr(Qo),mv={id:"jump",name:"The big jump through the ring",build(o){const e=[...Je(ec)],t=[];t.push(new w(0,0,0)),t.push(new w(0,Ea(Qe),Qe)),t.push(new w(0,Ea(Qe+zo),Qe+zo)),t.push(new w(0,Ea(Qe+zo+Zn),Qe+zo+Zn)),t.push(new w(0,Ea(en),en)),e.push(...Oe({points:t,width:()=>ec,wallHeight:()=>K1,surface:"wood"})),e.push(...Oe({points:So,width:i=>pv(i),wallHeight:()=>ev,surface:"wood"}));const n=new w(0,Rs,Qo);e.push(...Z1(n,av,sv,rv,iv,"glass","ring"));for(const i of[-1,1])e.push(qr(i*4.7,i*6.5,Rs-.25,Rs+.25,Qo-.25,Qo+.25,"wood","wall")),e.push(qr(i*6.25,i*6.75,Qr,Rs,Qo-.25,Qo+.25,"wood","wall")),e.push(qr(i*6,i*7,Qr-.5,Qr,Qo-.5,Qo+.5,"wood","floor"));e.forEach((i,c)=>i.index=c);const a=t.map(i=>i.clone()),s=[];let r=new w(0,V0,en);for(let i=0;i<=Bn.tLand;i+=.002){const c=Bn.at(i);c.distanceTo(r)>=1&&(s.push(c),r=c)}s.push(Bn.land.clone()),a.push(...s);for(const i of So)i.z>Bn.land.z+.5&&a.push(i.clone());return{pieces:e,machines:[],path:a,outlet:{position:Sl.clone(),direction:new w(0,0,1),width:bl},damping:cv}}},Le=4,In=10*tn,Zo=18,Ko=20*tn,zl=7,oc=12*tn,Fn=11,Sa=6,gv=2.5,_s=.35,wv=.3,xv=.5,yv=9,Mv=1.9,nc=1.6,bv=.5,Sv=.46;function ac(o){const e=Math.max(0,Math.min(1,o));return e*e*(3-2*e)}function z0(o){if(o<=Le)return new w(0,-o*Math.sin(In),o*Math.cos(In));if(o<=Le+Zo){const t=o-Le;return new w(0,-Le*Math.sin(In)-t*Math.sin(Ko),Le*Math.cos(In)+t*Math.cos(Ko))}const e=o-Le-Zo;return new w(0,-Le*Math.sin(In)-Zo*Math.sin(Ko)-e*Math.sin(oc),Le*Math.cos(In)+Zo*Math.cos(Ko)+e*Math.cos(oc))}const sc=Le+Zo+zl;function Xr(o){const e=new w(0,-Math.sin(Ko),Math.cos(Ko)),t=new w(1,0,0),n=new w(0,Math.cos(Ko),Math.sin(Ko));return{p:z0(Le+o),t:e,r:t,u:n}}const zv={id:"pegs",name:"Peg field under glass",build(o){const e=[...Je(Sa)],t=[];for(let a=0;a<=sc;a+=1)t.push(z0(a));e.push(...Oe({points:t,width:a=>a<Le?Sa+(Fn-Sa)*ac(a/Le):a<=Le+Zo?Fn:Fn+(Sa-Fn)*ac((a-Le-Zo)/zl),wallHeight:()=>gv,surface:"wood"}));for(let a=0;a<yv;a++){const s=2+a*Mv,{p:r,t:i,r:c,u:l}=Xr(s),u=a%2===0?[0,-2.2,2.2,-4.4,4.4]:[-1.1,1.1,-3.3,3.3];for(const d of u){const h=wv,p=xv,f=r.clone().addScaledVector(c,d),m=[];for(let v=0;v<8;v++){const g=2*Math.PI*v/8,x=new w().addScaledVector(c,Math.cos(g)*_s).addScaledVector(i,Math.sin(g)*_s);m.push(f.clone().add(x))}for(let v=0;v<8;v++){const g=2*Math.PI*v/8,x=new w().addScaledVector(c,Math.cos(g)*_s).addScaledVector(i,Math.sin(g)*_s);m.push(f.clone().add(x).addScaledVector(l,h).addScaledVector(i,p))}e.push(tc(m,"brass","extra","peg"))}}for(let a=0;a<Zo;a++){const s=Le+a,r=s+1,i=Xr(s-Le),c=Xr(r-Le),l=[];for(const d of[nc,nc+bv])for(const h of[-Fn/2,Fn/2])l.push(i.p.clone().addScaledVector(i.r,h).addScaledVector(i.u,d)),l.push(c.p.clone().addScaledVector(c.r,h).addScaledVector(c.u,d));const u=[l[0],l[1],l[3],l[2],l[4],l[5],l[7],l[6]];e.push(tc(u,"glass","extra","roof"))}e.forEach((a,s)=>a.index=s);const n=z0(sc);return{pieces:e,machines:[],path:t,outlet:{position:n,direction:new w(0,0,1),width:Sa},damping:Sv}}},aa=Math.PI*2,Cv=Math.PI/180,U0=-23,Sn=23,Cl=1.9,ka=.5,Tl=Cl+ka,Pe=12,rc=14,Pl=2/Sn,mn=120,Wn=Cl/Math.cos(Math.PI/Pe),qo=Tl/Math.cos(Math.PI/Pe),Tv=Tl+.5,Es=Tv/Math.cos(Math.PI/Pe),C0=U0+Sn*Math.cos(Pl),Da=5,Pv=9,Av=5*Cv;function Nv(o){const e=new w(U0+Sn*Math.cos(o),1.9-rc/aa*o,Sn*Math.sin(o)),t=new w(-Sn*Math.sin(o),-rc/aa,Sn*Math.cos(o)).normalize(),n=new w(Math.cos(o),0,Math.sin(o)),a=n.clone().addScaledVector(t,-n.dot(t)).normalize(),s=new w().crossVectors(t,a).normalize();return s.y<0&&(s.negate(),a.negate()),{c:e,t,e1:a,e2:s}}function Te(o,e,t){const n=-5*Math.PI/12+aa*e/Pe;return o.c.clone().addScaledVector(o.e1,t*Math.cos(n)).addScaledVector(o.e2,t*Math.sin(n))}function ic(o,e){return o.c.clone().addScaledVector(o.e2,-1.9)}function Lv(o){const e=-5*Math.PI/12+aa*o/Pe,t=Math.cos(e),n=Math.sin(e),a=Math.min(3/Math.abs(t),1.25/Math.abs(n));return new w(a*t,1.25+a*n,0)}function Rv(o,e){const t=-5*Math.PI/12+aa*o/Pe,n=Math.cos(t),a=Math.sin(t),s=Math.min(3/Math.abs(n),1.25/Math.abs(a));return new w(C0+s*n,e+1.25+s*a,Da)}function cc(o,e,t,n,a,s,r){for(let i=0;i<Pe;i++){const c=(i+1)%Pe,l=o[i],u=o[c],d=e[c],h=e[i],p=new w().crossVectors(u.clone().sub(l),h.clone().sub(l)).normalize(),f=l.clone().add(u).add(d).add(h).multiplyScalar(.25),m=t.clone().add(n).multiplyScalar(.5);p.dot(f.clone().sub(m))<0&&p.negate();const v=l.clone().addScaledVector(p,ka),g=u.clone().addScaledVector(p,ka),x=d.clone().addScaledVector(p,ka),S=h.clone().addScaledVector(p,ka);r.push({corners:[l,u,d,h,v,g,x,S],surface:a,role:i===Pe-1?"floor":"wall"})}}function _v(){const o=[];for(let p=0;p<=mn;p++)o.push(Nv(Pl+aa*p/mn));const e=[];for(let p=0;p<mn;p++){const f=o[p],m=o[p+1];for(let v=0;v<Pe;v++){const g=(v+1)%Pe;e.push({corners:[Te(f,v,Wn),Te(f,g,Wn),Te(m,g,Wn),Te(m,v,Wn),Te(f,v,qo),Te(f,g,qo),Te(m,g,qo),Te(m,v,qo)],surface:"glass",role:v===Pe-1?"floor":"wall"})}}const t=new w(0,1.25,0),n=o[0].c.clone(),a=[];for(let p=0;p<=4;p++){const f=p/4,m=[];for(let v=0;v<Pe;v++)m.push(Lv(v).clone().lerp(Te(o[0],v,Wn),f));a.push(m)}for(let p=0;p<4;p++){const f=p/4,m=(p+1)/4;cc(a[p],a[p+1],t.clone().lerp(n,f),t.clone().lerp(n,m),"glass",!0,e)}const s=ic(o[mn]).y,r=new w(C0,s+1.25,Da),i=o[mn].c.clone(),c=[];for(let p=0;p<=4;p++){const f=p/4,m=[];for(let v=0;v<Pe;v++)m.push(Te(o[mn],v,Wn).clone().lerp(Rv(v,s),f));c.push(m)}for(let p=0;p<4;p++){const f=p/4,m=(p+1)/4;cc(c[p],c[p+1],i.clone().lerp(r,f),i.clone().lerp(r,m),"glass",!0,e)}const l=[];for(let p=0;p<=4;p++){const f=Da+p/4*(Pv-Da);l.push(new w(C0,s-(f-Da)*Math.tan(Av),f))}e.push(...Oe({points:l,width:()=>6,wallHeight:()=>2.5,surface:"wood",tag:"exit"}));const u=[],d=[20,40,60,80,100];for(let p=0;p<d.length;p++){const f=o[d[p]];u.push({position:f.c.clone(),direction:f.t.clone(),targetSpeed:14});const m=f.t.clone().multiplyScalar(-.25),v=f.t.clone().multiplyScalar(.25);for(let g=0;g<Pe;g++){const x=(g+1)%Pe,S=Te(f,g,qo).add(m),z=Te(f,x,qo).add(m),M=Te(f,g,Es).add(m),y=Te(f,x,Es).add(m),P=Te(f,g,qo).add(v),C=Te(f,x,qo).add(v),A=Te(f,g,Es).add(v),L=Te(f,x,Es).add(v);e.push({corners:[S,z,y,M,P,C,L,A],surface:"brass",role:"extra",tag:"booster",index:p})}}const h=[new w(0,0,0)];for(let p=0;p<=4;p++){const f=a[p];h.push(f[Pe-1].clone().add(f[0]).multiplyScalar(.5))}for(let p=0;p<=mn;p++)h.push(ic(o[p]));for(let p=0;p<=4;p++){const f=c[p];h.push(f[Pe-1].clone().add(f[0]).multiplyScalar(.5))}for(let p=1;p<l.length;p++)h.push(l[p].clone());return{pieces:e,path:h,outlet:{position:l[l.length-1].clone(),direction:new w(0,0,1),width:6},boosters:u,measure:{kind:"rounds",center:new w(U0,0,0),radius:Sn,yMin:-15}}}const Ev={id:"spiral",name:"Glass spiral",build(o){const e=_v(),t=[...Je(6),...e.pieces];return t.forEach((a,s)=>{a.index===void 0&&(a.index=s)}),{pieces:t,machines:[],path:e.path,outlet:e.outlet,damping:.02,measure:e.measure,boosters:e.boosters}}},Zr=Math.PI/180;function kv(o){const e=o.steps,t=o.width/2,n=Math.tan(o.slopeDeg*Zr),a=o.totalTurnDeg*Zr/(e-o.straightSteps),s=[new w(0,0,0)],r=[];for(let v=0;v<e;v++){const g=v<o.straightSteps?0:(v-o.straightSteps+1)*a,x=new w(-Math.sin(g),0,Math.cos(g));r.push(x),s.push(s[v].clone().addScaledVector(x,o.depth))}const i=[];for(let v=0;v<=e;v++){let g;v===0?g=r[0].clone():v===e?g=r[e-1].clone():g=r[v-1].clone().add(r[v]).normalize(),i.push(new w(g.z,0,-g.x))}const c=[],l=[new w(0,0,0)],u=v=>-o.riser*v,d=new w(0,-o.thick,0);for(let v=0;v<e;v++){const g=u(v),x=g-o.depth*n,S=s[v],z=s[v+1],M=i[v],y=i[v+1],P=S.clone().addScaledVector(M,-t).setY(g),C=S.clone().addScaledVector(M,t).setY(g),A=z.clone().addScaledVector(y,t).setY(x),L=z.clone().addScaledVector(y,-t).setY(x);c.push({corners:[P,C,A,L,P.clone().add(d),C.clone().add(d),A.clone().add(d),L.clone().add(d)],surface:"wood",role:"floor",tag:"step",index:v});for(const F of[-1,1]){const R=F*t,k=F*(t+.5),W=S.clone().addScaledVector(M,R).setY(g),O=S.clone().addScaledVector(M,k).setY(g),ct=z.clone().addScaledVector(y,k).setY(x),j=z.clone().addScaledVector(y,R).setY(x),rt=new w(0,o.wall,0);c.push({corners:[W,O,ct,j,W.clone().add(rt),O.clone().add(rt),ct.clone().add(rt),j.clone().add(rt)],surface:"glass",role:"wall",tag:"step",index:v})}l.push(S.clone().addScaledVector(r[v],o.depth/2).setY((g+x)/2)),l.push(new w(z.x,x,z.z)),v<e-1&&l.push(new w(z.x,u(v+1),z.z))}const h=r[e-1],p=s[e].clone().setY(u(e)-o.depth*n),f=Math.max(2,Math.ceil(o.exitLength)),m=[];for(let v=0;v<=f;v++){const g=v/f*o.exitLength;m.push(p.clone().addScaledVector(h,g).setY(p.y-g*Math.tan(o.exitSlopeDeg*Zr)))}c.push(...Oe({points:m,width:v=>o.width+(o.exitWidth-o.width)*Dv(Math.min(1,v/o.taperLength)),wallHeight:()=>o.wall,surface:"wood",tag:"exit"}));for(let v=1;v<m.length;v++)l.push(m[v].clone());return{pieces:c,path:l,outlet:{position:m[m.length-1].clone(),direction:h.clone(),width:o.exitWidth}}}function Dv(o){const e=Math.max(0,Math.min(1,o));return e*e*(3-2*e)}const Iv={id:"stairs",name:"Curved staircase",build(o){const e=kv({steps:16,depth:2.2,riser:.55,slopeDeg:5,width:8,wall:2.5,thick:.5,straightSteps:10,totalTurnDeg:60,exitLength:4,exitSlopeDeg:6,exitWidth:6,taperLength:2}),t=[...Je(6),...e.pieces];return t.forEach((n,a)=>{n.index===void 0&&(n.index=a)}),{pieces:t,machines:[],path:e.path,outlet:e.outlet,damping:.08}}},Fv=Math.PI/180,T0=6,Kr=9,Wv=6*Fv,lo=Math.tan(Wv),Jr=8,yn=16,ks=2.5,za=1.5,Gv=3.5,Vv=.1,P0=5,Al=[];for(let o=0;o<3;o++)for(let e=0;e<4;e++){const t=7-o*1.4,n=-2.1+e*1.4;Al.push(new w(n,-t*lo+.5,t))}const Nl=[-2.1,-.7,.7,2.1],lc=[7.8,6.4,5],De=.4,Hn=.5;function Ll(o){const e=Math.max(0,Math.min(1,o));return e*e*(3-2*e)}function Qa(o){return o<=Jr?Kr:o>=yn?T0:Kr+(T0-Kr)*Ll((o-Jr)/(yn-Jr))}function uc(o,e){const t=[],n=Math.max(1,Math.ceil(e-o)),a=(s,r,i)=>new w(s,r,i);for(let s=0;s<n;s++){const r=o+(e-o)*s/n,i=o+(e-o)*(s+1)/n,c=Qa(r),l=Qa(i),u=-r*lo,d=-i*lo;t.push({corners:[a(-c/2,u,r),a(c/2,u,r),a(l/2,d,i),a(-l/2,d,i),a(-c/2,u-.5,r),a(c/2,u-.5,r),a(l/2,d-.5,i),a(-l/2,d-.5,i)],surface:"wood",role:"floor"})}return t}function Uv(o,e){const t=[],n=(c,l,u)=>new w(c,l,u),a=-o*lo,s=-e*lo,r=Qa(o),i=[-r/2];for(const c of Nl)i.push(c-Hn/2,c+Hn/2);i.push(r/2);for(let c=0;c<i.length;c+=2){const l=i[c],u=i[c+1];u-l<1e-6||t.push({corners:[n(l,a,o),n(u,a,o),n(u,s,e),n(l,s,e),n(l,a-.5,o),n(u,a-.5,o),n(u,s-.5,e),n(l,s-.5,e)],surface:"wood",role:"floor"})}return t}function Ov(o,e){const t=[],n=Math.max(1,Math.ceil(e-o)),a=(s,r,i)=>new w(s,r,i);for(let s=0;s<n;s++){const r=o+(e-o)*s/n,i=o+(e-o)*(s+1)/n,c=Qa(r),l=Qa(i),u=-r*lo,d=-i*lo;for(const h of[-1,1]){const p=h*c/2,f=h*l/2,m=h*(c+1)/2,v=h*(l+1)/2;t.push({corners:[a(p,u,r),a(m,u,r),a(v,d,i),a(f,d,i),a(p,u+ks,r),a(m,u+ks,r),a(v,d+ks,i),a(f,d+ks,i)],surface:"wood",role:"wall"})}}return t}const Bv={id:"tray",name:"The start tray and the brass gate",build(o){const e=[];let t=0;for(const c of lc)e.push(...uc(t,c-Hn/2)),e.push(...Uv(c-Hn/2,c+Hn/2)),t=c+Hn/2;e.push(...uc(t,yn)),e.push(...Ov(0,yn));const n=-6.4*lo+za/2,a=(c,l,u)=>new w(c,l,u),s=[];for(const c of lc)for(const l of Nl){const u=-c*lo-n;s.push({corners:[a(l-De/2,u,c-6.4-De/2),a(l+De/2,u,c-6.4-De/2),a(l+De/2,u,c-6.4+De/2),a(l-De/2,u,c-6.4+De/2),a(l-De/2,u+za,c-6.4-De/2),a(l+De/2,u+za,c-6.4-De/2),a(l+De/2,u+za,c-6.4+De/2),a(l-De/2,u+za,c-6.4+De/2)],surface:"brass",role:"wall",tag:"gate",index:0})}const r={id:"gate",position:new w(0,n,6.4),pieces:s,pose(c){const l=Ll((c-P0)/.25);return{position:new w(0,n-Gv*l,6.4),quaternion:new Ft}}};e.forEach((c,l)=>c.index=l);const i=[];for(let c=0;c<=yn;c+=1)i.push(new w(0,-c*lo,c));return{pieces:e,machines:[r],path:i,outlet:{position:new w(0,-yn*lo,yn),direction:new w(0,0,1),width:T0},damping:Vv,quietUntil:P0+1}}},A0=Math.PI/180,Ds=6,t0=2.5,Gn=5.5,Ca=1.5,e0=16,o0=36,n0=7,dc=48,Is=2.4,Vn=10,fc=5*A0,hc=1.1,a0=2.8,pc=1.5,Hv=.35;function vc(o){const e=Math.max(0,Math.min(1,o));return e*e*(3-2*e)}function $v(o){return e=>{if(e>=o[0][0])return 0;for(let t=0;t<o.length-1;t++){const[n,a]=o[t],[s,r]=o[t+1];if(e<=n&&e>=s){const i=(n-e)/(n-s);return a+(r-a)*i}}return o[o.length-1][1]}}function qv(o,e,t,n,a,s,r,i){const c=(l,u,d)=>new w(l,u,d);return{corners:[c(o,t,a),c(e,t,a),c(e,t,s),c(o,t,s),c(o,n,a),c(e,n,a),c(e,n,s),c(o,n,s)],surface:r,role:"wall",tag:i}}const Yv={id:"twins",name:"Twin glass bowls",build(o){const e=[],t=G0(Gn,Ca,e0,o0,n0),n=$v(t),a=t[t.length-1][1],s=-Vn*Math.tan(fc)-hc,r=new w(-4.3,s,Vn),i=s+a;e.push(...Je(Ds));const c=[];for(let R=0;R<=Vn;R+=1)c.push(new w(0,-R*Math.tan(fc),R));e.push(...Oe({points:c,width:R=>R<4?Ds+(Is-Ds)*vc(R/4):Is,wallHeight:()=>t0,surface:"wood"}));const l=Math.acos(1-Is/Gn);e.push(...M0({center:r,rimRadius:Gn,holeRadius:Ca,slopeOuter:e0,slopeInner:o0,segments:dc,rings:n0,wallHeight:R=>R<.15&&R>-l-.15?hc-.6:t0,surface:"glass",wallTag:"rim"}));const u=s-a0,d=new w(r.x+a0,u,Vn),h=u+a,p=1.3;e.push(...M0({center:d,rimRadius:Gn,holeRadius:Ca,slopeOuter:e0,slopeInner:o0,segments:dc,rings:n0,wallHeight:R=>Math.abs(Math.abs(R)-Math.PI)<p?.5:t0,surface:"glass",wallTag:"rim"}));const f=h-1.6,m=0,v=Vn+8,g=v-m,x=f-g*Math.tan(8*A0),S=[];for(let R=0;R<=g;R+=1)S.push(new w(d.x,f-R*Math.tan(8*A0),m+R));const z=R=>8-2*vc((R-(g-4))/4);e.push(...lr({points:S,width:z,wallHeight:()=>pc,surface:"wood"})),e.push(qv(d.x-4,d.x+4,f,f+pc,m-.5,m,"wood")),e.forEach((R,k)=>R.index=k);const M=[];for(const R of c)M.push(R.clone());const y=Gn-Is/2,P=s+n(y);M.push(new w(0,P,Vn));const C=2.5,A=Math.round(C*2*Math.PI*5.5);for(let R=1;R<=A;R++){const k=R/A,W=C*2*Math.PI*k,O=y+(Ca+.2-y)*k;M.push(new w(r.x+O*Math.cos(W),s+n(O),r.z+O*Math.sin(W)))}M.push(new w(r.x,i,r.z));const L=a0;M.push(new w(r.x,u+n(L),r.z));for(let R=1;R<=A;R++){const k=R/A,W=Math.PI-C*2*Math.PI*k,O=L+(Ca+.2-L)*k;M.push(new w(d.x+O*Math.cos(W),u+n(O),d.z+O*Math.sin(W)))}M.push(new w(d.x,h,d.z));for(let R=0;R<=g;R+=1){const k=S[R];k.z>=d.z&&M.push(k.clone())}const F=new w(d.x,x,v);return{pieces:e,machines:[],path:M,outlet:{position:F,direction:new w(0,0,1),width:Ds},damping:Hv,measure:{kind:"rounds",center:r.clone(),radius:Gn,yMin:i-.5}}}},mc={curves:a1,drum:i1,hammers:f1,turntable:E1,finish:O1,fork:q1,funnel:X1,jump:mv,pegs:zv,spiral:Ev,stairs:Iv,tray:Bv,twins:Yv};function jv(o){const e=mc[o];if(!e)throw new Error(`unknown part "${o}" (have ${Object.keys(mc).join(", ")})`);return e}const Qv=new w(0,1,0),gc=new w(0,-.5,0);function wc(o,e,t,n){const a=new Ft().setFromAxisAngle(Qv,n),s=t.clone();o.push({built:e,position:s,quaternion:a});const r=e.outlet.position.clone().applyQuaternion(a).add(s),i=e.outlet.direction.clone().applyQuaternion(a);return{position:s,quaternion:a,out:r,dir:i}}function Xv(o=Zc){const e=new w(...o.start.position),t=new w(...o.start.direction);t.y=0,t.normalize();const n=[],a=[],s=[];let r=e.clone(),i=Math.atan2(t.x,t.z);for(const z of o.parts){for(const P of z.connectors??[]){const C=Jp(P.radius,P.turn,P.slope).build(),A=wc(n,C,r,i);s.push("connector"),r=A.out.clone().add(gc),i=Math.atan2(A.dir.x,A.dir.z)}const M=jv(z.id).build(0),y=wc(n,M,r,i);a.push(z.id),s.push(z.id),r=y.out.clone().add(gc),i=Math.atan2(y.dir.x,y.dir.z)}const c=[],l=[0],u=[];for(let z=0;z<n.length;z++){const M=n[z],y=M.built.path;if(z===0&&c.push(y[0].clone().applyQuaternion(M.quaternion).add(M.position)),z>0){const P=y[0].clone().applyQuaternion(M.quaternion).add(M.position),C=c[c.length-1];c.push(P),l.push(l[l.length-1]+C.distanceTo(P))}u.push(l[l.length-1]);for(let P=1;P<y.length;P++){const C=y[P].clone().applyQuaternion(M.quaternion).add(M.position),A=c[c.length-1];c.push(C),l.push(l[l.length-1]+A.distanceTo(C))}}const d=l[l.length-1],h=n[0],p=o.parts[0]?.id==="tray",f=Al.map(z=>z.clone().applyQuaternion(h.quaternion).add(h.position)),m=p?P0:0,v=e.y,g=(z,M)=>{const y=Math.max(0,Math.min(n.length-1,Math.floor(z)));return Math.max(0,Math.min(d,u[y]+Math.max(0,M)))},x=s[s.length-1]==="finish"?g(n.length-1,U1):d;return{placed:n,order:a,ids:s,length:d,lineDistance:x,startPositions:f,gateOpensAt:m,rockHeight:v,progress:g,pointAt:z=>{const M=Math.max(0,Math.min(d,z));let y=0,P=l.length-1;for(;y+1<P;){const W=y+P>>1;l[W]<=M?y=W:P=W}const C=c[y],A=c[Math.min(y+1,c.length-1)],L=l[Math.min(y+1,l.length-1)]-l[y],F=L>1e-9?(M-l[y])/L:0,R=C.clone().lerp(A,F),k=A.clone().sub(C);return k.lengthSq()<1e-9?k.set(0,0,1):k.normalize(),{position:R,direction:k}}}}const he={topY:2,radius:60,bottomY:-70,lake:{x:-17.5,z:-12,r:11,waterY:1.15}},Qt={x:-39,z:-5,r:5,waterY:1.35},N0={refHeight:140,scale:1};function Zv(o){N0.scale=o/N0.refHeight}function Mo(o){return o*N0.scale}const $n=[[[-30,-4],[-27,-9],[-25,-15],[-20,-21],[-11,-26],[0,-28],[12,-32],[22,-39],[24,-48]],[[-8,-6],[-4,-2],[2,2],[10,6],[20,10],[30,14],[42,16]],[[-24,-8],[-30,-2],[-36,6],[-42,14],[-48,22]],[[-26,-18],[-24,-22],[-20,-26]]];function Kv(){const o=[];for(const e of $n)for(let t=0;t<e.length-1;t++)o.push([e[t][0],e[t][1],e[t+1][0],e[t+1][1]]);return o}const Jo=[{y:24,radius:11.4,span:[2.5,4.2],seed:11,tilt:.05},{y:42,radius:11.8,span:[.3,2],seed:23,tilt:-.04},{y:52,radius:11.2,span:[2.9,4.5],seed:37,tilt:.04},{y:84,radius:10.8,span:[1,2.6],seed:41,tilt:-.05},{y:96,radius:10.2,span:[3.8,5.4],seed:53,tilt:.04},{y:104,radius:9.6,span:[0,1.6],seed:67,tilt:-.03}],Wo={angle:1.9,y0:54,y1:82,radius:8},Rl=[{angle:3.74,top:72,lipRadius:3.8,width:2.2,drift:4.2,ledgeY:52,ledgeRadius:8,bottom:1.2,kind:"lake",impact:[-11.9,-8.1],seed:1},{angle:3.3,top:44,lipRadius:8.4,width:1.8,drift:1,bottom:2,kind:"mist",seed:2},{angle:4.3,top:18,lipRadius:8.6,width:1.4,drift:1.2,bottom:2,kind:"mist",seed:3},{angle:5.2,top:2.2,lipRadius:59.2,width:2.4,drift:1.2,bottom:-34,kind:"mist",seed:4},{angle:1.2,top:2.2,lipRadius:59.2,width:1.8,drift:1,bottom:-34,kind:"mist",seed:5}],xc=[{x:82,y:24,z:48,size:10,rot:.4,seed:101,temple:!0,trees:9},{x:96,y:4,z:88,size:9,rot:2.6,seed:102,bridge:!0,trees:8},{x:-76,y:38,z:66,size:12,rot:1.7,seed:103,trees:10},{x:-56,y:-6,z:-90,size:14,rot:3.4,seed:104,fall:!0,trees:9},{x:150,y:48,z:-130,size:24,rot:4.1,seed:105,trees:11},{x:-185,y:22,z:-155,size:30,rot:5,seed:106,fall:!0,trees:13},{x:70,y:64,z:205,size:26,rot:5.8,seed:107,trees:12}],Go=new w(-.75,.42,.5).normalize();function _l(o,e){let t=Math.abs(o-e)%(Math.PI*2);return t>Math.PI&&(t=Math.PI*2-t),t}const js=Xv(),qt=(()=>{const i=Math.ceil(44),c=Math.ceil(160/2),l=Math.ceil(98/2),u=new Uint8Array(i*c*l),d=(f,m,v,g,x,S)=>{const z=Math.max(0,Math.floor((f- -40)/2)),M=Math.min(i-1,Math.floor((g- -40)/2)),y=Math.max(0,Math.floor((m-0)/2)),P=Math.min(c-1,Math.floor((x-0)/2)),C=Math.max(0,Math.floor((v- -46)/2)),A=Math.min(l-1,Math.floor((S- -46)/2));for(let L=z;L<=M;L++)for(let F=y;F<=P;F++)for(let R=C;R<=A;R++)u[(L*c+F)*l+R]=1},h=(f,m,v,g)=>{d(f-g,m-1,v-g,f+g,m+3.5,v+g)};for(let f=0;f<=js.length;f+=1){const m=js.pointAt(f).position;h(m.x,m.y,m.z,4.8)}const p=new w;for(const f of js.placed)for(const m of f.built.pieces){let v=1e9,g=1e9,x=1e9,S=-1e9,z=-1e9,M=-1e9;for(const y of m.corners)p.copy(y).applyQuaternion(f.quaternion).add(f.position),p.x<v&&(v=p.x),p.x>S&&(S=p.x),p.y<g&&(g=p.y),p.y>z&&(z=p.y),p.z<x&&(x=p.z),p.z>M&&(M=p.z);d(v-1.2,g-1.2,x-1.2,S+1.2,z+1.2,M+1.2)}return{CS:2,x0:-40,y0:0,z0:-46,nx:i,ny:c,nz:l,data:u}})(),yc=(()=>{const e=new Float32Array(200).fill(1e9),t=a=>{const s=Math.hypot(a.x,a.z),r=Math.max(0,Math.floor(a.y-3)),i=Math.min(199,Math.ceil(a.y+3));for(let c=r;c<=i;c++)s<e[c]&&(e[c]=s)};for(const a of js.placed){for(const s of a.built.pieces)for(const r of s.corners)t(r.clone().applyQuaternion(a.quaternion).add(a.position));for(const s of a.built.machines){const r=s.pose(0),i=a.quaternion.clone().multiply(r.quaternion),c=r.position.clone().applyQuaternion(a.quaternion).add(a.position);for(const l of s.pieces)for(const u of l.corners)t(u.clone().applyQuaternion(i).add(c))}}let n=60;for(let a=0;a<200;a++)e[a]<1e8?n=e[a]:e[a]=n;n=60;for(let a=199;a>=0;a--)e[a]<1e8?n=e[a]:e[a]=n;return e})();function Jv(o){const e=Math.max(0,Math.min(yc.length-1,Math.round(o)));return Math.max(2,yc[e]-1.2)}function Ta(o,e,t){const n=Math.floor((o-qt.x0)/qt.CS),a=Math.floor((e-qt.y0)/qt.CS),s=Math.floor((t-qt.z0)/qt.CS);return n<0||a<0||s<0||n>=qt.nx||a>=qt.ny||s>=qt.nz?!1:qt.data[(n*qt.ny+a)*qt.nz+s]===1}function Mc(o,e,t,n,a){const s=Math.min(14,a+.4),r=Math.floor((o-s-qt.x0)/qt.CS),i=Math.floor((o+s-qt.x0)/qt.CS),c=Math.floor((e-s-qt.z0)/qt.CS),l=Math.floor((e+s-qt.z0)/qt.CS),u=Math.max(0,Math.floor((Math.min(t,n)-qt.y0)/qt.CS)),d=Math.min(qt.ny-1,Math.floor((Math.max(t,n)-qt.y0)/qt.CS)),h=s*s;for(let p=r;p<=i;p++)for(let f=c;f<=l;f++){if(p<0||f<0||p>=qt.nx||f>=qt.nz)continue;const m=qt.x0+(p+.5)*qt.CS,v=qt.z0+(f+.5)*qt.CS;if(!((m-o)*(m-o)+(v-e)*(v-e)>h)){for(let g=u;g<=d;g++)if(qt.data[(p*qt.ny+g)*qt.nz+f]===1)return!0}}return!1}function Me(o,e){const t=Math.hypot(o,e);let n=he.topY;n+=1.7*(Ht(o*.026+3.1,e*.026+7.7,.5,3)-.5),n+=.55*(Ht(o*.085+1,e*.085+2,2,3)-.5);const a=Math.hypot(o-he.lake.x,e-he.lake.z),s=Ot(he.lake.r*1.18,he.lake.r*.3,a);n-=2.7*s;const r=Math.hypot(o-Qt.x,e-Qt.z),i=Ot(Qt.r*1.16,Qt.r*.28,r);return n-=2.1*i,n+=.55*Ot(52,he.radius,t),n}const tm=[[-70,0],[-62,5],[-54,11],[-46,18],[-38,25.5],[-30,33],[-22,40.5],[-14,47.5],[-8,52.5],[-3,56.5],[0,58.8],[2,60]];function El(o,e){if(e<=o[0][0])return o[0][1];if(e>=o[o.length-1][0])return o[o.length-1][1];for(let t=0;t<o.length-1;t++){const[n,a]=o[t],[s,r]=o[t+1];if(e>=n&&e<=s){const i=(e-n)/(s-n),c=i*i*(3-2*i);return me(a,r,c)}}return 0}function kl(o,e){const t=El(tm,e),n=o+e*.018,a=Math.cos(n),s=Math.sin(n),r=Ht(a*.8+5,s*.8+2,e*.028,3)-.5,i=Ht(a*2.4+1,s*2.4+8,e*.075,3)-.5,c=ja(a*3.6,s*3.6,e*.11,3)-.5;let l=t*(1+.24*r+.1*i);l+=3.4*c*(.35+.65*(1-Ot(-70,2,e))),l+=7*Math.pow(Math.max(0,Math.cos(o*6+1.2)),3)*(.4+.6*(1-Ot(-70,2,e)));const u=Math.pow(Math.max(0,Math.cos(o*8+2.5)),12);l-=9*u*(.3+.7*(1-Ot(-70,2,e))),l+=1.6*Math.sin(e*.34+Ht(a*.5,s*.5,e*.02,2)*5);const d=Ht(a*1.5+9,s*1.5+3,e*.05,3)-.5;return l+=3.2*d*Ot(-8,-60,e),e<-58&&(l+=(Ht(a*3,s*3,.5,2)-.5)*3*(1-Ot(-70,-58,e))),Math.max(0,l)}const ur=133,em=[[2,12],[6,12.2],[12,10.2],[18,8.6],[24,7.6],[30,6],[36,7.8],[42,9.5],[48,4.2],[54,5],[60,3.6],[66,3.8],[72,2.8],[78,3.2],[84,4],[90,5],[96,3.8],[102,4.4],[108,3.2],[112,2.9],[116,3.1],[119,3.7],[121,3],[124,4],[126,3.2],[129,3.9],[131,3.3],[133,3.4]];function Co(o,e){const t=5*Math.sin(2*o+1.3)+2*Math.sin(3*o+.4)+1*Math.sin(5*o+2.2),n=e+t*(.2+.55*Ot(2,45,e)),a=El(em,n),s=o+e*.012,r=Math.cos(s),i=Math.sin(s),c=Ht(r*.9+11,i*.9+4,e*.032,3)-.5,l=Ht(r*2.7+2,i*2.7+9,e*.1,3)-.5,u=ja(r*3.4+7,i*3.4+1,e*.085,3)-.5,d=1-.35*Ot(40,80,e);let h=a*(1+.19*c*d+.08*l);h+=1*u*(.4+.6*(1-Ot(2,116,e)))*d;const p=1.9*Ht(r*.6+3,i*.6+1,e*.022,2),f=Math.pow(Math.max(0,Math.cos(o*4+.7+p)),1.6);h+=3.6*f*(.35+.65*(1-Ot(2,100,e)))*(1-.6*Ot(30,70,e));const m=2.4*Ht(r*.8+7,i*.8+4,e*.03,2),v=Math.pow(Math.max(0,Math.cos(o*8+2.1+m)),30);h-=1.2*v*(.35+.65*(1-Ot(2,110,e)));const g=Math.pow(Math.max(0,Math.cos(o*15+.6+m*1.7)),36);h-=.5*g*(.3+.7*(1-Ot(2,110,e)));const x=Ht(r*.6+20,i*.6+20,e*.018,3)-.5;h+=1.25*x*d;const S=ja(r*7,i*7,e*.48,2)-.5;h+=.13*S;const z=Math.sin(e*.78+Ht(r*.7,i*.7,e*.025,2)*4);h+=.35*Math.sign(z)*Ot(.72,1,Math.abs(z)),h+=.18*Math.sin(e*.52+Ht(r*.5,i*.5,e*.02,2)*3),h+=2*Math.exp(-Math.pow((e-30)/5,2))*Math.pow(Math.max(0,Math.cos(o*3+1)),2),h+=1.8*Math.exp(-Math.pow((e-78)/4,2))*Math.pow(Math.max(0,Math.cos(o*2+2)),2);const M=_l(o,Wo.angle),y=Ot(Wo.y0-5,Wo.y0+4,e)*(1-Ot(Wo.y1-4,Wo.y1+5,e));return h-=7*Math.exp(-Math.pow(M/.22,2))*y,No(h,.15,Math.min(12.5,Jv(e*oo)))}function Dl(o,e,t=0){const n=o.getAttribute("position"),a=new Float32Array(n.count*3);for(let s=0;s<n.count;s++){const r=n.getX(s),i=n.getY(s),c=n.getZ(s),l=Math.atan2(c,r);let u=.92+.12*(Ht(r*.12+t,i*.12,c*.12,2)-.5);if(u*=.97+.03*(.5+.5*Math.sin(i*.9+Ht(r*.2,c*.2,i*.05,2)*5)),e==="spire"){for(const d of Rl){if(d.kind!=="lake")continue;const h=_l(l,d.angle),p=Math.exp(-Math.pow(h/.075,2))*Ot(d.top+3,d.top-6,i)*Ot(-2,4,i);u*=1-.34*p}u*=.86+.14*Ot(2,30,i)}else if(e==="cliff"){u*=.72+.28*Ot(-70,0,i);const d=Ot(-2,2,i);a[s*3]=u*(1-.25*d),a[s*3+1]=u*(1+.05*d),a[s*3+2]=u*(1-.35*d);continue}a[s*3]=u,a[s*3+1]=u,a[s*3+2]=u}o.setAttribute("color",new nt(a,3))}function zn(o){let e=o;if(e.index&&(e=e.toNonIndexed(),o.dispose()),e.deleteAttribute("uv"),!e.getAttribute("color")){const t=e.getAttribute("position").count;e.setAttribute("color",new nt(new Float32Array(t*3).fill(.9),3))}return e}function om(o){const s=he.radius,r=f=>1+.03*Math.sin(f*7+1.3)+.018*Math.sin(f*13+.4)+.01*Math.sin(f*23+2.1),i=new Float32Array(9570*3),c=new Float32Array(9570*2),l=new Float32Array(9570*3),u=[];for(let f=0;f<=60;f++){const m=f/60;for(let v=0;v<=144;v++){const g=v/144*Math.PI*2,x=1+(r(g)-1)*Ot(.55,1,m),S=me(7.4,s,Math.pow(m,1.15))*x,z=Math.cos(g)*S,M=Math.sin(g)*S,y=Me(z,M),P=f*145+v;i[P*3]=z,i[P*3+1]=y,i[P*3+2]=M,c[P*2]=z*.08,c[P*2+1]=M*.08;let C=.92+.12*(Ht(z*.15,M*.15,1,2)-.5);C*=1-.65*Ot(.84,1,m),l[P*3]=C,l[P*3+1]=C,l[P*3+2]=C}}const d=8845;for(let f=0;f<=4;f++){const m=f/4;for(let v=0;v<=144;v++){const g=v/144*Math.PI*2,x=Me(Math.cos(g)*he.radius,Math.sin(g)*he.radius),S=he.radius*r(g)*(1-.012*m)*(1+.012*Math.sin(g*9+f*1.7)),z=x-m*(3.2+1.2*Math.sin(g*5+.7)),M=d+f*145+v;i[M*3]=Math.cos(g)*S,i[M*3+1]=z,i[M*3+2]=Math.sin(g)*S,c[M*2]=Math.cos(g)*S*.08,c[M*2+1]=Math.sin(g)*S*.08;const y=1-m;l[M*3]=.32*y+.42*(1-y),l[M*3+1]=.4*y+.35*(1-y),l[M*3+2]=.28*y+.27*(1-y)}}for(let f=0;f<60;f++)for(let m=0;m<144;m++){const v=f*145+m,g=v+144+1;u.push(v,v+1,g,g,v+1,g+1)}for(let f=0;f<4;f++){const m=d+f*145,v=m+144+1;for(let g=0;g<144;g++){const x=m+g,S=v+g;u.push(x,x+1,S,x+1,S+1,S)}}const h=new Nt;h.setAttribute("position",new nt(i,3)),h.setAttribute("uv",new nt(c,2)),h.setAttribute("color",new nt(l,3)),h.setIndex(u),h.computeVertexNormals();const p=new $(h,o);return p.receiveShadow=!0,p.name="world-meadow",p}function nm(){const t=he.bottomY,n=he.topY,a=new Float32Array(9933*3),s=[];for(let i=0;i<=76;i++){const c=me(t,n,i/76);for(let l=0;l<=128;l++){const u=l/128*Math.PI*2,d=kl(u,c),h=i*129+l;a[h*3]=Math.cos(u)*d,a[h*3+1]=c,a[h*3+2]=Math.sin(u)*d}}for(let i=0;i<76;i++)for(let c=0;c<128;c++){const l=i*129+c,u=l+128+1;s.push(l,u,l+1,u,u+1,l+1)}const r=new Nt;return r.setAttribute("position",new nt(a,3)),r.setIndex(s),r.computeVertexNormals(),Dl(r,"cliff"),r}function am(){const n=ur,a=new Float32Array(32005*3),s=[];for(let i=0;i<=172;i++){const c=me(1.6,n,i/172),l=c*oo,u=Ot(8,100,c),d=1.5*u*Math.sin(c*.021+.4),h=1.3*u*Math.cos(c*.017+1.1);for(let p=0;p<=184;p++){const f=p/184*Math.PI*2,m=Co(f,c),v=i*185+p;a[v*3]=Math.cos(f)*m+d,a[v*3+1]=l,a[v*3+2]=Math.sin(f)*m+h}}for(let i=0;i<172;i++)for(let c=0;c<184;c++){const l=i*185+c,u=l+184+1;s.push(l,u,l+1,u,u+1,l+1)}const r=new Nt;return r.setAttribute("position",new nt(a,3)),r.setIndex(s),r.computeVertexNormals(),Dl(r,"spire"),r}function Il(o,e,t){const n=.55*(1-t*t)+.18*Math.sin(e*3+o.seed)*t,a=o.tilt*Math.cos(e-(o.span[0]+o.span[1])*.5)*t*2.2;return(o.y+n+a+.18*(Ht(Math.cos(e)*3+o.seed,Math.sin(e)*3,t*2,2)-.5))*oo}function sm(o){const[n,a]=o.span,s=Math.max(2.5,Co((n+a)*.5,o.y)-2.2),r=o.radius,i=f=>.88+.12*Ht(Math.cos(f)*2.2+o.seed,Math.sin(f)*2.2,.3,3),c=[],l=[],u=[],d=[],h=9;for(let f=0;f<=h;f++){const m=Math.min(1,f/8);for(let v=0;v<=40;v++){const g=me(n,a,v/40),x=f===h?1.025:1,S=me(s,r,m)*i(g)*x,z=Math.cos(g)*S,M=Math.sin(g)*S,y=Il(o,g,m)-(f===h?.3:0);c.push(z,y,M),l.push(z*.1,M*.1);const P=(.92+.12*(Ht(z*.2,M*.2,o.seed,2)-.5))*(f===h?.7:1);u.push(P,P,P)}}for(let f=0;f<h;f++)for(let m=0;m<40;m++){const v=f*41+m,g=v+40+1;d.push(v,v+1,g,g,v+1,g+1)}const p=new Nt;return p.setAttribute("position",new Et(c,3)),p.setAttribute("uv",new Et(l,2)),p.setAttribute("color",new Et(u,3)),p.setIndex(d),p.computeVertexNormals(),p}function rm(o){const[n,a]=o.span,s=Math.max(2.5,Co((n+a)*.5,o.y)-2.2),r=o.radius,i=h=>.88+.12*Ht(Math.cos(h)*2.2+o.seed,Math.sin(h)*2.2,.3,3),c=[],l=[],u=[];for(let h=0;h<=5;h++){const p=h/5;for(let f=0;f<=40;f++){const m=me(n,a,f/40),v=r*i(m),g=s-1,x=me(v,g,Math.pow(p,.8)),S=me(Il(o,m,1)-.15,(o.y-3.6-.8*Math.sin(m*4+o.seed))*oo,p);c.push(Math.cos(m)*x,S,Math.sin(m)*x);const z=.78+.22*(Ht(Math.cos(m)*4,Math.sin(m)*4,p*3+o.seed,2)-.5);l.push(z,z,z)}}for(let h=0;h<5;h++)for(let p=0;p<40;p++){const f=h*41+p,m=f+40+1;u.push(f,f+1,m,m,f+1,m+1)}const d=new Nt;return d.setAttribute("position",new Et(c,3)),d.setAttribute("color",new Et(l,3)),d.setIndex(u),d.computeVertexNormals(),d}function im(){const t=[],n=[],a=[],s=[],r=ur*oo;for(let c=0;c<=8;c++){const l=c/8,u=4.9*l;for(let d=0;d<=48;d++){const h=d/48*Math.PI*2,p=Math.cos(h)*u,f=Math.sin(h)*u,m=r+.33+.07*(1-l*l)+.005*Math.sin(h*3)*l;t.push(p,m,f),n.push(p*.1,f*.1),a.push(1,1,1)}}for(let c=0;c<8;c++)for(let l=0;l<48;l++){const u=c*49+l,d=u+48+1;s.push(u,u+1,d,d,u+1,d+1)}const i=new Nt;return i.setAttribute("position",new Et(t,3)),i.setAttribute("uv",new Et(n,2)),i.setAttribute("color",new Et(a,3)),i.setIndex(s),i.computeVertexNormals(),i}function cm(){const o=new Ct;o.name="world-summit-props";const e=ur*oo+.42,t=new oe({color:16769192,emissive:16756832,emissiveIntensity:1.4,roughness:.6}),n=new oe({color:16777215,vertexColors:!0,roughness:.6,metalness:.25,side:Lt,envMapIntensity:.3}),a=new I(12103840),s=new I(9075290),r=new I(13214298),i=new I(13195850),c=[],l=(v,g)=>{const x=v.index?v.toNonIndexed():v;x!==v&&v.dispose();const S=x.getAttribute("position").count,z=new Float32Array(S*3);for(let M=0;M<S;M++)z[M*3]=g.r,z[M*3+1]=g.g,z[M*3+2]=g.b;x.setAttribute("color",new nt(z,3)),c.push(x)},u=[new Kt(.42,.55,.35,8).translate(0,.18,0),new Kt(.16,.2,.9,8).translate(0,.8,0),new pe(.62,.36,4).rotateY(Math.PI/4).translate(0,1.86,0)],d=we(u,!1);u.forEach(v=>v.dispose()),d.translate(Math.cos(2.4)*3.4,e,Math.sin(2.4)*3.4),l(d,a),l(new Kt(.07,.1,7,6).translate(-1.2,e+3.5,.6),s),l(new kt(.16,8,6).translate(-1.2,e+7.05,.6),r);const h=new le(2.6,1.3,8,2);h.translate(1.3,0,0),h.rotateY(.7),h.translate(-1.2,e+6.2,.6),l(h,i);const p=we(c,!1);c.forEach(v=>v.dispose());const f=new $(p,n);f.castShadow=!0,f.receiveShadow=!0,o.add(f);const m=new $(new Gt(.62,.5,.62),t);return m.position.set(Math.cos(2.4)*3.4,e+1.45,Math.sin(2.4)*3.4),o.add(m),o.userData.solidMat=n,o.userData.glowMat=t,o.userData.solidGeo=p,o}function lm(){const o=Ie(6060),e=new no(1,2),t=e.getAttribute("position");for(let r=0;r<t.count;r++){const i=t.getX(r),c=t.getY(r),l=t.getZ(r),u=Ht(i*1.6+4,c*1.6,l*1.6,3)-.5,d=ja(i*3.2,c*3.2,l*3.2,2)-.5,h=1+u*.45+d*.15;t.setXYZ(r,i*h,c*h*.8,l*h)}e.computeVertexNormals();const n=[[18,0,12,1.6],[-24,0,18,2.2],[30,0,-18,1.8],[-30,0,-26,2.6],[10,0,34,1.4],[-12,0,38,2],[38,0,6,1.5],[-38,0,4,1.9],[22,0,-34,2.4],[-8,0,-38,1.7],[42,0,-8,1.3],[56,0,12,1.5],[-54,0,20,1.8],[30,0,52,1.6],[-20,0,56,2],[48,0,-30,1.7],[-48,0,-34,1.4],[10,0,-56,1.9],[-34,0,46,1.5],[59,0,4,1.2],[-58,0,-10,1.4],[20,0,59,1.3],[-12,0,-59,1.5],[40,0,44,1.1],[-44,0,38,1.2],[36,0,-48,1.3],[-30,0,-52,1.1]],a=[];for(const[r,,i,c]of n){const l=e.clone(),u=Me(r,i),d=new se,h=new Ft().setFromEuler(new _e(o()*.4,o()*6,o()*.4));d.compose(new w(r,u+c*.25,i),h,new w(c,c*(.6+o()*.4),c)),l.applyMatrix4(d);const p=l.getAttribute("position").count;l.setAttribute("color",new nt(new Float32Array(p*3).fill(.95),3)),a.push(zn(l))}const s=new no(1,1);{const r=s.getAttribute("position");for(let i=0;i<r.count;i++){const c=r.getX(i),l=r.getY(i),u=r.getZ(i),h=1+(Ht(c*1.6+4,l*1.6,u*1.6,3)-.5)*.45;r.setXYZ(i,c*h,l*h*.8,u*h)}s.computeVertexNormals()}for(let r=0;r<40;r++){const i=r/40*Math.PI*2+o()*.12,c=58.5+o()*2.6,l=Math.cos(i)*c,u=Math.sin(i)*c,d=.35+o()*.55,h=s.clone(),p=Me(l,u),f=new se,m=new Ft().setFromEuler(new _e(o()*.5,o()*6,o()*.5));f.compose(new w(l,p+d*.1,u),m,new w(d*1.2,d*.7,d)),h.applyMatrix4(f);const v=h.getAttribute("position").count;h.setAttribute("color",new nt(new Float32Array(v*3).fill(.9),3)),a.push(zn(h))}return e.dispose(),s.dispose(),a}function um(){const o=Ie(7070),e=[];for(let t=0;t<12;t++){const n=o()*Math.PI*2,a=-8-o()*55,s=kl(n,a)*(.85+o()*.12),r=6+o()*16,i=1.4+o()*2.6,c=new pe(i,r,7,4),l=c.getAttribute("position");for(let d=0;d<l.count;d++){const h=l.getX(d),p=l.getY(d),f=l.getZ(d),m=Ht(h*1.2+t,p*.4,f*1.2,3)-.5;l.setXYZ(d,h*(1+m*.5),p,f*(1+m*.5))}c.computeVertexNormals(),c.rotateX(Math.PI+(o()-.5)*.5),c.rotateY(o()*6),c.rotateZ((o()-.5)*.5),c.translate(Math.cos(n)*s,a-r*.3,Math.sin(n)*s);const u=l.count;c.setAttribute("color",new nt(new Float32Array(u*3).fill(.85),3)),e.push(zn(c))}return e}function dm(){const o=[],e=[[.55,46,70,2.6,4],[2.45,30,56,3,4.4],[4.35,62,88,2.4,3.6],[5.65,18,44,2.8,4.2]];for(const[t,n,a,s,r]of e){const i=a-n,c=new pe(1,1,6,8),l=c.getAttribute("position");for(let h=0;h<l.count;h++){const p=l.getX(h),f=l.getY(h),m=l.getZ(h),v=Ht(p*2.5+t*10,f*3,m*2.5,3)-.5,g=ja(p*5,f*6,m*5,2)-.5,x=1+v*.45+g*.15;l.setXYZ(h,p*x,f,m*x)}c.computeVertexNormals(),c.scale(s,i,r);const u=Co(t,(n+a)*.5)-.6;c.rotateY(-t+Math.PI/2),c.translate(Math.cos(t)*u,(n+a)*.5*oo,Math.sin(t)*u);const d=l.count;c.setAttribute("color",new nt(new Float32Array(d*3).fill(.92),3)),o.push(zn(c))}return o}let oo=1;function fm(o=1,e=140){const t=new Ct;t.name="world-rock",Zv(e),oo=e/140;const n=ua(),a=nl(n,{bump:.8,key:"main"}),s=m0(n,{meadow:!0,paths:Kv(),lake:he.lake,finish:{x:-36,z:-8,r:15},key:"meadow"}),r=m0(n,{key:"terrace"}),i=[zn(nm()),zn(am())],c=[];for(const g of Jo)i.push(zn(rm(g))),c.push(sm(g));c.push(im()),i.push(...lm()),i.push(...um()),i.push(...dm());const l=we(i,!1);i.forEach(g=>g.dispose());const u=new $(l,a);u.castShadow=!0,u.receiveShadow=!0,u.name="world-rock-body",t.add(u);const d=we(c,!1);c.forEach(g=>g.dispose());const h=new $(d,r);h.castShadow=!1,h.receiveShadow=!0,h.name="world-terraces",t.add(h),t.add(om(s));const p=cm();t.add(p);const f=Jo.map(g=>({y:g.y*oo,radius:g.radius,topY:g.y*oo+.5})),m=p.userData.solidMat,v=p.userData.glowMat;return{group:t,shelves:f,terraces:Jo.map(g=>({...g,y:g.y*oo})),arch:{angle:Wo.angle,y:(Wo.y0+Wo.y1)*.5*oo,radius:Wo.radius},lake:{...he.lake},dispose(){t.traverse(g=>{const x=g;x.geometry&&x.geometry.dispose()}),a.dispose(),s.dispose(),r.dispose(),s.userData.tex?.dispose(),r.userData.tex?.dispose(),m?.dispose(),v?.dispose(),p.userData.solidGeo?.dispose()}}}function ar(o,e,t,n=6,a=10){const s=new Ya(o),r=s.computeFrenetFrames(a,!1),i=[],c=[];for(let u=0;u<=a;u++){const d=u/a,h=s.getPointAt(d),p=me(e,t,d),f=r.normals[Math.min(u,r.normals.length-1)],m=r.binormals[Math.min(u,r.binormals.length-1)];for(let v=0;v<=n;v++){const g=v/n*Math.PI*2,x=h.x+(f.x*Math.cos(g)+m.x*Math.sin(g))*p,S=h.y+(f.y*Math.cos(g)+m.y*Math.sin(g))*p,z=h.z+(f.z*Math.cos(g)+m.z*Math.sin(g))*p;i.push(x,S,z)}}for(let u=0;u<a;u++)for(let d=0;d<n;d++){const h=u*(n+1)+d,p=h+n+1;c.push(h,p,h+1,p,p+1,h+1)}const l=new Nt;return l.setAttribute("position",new Et(i,3)),l.setIndex(c),l.computeVertexNormals(),l}function dr(o){const e=o.map(n=>{let a=n.index?n.toNonIndexed():n;if(a!==n&&n.dispose(),!a.getAttribute("color")){const s=a.getAttribute("position").count;a.setAttribute("color",new nt(new Float32Array(s*3).fill(.8),3))}return a.deleteAttribute("uv"),a}),t=we(e,!1);return e.forEach(n=>n.dispose()),t}function Fl(o,e){const t=o.getAttribute("position"),n=o.getAttribute("normal"),a=new Float32Array(t.count*3);for(let s=0;s<t.count;s++){const r=e(t.getX(s),t.getY(s),t.getZ(s),n.getX(s),n.getY(s),n.getZ(s));a[s*3]=r,a[s*3+1]=r,a[s*3+2]=r}return o.setAttribute("color",new nt(a,3)),o}function hm(){const o=[],e=ar([new w(0,0,0),new w(.06,.25,.02),new w(.14,.55,.05),new w(.18,.8,.08),new w(.12,1,.1)],1,.22,6,10);o.push(e);for(let t=0;t<5;t++){const n=.3+t*.13,a=t*2.4+.7,s=.06+n*.12,r=.02+n*.08,i=.22+.1*Math.sin(t*1.7);o.push(ar([new w(s,n,r),new w(s+Math.cos(a)*i*.6,n+.02,r+Math.sin(a)*i*.6),new w(s+Math.cos(a)*i,n-.02,r+Math.sin(a)*i)],.18,.05,4,4))}return dr(o)}function pm(){const o=[];o.push(ar([new w(0,0,0),new w(.03,.3,0),new w(-.02,.6,.02),new w(0,1,0)],1,.3,6,10));for(let e=0;e<4;e++){const t=e/4*Math.PI*2+.5,n=.52+e*.08;o.push(ar([new w(0,n,0),new w(Math.cos(t)*.18,n+.16,Math.sin(t)*.18),new w(Math.cos(t)*.34,n+.3,Math.sin(t)*.34)],.3,.08,4,5))}return dr(o)}function vm(o=1){const e=Ie(o),t=[],n=5,a=12;for(let s=0;s<n;s++){const r=s/(n-1),i=.2+.75*r,c=(1-.72*r)*(.92+e()*.16),l=.13+.05*r,u=[],d=[],h=[],p=[{r:.06,y:i+.02},{r:c*.55,y:i+.01},{r:c,y:i-l},{r:c*.86,y:i-l-.07}];for(let m=0;m<p.length;m++)for(let v=0;v<=a;v++){const g=v/a*Math.PI*2,x=1+.16*Math.sin(g*3+s*1.7)+.09*Math.sin(g*5+s*2.3)+.05*Math.sin(g*7+s),S=p[m].r*x,z=p[m].y+.025*Math.sin(g*4+s*2);u.push(Math.cos(g)*S,z,Math.sin(g)*S);const M=.42+.5*(1-r)+.1*Math.sin(g*3+s)+(m===3?-.12:0);d.push(M,M,M)}for(let m=0;m<p.length-1;m++)for(let v=0;v<a;v++){const g=m*(a+1)+v,x=g+a+1;h.push(g,x,g+1,x,x+1,g+1)}const f=new Nt;f.setAttribute("position",new Et(u,3)),f.setAttribute("color",new Et(d,3)),f.setIndex(h),f.computeVertexNormals(),t.push(f)}return dr(t)}function mm(){const o=new no(1,1),e=o.getAttribute("position");for(let t=0;t<e.count;t++){const n=e.getX(t),a=e.getY(t),s=e.getZ(t),i=1+(Ht(n*3+5,a*3,s*3,2)-.5)*.35;e.setXYZ(t,n*i,a*i*.9,s*i)}return o.computeVertexNormals(),Fl(o,(t,n,a,s,r)=>{const i=Ot(-.6,.8,r);return No(.3+.35*i+.1*n,.15,.7)}),o}function Wl(o=5){const e=Ie(o),t=[];for(let a=0;a<3;a++){const s=e()*Math.PI*2,r=Math.pow(e(),.6)*.35,i=Math.cos(s)*r,c=Math.sin(s)*r,l=.62+(e()-.5)*.25,u=.3+e()*.16,d=new no(u,1),h=d.getAttribute("position");for(let p=0;p<h.count;p++){const f=h.getX(p),m=h.getY(p),v=h.getZ(p),x=1+(Ht(f*3.2+a*3.1,m*3.2,v*3.2,2)-.5)*.55;h.setXYZ(p,f*x,m*x*.88,v*x)}d.computeVertexNormals(),d.translate(i,l,c),Fl(d,(p,f,m,v,g)=>{const x=Ot(-.4,.9,g),S=Ot(.3,1,f),z=Ht(p*4+a,f*4,m*4,2)-.5;return No(.48+.42*x+.16*S+.12*z,.3,1)}),t.push(d)}const n=dr(t);return n.scale(1/.62,1/.62,1/.62),n.computeVertexNormals(),n}function gm(){const o=new Kt(.3,1,1,6,3);o.translate(0,.5,0);const e=o.getAttribute("position");for(let t=0;t<e.count;t++){const n=e.getY(t);e.setX(t,e.getX(t)+.06*n*n)}return o.computeVertexNormals(),o}function wm(){const o=new le(1,1,1,1);return o.translate(0,.5,0),o}function xm(){const o=[],e=[],t=[],n=[];for(const s of[0,Math.PI/2]){const r=Math.cos(s),i=Math.sin(s),c=o.length/3,l=.5,u=[[-l,0],[l,0],[l,1],[-l,1]];for(const[d,h]of u){o.push(d*r,h,d*i),e.push(d/l*.5+.5,h);const p=.65+.35*h;t.push(p,p,p)}n.push(c,c+1,c+2,c,c+2,c+3)}const a=new Nt;return a.setAttribute("position",new Et(o,3)),a.setAttribute("uv",new Et(e,2)),a.setAttribute("color",new Et(t,3)),a.setIndex(n),a.computeVertexNormals(),a}function bc(o=!1){const e=new le(1,1,1,1);return e.translate(0,o?-.5:.5,0),e}function s0(o,e){let t=1e9;for(const n of $n)for(let a=0;a<n.length-1;a++){const s=n[a][0],r=n[a][1],i=n[a+1][0],c=n[a+1][1],l=i-s,u=c-r,d=No(((o-s)*l+(e-r)*u)/(l*l+u*u),0,1),h=s+l*d,p=r+u*d;t=Math.min(t,Math.hypot(o-h,e-p))}return t}const ym=[[-52,11,8,-32,7,-8],[-44,9,6,-32,7,-8]];function Sc(o,e,t,n,a){const s=o,r=e+a*.6,i=t;for(const[c,l,u,d,h,p]of ym){const f=d-c,m=h-l,v=p-u,g=No(((s-c)*f+(r-l)*m+(i-u)*v)/(f*f+m*m+v*v),0,1),x=c+f*g,S=l+m*g,z=u+v*g;if(Math.hypot(s-x,r-S,i-z)<n+.6)return!0}return!1}function Fs(o,e,t){const n=(o.span[0]+o.span[1])*.5,a=.55*(1-t*t)+.18*Math.sin(e*3+o.seed)*t,s=o.tilt*Math.cos(e-n)*t*2.2;return o.y+a+s+.18*(Ht(Math.cos(e)*3+o.seed,Math.sin(e)*3,t*2,2)-.5)}function ro(o,e,t=0){return Math.hypot(o-he.lake.x,e-he.lake.z)<he.lake.r+t}function Mm(o){const e=new Ct;e.name="finish-garden";const t=Gp(),n=new oe({map:t,color:16777215,roughness:.7,metalness:0,envMapIntensity:.3}),a=new oe({color:16769192,emissive:16756832,emissiveIntensity:1.9,roughness:.6}),s=new oe({color:16777215,vertexColors:!0,roughness:.82,metalness:.12,envMapIntensity:.3}),r=new I(4864042),i=new I(11051152),c=new I(8156776),l=new I(13214298),u=new I(3824170),d=new I(3812896),h=new I(16051416),p=[],f=[],m=[],v=[],g=[],x=[],S=[],z=[],M=[],y=[],P=[],C=new se,A=new Ft,L=new w,F=new w,R=new _e,k=(H,_,G,q,D,tt=0,V=0,Z=0,st=1,vt=1,ft=1)=>{A.setFromEuler(R.set(tt,V,Z)),C.compose(L.set(G,q,D),A,F.set(st,vt,ft)),_.applyMatrix4(C);const T=_.index?_.toNonIndexed():_;T!==_&&_.dispose(),H.push(T)},W=new se().compose(new w(-40,Me(-40,-14),-14),new Ft().setFromEuler(new _e(0,Math.PI/4,0)),new w(1,1,1)),O=(H,_)=>{_.applyMatrix4(W);const G=_.index?_.toNonIndexed():_;G!==_&&_.dispose(),H.push(G)};O(v,new Gt(8.8,.5,6.8).translate(0,.25,0)),O(v,new Gt(2.8,.2,1.1).translate(0,.1,3.7)),O(f,new Gt(7.9,.18,5.9).translate(0,.59,0));for(const[H,_]of[[-3.4,-2.4],[3.4,-2.4],[-3.4,2.4],[3.4,2.4],[-1.2,2.4],[1.2,2.4]])O(f,new Kt(.13,.16,3.4,8).translate(H,2.3,_));O(f,new Gt(7.2,.18,.18).translate(0,4,-2.4)),O(f,new Gt(7.2,.18,.18).translate(0,4,2.4)),O(f,new Gt(.18,.18,5).translate(-3.4,4,0)),O(f,new Gt(.18,.18,5).translate(3.4,4,0)),O(f,new Gt(6.8,.1,.1).translate(0,1.5,-2.4)),O(f,new Gt(.1,.1,4.8).translate(-3.4,1.5,0)),O(f,new Gt(.1,.1,4.8).translate(3.4,1.5,0));for(let H=0;H<13;H++)O(f,new Gt(.06,.8,.06).translate(-3+H*.5,1.1,-2.4));for(let H=0;H<9;H++)O(f,new Gt(.06,.8,.06).translate(-3.4,1.1,-2+H*.5)),O(f,new Gt(.06,.8,.06).translate(3.4,1.1,-2+H*.5));const ct=new Kt(4.95,5.35,.26,4,1);ct.rotateY(Math.PI/4),ct.scale(1,1,.78),O(m,ct.translate(0,4.2,0));const j=new Kt(.55,5,1.9,4,1);j.rotateY(Math.PI/4),j.scale(1,1,.78),O(m,j.translate(0,5.15,0)),O(m,new Gt(.16,.16,5.4).translate(0,6.05,0)),O(S,new pe(.14,.6,6).translate(0,6.4,0)),O(S,new kt(.12,8,6).translate(0,6.12,0));for(const[H,_]of[[-3.9,-2.9],[3.9,-2.9],[-3.9,2.9],[3.9,2.9]]){const G=new pe(.18,.85,4);G.rotateZ(H>0?-.55:.55),G.rotateX(_>0?.35:-.35),O(m,G.translate(H,4.35,_))}for(const[H,_]of[[-3.4,-2.4],[3.4,-2.4],[-3.4,2.4],[3.4,2.4]])O(m,new Kt(.012,.012,.45,4).translate(H,3.78,_)),O(x,new Gt(.3,.38,.3).translate(H,3.42,_)),O(m,new pe(.26,.22,4).translate(H,3.7,_));O(f,new Gt(2.8,.12,.6).translate(0,1.25,-1.9));for(const H of[-1.2,1.2])O(f,new Gt(.1,.5,.5).translate(H,1,-1.9));O(f,new Gt(2.8,.12,.6).translate(0,1.25,1.9));for(const H of[-1.2,1.2])O(f,new Gt(.1,.5,.5).translate(H,1,1.9));O(f,new Gt(1.5,.1,.9).translate(0,1.3,0));for(const[H,_]of[[-.6,-.4],[.6,-.4],[-.6,.4],[.6,.4]])O(f,new Gt(.08,.5,.08).translate(H,1.05,_));O(v,new Kt(.16,.2,.1,8).translate(0,1.4,0)),O(x,new Gt(.26,.26,.26).translate(0,1.58,0)),O(v,new pe(.24,.14,4).rotateY(Math.PI/4).translate(0,1.78,0)),O(m,new Gt(6.8,.02,.02).translate(0,3.9,2.4));{const H=[new I(13195850),new I(15259832),new I(5929673),new I(14203e3)],_=[],G=[],q=[];for(let V=0;V<12;V++){const Z=V/11,st=-3.2+Z*6.4,vt=3.9-.16*Math.sin(Z*Math.PI),ft=H[V%H.length],T=_.length/3;_.push(st-.14,vt,2.4,st+.14,vt,2.4,st,vt-.36,2.42);for(let K=0;K<3;K++)G.push(ft.r,ft.g,ft.b);q.push(T,T+1,T+2)}const D=new Nt;D.setAttribute("position",new Et(_,3)),D.setAttribute("color",new Et(G,3)),D.setIndex(q),D.computeVertexNormals(),D.applyMatrix4(W);const tt=new $(D,new oe({color:16777215,vertexColors:!0,side:Lt,roughness:.85}));tt.castShadow=!0,e.add(tt)}const rt=new Ct;rt.name="finish-supports";const mt=new Kt(.2,.24,1,8);mt.translate(0,.5,0);const Pt=new Gt(1,.5,1),yt=(H,_,G)=>{const q=Me(H,_),D=G-q;if(D<.4)return;const tt=new se().compose(new w(H,q+.2,_),new Ft().setFromEuler(new _e(0,o()*6,0)),new w(1,1,1)),V=Pt.clone();V.applyMatrix4(tt);const Z=V.index?V.toNonIndexed():V;Z!==V&&V.dispose(),g.push(Z);const st=mt.clone();st.scale(1,D,1),st.translate(H,q+.35,_);const vt=st.index?st.toNonIndexed():st;vt!==st&&st.dispose(),P.push(vt)};for(let H=0;H<6;H++){const _=H/6*Math.PI*2+.3;yt(-20.3+Math.cos(_)*5.2,-9.4+Math.sin(_)*5.2,5.35)}for(let H=0;H<4;H++){const _=H/4*Math.PI*2+Math.PI/4;yt(-32+Math.cos(_)*3,-8+Math.sin(_)*3,5.3)}if(P.length){const H=we(P,!1);P.forEach(G=>G.dispose());const _=new $(H,n);_.castShadow=!0,_.receiveShadow=!0,rt.add(_)}e.add(rt);const zt=new ve(-42,-17),ut=new ve(-41,-12.5),gt=new ve(-35.6,-11.4);for(let H=0;H<13;H++){const _=H/12,G=(1-_)*(1-_)*zt.x+2*(1-_)*_*ut.x+_*_*gt.x,q=(1-_)*(1-_)*zt.y+2*(1-_)*_*ut.y+_*_*gt.y,D=.42+.22*o();k(v,new Kt(D,D*1.08,.14,7),G,Me(G,q)+.07,q,0,o()*6,0,1,1,.75+.25*o())}const J=he.lake;for(let H=0;H<46;H++){const _=H/46*Math.PI*2+.05*Math.sin(H*3.1),G=J.r+.35+.55*Math.sin(H*2.7),q=J.x+Math.cos(_)*G,D=J.z+Math.sin(_)*G,tt=.35+.5*(.5+.5*Math.sin(H*5.3));k(v,new Os(tt,0),q,Me(q,D)+tt*.2,D,H*.7,H*1.3,H*.4,1.2,.6,1)}{const H=new Nt;H.setAttribute("position",new Et([-.035,0,0,.035,0,0,-.02,.55,.03,.02,.55,.03,0,1,.1],3)),H.setAttribute("color",new Et([.22,.3,.1,.22,.3,.1,.45,.52,.18,.45,.52,.18,.72,.7,.3],3)),H.setIndex([0,1,2,1,3,2,2,3,4]),H.computeVertexNormals();const _=new oe({color:16777215,vertexColors:!0,side:Lt,roughness:.9}),G=new Ut(H,_,320),q=new ea;for(let D=0;D<320;D++){const tt=o()*Math.PI*2,V=J.r-.5+o()*1.3,Z=J.x+Math.cos(tt)*V,st=J.z+Math.sin(tt)*V;q.position.set(Z,1.25,st),q.rotation.set((o()-.5)*.2,o()*6,(o()-.5)*.2),q.scale.setScalar(.8+o()*.9),q.updateMatrix(),G.setMatrixAt(D,q.matrix)}G.instanceMatrix.needsUpdate=!0,e.add(G),e.userData.reedMat=_}for(let H=0;H<16;H++){const _=o()*Math.PI*2,G=2+o()*7.5,q=J.x+Math.cos(_)*G,D=J.z+Math.sin(_)*G;k(z,new Kt(.3+o()*.35,.3+o()*.35,.03,10),q,1.17,D,0,o()*6,0,1,1,.8)}{const H=il(ua(),Go);H.uniforms.uImpacts.value[0].set(Qt.x,Qt.waterY,Qt.z),H.uniforms.uImpactCount.value=1,H.uniforms.uDeep.value.set(2379866),H.uniforms.uShallow.value.set(4092024),H.uniforms.uHorizon.value.set(12107952),H.uniforms.uZenith.value.set(4086384);const _=T=>Qt.r*(.86+.11*Math.sin(T*3+1.1)+.06*Math.sin(T*7+.4)),G=T=>{const ot=[Qt.x,Qt.waterY,Qt.z],b=[];for(let E=0;E<=56;E++){const U=E/56*Math.PI*2,X=_(U)*T;ot.push(Qt.x+Math.cos(U)*X,Qt.waterY,Qt.z+Math.sin(U)*X)}for(let E=1;E<=56;E++)b.push(0,E+1,E);const N=new Nt;return N.setAttribute("position",new Et(ot,3)),N.setIndex(b),N.computeVertexNormals(),N},q=new $(G(1),H);q.renderOrder=2,e.add(q),e.userData.waterMat=H;const D=new oe({color:662036,roughness:1}),tt=new $(G(1.02),D);tt.position.y=-.18,e.add(tt),e.userData.basinMat=D;const V=G(1.14);V.translate(0,-.03,0),M.push(V);for(let T=0;T<30;T++){const K=T/30*Math.PI*2+.1*Math.sin(T*2.3),ot=_(K)+.12+.22*Math.sin(T*3.7),b=Qt.x+Math.cos(K)*ot,N=Qt.z+Math.sin(K)*ot,E=.28+.28*(.5+.5*Math.sin(T*5.1));k(v,new Os(E,0),b,Me(b,N)+E*.25,N,T*.7,T*1.3,T*.4,1.2,.6,1)}const Z=new Nt;Z.setAttribute("position",new Et([-.035,0,0,.035,0,0,-.02,.55,.03,.02,.55,.03,0,1,.1],3)),Z.setAttribute("color",new Et([.22,.3,.1,.22,.3,.1,.45,.52,.18,.45,.52,.18,.72,.7,.3],3)),Z.setIndex([0,1,2,1,3,2,2,3,4]),Z.computeVertexNormals();const st=new oe({color:16777215,vertexColors:!0,side:Lt,roughness:.9}),vt=new Ut(Z,st,150),ft=new ea;for(let T=0;T<150;T++){const K=o()*Math.PI*2,ot=_(K)-.25+o()*.6,b=Qt.x+Math.cos(K)*ot,N=Qt.z+Math.sin(K)*ot;ft.position.set(b,Qt.waterY-.12,N),ft.rotation.set((o()-.5)*.2,o()*6,(o()-.5)*.2),ft.scale.setScalar(.7+o()*.6),ft.updateMatrix(),vt.setMatrixAt(T,ft.matrix)}vt.instanceMatrix.needsUpdate=!0,e.add(vt),e.userData.pondReedMat=st;for(let T=0;T<7;T++){const K=o()*Math.PI*2,ot=1.2+o()*2.4,b=Qt.x+Math.cos(K)*ot,N=Qt.z+Math.sin(K)*ot;k(z,new Kt(.25+o()*.3,.25+o()*.3,.03,10),b,Qt.waterY+.01,N,0,o()*6,0,1,1,.8)}for(let T=0;T<6;T++){const K=o()*Math.PI*2,ot=1+o()*3,b=Qt.x+Math.cos(K)*ot,N=Qt.z+Math.sin(K)*ot;k(y,new Kt(.16+o()*.1,.16+o()*.1,.02,8),b,Qt.waterY+.03,N,0,o()*6,0,1,1,.85),k(S,new kt(.05,6,4),b,Qt.waterY+.05,N)}for(let T=0;T<6;T++){const K=o()*Math.PI*2,ot=Qt.r*(.75+o()*.3),b=Qt.x+Math.cos(K)*ot,N=Qt.z+Math.sin(K)*ot,E=.25+o()*.3;k(v,new Os(E,0),b,Qt.waterY-.05,N,o(),o()*6,o(),1.2,.6,1)}}const pt=(H,_,G=!0)=>{if(!H.length)return;const q=we(H,!1);H.forEach(tt=>tt.dispose());const D=new $(q,_);D.castShadow=G,D.receiveShadow=!0,e.add(D)},Mt=(H,_,G=!0)=>{if(!H.length)return;const q=H.map(Z=>{const st=Z.index?Z.toNonIndexed():Z;return st!==Z&&Z.dispose(),st.deleteAttribute("uv"),st}),D=we(q,!1);q.forEach(Z=>Z.dispose());const tt=D.getAttribute("position").count,V=new Float32Array(tt*3);for(let Z=0;Z<tt;Z++)V[Z*3]=_.r,V[Z*3+1]=_.g,V[Z*3+2]=_.b;D.setAttribute("color",new nt(V,3)),p.push(D)};if(pt(f,n),pt(x,a,!1),Mt(m,r),Mt(v,i,!1),Mt(g,c,!1),Mt(S,l,!1),Mt(z,u,!1),Mt(M,d,!1),Mt(y,h,!1),p.length){const H=we(p,!1);p.forEach(G=>G.dispose());const _=new $(H,s);_.castShadow=!0,_.receiveShadow=!0,e.add(_)}return e.userData.woodTex=t,e.userData.mats=[n,s,a],e}function zc(o=7){const e=new Ct;e.name="world-vegetation";const t=Ie(o),n=new ea,a=new I,s=Mo(ur)+.42,r=[],i=[],c=[],l=[],u=[],d=[],h=[],p=[],f=[],m=[],v=[],g=(b,N,E,U,X,lt,wt,xt)=>{const ht=new w(lt,wt,xt);ht.lengthSq()<1e-6&&ht.set(0,1,0),ht.normalize();const et=new Ft().setFromUnitVectors(new w(0,0,1),ht);et.premultiply(new Ft().setFromAxisAngle(ht,t()*Math.PI*2)),d.push({x:b,y:N,z:E,sx:U,sy:U*(.85+t()*.3),rx:0,ry:0,rz:0,c:X.clone(),q:et})},x=(b,N,E,U,X,lt)=>{if(Mc(N,U,E-.6,E+X+1.2,lt+.7)||Sc(N,E,U,lt+.3,X))return;const wt=t()*Math.PI*2,xt=Math.cos(wt),ht=Math.sin(wt),et={x:N,y:E,z:U,s:X*.045,h:X,ry:wt};if(b==="pine"){r.push(et);const Tt=new I().setHSL(.27+t()*.04,.34+t()*.12,.2+t()*.07,ae);c.push({x:N,y:E,z:U,s:lt,h:X,ry:wt,c:Tt});const Q=7+Math.floor(t()*3),St=260+Math.floor(t()*80);for(let At=0;At<Q;At++){const _t=.1+.85*(At/(Q-1))+(t()-.5)*.05,Bt=.2+.75*_t,Rt=(1-.72*_t)*lt,Jt=t()*Math.PI*2,te=Math.floor(St/Q);for(let ne=0;ne<te;ne++){const ue=Jt+(t()-.5)*1.6,ke=Rt*(.55+t()*.5),de=Math.cos(ue)*ke,Yt=Math.sin(ue)*ke,Xt=Bt+(t()-.5)*.1,Fe=N+(de*xt+Yt*ht),We=U+(-de*ht+Yt*xt),vo=E+Xt*X,so=Tt.clone().offsetHSL((t()-.5)*.02,0,(t()-.5)*.12);g(Fe,vo,We,(.24+t()*.16)*lt,so,Math.cos(ue),.35+t()*.4,Math.sin(ue))}}}else{i.push(et);const Tt=b==="blossom"?new I().setHSL(.94+t()*.03,.42+t()*.16,.66+t()*.12,ae):new I().setHSL(.24+t()*.05,.4+t()*.16,.26+t()*.1,ae);l.push({x:N,y:E,z:U,s:lt,h:X,ry:wt,c:Tt});const Q=6+Math.floor(t()*4),St=260+Math.floor(t()*120),At=.66,_t=.34;for(let Bt=0;Bt<Q;Bt++){const Rt=t()*2-1,Jt=t()*Math.PI*2,te=.5+t()*.5,ne=Math.cos(Jt)*Math.sqrt(1-Rt*Rt)*te,ue=At+Rt*_t*te,ke=Math.sin(Jt)*Math.sqrt(1-Rt*Rt)*te,de=Math.floor(St/Q);for(let Yt=0;Yt<de;Yt++){const Xt=new w(t()*2-1,t()*2-1,t()*2-1).normalize(),Fe=Math.pow(t(),.4)*.26,We=ne+Xt.x*Fe,vo=ue+Xt.y*Fe*.85,so=ke+Xt.z*Fe,Oo=N+(We*xt+so*ht)*lt,da=U+(-We*ht+so*xt)*lt,Bo=E+vo*X,Be=Xt.x*xt+Xt.z*ht,Ye=-Xt.x*ht+Xt.z*xt,un=Xt.y*.85,dn=Math.max(0,Be*Go.x+un*Go.y+Ye*Go.z),fa=Tt.clone().offsetHSL((t()-.5)*.02,0,(t()-.5)*.12).multiplyScalar(.82+.3*dn);g(Oo,Bo,da,(.24+t()*.16)*lt,fa,Be,un,Ye)}}b==="blossom"&&v.push({x:N,y:E,z:U,h:X})}},S=(b,N,E,U)=>{if(Mc(b,E,N-.3,N+U*2.4,U*1.2+.5)||Sc(b,N,E,U*1.2,U*2.4))return;const X=new I().setHSL(.25+t()*.05,.38+t()*.14,.22+t()*.08,ae);u.push({x:b,y:N+U*.35,z:E,s:U*1.1,h:U*1.1,ry:t()*6,c:X});const lt=3+Math.floor(t()*2),wt=60+Math.floor(t()*40);for(let xt=0;xt<lt;xt++){const ht=t()*2-1,et=t()*Math.PI*2,Tt=Math.cos(et)*Math.sqrt(1-ht*ht)*.55,Q=.6+ht*.3,St=Math.sin(et)*Math.sqrt(1-ht*ht)*.55,At=Math.floor(wt/lt);for(let _t=0;_t<At;_t++){const Bt=new w(t()*2-1,t()*2-1,t()*2-1).normalize(),Rt=Math.pow(t(),.4)*.3,Jt=Tt+Bt.x*Rt,te=Q+Bt.y*Rt,ne=St+Bt.z*Rt,ue=X.clone().offsetHSL((t()-.5)*.02,0,(t()-.5)*.1);g(b+Jt*U,N+U*.35+te*U,E+ne*U,(.3+t()*.2)*U,ue,Bt.x,Bt.y,Bt.z)}}};for(const b of Jo){const N=2+Math.floor(t()*2);for(let E=0;E<N;E++){const U=me(b.span[0]+.15,b.span[1]-.15,t()),X=2+Math.floor(t()*2);for(let lt=0;lt<X;lt++){const wt=U+(t()-.5)*.22,xt=.45+t()*.42,ht=Math.max(2.5,Co((b.span[0]+b.span[1])*.5,b.y)-2.2),et=me(ht,b.radius,xt),Tt=Math.cos(wt)*et,Q=Math.sin(wt)*et,St=Mo(Fs(b,wt,xt)),At=2.6+t()*2.6;x("pine",Tt,St,Q,At,At*(.24+t()*.05))}}}for(let b=0;b<3;b++){const N=b/3*Math.PI*2+.6,E=1.6+t()*1.2,U=2.6+t()*1.4;x("pine",Math.cos(N)*E,s,Math.sin(N)*E,U,U*.24)}const z=[[.8,30],[2.4,45],[4.2,62],[5.5,78],[1.2,92],[3.6,100]];for(const[b,N]of z){const E=Co(b,N)-.6,U=2.2+t()*1.4;x("pine",Math.cos(b)*E,Mo(N),Math.sin(b)*E,U,U*.22)}const M=[[.45,26,6,11],[1.75,34,6,12],[2.55,46,5,10.5],[4.05,30,6,12.5],[5.35,38,5,10],[.05,46,5,11.5],[2.25,50,4,9],[3.65,52,4,10]];for(const[b,N,E,U]of M)for(let X=0;X<E;X++){const lt=b+(t()-.5)*.22,wt=N+(t()-.5)*5,xt=Math.cos(lt)*wt,ht=Math.sin(lt)*wt;if(ro(xt,ht,2)||s0(xt,ht)<3)continue;const et=6+t()*(U-6);x("broad",xt,Me(xt,ht),ht,et,et*(.34+t()*.08))}for(const[b,N]of[[-30,8],[-37,-12],[-14,10]]){if(ro(b,N,1))continue;const E=5.5+t()*2.5;x("broad",b,Me(b,N),N,E,E*.32)}for(const[b,N]of[[-24,-16],[-10,-20],[-30,-22],[2,-18],[-20,4],[-36,-8],[-14,-24]]){if(ro(b,N,1))continue;const E=Me(b,N),U=4.5+t()*2.8;x("blossom",b,E,N,U,U*.38)}for(const[b,N,E]of[[-52,-16,6.2],[-38,-26,5.6],[-50,-28,6.6],[-44,-32,5.2],[-38,-30,5.8],[-46,-12,5],[-54,-22,6]])ro(b,N,1)||x("blossom",b,Me(b,N),N,E,E*.38);for(let b=0;b<70;b++){const N=t()*Math.PI*2,E=13+Math.sqrt(t())*42,U=Math.cos(N)*E,X=Math.sin(N)*E;if(ro(U,X,1)||s0(U,X)<1.6)continue;const lt=.8+t()*1.2;S(U,Me(U,X),X,lt),t()>.5&&S(U+(t()-.5)*2,Me(U,X),X+(t()-.5)*2,lt*.7)}for(let b=0;b<6;b++){const N=t()*Math.PI*2,E=2.5+t()*2;S(Math.cos(N)*E,s,Math.sin(N)*E,.4+t()*.4)}const y=(b,N,E,U,X=0,lt=0)=>{Ta(b,N+.35,E)||Ta(b,N+.8,E)||(a.setHSL(.22+t()*.06,.35+t()*.18,.6+t()*.16,ae),h.push({x:b,y:N,z:E,s:U,ry:t()*Math.PI*2,c:a.clone(),rx:X,rz:lt}))};for(let b=0;b<3600;b++){const N=$n[Math.floor(t()*$n.length)],E=Math.floor(t()*(N.length-1)),U=t(),X=N[E][0],lt=N[E][1],wt=N[E+1][0],xt=N[E+1][1],ht=me(X,wt,U)+(t()-.5)*7,et=me(lt,xt,U)+(t()-.5)*7;Math.hypot(ht,et)>58||ro(ht,et,-.4)||y(ht,Me(ht,et),et,.3+t()*.32)}for(let b=0;b<1400;b++){const N=t()*Math.PI*2,E=52+Math.sqrt(t())*9,U=Math.cos(N)*E,X=Math.sin(N)*E;ro(U,X,-.4)||y(U,Me(U,X),X,.3+t()*.32)}for(let b=0;b<2200;b++){const N=t()*Math.PI*2,E=57.5+Math.sqrt(t())*3.5,U=Math.cos(N)*E,X=Math.sin(N)*E;ro(U,X,-.4)||y(U,Me(U,X),X,.45+t()*.45,.45*Math.sin(N),-.45*Math.cos(N))}for(let b=0;b<1500;b++){const N=t()*Math.PI*2,E=12+Math.sqrt(t())*40,U=Math.cos(N)*E,X=Math.sin(N)*E;ro(U,X,-.4)||y(U,Me(U,X),X,.24+t()*.28)}for(const b of Jo)for(let N=0;N<160;N++){const E=me(b.span[0],b.span[1],t()),U=Math.sqrt(t()),X=Math.max(2.5,Co((b.span[0]+b.span[1])*.5,b.y)-2.2),lt=me(X,b.radius,U);y(Math.cos(E)*lt,Mo(Fs(b,E,U))+.02,Math.sin(E)*lt,.16+t()*.2)}for(let b=0;b<220;b++){const N=t()*Math.PI*2,E=Math.sqrt(t())*4.2;y(Math.cos(N)*E,s,Math.sin(N)*E,.16+t()*.2)}const P=[.13,.12,.6,.58,.1,.125,.59],C=(b,N,E,U,X)=>{if(Ta(b,N+.3,E))return;const lt=X??P[Math.floor(t()*P.length)],wt=lt>.11&&lt<.15;a.setHSL(lt+(t()-.5)*.025,wt?.04+t()*.1:.32+t()*.25,wt?.86+t()*.1:.72+t()*.16,ae),p.push({x:b,y:N+.1,z:E,s:U,rx:(t()-.5)*.5,ry:t()*Math.PI*2,rz:(t()-.5)*.5,c:a.clone()})};for(let b=0;b<150;b++){const N=$n[Math.floor(t()*$n.length)],E=Math.floor(t()*(N.length-1)),U=t(),X=me(N[E][0],N[E+1][0],U)+(t()-.5)*6,lt=me(N[E][1],N[E+1][1],U)+(t()-.5)*6,wt=P[Math.floor(t()*P.length)],xt=8+Math.floor(t()*14);for(let ht=0;ht<xt;ht++){const et=X+(t()-.5)*2.4,Tt=lt+(t()-.5)*2.4;ro(et,Tt,0)||C(et,Me(et,Tt),Tt,.22+t()*.18,wt)}}for(const b of Jo)for(let N=0;N<40;N++){const E=me(b.span[0],b.span[1],t()),U=Math.sqrt(t()),X=Math.max(2.5,Co((b.span[0]+b.span[1])*.5,b.y)-2.2),lt=me(X,b.radius,U);C(Math.cos(E)*lt,Mo(Fs(b,E,U)),Math.sin(E)*lt,.18+t()*.14)}for(let b=0;b<18;b++){const N=-53+t()*29,E=-25+t()*31;if(Math.hypot(N-Qt.x,E-Qt.z)<Qt.r+1.2||s0(N,E)<1)continue;const U=P[Math.floor(t()*P.length)],X=10+Math.floor(t()*16);for(let lt=0;lt<X;lt++){const wt=N+(t()-.5)*2.8,xt=E+(t()-.5)*2.8;ro(wt,xt,0)||C(wt,Me(wt,xt),xt,.24+t()*.18,U)}}const A=(b,N,E,U,X)=>{Ta(b,N-X*.5,E)||Ta(b,N-X,E)||(a.setHSL(.25+t()*.05,.36+t()*.16,.22+t()*.1,ae),f.push({x:b,y:N,z:E,sx:U,sy:X,ry:t()*Math.PI*2,c:a.clone()}))};for(const b of Jo)for(let N=0;N<22;N++){const E=me(b.span[0],b.span[1],t()),U=b.radius*(.92+t()*.06);A(Math.cos(E)*U,Mo(Fs(b,E,1))-.1,Math.sin(E)*U,.35+t()*.35,.9+t()*1.6)}for(const[b,N]of z)for(let E=0;E<4;E++){const U=b+(t()-.5)*.25,X=Co(U,N)-.1;A(Math.cos(U)*X,Mo(N),Math.sin(U)*X,.3+t()*.3,.8+t()*1.4)}for(let b=0;b<40;b++){const N=t()*Math.PI*2,E=57+t()*2;A(Math.cos(N)*E,2,Math.sin(N)*E,.4+t()*.4,1+t()*2)}for(let b=0;b<150;b++){const N=t()*Math.PI*2,E=58.5+t()*2.5;A(Math.cos(N)*E,2.3,Math.sin(N)*E,.4+t()*.5,1.5+t()*2.5)}for(let b=0;b<200;b++){const N=v[Math.floor(t()*v.length)];if(!N)break;a.setHSL(.95,.35+t()*.2,.72+t()*.16,ae),m.push({x:N.x+(t()-.5)*4,y:N.y+N.h*(.5+t()*.5),z:N.z+(t()-.5)*4,phase:t(),speed:.05+t()*.06,spin:1+t()*3,s:.1+t()*.1,c:a.clone()})}const L=Jc(),F=al(L,Go,{sway:.05,key:"leaf"}),R=sl("main"),k=rl(),W=tl(),O=new oe({color:16777215,map:W,alphaTest:.38,alphaToCoverage:!0,vertexColors:!0,roughness:.95,metalness:0,side:Lt,envMapIntensity:.15,emissive:2767384,emissiveIntensity:.25});O.onBeforeCompile=b=>{b.uniforms.uTime={value:0},b.uniforms.uWind={value:new ve(1,.42)},b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;
uniform vec2 uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 iPos = instanceMatrix[3].xyz;
        #else
          vec3 iPos = vec3(0.0);
        #endif
        float ph = iPos.x * 1.9 + iPos.z * 2.1;
        float sw = sin(uTime * 1.6 + ph) * 0.6 + sin(uTime * 3.1 + ph * 1.7) * 0.25;
        float h = max(0.0, position.y);
        transformed.x += sw * 0.14 * h * h * uWind.x;
        transformed.z += sw * 0.14 * h * h * uWind.y;`),O.userData.shader=b},O.customProgramCacheKey=()=>"grass-blade";const ct=cl(),j=Hp(),rt=Bp(),mt=hm(),Pt=pm(),yt=vm(3),zt=mm(),ut=new Ut(mt,k,r.length);r.forEach((b,N)=>{n.position.set(b.x,b.y,b.z),n.rotation.set(0,b.ry,0),n.scale.set(b.s,b.h,b.s),n.updateMatrix(),ut.setMatrixAt(N,n.matrix)}),ut.castShadow=!0,ut.receiveShadow=!0,e.add(ut);const gt=new Ut(Pt,k,i.length);i.forEach((b,N)=>{n.position.set(b.x,b.y,b.z),n.rotation.set(0,b.ry,0),n.scale.set(b.s,b.h,b.s),n.updateMatrix(),gt.setMatrixAt(N,n.matrix)}),gt.castShadow=!0,gt.receiveShadow=!0,e.add(gt);const J=new Ut(yt,R,c.length);c.forEach((b,N)=>{n.position.set(b.x,b.y,b.z),n.rotation.set(0,b.ry,0),n.scale.set(b.s*.62,b.h*.92,b.s*.62),n.updateMatrix(),J.setMatrixAt(N,n.matrix),J.setColorAt(N,b.c.clone().multiplyScalar(.55))}),J.castShadow=!0,J.receiveShadow=!0,e.add(J);const pt=new Ut(zt,R,l.length);l.forEach((b,N)=>{n.position.set(b.x,b.y+b.h*.68,b.z),n.rotation.set(0,b.ry,0),n.scale.set(b.s*.1,b.h*.12,b.s*.1),n.updateMatrix(),pt.setMatrixAt(N,n.matrix),pt.setColorAt(N,b.c.clone().multiplyScalar(.1))}),pt.castShadow=!0,pt.receiveShadow=!0,e.add(pt);const Mt=Wl(5),H=new Ut(Mt,R,u.length);u.forEach((b,N)=>{n.position.set(b.x,b.y+b.h*.6,b.z),n.rotation.set(0,b.ry,0),n.scale.set(b.s*.12,b.h*.12,b.s*.12),n.updateMatrix(),H.setMatrixAt(N,n.matrix),H.setColorAt(N,b.c.clone().multiplyScalar(.12))}),H.castShadow=!1,H.receiveShadow=!0,e.add(H);const _=wm(),G=new Ut(_,F,d.length);d.forEach((b,N)=>{n.position.set(b.x,b.y,b.z),b.q?n.quaternion.copy(b.q):n.rotation.set(b.rx,b.ry,b.rz),n.scale.set(b.sx,b.sy,1),n.updateMatrix(),G.setMatrixAt(N,n.matrix),G.setColorAt(N,b.c)}),G.receiveShadow=!0,e.add(G);const q=xm(),D=new Ut(q,O,h.length);h.forEach((b,N)=>{n.position.set(b.x,b.y,b.z),n.rotation.set(b.rx??0,b.ry,b.rz??0),n.scale.set(b.s,b.s,b.s),n.updateMatrix(),D.setMatrixAt(N,n.matrix),D.setColorAt(N,b.c)}),D.receiveShadow=!0,e.add(D);const tt=bc(),V=new Ut(tt,ct,p.length);p.forEach((b,N)=>{n.position.set(b.x,b.y,b.z),n.rotation.set(b.rx,b.ry,b.rz),n.scale.set(b.s,b.s,b.s),n.updateMatrix(),V.setMatrixAt(N,n.matrix),V.setColorAt(N,b.c)}),V.receiveShadow=!0,e.add(V);const Z=bc(!0),st=new Ut(Z,j,f.length);f.forEach((b,N)=>{n.position.set(b.x,b.y,b.z),n.rotation.set(0,b.ry,0),n.scale.set(b.sx,b.sy,1),n.updateMatrix(),st.setMatrixAt(N,n.matrix),st.setColorAt(N,b.c)}),st.receiveShadow=!0,e.add(st);const vt=new le(1,1),ft=new Ut(vt,rt,m.length);ft.frustumCulled=!1,ft.instanceMatrix.setUsage(Wc),m.forEach((b,N)=>ft.setColorAt(N,b.c)),e.add(ft);const T=new ea,K=b=>{for(let N=0;N<m.length;N++){const E=m[N],U=(b*E.speed+E.phase)%1,X=U*9,lt=E.x+Math.sin(b*.5+E.phase*20)*1.6+U*3,wt=E.y-X,xt=E.z+Math.cos(b*.4+E.phase*17)*1.6+U*1.5;T.position.set(lt,wt,xt),T.rotation.set(b*E.spin+E.phase*10,b*E.spin*.7,E.phase*6),T.scale.setScalar(E.s),T.updateMatrix(),ft.setMatrixAt(N,T.matrix)}ft.instanceMatrix.needsUpdate=!0};K(0);const ot=Mm(t);return e.add(ot),{group:e,update(b){Vp(b);const N=O.userData.shader;N&&(N.uniforms.uTime.value=b);const E=ot.userData.waterMat;E&&(E.uniforms.uTime.value=b),K(b)},dispose(){e.traverse(N=>{const E=N;E.geometry&&E.geometry.dispose()}),F.dispose(),R.dispose(),k.dispose(),O.dispose(),ct.dispose(),j.dispose(),rt.dispose(),L.dispose(),W.dispose(),k.userData.bark?.dispose(),ct.userData.tex?.dispose(),j.userData.tex?.dispose(),rt.userData.tex?.dispose();const b=ot.userData;b.woodTex?.dispose();for(const N of b.mats??[])N.dispose();b.reedMat?.dispose(),b.waterMat?.dispose(),b.basinMat?.dispose(),b.pondReedMat?.dispose()}}}const Ba={clouds:null},Cc=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 1.0, 1.0);
}
`,bm=`
precision highp float;
uniform sampler2D tDiffuse;
uniform sampler2D tDepth;
uniform vec2 uDir;
uniform float uDepthK;
uniform float uFar;
varying vec2 vUv;
void main() {
  float d0 = texture2D(tDepth, vUv).r * uFar;
  vec4 sum = vec4(0.0);
  float wsum = 0.0;
  for (int i = -3; i <= 3; i++) {
    float fi = float(i);
    float w = exp(-fi * fi / 0.55);
    vec2 uv = vUv + uDir * fi;
    float d = texture2D(tDepth, uv).r * uFar;
    w *= exp(-abs(d - d0) * uDepthK);
    sum += texture2D(tDiffuse, uv) * w;
    wsum += w;
  }
  gl_FragColor = sum / max(wsum, 1e-4);
}
`,Sm=`
precision highp float;
uniform mat4 uInvProj;
uniform mat4 uCamWorld;
uniform vec3 uCamPos;
uniform vec3 uSunColor;
uniform vec3 uShadowColor;
uniform vec3 uSkyColor;
uniform vec3 uBounceColor;
uniform float uTime;
uniform float uSteps;
uniform float uExtinction;
uniform sampler2D uDepth;
uniform sampler2D uBlue;
uniform float uNear;
uniform float uFar;
uniform sampler2D uNoise2;
uniform sampler3D uNoise3;
uniform vec2 uWind;
uniform float uSeaBase;
uniform float uSeaTop;
uniform float uSlabTop;
${ll}
varying vec2 vUv;

float combine(vec4 n) {
  return dot(n, vec4(0.5, 0.25, 0.125, 0.0625));
}

// A handful of broad cumulus towers, drifting slowly with the wind.  The
// domes are rounded so the towers read as cauliflower, not cones.
float towerDome(vec2 p, vec2 c, float r) {
  vec2 d = p - c;
  float t = length(d) / sqrt(r);
  return 1.0 - smoothstep(0.45, 1.0, t);
}

float towerField(vec2 xz) {
  vec2 p = xz + uWind * uTime * 0.002;
  float h = 0.0;
  h = max(h, towerDome(p, vec2(-120.0,   80.0),  900.0));
  h = max(h, towerDome(p, vec2( 150.0,  -70.0), 1200.0));
  h = max(h, towerDome(p, vec2( -70.0, -170.0),  800.0));
  h = max(h, towerDome(p, vec2( 210.0,  130.0), 1400.0));
  h = max(h, towerDome(p, vec2(-230.0,  -30.0), 1000.0));
  h = max(h, towerDome(p, vec2(  60.0,  230.0), 1100.0));
  h = max(h, towerDome(p, vec2( 300.0, -180.0),  900.0));
  h = max(h, towerDome(p, vec2(  40.0,  -40.0),  700.0));
  h = max(h, towerDome(p, vec2( -80.0, -120.0),  900.0));
  h = max(h, towerDome(p, vec2( 160.0,   60.0),  850.0));
  h = max(h, towerDome(p, vec2(  60.0,   60.0),  360.0));
  h = max(h, towerDome(p, vec2( 100.0,   20.0),  420.0));
  h = max(h, towerDome(p, vec2(  30.0,  100.0),  380.0));
  return h;
}

// The top of the cloud sea: two scales of rounded Worley domes (a sphere cap
// per cell, so the billows have round cauliflower tops and valleys between
// them), a broad swell and towers that rise above the local billows.
float cloudTop(vec2 xz) {
  vec2 w = uWind * uTime;
  float a = combine(texture2D(uNoise2, xz * 0.0020 + w * 0.0020));
  float b = combine(texture2D(uNoise2, xz * 0.0055 + w * 0.0055 + 0.37));
  float d1 = texture(uNoise3, vec3(xz * 0.0035 + w * 0.0010, 0.37)).a;
  float d2 = texture(uNoise3, vec3(xz * 0.0080 + w * 0.0024, 0.71)).a;
  float dome1 = smoothstep(0.45, 0.90, d1);
  float dome2 = smoothstep(0.40, 0.90, d2);
  float c = texture2D(uNoise2, xz * 0.008 + w * 0.008 + 0.37).a;
  float tower = towerField(xz) * (0.80 + 0.40 * dome2);
  return uSeaTop + 8.0 * a + 4.0 * b + 34.0 * dome1 + 18.0 * dome2 + 5.0 * c + 14.0 * tower;
}

// The body is a true 3D density with gaps; a thin wisp layer keeps the gaps
// from reading as holes.  Detail falls away with distance (mip levels and a
// distance LOD), so nothing is finer than a couple of pixels.
float cloudDensity(vec3 p, float dist) {
  float top = cloudTop(p.xz);
  float d = top - p.y;
  if (d <= 0.0) return 0.0;
  float vert = smoothstep(0.0, 1.2, d) * (1.0 - smoothstep(10.0, 28.0, d));
  float lod = clamp(log2(max(dist, 1.0) / 90.0) * 0.8, 0.0, 2.5);
  vec3 wind = vec3(uWind.x, 0.0, uWind.y) * uTime * 0.003;
  vec4 n = textureLod(uNoise3, p * 0.0035 + wind, lod * 0.5);
  float e = dot(n.rgb, vec3(0.5, 0.25, 0.125)) * 0.8 + n.a * 0.2;
  float f = combine(textureLod(uNoise2, p.xz * 0.008 + wind.xz * 2.0 + 0.21, lod * 0.5));
  float body = smoothstep(0.38, 0.58, e) * (0.50 + 0.50 * smoothstep(0.40, 0.60, f));
  // The billows are dense heads; the valleys between them are thin, so the
  // sky shows through the gaps.
  float hMask = smoothstep(8.0, 34.0, top - uSeaTop);
  // Soft wind-stretched wisps over the gaps.
  float wispN = textureLod(uNoise2, vec2(p.x * 0.0015, p.z * 0.012) + wind.xz * 2.0, lod * 0.5).r;
  float wisp = 0.08 * smoothstep(0.45, 0.65, wispN);
  return vert * max(body * hMask, wisp);
}

float linearize(float d) {
  float z = d * 2.0 - 1.0;
  return (2.0 * uNear * uFar) / (uFar + uNear - z * (uFar - uNear));
}

// Six steps towards the sun for self-shadowing, long enough to see the
// shadow of the neighbouring billows.
float sunTransmittance(vec3 p) {
  float trans = 1.0;
  for (int k = 1; k <= 6; k++) {
    float f = float(k);
    vec3 sp = p + uSunDir * (f * 15.0);
    float d = cloudDensity(sp, length(sp - uCamPos));
    trans *= 1.0 - clamp(d * 6.0 * uExtinction * 0.75, 0.0, 0.85);
  }
  return trans;
}

vec3 shadeCloud(vec3 p, float d, float top, vec3 rd, float t) {
  // Normal from the height field at two scales: the broad billows and the
  // small cauliflower detail.  Forward differences, exaggerated a little.
  float e = 4.0;
  float E = 18.0;
  float hx = (cloudTop(p.xz + vec2(e, 0.0)) - top) * 0.6
           + (cloudTop(p.xz + vec2(E, 0.0)) - top) * 0.4;
  float hz = (cloudTop(p.xz + vec2(0.0, e)) - top) * 0.6
           + (cloudTop(p.xz + vec2(0.0, E)) - top) * 0.4;
  vec3 N = normalize(vec3(-hx * 5.0, e, -hz * 5.0));

  float ndl = dot(N, uSunDir);
  float ndlPos = max(ndl, 0.0);
  float shadow = sunTransmittance(p);

  // Soft wrapped sun light: the round heads model, nothing burns out flat.
  float wrap = smoothstep(-0.25, 0.95, ndl);
  float sunAmt = wrap * mix(0.35, 1.0, shadow);
  float hNorm = clamp((top - uSeaTop) / 70.0, 0.0, 1.0);
  // Lit side warm white, shadow side pale blue grey; hollows cooler, tops brighter.
  vec3 lit = mix(vec3(1.0), uSunColor, 0.30) * 0.98;
  vec3 shade = mix(uShadowColor, vec3(0.50, 0.56, 0.68), 0.70) * mix(0.86, 1.06, hNorm);
  vec3 col = mix(shade, lit, sunAmt);
  col += uSkyColor * max(N.y, 0.0) * 0.04;
  col *= mix(0.90, 1.04, hNorm);

  // Light through the edges: forward scattering towards the sun.
  float mu = dot(rd, uSunDir);
  float rim = pow(1.0 - abs(dot(N, rd)), 2.0);
  col += uSunColor * (1.0 - shadow) * rim * pow(max(mu, 0.0), 2.0) * 0.25;
  col += uSunColor * exp(-d * 4.0) * pow(max(mu, 0.0), 3.0) * 0.15;
  // A little multiple scattering in the shadows.
  col += uSunColor * (1.0 - shadow) * 0.04;

  // Melt into the sky: exactly the sky colour in this direction.
  float haze = smoothstep(380.0, 1500.0, t);
  col = mix(col, skyColor(rd), haze);
  return col;
}

void main() {
  vec4 clip = vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
  vec4 view = uInvProj * clip;
  view /= view.w;
  vec3 rd = normalize((uCamWorld * vec4(view.xyz, 0.0)).xyz);
  vec3 ro = uCamPos;

  float sceneT = linearize(texture2D(uDepth, vUv).r);

  // Intersect the conservative slab that contains the cloud sea and its towers.
  float tNear, tFar;
  if (abs(rd.y) < 1e-4) {
    if (ro.y < uSeaBase || ro.y > uSlabTop) discard;
    tNear = 0.0;
    tFar = min(sceneT, uFar);
  } else {
    float t0 = (uSeaBase - ro.y) / rd.y;
    float t1 = (uSlabTop - ro.y) / rd.y;
    if (t0 > t1) { float tmp = t0; t0 = t1; t1 = tmp; }
    tNear = max(t0, 0.0);
    tFar = min(min(t1, sceneT), uFar);
  }
  tFar = min(tFar, tNear + 3000.0);
  if (tFar <= tNear) discard;

  float dt = (tFar - tNear) / uSteps;
  float jitter = texture2D(uBlue, gl_FragCoord.xy / 128.0 + vec2(fract(uTime * 0.37), fract(uTime * 0.61))).r;
  // The start of the ray moves by at most half a step; the bisection below
  // makes the first hit independent of it.
  float t = tNear + dt * jitter * 0.5;
  float tPrev = tNear;

  float trans = 1.0;
  vec3 sum = vec3(0.0);
  float firstT = -1.0;
  vec3 firstCol = vec3(0.0);
  for (int i = 0; i < 40; i++) {
    if (float(i) >= uSteps || t > tFar) break;
    vec3 p = ro + rd * t;
    float d = cloudDensity(p, length(p - ro));
    if (d > 0.002) {
      if (firstT < 0.0) {
        // Refine the first hit between the last empty sample and this one:
        // five bisection steps, so the surface does not depend on the jitter.
        float a = tPrev, b = t;
        for (int k = 0; k < 5; k++) {
          float m = (a + b) * 0.5;
          float dm = cloudDensity(ro + rd * m, m);
          if (dm > 0.002) b = m; else a = m;
        }
        float th = (a + b) * 0.5;
        vec3 ph = ro + rd * th;
        float dh = cloudDensity(ph, th);
        firstT = th;
        firstCol = shadeCloud(ph, dh, cloudTop(ph.xz), rd, th);
        float alpha = 1.0 - exp(-dh * dt * uExtinction);
        sum += trans * alpha * firstCol;
        trans *= 1.0 - alpha;
        tPrev = th;
        t = th + dt * 0.5;
        continue;
      }
      float alpha = 1.0 - exp(-d * dt * uExtinction);
      sum += trans * alpha * firstCol * 0.82;
      trans *= 1.0 - alpha;
      if (trans < 0.02) break;
    }
    tPrev = t;
    t += dt;
  }

  if (trans > 0.999) discard;
  float fade = 1.0 - smoothstep(500.0, 1400.0, firstT < 0.0 ? tFar : firstT);
  gl_FragDepth = clamp((firstT < 0.0 ? tFar : firstT) / uFar, 0.0, 1.0);
  gl_FragColor = vec4(sum * fade, (1.0 - trans) * fade);
}
`;function zm(o=128){const e=o*o,t=new Uint8Array(e*4),n=new Uint32Array(e);for(let i=0;i<e;i++)n[i]=i;let a=2654435769;const s=()=>(a=Math.imul(a,1664525)+1013904223>>>0,a/4294967296);for(let i=e-1;i>0;i--){const c=Math.floor(s()*(i+1)),l=n[i];n[i]=n[c],n[c]=l}for(let i=0;i<e;i++){const c=Math.round(n[i]/(e-1)*255);t[i*4]=c,t[i*4+1]=c,t[i*4+2]=c,t[i*4+3]=255}const r=new sa(t,o,o,Ze);return r.wrapS=r.wrapT=uo,r.minFilter=oa,r.magFilter=oa,r.needsUpdate=!0,r}const r0=new Float32Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]),Cm=`
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Tm=`
precision highp float;
precision highp int;
uniform float uZ;
uniform uint uSeed;
in vec2 vUv;
out vec4 fragColor;

float hash3u(int x, int y, int z, uint s) {
  uint h = uint(x) * 374761393u ^ uint(y) * 668265263u ^ uint(z) * 2147483647u ^ s * 1442695041u;
  h = (h ^ (h >> 13u)) * 1274126177u;
  return float(h ^ (h >> 16u)) * (1.0 / 4294967296.0);
}

int wrapI(int n, int p) {
  int r = n % p;
  return r < 0 ? r + p : r;
}

vec3 grad3(int g) {
  if (g == 0) return vec3( 1.0,  1.0,  0.0);
  if (g == 1) return vec3(-1.0,  1.0,  0.0);
  if (g == 2) return vec3( 1.0, -1.0,  0.0);
  if (g == 3) return vec3(-1.0, -1.0,  0.0);
  if (g == 4) return vec3( 1.0,  0.0,  1.0);
  if (g == 5) return vec3(-1.0,  0.0,  1.0);
  if (g == 6) return vec3( 1.0,  0.0, -1.0);
  if (g == 7) return vec3(-1.0,  0.0, -1.0);
  if (g == 8) return vec3( 0.0,  1.0,  1.0);
  if (g == 9) return vec3( 0.0, -1.0,  1.0);
  if (g == 10) return vec3( 0.0,  1.0, -1.0);
  return vec3( 0.0, -1.0, -1.0);
}

float perlin3(vec3 p, int period, uint s) {
  vec3 fl = floor(p);
  ivec3 pi = ivec3(fl);
  vec3 f = p - fl;
  vec3 u = f * f * (3.0 - 2.0 * f);
  float c[8];
  int idx = 0;
  for (int dz = 0; dz <= 1; dz++) {
    int cz = wrapI(pi.z + dz, period);
    for (int dy = 0; dy <= 1; dy++) {
      int cy = wrapI(pi.y + dy, period);
      for (int dx = 0; dx <= 1; dx++) {
        int cx = wrapI(pi.x + dx, period);
        int g = int(floor(hash3u(cx, cy, cz, s) * 12.0));
        c[idx++] = dot(grad3(g), f - vec3(float(dx), float(dy), float(dz)));
      }
    }
  }
  float x00 = mix(c[0], c[1], u.x);
  float x10 = mix(c[2], c[3], u.x);
  float x01 = mix(c[4], c[5], u.x);
  float x11 = mix(c[6], c[7], u.x);
  return mix(mix(x00, x10, u.y), mix(x01, x11, u.y), u.z);
}

float worley3(vec3 p, int period, uint s) {
  ivec3 pi = ivec3(floor(p));
  float d1 = 1e9;
  for (int dz = -1; dz <= 1; dz++) {
    int cz = pi.z + dz;
    int wz = wrapI(cz, period);
    for (int dy = -1; dy <= 1; dy++) {
      int cy = pi.y + dy;
      int wy = wrapI(cy, period);
      for (int dx = -1; dx <= 1; dx++) {
        int cx = pi.x + dx;
        int wx = wrapI(cx, period);
        vec3 fp = vec3(
          float(cx) + hash3u(wx, wy, wz, s),
          float(cy) + hash3u(wx + 17, wy + 31, wz + 7, s + 1u),
          float(cz) + hash3u(wx + 41, wy + 13, wz + 53, s + 2u)
        );
        vec3 dd = fp - p;
        d1 = min(d1, dot(dd, dd));
      }
    }
  }
  return sqrt(d1);
}

void main() {
  vec3 p = vec3((floor(gl_FragCoord.xy)) / 64.0, uZ);
  float n1 = perlin3(p * 4.0, 4, uSeed) * 0.5 + 0.5;
  float n2 = perlin3(p * 8.0, 8, uSeed + 7u) * 0.5 + 0.5;
  float n3 = perlin3(p * 16.0, 16, uSeed + 13u) * 0.5 + 0.5;
  float w1 = 1.0 - min(1.0, worley3(p * 4.0, 4, uSeed + 21u));
  float w2 = 1.0 - min(1.0, worley3(p * 8.0, 8, uSeed + 29u));
  float w = w1 * 0.6 + w2 * 0.4;
  fragColor = clamp(vec4(n1, n2, n3, w), 0.0, 1.0);
}
`;function Pm(o,e,t){if(!o.capabilities.isWebGL2||e!==64)return null;const n=new yu(e,e,e,{format:Ze,type:po,minFilter:Pn,magFilter:ie,depthBuffer:!1,stencilBuffer:!1});n.texture.wrapS=n.texture.wrapT=n.texture.wrapR=uo,n.texture.generateMipmaps=!1;const a=new Nt;a.setAttribute("position",new nt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),a.setAttribute("uv",new nt(new Float32Array([0,0,2,0,0,2]),2));const s=new it({glslVersion:kc,uniforms:{uZ:{value:0},uSeed:{value:t>>>0}},vertexShader:Cm,fragmentShader:Tm,depthTest:!1,depthWrite:!1}),r=new $(a,s);r.frustumCulled=!1;const i=new an;i.add(r);const c=new k0(-1,1,1,-1,0,1),l=o.getRenderTarget(),u=o.autoClear;o.autoClear=!1;for(let d=0;d<e;d++)s.uniforms.uZ.value=d/e,d===e-1&&(n.texture.generateMipmaps=!0),o.setRenderTarget(n,d),o.render(i,c);return o.setRenderTarget(l),o.autoClear=u,a.dispose(),s.dispose(),{texture:n.texture,dispose(){n.dispose()}}}function Am(o,e){const t=new Uint8Array(o*o*o*4),n=1/4294967296;function a(c,l,u,d){let h=Math.imul(c,374761393)^Math.imul(l,668265263)^Math.imul(u,2147483647)^Math.imul(d,1442695041);return h=Math.imul(h^h>>>13,1274126177),((h^h>>>16)>>>0)*n}function s(c,l,u,d,h,p,f){const m=Math.floor(c),v=Math.floor(l),g=Math.floor(u),x=c-m,S=l-v,z=u-g,M=x*x*(3-2*x),y=S*S*(3-2*S),P=z*z*(3-2*z),C=(gt,J)=>(gt%J+J)%J,A=(gt,J,pt)=>{const Mt=C(m+gt,d),H=C(v+J,h),_=C(g+pt,p),q=(a(Mt,H,_,f)*12|0)*3;return r0[q]*(x-gt)+r0[q+1]*(S-J)+r0[q+2]*(z-pt)},L=A(0,0,0),F=A(1,0,0),R=A(0,1,0),k=A(1,1,0),W=A(0,0,1),O=A(1,0,1),ct=A(0,1,1),j=A(1,1,1),rt=L+(F-L)*M,mt=R+(k-R)*M,Pt=W+(O-W)*M,yt=ct+(j-ct)*M,zt=rt+(mt-rt)*y,ut=Pt+(yt-Pt)*y;return zt+(ut-zt)*P}function r(c,l,u,d,h,p,f){const m=Math.floor(c),v=Math.floor(l),g=Math.floor(u);let x=1e9;for(let S=-1;S<=1;S++)for(let z=-1;z<=1;z++)for(let M=-1;M<=1;M++){const y=m+M,P=v+z,C=g+S,A=(y%d+d)%d,L=(P%h+h)%h,F=(C%p+p)%p,R=y+a(A,L,F,f),k=P+a(A+17,L+31,F+7,f+1),W=C+a(A+41,L+13,F+53,f+2),O=R-c,ct=k-l,j=W-u,rt=O*O+ct*ct+j*j;rt<x&&(x=rt)}return Math.sqrt(x)}for(let c=0;c<o;c++){const l=c/o;for(let u=0;u<o;u++){const d=u/o;for(let h=0;h<o;h++){const p=h/o,f=s(p*4,d*4,l*4,4,4,4,e)*.5+.5,m=s(p*8,d*8,l*8,8,8,8,e+7)*.5+.5,v=s(p*16,d*16,l*16,16,16,16,e+13)*.5+.5,g=1-Math.min(1,r(p*4,d*4,l*4,4,4,4,e+21)),x=1-Math.min(1,r(p*8,d*8,l*8,8,8,8,e+29)),S=g*.6+x*.4,z=((c*o+u)*o+h)*4;t[z]=Math.max(0,Math.min(255,Math.round(f*255))),t[z+1]=Math.max(0,Math.min(255,Math.round(m*255))),t[z+2]=Math.max(0,Math.min(255,Math.round(v*255))),t[z+3]=Math.max(0,Math.min(255,Math.round(S*255)))}}}const i=new Dc(t,o,o,o);return i.format=Ze,i.type=po,i.minFilter=Pn,i.magFilter=ie,i.generateMipmaps=!0,i.wrapS=i.wrapT=i.wrapR=uo,i.unpackAlignment=1,i.needsUpdate=!0,i}function Nm(o,e){const t=new Za(o,e,{type:Do,format:Ze,minFilter:ie,magFilter:ie,depthBuffer:!0,stencilBuffer:!1});t.texture.generateMipmaps=!1;const n=new Gc(o,e,Vc);return n.format=Uc,n.minFilter=oa,n.magFilter=oa,t.depthTexture=n,t}function Tc(o,e){const t=new Za(o,e,{type:Do,format:Ze,minFilter:ie,magFilter:ie,depthBuffer:!1,stencilBuffer:!1});return t.texture.generateMipmaps=!1,t}function Lm(o=11,e){const t=new Ct;t.name="world-clouds";const n=ua(),a=e?Pm(e,64,o):null,s=a?null:Am(64,o),r=a?a.texture:s,i=zm(128),c={...ul(),uInvProj:{value:new se},uCamWorld:{value:new se},uCamPos:{value:new w},uSunColor:{value:new I(16773848)},uShadowColor:{value:new I(13025490)},uSkyColor:{value:new I(10466520)},uBounceColor:{value:new I(16763024)},uTime:{value:0},uSteps:{value:32},uExtinction:{value:.22},uDepth:{value:null},uBlue:{value:i},uNear:{value:.4},uFar:{value:4e3},uNoise2:{value:n},uNoise3:{value:r},uWind:{value:new ve(1,.42)},uSeaBase:{value:-85},uSeaTop:{value:-60},uSlabTop:{value:52}},l=new it({uniforms:c,vertexShader:Cc,fragmentShader:Sm,depthTest:!0,depthFunc:xu,depthWrite:!0,transparent:!1}),u=new Nt;u.setAttribute("position",new nt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),u.setAttribute("uv",new nt(new Float32Array([0,0,2,0,0,2]),2));const d=new $(u,l);d.frustumCulled=!1;const h=new an;h.add(d);const p=new k0(-1,1,1,-1,0,1),f=new it({uniforms:{tDiffuse:{value:null},tDepth:{value:null},uDir:{value:new ve},uDepthK:{value:.06},uFar:{value:4e3}},vertexShader:Cc,fragmentShader:bm,depthTest:!1,depthWrite:!1}),m=new $(u,f);m.frustumCulled=!1;const v=new an;v.add(m);let g=null,x=null,S=null;const z=new I(16773848),M=new I(16767160),y=new I(12367552),P=new I(13484748),C=new I(10466520),A=new I(11575480),L=new I(16763024),F=new I(16761008),R={render(k,W,O,ct){const j=ct===2?2:ct===1?3:4,rt=Math.max(2,Math.floor(W.width/j)),mt=Math.max(2,Math.floor(W.height/j));(!g||g.width!==rt||g.height!==mt)&&(g?.dispose(),x?.dispose(),S?.dispose(),g=Nm(rt,mt),x=Tc(rt,mt),S=Tc(rt,mt)),c.uSteps.value=ct===2?32:ct===1?24:16,c.uDepth.value=W.depthTexture,c.uNear.value=O.near,c.uFar.value=O.far,c.uInvProj.value.copy(O.projectionMatrixInverse),c.uCamWorld.value.copy(O.matrixWorld),c.uCamPos.value.copy(O.position);const Pt=k.getRenderTarget(),yt=k.getClearColor(new I),zt=k.getClearAlpha();return k.setClearColor(0,0),k.setRenderTarget(g),k.clear(!0,!0,!1),k.render(h,p),f.uniforms.uFar.value=O.far,f.uniforms.tDepth.value=g.depthTexture,f.uniforms.tDiffuse.value=g.texture,f.uniforms.uDir.value.set(1/rt,0),k.setRenderTarget(x),k.clear(!0,!1,!1),k.render(v,p),f.uniforms.tDiffuse.value=x.texture,f.uniforms.uDir.value.set(0,1/mt),k.setRenderTarget(S),k.clear(!0,!1,!1),k.render(v,p),k.setRenderTarget(Pt),k.setClearColor(yt,zt),S.texture},dispose(){g?.dispose(),x?.dispose(),S?.dispose(),u.dispose(),l.dispose(),f.dispose(),a?.dispose(),s?.dispose(),i.dispose()}};return Ba.clouds=R,{group:t,update(k,W){c.uTime.value=k,c.uMood.value=W,c.uSunColor.value.copy(z).lerp(M,W),c.uShadowColor.value.copy(y).lerp(P,W),c.uSkyColor.value.copy(C).lerp(A,W),c.uBounceColor.value.copy(L).lerp(F,W)},dispose(){R.dispose(),Ba.clouds===R&&(Ba.clouds=null)}}}const Rm=`
varying vec2 vUv;
varying vec3 vWorld;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,_m=`
uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uCool;
uniform vec3 uWarm;
uniform float uOpacity;
varying vec2 vUv;
varying vec3 vWorld;
${I0}
void main() {
  float s = fbm2(vec2(vUv.x * 6.0, vUv.y * 2.2 - uTime * 1.35));
  float s2 = fbm2(vec2(vUv.x * 15.0 + 3.0, vUv.y * 5.5 - uTime * 2.4));
  float strand = smoothstep(0.30, 0.74, s * 0.6 + s2 * 0.4);
  float breakup = smoothstep(0.12, 0.92, vUv.y);
  float a = (0.12 + 0.46 * strand) * (1.0 - breakup * 0.35);
  a *= smoothstep(0.0, 0.05, vUv.y) * (1.0 - smoothstep(0.90, 1.0, vUv.y));
  a *= smoothstep(0.0, 0.10, vUv.x) * smoothstep(1.0, 0.90, vUv.x);
  float drops = smoothstep(0.52, 0.74, fbm2(vec2(vUv.x * 32.0, vUv.y * 9.0 - uTime * 3.2)));
  a *= mix(1.0, drops, breakup * 0.65);
  vec2 radial = normalize(vWorld.xz + 0.0001);
  float sunSide = dot(radial, normalize(uSunDir.xz));
  vec3 col = mix(uCool, uWarm, 0.35 + 0.35 * sunSide);
  col += vec3(0.07, 0.07, 0.06) * strand;
  gl_FragColor = vec4(col, a * uOpacity);
}
`;function Gl(){return new it({uniforms:{uTime:{value:0},uSunDir:{value:Go.clone()},uCool:{value:new I(.55,.74,.95)},uWarm:{value:new I(.95,.94,.88)},uOpacity:{value:.34}},vertexShader:Rm,fragmentShader:_m,transparent:!0,depthWrite:!1,side:Lt})}function Ia(o,e,t,n=0,a=0){const r=[],i=[],c=[],l=-Math.sin(a),u=Math.cos(a);for(let h=0;h<=36;h++){const p=h/36,f=-e*Math.pow(p,1.1),m=t*Math.pow(p,1.35)+.12*Math.sin(p*7+n),v=o*(.8+.35*p),g=m,x=0;r.push(g-l*v*.5,f,x-u*v*.5),r.push(g+l*v*.5,f,x+u*v*.5),i.push(0,p*2,1,p*2)}for(let h=0;h<36;h++){const p=h*2;c.push(p,p+2,p+1,p+1,p+2,p+3)}const d=new Nt;return d.setAttribute("position",new Et(r,3)),d.setAttribute("uv",new Et(i,2)),d.setIndex(c),d.computeVertexNormals(),d}function Em(o,e,t){const n=Jo[o],a=(n.span[0]+n.span[1])*.5,s=Math.max(2.5,Co(a,n.y)-2.2),r=No((t-s)/Math.max(.5,n.radius-s),0,1),i=.55*(1-r*r)+.18*Math.sin(e*3+n.seed)*r,c=n.tilt*Math.cos(e-a)*r*2.2;return Mo(n.y+i+c)}const km=`
attribute vec3 aVel;
attribute float aSeed;
attribute float aSize;
attribute vec3 aColor;
attribute float aOpacity;
attribute float aGravity;
uniform float uTime;
uniform float uPixelRatio;
varying float vAlpha;
varying vec3 vColor;
void main() {
  float life = fract(uTime * 0.42 + aSeed);
  vec3 p = position + aVel * life * 2.4 + vec3(0.0, -aGravity, 0.0) * life * life;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = aSize * uPixelRatio * (320.0 / max(-mv.z, 0.1)) * (1.0 - life * 0.45);
  gl_Position = projectionMatrix * mv;
  vAlpha = (1.0 - life) * (1.0 - smoothstep(180.0, 500.0, -mv.z)) * aOpacity;
  vColor = aColor;
}
`,Dm=`
varying float vAlpha;
varying vec3 vColor;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.08, d) * vAlpha;
  if (a < 0.004) discard;
  gl_FragColor = vec4(vColor, a);
}
`;function Pc(o,e,t){const n=o.length,a=new Float32Array(n*3),s=new Float32Array(n*3),r=new Float32Array(n),i=new Float32Array(n),c=new Float32Array(n*3),l=new Float32Array(n),u=new Float32Array(n);o.forEach((f,m)=>{a[m*3]=f.pos.x,a[m*3+1]=f.pos.y,a[m*3+2]=f.pos.z,s[m*3]=f.vel.x,s[m*3+1]=f.vel.y,s[m*3+2]=f.vel.z,r[m]=f.seed,i[m]=f.size,c[m*3]=f.color.r,c[m*3+1]=f.color.g,c[m*3+2]=f.color.b,l[m]=f.opacity,u[m]=f.gravity});const d=new Nt;d.setAttribute("position",new nt(a,3)),d.setAttribute("aVel",new nt(s,3)),d.setAttribute("aSeed",new nt(r,1)),d.setAttribute("aSize",new nt(i,1)),d.setAttribute("aColor",new nt(c,3)),d.setAttribute("aOpacity",new nt(l,1)),d.setAttribute("aGravity",new nt(u,1));const h=new it({uniforms:{uTime:{value:0},uPixelRatio:{value:1}},vertexShader:km,fragmentShader:Dm,transparent:!0,depthWrite:!1,blending:e}),p=new be(d,h);return p.frustumCulled=!1,p.renderOrder=7,p}const Im=`
uniform float uOpacity;
uniform float uTime;
varying vec2 vUv;
void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p - vec2(0.0, -0.62));
  float arc = smoothstep(0.035, 0.0, abs(r - 0.78)) * smoothstep(-0.62, 0.05, p.y);
  float ang = atan(p.y + 0.62, p.x);
  vec3 rainbow = 0.5 + 0.5 * cos(6.2831853 * (ang * 0.55 + vec3(0.0, 0.33, 0.67)));
  float shimmer = 0.85 + 0.15 * sin(uTime * 0.7 + ang * 8.0);
  float a = arc * uOpacity * shimmer;
  if (a < 0.002) discard;
  gl_FragColor = vec4(rainbow * a, a);
}
`;function Ac(o=21){const e=new Ct;e.name="world-waterfalls";const t=Ie(o),n=ua(),a=Gl(),s=[],r=[],i=[],c=[],l=[],u=(_,G,q,D,tt,V,Z,st,vt,ft)=>{const T=ft?c:l;for(let K=0;K<G;K++){const ot=t()*Math.PI*2,b=Math.pow(t(),.6)*q;T.push({pos:new w(_.x+Math.cos(ot)*b,_.y+t()*.4,_.z+Math.sin(ot)*b),vel:new w(Math.cos(ot)*tt*(.3+t()*.7),D*(.4+t()*.8),Math.sin(ot)*tt*(.3+t()*.7)),seed:t(),size:V*(.5+t()*.9),color:st.clone(),opacity:vt,gravity:Z})}},d=il(n,Go),h=new Ue(he.lake.r,72);h.rotateX(-Math.PI/2);const p=new $(h,d);p.position.set(he.lake.x,he.lake.waterY,he.lake.z),p.renderOrder=4,e.add(p),s.push(h);const f=new oe({color:13626111,emissive:4881050,emissiveIntensity:.45,roughness:.12,metalness:.1,transparent:!0,opacity:.9}),m=new oe({color:16777215,vertexColors:!0,roughness:.92,metalness:0,envMapIntensity:.25}),v=[],g=[],x=[],S=[],z=new Os(1,0),M=(_,G,q,D)=>{const tt=new Ue(D,24);tt.rotateX(-Math.PI/2),tt.translate(_,G+.06,q),v.push(tt);for(let V=0;V<7;V++){const Z=V/7*Math.PI*2+t()*.4,st=D*(.85+t()*.35),vt=new se().compose(new w(_+Math.cos(Z)*st,G+.1,q+Math.sin(Z)*st),new Ft().setFromEuler(new _e(t(),t()*6,t())),new w(.35+t()*.4,.25+t()*.3,.35+t()*.4)),ft=z.clone();ft.applyMatrix4(vt);const T=ft.getAttribute("position").count,K=new Float32Array(T*3);for(let ot=0;ot<T;ot++)K[ot*3]=.42,K[ot*3+1]=.37,K[ot*3+2]=.3;ft.setAttribute("color",new nt(K,3)),g.push(ft)}},y=(_,G,q)=>{_.rotateY(q),_.translate(G.x,G.y,G.z),S.push(_)};for(const _ of Rl){const G=Math.cos(_.angle),q=Math.sin(_.angle),D=Mo(_.top),tt=G*_.lipRadius,V=q*_.lipRadius;if(_.kind==="lake")if(_.ledgeY!==void 0&&_.ledgeRadius!==void 0){const Z=Mo(_.ledgeY),st=D-Z,vt=_.ledgeRadius-_.lipRadius;for(const xt of[0,Math.PI/2]){const ht=Ia(_.width*.9,st,vt,_.seed,xt);y(ht,new w(tt,D,V),-_.angle)}const ft=Math.cos(_.angle)*_.ledgeRadius,T=Math.sin(_.angle)*_.ledgeRadius,K=Em(_.seed===1?2:0,_.angle,_.ledgeRadius),ot=new Ue(_.width*.95,28);ot.rotateX(-Math.PI/2),ot.translate(ft,K+.12,T),x.push(ot);for(let xt=0;xt<16;xt++){const ht=xt/16*Math.PI*2+t()*.2,et=_.width*1.05+t()*.25,Tt=new se().compose(new w(ft+Math.cos(ht)*et,K+.12,T+Math.sin(ht)*et),new Ft().setFromEuler(new _e(t(),t()*6,t())),new w(.3+t()*.25,.22+t()*.2,.3+t()*.25)),Q=z.clone();Q.applyMatrix4(Tt);const St=Q.getAttribute("position").count,At=new Float32Array(St*3);for(let _t=0;_t<St;_t++)At[_t*3]=.42,At[_t*3+1]=.37,At[_t*3+2]=.3;Q.setAttribute("color",new nt(At,3)),g.push(Q)}u(new w(ft,K+.3,T),60,1,1.8,1,.05,4,new I(.95,.97,1),.4,!0),u(new w(ft,K+.2,T),14,1.4,1,.8,1.6,.4,new I(.85,.9,1),.1,!1);const b=11,N=Math.cos(_.angle)*b,E=Math.sin(_.angle)*b,U=new le(_.width*.55,b-_.ledgeRadius+.4,1,4);U.rotateX(-Math.PI/2),U.rotateY(_.angle-Math.PI/2),U.translate((ft+N)*.5,K+.1,(T+E)*.5),x.push(U);const X=Z-_.bottom,lt=2.5;for(const xt of[0,Math.PI/2]){const ht=Ia(_.width*.8,X,lt,_.seed+3,xt);y(ht,new w(N,Z+.1,E),-_.angle)}const wt=new w(_.impact?.[0]??N,_.bottom,_.impact?.[1]??E);i.push(wt),u(wt,80,1.6,2.4,1.6,.05,6,new I(.96,.98,1),.45,!0),u(wt,14,2.4,1.4,1.2,1,.3,new I(.86,.9,1),.07,!1)}else{const Z=D-_.bottom;for(const st of[0,Math.PI/2]){const vt=Ia(_.width,Z,_.drift,_.seed,st);y(vt,new w(tt,D,V),-_.angle)}}else{_.top<5&&M(tt,D,V,_.width*.7);const Z=D-_.bottom;for(const ft of[0,Math.PI/2]){const T=Ia(_.width,Z,_.drift,_.seed,ft);y(T,new w(tt,D,V),-_.angle)}const st=G*(_.lipRadius+_.drift),vt=q*(_.lipRadius+_.drift);u(new w(st,_.bottom+2,vt),50,2,2,1.6,4.5,.2,new I(.86,.9,1),.16,!1)}}const P=Ws(v);if(v.forEach(_=>_.dispose()),P){const _=new $(P,f);_.renderOrder=5,e.add(_),s.push(P)}const C=Ws(g);if(g.forEach(_=>_.dispose()),z.dispose(),C){const _=new $(C,m);_.castShadow=!0,e.add(_),s.push(C)}const A=Ws(x);if(x.forEach(_=>_.dispose()),A){const _=new $(A,d);_.renderOrder=4,e.add(_),s.push(A)}const L=Ws(S);if(S.forEach(_=>_.dispose()),L){const _=new $(L,a);_.renderOrder=6,_.frustumCulled=!1,e.add(_),s.push(L)}const F=Pc(c,Dt),R=Pc(l,Vo);e.add(F,R),r.push(F.material,R.material),s.push(F.geometry,R.geometry);const k=d.uniforms.uImpacts.value;for(let _=0;_<Math.min(4,i.length);_++)k[_].copy(i[_]);d.uniforms.uImpactCount.value=Math.min(4,i.length);const W=new it({uniforms:{uOpacity:{value:0},uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:Im,transparent:!0,depthWrite:!1,blending:Dt,side:Lt}),O=new le(26,15),ct=new $(O,W);ct.position.set(he.lake.x,he.lake.waterY+7,he.lake.z),ct.renderOrder=8,e.add(ct),s.push(O);const j=new I(.62,.78,.95),rt=new I(1,.95,.84),mt=new I(.55,.62,.85),Pt=new I(1,.72,.52),yt=new I(3,2.7,2.2),zt=new I(2.4,1.35,.85),ut=new I(16767392),gt=new I(16756848),J=new I(4881080),pt=new I(3820154),Mt=new w,H=Go.clone().negate();return{group:e,update(_,G,q){a.uniforms.uTime.value=_,a.uniforms.uCool.value.copy(j).lerp(mt,G),a.uniforms.uWarm.value.copy(rt).lerp(Pt,G);for(const tt of r)tt.uniforms.uTime.value=_;d.uniforms.uTime.value=_,d.uniforms.uSunColor.value.copy(yt).lerp(zt,G),d.uniforms.uHorizon.value.copy(ut).lerp(gt,G),d.uniforms.uZenith.value.copy(J).lerp(pt,G),W.uniforms.uTime.value=_,ct.quaternion.copy(q.quaternion),Mt.copy(q.position).sub(ct.position).normalize();const D=Math.pow(Math.max(Mt.dot(H),0),2);W.uniforms.uOpacity.value=.26*D},dispose(){for(const _ of s)_.dispose();a.dispose(),f.dispose(),m.dispose(),d.dispose(),W.dispose();for(const _ of r)_.dispose()}}}function Ws(o){if(!o.length)return null;const e=o.map(s=>{const r=s.index?s.toNonIndexed():s;return r!==s&&s.dispose(),r}),t=Object.keys(e[0].attributes).sort();if(!e.every(s=>{const r=Object.keys(s.attributes).sort();return r.length===t.length&&r.every((i,c)=>i===t[c])}))for(const s of e){for(const r of Object.keys(s.attributes))t.includes(r)||s.deleteAttribute(r);for(const r of t)if(!s.getAttribute(r)){const i=s.getAttribute("position").count,c=r==="uv"?2:3;s.setAttribute(r,new nt(new Float32Array(i*c),c))}}const a=we(e,!1);return e.forEach(s=>s.dispose()),a}function Nc(o){const e=Ie(o);return{depth:1.2+e()*1.6,taper:.6+e()*.8,ridges:3+Math.floor(e()*4),dome:.02+e()*.04,leanX:(e()-.5)*.5,leanZ:(e()-.5)*.5,seed:o,ledgeCount:3+Math.floor(e()*4),ledgeAmp:.02+e()*.03,bottomR:.08+e()*.16,rimWob:.05+e()*.04,breakAngle:e()*Math.PI*2,rootCount:7+Math.floor(e()*5)}}function ko(o,e,t){const n=Math.hypot(o,e),a=Math.atan2(e,o),s=t.dome*(1-n*n),r=.14*(Ht(o*1.6+t.seed,e*1.6,.5,3)-.5),i=.07*Ot(.72,1,n)*(.5+.5*Math.sin(a*5+t.seed)),c=.05*Math.sin(a*9+t.seed*2)*Ot(.6,1,n);return s+r*(1-Ot(.7,1,n))+i+c}function Fm(o){const a=d=>1+o.rimWob*Math.sin(d*5+o.seed)+o.rimWob*.6*Math.sin(d*9+o.seed*2)+o.rimWob*.4*Math.sin(d*13+o.seed*3),s=(d,h,p)=>Ht(Math.cos(d)*p+o.seed,h*1.7+.3,Math.sin(d)*p,3)-.5,r=(d,h)=>{const p=s(d,h,.7),f=s(d,h,2.2),m=s(d,h,6);return Math.sign(p)*Math.pow(Math.abs(p)*2,.6)*.055+f*.035+m*.015},i=(d,h)=>{let p=0;for(let f=0;f<o.ledgeCount;f++){const m=.14+f*(.66/o.ledgeCount)+.05*Math.sin(d*(2+f)+o.seed*(f+1)),v=.01+.008*(.5+.5*Math.sin(d*7+f*2.3)),g=Ot(.3,.8,.5+.5*Math.sin(d*3+f*2.1+o.seed)*.7+.5*Math.sin(d*5-f*1.3)*.3),x=o.ledgeAmp*g;p+=x*Ot(m,m+v,h)}return p},c=(d,h)=>-.1*Math.pow(Math.max(0,Math.cos(d*7+o.breakAngle)),10)*Ot(.08,.5,h)*(1-Ot(.85,1,h)),l=d=>.08+.055*Math.sin(d*3+o.seed)+.035*Math.sin(d*7+o.seed*2)+.02*Math.sin(d*11+o.seed*3),u=d=>{const h=[],p=[],f=[],m=[],v=[];if(d){h.push(0,o.dome,0),p.push(0,0),f.push(.86,1,.8);for(let S=1;S<=18;S++){v.push(h.length/3);for(let z=0;z<=96;z++){const M=z/96*Math.PI*2,y=S/18,P=Math.sin(y*Math.PI*.5),C=r(M,y),A=S===18?1.012:1,L=P*a(M)*(1+C*.3)*A,F=Math.cos(M)*L,R=Math.sin(M)*L,k=ko(F,R,o)+C*.1-(S===18?.008:0);h.push(F,k,R),p.push(F*.1,R*.1);const W=.9+.1*(Ht(F*3+o.seed,.5,R*3,2)-.5);f.push(W*.86,W,W*.8)}}const x=6;for(let S=1;S<=x;S++){v.push(h.length/3);for(let z=0;z<=96;z++){const M=z/96*Math.PI*2,y=l(M)*S/x,P=r(M,.4+y*.6),C=(1-y*.02)*a(M)*(1+P)*1.004,A=-o.depth*y+P*.5;h.push(Math.cos(M)*C,A,Math.sin(M)*C),p.push(Math.cos(M)*C*.1,Math.sin(M)*C*.1);const L=.86+.14*(1-S/x);f.push(L*.86,L,L*.8)}}for(let S=0;S<96;S++)m.push(0,v[0]+S+1,v[0]+S);for(let S=0;S<23;S++){const z=v[S],M=v[S+1];for(let y=0;y<96;y++){const P=z+y,C=M+y;m.push(P,P+1,C,C,P+1,C+1)}}}else{v.push(h.length/3);for(let z=0;z<=96;z++){const M=z/96*Math.PI*2,y=l(M),P=.985*a(M);h.push(Math.cos(M)*P,-o.depth*y-.004,Math.sin(M)*P),p.push(Math.cos(M)*P*.1,Math.sin(M)*P*.1),f.push(.72,.72,.72)}for(let z=1;z<=48;z++){v.push(h.length/3);for(let M=0;M<=96;M++){const y=M/96*Math.PI*2,P=l(y),C=P+(1-P)*z/48,A=(C-P)/(1-P),L=.985-Math.pow(A,o.taper)*(.985-o.bottomR),F=r(y,.4+C*.6),R=L*(1+F)+i(y,C)+c(y,C)+.02*(Ht(Math.cos(y)*8+o.seed,C*4,Math.sin(y)*8,2)-.5)+.006,k=.07*Math.sin(y*9+o.seed)*Ot(.86,1,C)+.08*Math.max(0,Math.sin(y*3+o.seed*2))*Ot(.9,1,C),W=-o.depth*C+F*.5+k;h.push(Math.cos(y)*R+o.leanX*C*C,W,Math.sin(y)*R+o.leanZ*C*C),p.push(Math.cos(y)*R*.1,Math.sin(y)*R*.1);const O=.7+.3*(1-C);f.push(O,O,O)}}const x=h.length/3;h.push(0,-o.depth*(.94+.04*Math.sin(o.seed)),0),p.push(0,0),f.push(.6,.6,.6);for(let z=0;z<48;z++){const M=v[z],y=v[z+1];for(let P=0;P<96;P++){const C=M+P,A=y+P;m.push(C,C+1,A,A,C+1,A+1)}}const S=v[48];for(let z=0;z<96;z++)m.push(S+z,S+z+1,x)}const g=new Nt;return g.setAttribute("position",new Et(h,3)),g.setAttribute("uv",new Et(p,2)),g.setAttribute("color",new Et(f,3)),g.setIndex(m),g.computeVertexNormals(),g};return{grass:u(!0),rock:u(!1)}}function Kn(o,e){const t=o.getAttribute("position").count,n=new Float32Array(t*3);for(let a=0;a<t;a++)n[a*3]=e.r,n[a*3+1]=e.g,n[a*3+2]=e.b;return o.setAttribute("color",new nt(n,3)),o}function Jn(o){const e=o.index?o.toNonIndexed():o;return e!==o&&o.dispose(),e.deleteAttribute("uv"),e}function Wm(o){const e=Ie(o.seed*7+5),t=[];for(let n=0;n<o.rootCount;n++){const a=e()*Math.PI*2,s=.3+e()*.62,r=.3+e()*.55,i=new pe(.028+e()*.032,r,5,2);i.rotateX(Math.PI+(e()-.5)*.5),i.rotateZ((e()-.5)*.5),i.translate(Math.cos(a)*s,-o.depth*(.28+e()*.48),Math.sin(a)*s),Kn(i,new I(.3,.24,.18)),t.push(Jn(i))}for(let n=0;n<5;n++){const a=e()*Math.PI*2,s=.25+e()*.7,r=new no(.05+e()*.07,1),i=r.getAttribute("position");for(let c=0;c<i.count;c++){const l=i.getX(c),u=i.getY(c),d=i.getZ(c),h=Ht(l*4+n,u*4,d*4,2)-.5;i.setXYZ(c,l*(1+h*.5),u*(1+h*.5),d*(1+h*.5))}r.computeVertexNormals(),r.translate(Math.cos(a)*s,-o.depth*(1.02+e()*.4),Math.sin(a)*s),Kn(r,new I(.55,.48,.38)),t.push(Jn(r))}return t}function Gm(){const o=[],e=[],t=new I(.42,.26,.15),n=new I(.55,.52,.46),a=new I(.1,.14,.14),s=new I(.72,.56,.24),r=(m,v,g=!1)=>{Kn(m,v),(g?e:o).push(Jn(m))},i=new Gt(.36,.035,.28);i.translate(0,.018,0),r(i,n);for(const[m,v]of[[-.14,-.1],[.14,-.1],[-.14,.1],[.14,.1]]){const g=new Kt(.012,.014,.17,6);g.translate(m,.12,v),r(g,t)}const c=new Gt(.34,.018,.24);c.translate(0,.205,0),r(c,t);const l=new pe(.26,.1,4);l.rotateY(Math.PI/4),l.scale(1.15,1,.9),l.translate(0,.265,0),r(l,a);const u=new Gt(.3,.014,.03);u.translate(0,.315,0),r(u,a);for(const[m,v]of[[-.17,-.12],[.17,-.12],[-.17,.12],[.17,.12]]){const g=new Gt(.05,.012,.012);g.rotateZ(m>0?.35:-.35),g.translate(m,.225,v),r(g,a)}const d=new pe(.018,.06,6);d.translate(0,.35,0),r(d,s);const h=new Gt(.035,.045,.035);h.translate(0,.17,.13),r(h,new I(1,.78,.42),!0);const p=we(o,!1),f=we(e,!1);return o.forEach(m=>m.dispose()),e.forEach(m=>m.dispose()),{solid:p,glow:f}}function Vm(){const o=[],e=new I(.42,.26,.15),t=new I(.32,.24,.16);for(const s of[-.3,.3])for(const r of[-.06,.06]){const i=new Kt(.012,.016,.14,6);i.translate(s,.07,r),Kn(i,e),o.push(Jn(i))}const n=14;for(let s=0;s<n;s++){const r=s/(n-1),i=me(-.28,.28,r),c=.075-.035*Math.sin(r*Math.PI),l=new Gt(.035,.008,.13);l.rotateZ((s%2?1:-1)*.02),l.translate(i,c,0),Kn(l,e),o.push(Jn(l))}for(const s of[-.06,.06]){const r=[];for(let l=0;l<=16;l++){const u=l/16,d=me(-.3,.3,u),h=.135-.05*Math.sin(u*Math.PI);r.push(new w(d,h,s))}const i=new Ya(r),c=new Wa(i,20,.006,4,!1);Kn(c,t),o.push(Jn(c))}const a=we(o,!1);return o.forEach(s=>s.dispose()),a}function Lc(o=33){const e=new Ct;e.name="world-islands";const t=Ie(o),n=ua(),a=nl(n,{bump:.7,key:"island"}),s=m0(n,{key:"island"});s.side=Lt;const r=Jc(),i=al(r,Go,{sway:.05,key:"island"}),c=rl(),l=sl("island"),u=new oe({color:16777215,vertexColors:!0,roughness:.8,metalness:.05,envMapIntensity:.3}),d=new oe({color:16769192,emissive:16756832,emissiveIntensity:1.6,roughness:.6}),h=Gl(),p=[],f=[],m=[],v=[],g=[],x=[],S=[],z=[],M=[],y=[],P=[],C=[],A=new ea,L=new I,F=(()=>{const K=document.createElement("canvas");K.width=K.height=64;const ot=K.getContext("2d"),b=ot.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);b.addColorStop(0,"rgba(255,255,255,0.9)"),b.addColorStop(1,"rgba(255,255,255,0)"),ot.fillStyle=b,ot.fillRect(0,0,64,64);const N=new Ka(K);return N.colorSpace=ae,N})(),R=Gm(),k=Vm(),W=[],O=[];for(const T of xc){const K=Nc(T.seed),ot=new se().compose(new w(T.x,T.y,T.z),new Ft().setFromEuler(new _e(0,T.rot,0)),new w(T.size,T.size,T.size)),b=Fm(K);b.grass.applyMatrix4(ot),b.rock.applyMatrix4(ot),p.push(b.grass),f.push(b.rock);for(const E of Wm(K))E.applyMatrix4(ot),m.push(E);if(T.temple){const E=T.y+ko(.05,.02,K)*T.size,U=new se().compose(new w(T.x+Math.cos(T.rot)*.05*T.size,E,T.z-Math.sin(T.rot)*.05*T.size),new Ft().setFromEuler(new _e(0,T.rot+.5,0)),new w(T.size*.4,T.size*.4,T.size*.4));W.push(U)}if(T.bridge){const E=T.y+ko(0,0,K)*T.size+.02*T.size,U=new se().compose(new w(T.x,E,T.z),new Ft().setFromEuler(new _e(0,T.rot+.9,0)),new w(T.size*.5,T.size*.5,T.size*.5));O.push(U)}if(T.fall){const E=Ia(.07,1.7,.1,T.seed,0);E.applyMatrix4(new se().compose(new w(T.x+Math.cos(T.rot)*.86*T.size,T.y+.02*T.size,T.z-Math.sin(T.rot)*.86*T.size),new Ft().setFromEuler(new _e(0,T.rot-.2,0)),new w(T.size,T.size,T.size))),P.push(E);const U=new Po({map:F,transparent:!0,depthWrite:!1,opacity:.35,color:15266047}),X=new Ao(U);X.position.set(T.x+Math.cos(T.rot)*.98*T.size,T.y-1.5*T.size,T.z-Math.sin(T.rot)*.98*T.size),X.scale.set(.5*T.size,.5*T.size,1),e.add(X),C.push(U)}const N=T.size;for(let E=0;E<T.trees;E++){const U=t()*Math.PI*2,X=Math.sqrt(t())*.66,lt=Math.cos(U)*X,wt=Math.sin(U)*X,xt=ko(lt,wt,K),ht=T.x+(Math.cos(T.rot)*lt+Math.sin(T.rot)*wt)*N,et=T.z+(-Math.sin(T.rot)*lt+Math.cos(T.rot)*wt)*N,Tt=T.y+xt*N,Q=t()>.72?"blossom":t()>.45?"pine":"broad",St=(1.8+t()*1.4)*(N/10),At=St*(Q==="pine"?.26:.3),_t=t()*Math.PI*2,Bt=Math.cos(_t),Rt=Math.sin(_t),Jt={x:ht,y:Tt,z:et,s:St*.045,h:St,ry:_t},te=Q==="blossom"?new I().setHSL(.94+t()*.03,.42+t()*.14,.66+t()*.1,ae):Q==="pine"?new I().setHSL(.27+t()*.04,.34+t()*.1,.2+t()*.06,ae):new I().setHSL(.24+t()*.05,.4+t()*.14,.26+t()*.08,ae);Q==="pine"?v.push(Jt):g.push(Jt);const ne=Q==="pine"?4:3+Math.floor(t()*2),ue=90+Math.floor(t()*50),ke=Q==="pine"?.6:.68,de=Q==="pine"?.28:.3;for(let Yt=0;Yt<ne;Yt++){const Xt=t()*2-1,Fe=t()*Math.PI*2,We=.45+t()*.5,vo=Math.cos(Fe)*Math.sqrt(1-Xt*Xt)*We,so=ke+Xt*de*We,Oo=Math.sin(Fe)*Math.sqrt(1-Xt*Xt)*We,da=Math.floor(ue/ne);for(let Bo=0;Bo<da;Bo++){const Be=new w(t()*2-1,t()*2-1,t()*2-1).normalize(),Ye=Math.pow(t(),.4)*.26,un=vo+Be.x*Ye,dn=so+Be.y*Ye*.85,fa=Oo+Be.z*Ye,ss=un*At,fn=fa*At,rs=ht+(ss*Bt+fn*Rt),ha=et+(-ss*Rt+fn*Bt),hr=Tt+dn*St,pr=Be.x*Bt+Be.z*Rt,vr=-Be.x*Rt+Be.z*Bt,mr=Be.y*.85;L.copy(te).offsetHSL((t()-.5)*.02,0,(t()-.5)*.1);const gr=new Ft().setFromUnitVectors(new w(0,0,1),new w(pr,mr,vr).normalize());x.push({x:rs,y:hr,z:ha,s:(.22+t()*.14)*At,rx:0,ry:0,rz:0,c:L.clone(),q:gr})}}}for(let E=0;E<14;E++){const U=t()*Math.PI*2,X=.86+t()*.12,lt=Math.cos(U)*X,wt=Math.sin(U)*X,xt=T.x+(Math.cos(T.rot)*lt+Math.sin(T.rot)*wt)*N,ht=T.z+(-Math.sin(T.rot)*lt+Math.cos(T.rot)*wt)*N,et=T.y-(.02+t()*.06)*N;L.setHSL(.25+t()*.05,.38+t()*.14,.22+t()*.08,ae);const Tt=new Ft().setFromUnitVectors(new w(0,0,1),new w(Math.cos(U),-.4,Math.sin(U)).normalize());x.push({x:xt,y:et,z:ht,s:(.1+t()*.08)*N,rx:0,ry:0,rz:0,c:L.clone(),q:Tt})}}for(const T of xc){const K=Nc(T.seed),ot=T.size,b=Math.floor(500*(ot/10));for(let N=0;N<b;N++){const E=t()*Math.PI*2,U=Math.sqrt(t())*.92,X=Math.cos(E)*U,lt=Math.sin(E)*U,wt=ko(X,lt,K),xt=T.x+(Math.cos(T.rot)*X+Math.sin(T.rot)*lt)*ot,ht=T.z+(-Math.sin(T.rot)*X+Math.cos(T.rot)*lt)*ot,et=T.y+wt*ot;L.setHSL(.23+t()*.06,.4+t()*.18,.48+t()*.18,ae),S.push({x:xt,y:et,z:ht,s:(.5+t()*.6)*(ot/10),ry:t()*6,c:L.clone()})}for(let N=0;N<70;N++){const E=t()*Math.PI*2,U=.86+t()*.12,X=Math.cos(E)*U,lt=Math.sin(E)*U,wt=ko(X,lt,K),xt=T.x+(Math.cos(T.rot)*X+Math.sin(T.rot)*lt)*ot,ht=T.z+(-Math.sin(T.rot)*X+Math.cos(T.rot)*lt)*ot,et=T.y+wt*ot;L.setHSL(.23+t()*.06,.4+t()*.18,.48+t()*.18,ae),S.push({x:xt,y:et,z:ht,s:(.6+t()*.6)*(ot/10),ry:t()*6,c:L.clone(),rx:.5*Math.sin(E),rz:-.5*Math.cos(E)})}for(let N=0;N<40;N++){const E=t()*Math.PI*2,U=Math.sqrt(t())*.86,X=Math.cos(E)*U,lt=Math.sin(E)*U,wt=ko(X,lt,K),xt=T.x+(Math.cos(T.rot)*X+Math.sin(T.rot)*lt)*ot,ht=T.z+(-Math.sin(T.rot)*X+Math.cos(T.rot)*lt)*ot,et=T.y+wt*ot,Tt=[.12,.13,.6,.58][Math.floor(t()*4)];L.setHSL(Tt,.35+t()*.2,.78+t()*.12,ae),z.push({x:xt,y:et,z:ht,s:.16*(ot/10),ry:t()*6,c:L.clone()})}for(let N=0;N<6;N++){const E=t()*Math.PI*2,U=.3+t()*.6,X=Math.cos(E)*U,lt=Math.sin(E)*U,wt=ko(X,lt,K),xt=T.x+(Math.cos(T.rot)*X+Math.sin(T.rot)*lt)*ot,ht=T.z+(-Math.sin(T.rot)*X+Math.cos(T.rot)*lt)*ot,et=T.y+wt*ot;M.push({x:xt,y:et,z:ht,s:(.25+t()*.4)*(ot/10),ry:t()*6})}for(let N=0;N<8;N++){const E=t()*Math.PI*2,U=Math.sqrt(t())*.8,X=Math.cos(E)*U,lt=Math.sin(E)*U,wt=ko(X,lt,K),xt=T.x+(Math.cos(T.rot)*X+Math.sin(T.rot)*lt)*ot,ht=T.z+(-Math.sin(T.rot)*X+Math.cos(T.rot)*lt)*ot,et=T.y+wt*ot;L.setHSL(.25+t()*.05,.38+t()*.14,.22+t()*.08,ae),y.push({x:xt,y:et,z:ht,s:(.5+t()*.6)*(ot/10),ry:t()*6,c:L.clone()})}}const ct=we(p,!1);p.forEach(T=>T.dispose());const j=new $(ct,s);j.receiveShadow=!0,e.add(j);const rt=we(f,!1);f.forEach(T=>T.dispose());const mt=new $(rt,a);mt.castShadow=!0,mt.receiveShadow=!0,e.add(mt);const Pt=we(m,!1);m.forEach(T=>T.dispose());const yt=new $(Pt,a);yt.castShadow=!1,yt.receiveShadow=!0,e.add(yt);{const T=[];for(const K of W){const ot=R.solid.clone();ot.applyMatrix4(K),T.push(ot);const b=new $(R.glow,d);b.applyMatrix4(K),e.add(b)}for(const K of O){const ot=k.clone();ot.applyMatrix4(K),T.push(ot)}if(T.length){const K=we(T,!1);T.forEach(b=>b.dispose());const ot=new $(K,u);ot.castShadow=!0,ot.receiveShadow=!0,e.add(ot)}}if(P.length){const T=we(P,!1);P.forEach(ot=>ot.dispose());const K=new $(T,h);K.renderOrder=6,e.add(K)}const zt=gm(),ut=v.concat(g),gt=new Ut(zt,c,ut.length);ut.forEach((T,K)=>{A.position.set(T.x,T.y,T.z),A.rotation.set(0,T.ry,0),A.scale.set(T.s,T.h,T.s),A.updateMatrix(),gt.setMatrixAt(K,A.matrix)}),gt.castShadow=!0,e.add(gt);const J=new Nt;{const T=[],K=[],ot=[],b=[];for(const N of[0,Math.PI/2]){const E=Math.cos(N),U=Math.sin(N),X=T.length/3,lt=.5,wt=[[-lt,0],[lt,0],[lt,1],[-lt,1]];for(const[xt,ht]of wt){T.push(xt*E,ht,xt*U),K.push(xt/lt*.5+.5,ht);const et=.45+.55*ht;ot.push(et,et,et)}b.push(X,X+1,X+2,X,X+2,X+3)}J.setAttribute("position",new Et(T,3)),J.setAttribute("uv",new Et(K,2)),J.setAttribute("color",new Et(ot,3)),J.setIndex(b),J.computeVertexNormals()}const pt=tl(),Mt=new oe({color:16777215,map:pt,alphaTest:.38,alphaToCoverage:!0,vertexColors:!0,roughness:.95,metalness:0,side:Lt,envMapIntensity:.15,emissive:1714704,emissiveIntensity:.5}),H=new Ut(J,Mt,S.length);S.forEach((T,K)=>{A.position.set(T.x,T.y,T.z),A.rotation.set(T.rx??0,T.ry,T.rz??0),A.scale.setScalar(T.s),A.updateMatrix(),H.setMatrixAt(K,A.matrix),H.setColorAt(K,T.c)}),H.instanceMatrix.needsUpdate=!0,e.add(H);const _=cl(),G=new le(1,1);G.translate(0,.5,0);const q=new Ut(G,_,z.length);z.forEach((T,K)=>{A.position.set(T.x,T.y,T.z),A.rotation.set(0,T.ry,0),A.scale.setScalar(T.s),A.updateMatrix(),q.setMatrixAt(K,A.matrix),q.setColorAt(K,T.c)}),q.instanceMatrix.needsUpdate=!0,e.add(q);const D=new no(1,1),tt=new oe({color:10130050,roughness:.92,metalness:0,envMapIntensity:.25}),V=new Ut(D,tt,M.length);M.forEach((T,K)=>{A.position.set(T.x,T.y+T.s*.2,T.z),A.rotation.set(T.ry,T.ry*1.7,T.ry*.5),A.scale.set(T.s,T.s*.6,T.s),A.updateMatrix(),V.setMatrixAt(K,A.matrix)}),V.instanceMatrix.needsUpdate=!0,V.castShadow=!1,e.add(V);const Z=Wl(21),st=new Ut(Z,l,y.length);y.forEach((T,K)=>{A.position.set(T.x,T.y+T.s*.3,T.z),A.rotation.set(0,T.ry,0),A.scale.set(T.s,T.s,T.s),A.updateMatrix(),st.setMatrixAt(K,A.matrix),st.setColorAt(K,T.c)}),st.instanceMatrix.needsUpdate=!0,st.castShadow=!1,e.add(st);const vt=new le(1,1);vt.translate(0,.5,0);const ft=new Ut(vt,i,x.length);return x.forEach((T,K)=>{A.position.set(T.x,T.y,T.z),T.q?A.quaternion.copy(T.q):A.rotation.set(T.rx,T.ry,T.rz),A.scale.set(T.s,T.s,T.s),A.updateMatrix(),ft.setMatrixAt(K,A.matrix),ft.setColorAt(K,T.c)}),e.add(ft),{group:e,update(T){h.uniforms.uTime.value=T;for(const K of C)K.opacity=.3+.08*Math.sin(T*.7+K.id)},dispose(){e.traverse(T=>{const K=T;K.geometry&&K.geometry.dispose()}),a.dispose(),s.dispose(),s.userData.tex?.dispose(),i.dispose(),c.dispose(),l.dispose(),u.dispose(),d.dispose(),h.dispose(),r.dispose(),c.userData.bark?.dispose(),F.dispose(),Mt.dispose(),pt.dispose(),_.dispose(),tt.dispose();for(const T of C)T.dispose();R.solid.dispose(),R.glow.dispose(),k.dispose(),zt.dispose(),Z.dispose()}}}function Um(){const o=[];let e=new pe(.09,.55,5);e.rotateX(Math.PI/2);const t=e.toNonIndexed();e.dispose(),e=t,e.deleteAttribute("uv");const n=e.getAttribute("position").count;e.setAttribute("aWing",new nt(new Float32Array(n),1)),o.push(e);const a=new Nt;a.setAttribute("position",new Et([0,0,.12,.62,0,-.1,0,0,-.18],3)),a.setAttribute("aWing",new Et([1,1,1],1)),a.computeVertexNormals(),o.push(a);const s=new Nt;s.setAttribute("position",new Et([0,0,.12,0,0,-.18,-.62,0,-.1],3)),s.setAttribute("aWing",new Et([-1,-1,-1],1)),s.computeVertexNormals(),o.push(s);const r=we(o,!1);return o.forEach(i=>i.dispose()),r}function Rc(o=44){const e=new Ct;e.name="world-birds";const t=Ie(o),n=Um(),a=new oe({color:2827808,roughness:.9,metalness:0,side:Lt});a.onBeforeCompile=l=>{l.uniforms.uTime={value:0},l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;
attribute float aWing;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 iPos = instanceMatrix[3].xyz;
        #else
          vec3 iPos = vec3(0.0);
        #endif
        float ph = iPos.x * 0.7 + iPos.z * 0.9;
        float flap = sin(uTime * 7.0 + ph) * 0.75;
        float a = aWing * flap;
        float ca = cos(a), sa = sin(a);
        transformed.xy = vec2(transformed.x * ca - transformed.y * sa, transformed.x * sa + transformed.y * ca);`),a.userData.shader=l},a.customProgramCacheKey=()=>"bird-flap";const s=[];for(let l=0;l<8;l++)s.push({radius:47+t()*20,height:30+t()*70,speed:(.05+t()*.07)*(t()>.5?1:-1),phase:t()*Math.PI*2,bob:1+t()*2,scale:.8+t()*.6});const r=new Ut(n,a,s.length);r.frustumCulled=!1,r.instanceMatrix.setUsage(Wc),e.add(r);const i=new ea,c=l=>{for(let d=0;d<s.length;d++){const h=s[d],p=h.phase+l*h.speed,f=Math.cos(p)*h.radius,m=Math.sin(p)*h.radius,v=h.height+Math.sin(l*.4+h.phase)*h.bob;i.position.set(f,v,m),i.rotation.set(0,-p+(h.speed>0?Math.PI:0),Math.sin(l*.7+h.phase)*.15),i.scale.setScalar(h.scale),i.updateMatrix(),r.setMatrixAt(d,i.matrix)}r.instanceMatrix.needsUpdate=!0;const u=a.userData.shader;u&&(u.uniforms.uTime.value=l)};return c(0),{group:e,update:c,dispose(){n.dispose(),a.dispose()}}}const Gs=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Om=`
uniform sampler2D tDiffuse;
uniform float uThreshold;
uniform float uKnee;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tDiffuse, vUv).rgb;
  float l = max(c.r, max(c.g, c.b));
  float soft = clamp(l - uThreshold + uKnee, 0.0, 2.0 * uKnee);
  soft = soft * soft / (4.0 * uKnee + 0.0001);
  float contribution = max(l - uThreshold, soft) / max(l, 0.0001);
  gl_FragColor = vec4(c * contribution, 1.0);
}
`,Bm=`
uniform sampler2D tDiffuse;
uniform vec2 uDir;
varying vec2 vUv;
void main() {
  vec3 sum = texture2D(tDiffuse, vUv).rgb * 0.227027;
  sum += texture2D(tDiffuse, vUv + uDir * 1.3846).rgb * 0.3162162;
  sum += texture2D(tDiffuse, vUv - uDir * 1.3846).rgb * 0.3162162;
  sum += texture2D(tDiffuse, vUv + uDir * 3.2308).rgb * 0.0702703;
  sum += texture2D(tDiffuse, vUv - uDir * 3.2308).rgb * 0.0702703;
  gl_FragColor = vec4(sum, 1.0);
}
`,Hm=`
uniform sampler2D tColor;
uniform sampler2D tDepth;
uniform vec2 uResolution;
uniform float uFocus;
uniform float uStrength;
uniform float uNear;
uniform float uFar;
uniform float uMaxBlur;
varying vec2 vUv;
float linearize(float d) {
  float z = d * 2.0 - 1.0;
  return (2.0 * uNear * uFar) / (uFar + uNear - z * (uFar - uNear));
}
void main() {
  float d = linearize(texture2D(tDepth, vUv).r);
  float coc = clamp(abs(d - uFocus) / max(uFocus, 1.0) * 1.7, 0.0, 1.0) * uStrength;
  float radius = coc * uMaxBlur;
  vec3 c = texture2D(tColor, vUv).rgb;
  if (radius > 0.2) {
    vec2 px = radius / uResolution;
    vec3 sum = c;
    float w = 1.0;
    for (int i = 0; i < 16; i++) {
      float a = float(i) * 2.399963;
      float r = sqrt((float(i) + 0.5) / 16.0);
      vec2 o = vec2(cos(a), sin(a)) * r * px;
      sum += texture2D(tColor, vUv + o).rgb;
      w += 1.0;
    }
    c = sum / w;
  }
  gl_FragColor = vec4(c, 1.0);
}
`,$m=`
uniform sampler2D tScene;
uniform sampler2D tBloom;
uniform sampler2D tBloomWide;
uniform sampler2D tClouds;
uniform float uHasClouds;
uniform float uDebugClouds;
uniform float uExposure;
uniform float uTime;
uniform float uFlash;
uniform float uBloom;
uniform float uVignette;
uniform float uGrain;
uniform float uHasWide;
uniform vec2 uResolution;
varying vec2 vUv;
${I0}
vec3 aces(vec3 x) {
  const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}
vec3 toSRGB(vec3 c) {
  return mix(c * 12.92, 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
}
void main() {
  vec3 c = texture2D(tScene, vUv).rgb;
  if (uHasClouds > 0.5) {
    vec4 cl = texture2D(tClouds, vUv);
    c = c * (1.0 - cl.a) + cl.rgb;
    if (uDebugClouds > 0.5) { gl_FragColor = vec4(toSRGB(clamp(cl.rgb, 0.0, 1.0)), 1.0); return; }
    if (uDebugClouds > 1.5) { gl_FragColor = vec4(vec3(cl.a), 1.0); return; }
  }
  vec3 b = texture2D(tBloom, vUv).rgb * 0.62;
  b += texture2D(tBloomWide, vUv).rgb * 0.55 * uHasWide;
  c += b * uBloom;
  c *= uExposure;
  // warm highlights, cool shadows, clean filmic contrast
  c = c * vec3(1.012, 1.0, 0.988);
  c += vec3(0.003, 0.005, 0.012) * (1.0 - clamp(c, 0.0, 1.0));
  c = aces(c);
  float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = mix(vec3(lum), c, 1.08);
  c = mix(c, smoothstep(0.0, 1.0, c), 0.16);
  c = (c - 0.5) * 1.045 + 0.5;
  vec2 q = vUv - 0.5;
  c *= 1.0 - uVignette * dot(q, q) * 2.4;
  float g = hash21(vUv * uResolution + fract(uTime * 0.37) * 271.0) - 0.5;
  c += g * uGrain;
  c = mix(c, vec3(1.0), clamp(uFlash, 0.0, 1.0));
  gl_FragColor = vec4(toSRGB(clamp(c, 0.0, 1.0)), 1.0);
}
`;function Yo(o,e,t,n=!1,a=0){const s=new Za(Math.max(2,o),Math.max(2,e),{type:t,format:Ze,minFilter:ie,magFilter:ie,depthBuffer:n,stencilBuffer:!1,samples:a});if(s.texture.generateMipmaps=!1,n){const r=new Gc(s.width,s.height,Vc);r.format=Uc,r.minFilter=oa,r.magFilter=oa,s.depthTexture=r}return s}function qm(o,e,t){const n=new Rp;let a=2,s=2,r=2,i=140,c=.42,l=0,u=0;const d=new it({uniforms:{tDiffuse:{value:null},uThreshold:{value:1.15},uKnee:{value:.5}},vertexShader:Gs,fragmentShader:Om,depthTest:!1,depthWrite:!1}),h=new it({uniforms:{tDiffuse:{value:null},uDir:{value:new ve}},vertexShader:Gs,fragmentShader:Bm,depthTest:!1,depthWrite:!1}),p=new it({uniforms:{tColor:{value:null},tDepth:{value:null},uResolution:{value:new ve},uFocus:{value:i},uStrength:{value:c},uNear:{value:t.near},uFar:{value:t.far},uMaxBlur:{value:5}},vertexShader:Gs,fragmentShader:Hm,depthTest:!1,depthWrite:!1}),f=new it({uniforms:{tScene:{value:null},tBloom:{value:null},tBloomWide:{value:null},tClouds:{value:null},uHasClouds:{value:0},uDebugClouds:{value:0},uExposure:{value:1},uTime:{value:0},uFlash:{value:0},uBloom:{value:.28},uVignette:{value:.14},uGrain:{value:.01},uHasWide:{value:1},uResolution:{value:new ve}},vertexShader:Gs,fragmentShader:$m,depthTest:!1,depthWrite:!1}),m=new it({uniforms:Fc.clone(Mr.uniforms),vertexShader:Mr.vertexShader,fragmentShader:Mr.fragmentShader,depthTest:!1,depthWrite:!1});let v,g,x,S,z,M,y,P;function C(){for(const R of[v,g,x,S,z,M,y,P])R?.dispose()}function A(){C();const R=Math.max(2,Math.floor(a)),k=Math.max(2,Math.floor(s)),W=Math.max(2,Math.floor(R/2)),O=Math.max(2,Math.floor(k/2)),ct=Math.max(2,Math.floor(R/4)),j=Math.max(2,Math.floor(k/4));v=Yo(R,k,Do,!0,r===2?4:r===1?2:0),g=Yo(W,O,Do),x=Yo(W,O,Do),S=Yo(W,O,Do),z=Yo(ct,j,Do),M=Yo(ct,j,Do),y=Yo(R,k,Do),P=Yo(R,k,po),p.uniforms.uResolution.value.set(R,k),f.uniforms.uResolution.value.set(R,k),m.uniforms.resolution.value.set(1/R,1/k)}A();function L(R){l+=R,u=Math.max(0,u-R*2.4),o.getContext();const k=o.autoClear;o.autoClear=!1,o.setRenderTarget(v),o.setClearColor(0,1),o.clear(!0,!0,!0),o.render(e,t);let W=null;Ba.clouds&&(W=Ba.clouds.render(o,v,t,r)),d.uniforms.tDiffuse.value=v.texture,n.render(o,d,g),h.uniforms.tDiffuse.value=g.texture,h.uniforms.uDir.value.set(1/g.width,0),n.render(o,h,x),h.uniforms.tDiffuse.value=x.texture,h.uniforms.uDir.value.set(0,1/g.height),n.render(o,h,S);let O=S.texture;r>=1&&(h.uniforms.tDiffuse.value=S.texture,h.uniforms.uDir.value.set(1/z.width,0),n.render(o,h,z),h.uniforms.tDiffuse.value=z.texture,h.uniforms.uDir.value.set(0,1/z.height),n.render(o,h,M),O=M.texture,r===2&&(h.uniforms.tDiffuse.value=M.texture,h.uniforms.uDir.value.set(1.6/z.width,0),n.render(o,h,z),h.uniforms.tDiffuse.value=z.texture,h.uniforms.uDir.value.set(0,1.6/z.height),n.render(o,h,M)));let ct=v.texture;r>=1&&(p.uniforms.tColor.value=v.texture,p.uniforms.tDepth.value=v.depthTexture,p.uniforms.uFocus.value=i,p.uniforms.uStrength.value=c,p.uniforms.uNear.value=t.near,p.uniforms.uFar.value=t.far,n.render(o,p,y),ct=y.texture),f.uniforms.tScene.value=ct,f.uniforms.tBloom.value=S.texture,f.uniforms.tBloomWide.value=O,f.uniforms.tClouds.value=W,f.uniforms.uHasClouds.value=W?1:0,f.uniforms.uDebugClouds.value=typeof location<"u"&&location.search.includes("cloudebug")?location.search.includes("cloudalpha")?2:1:0,f.uniforms.uHasWide.value=r>=1?1:0,f.uniforms.uExposure.value=o.toneMappingExposure||1,f.uniforms.uTime.value=l,f.uniforms.uFlash.value=u,f.uniforms.uBloom.value=r===0?.22:.28,f.uniforms.uVignette.value=r===0?.12:.16,f.uniforms.uGrain.value=r===0?.008:.012,n.render(o,f,P),m.uniforms.tDiffuse.value=P.texture,o.setRenderTarget(null),o.clear(!0,!0,!0),n.render(o,m,null),o.autoClear=k}return{render:L,setSize(R,k){a=R,s=k,A()},setFocus(R,k){i=Math.max(.5,R),c=No(k,0,1)},setQuality(R){r=R,A()},flash(R){u=Math.max(u,No(R,0,1))}}}const Ae={sunColor:new I(16769200),sunIntensity:4.2,hemiSky:new I(10338559),hemiGround:new I(16765600),hemiIntensity:.5,fillColor:new I(10139880),fillIntensity:.14,fogDensity:.001,exposure:.92},_o={sunColor:new I(16758148),sunIntensity:3.4,hemiSky:new I(11121382),hemiGround:new I(16762020),hemiIntensity:.75,fillColor:new I(6978240),fillIntensity:.4,fogDensity:.0012,exposure:1},i0=()=>new Promise(o=>requestAnimationFrame(()=>o()));function Ym(o,e,t={}){const n=t.rockHeight??140,a=jp();e.add(a.mesh);const s=fm(1,n);e.add(s.group);const r=Lm(11,o);e.add(r.group);let i=null,c=null,l=null,u=null,d=!1;t.deferScenery||(i=zc(7),e.add(i.group),c=Ac(21),e.add(c.group),l=Lc(33),e.add(l.group),u=Rc(44),e.add(u.group));let h=null;function p(){return h||(h=(async()=>{!i&&!d&&(i=zc(7),e.add(i.group),await i0()),!c&&!d&&(c=Ac(21),e.add(c.group),await i0()),!l&&!d&&(l=Lc(33),e.add(l.group),await i0()),!u&&!d&&(u=Rc(44),e.add(u.group))})()),h}const f=new Us(Ae.sunColor,Ae.sunIntensity);f.position.copy(g0).multiplyScalar(180).add(new w(0,50,0)),f.target.position.set(0,50,0),f.castShadow=!0,f.shadow.mapSize.set(2048,2048),f.shadow.camera.near=20,f.shadow.camera.far=420,f.shadow.camera.left=-60,f.shadow.camera.right=60,f.shadow.camera.top=60,f.shadow.camera.bottom=-60,f.shadow.bias=-5e-4,f.shadow.normalBias=.6,e.add(f),e.add(f.target);const m=new Mu(Ae.hemiSky,Ae.hemiGround,Ae.hemiIntensity);e.add(m);const v=new Us(Ae.fillColor,Ae.fillIntensity);v.position.set(60,40,-80),e.add(v);const g=new Us(16765088,.25);g.position.set(0,-60,0),g.target.position.set(0,40,0),e.add(g),e.add(g.target),e.fog=new bu(16767392,Ae.fogDensity);const x=Ni(o,a,0);let S=null,z=x;e.environment=z,e.environmentIntensity=.5;let M=0,y=0,P=!1;const C=new w(0,n*.46,0),A={r:85},L=new I;function F(k){a.setMood(k),f.color.copy(Ae.sunColor).lerp(_o.sunColor,k),f.intensity=eo.lerp(Ae.sunIntensity,_o.sunIntensity,k),m.color.copy(Ae.hemiSky).lerp(_o.hemiSky,k),m.groundColor.copy(Ae.hemiGround).lerp(_o.hemiGround,k),m.intensity=eo.lerp(Ae.hemiIntensity,_o.hemiIntensity,k),v.color.copy(Ae.fillColor).lerp(_o.fillColor,k),v.intensity=eo.lerp(Ae.fillIntensity,_o.fillIntensity,k),g.intensity=eo.lerp(.25,.18,k);const W=e.fog;Qp(k,L),W.color.copy(L),W.density=eo.lerp(Ae.fogDensity,_o.fogDensity,k),o.toneMappingExposure=eo.lerp(Ae.exposure,_o.exposure,k)}function R(k,W){C.copy(k),A.r=W,f.target.position.copy(k),f.position.copy(k).addScaledVector(g0,190);const O=f.shadow.camera;O.left=-W,O.right=W,O.top=W,O.bottom=-W,O.near=20,O.far=420,O.updateProjectionMatrix(),f.target.updateMatrixWorld()}return R(C,A.r),F(0),{sun:f,get environment(){return z},update(k,W,O){if(a.update(k),i?.update(k),c?.update(k,M,O),l?.update(k),u?.update(k),Math.abs(M-y)>5e-4){const j=Math.sign(y-M);M=eo.clamp(M+j*W*.7,0,1),(M-y)*j>=0&&(M=y),F(M);const rt=M>.5;rt!==P&&(P=rt,rt&&!S&&(S=Ni(o,a,1)),z=rt&&S?S:x,e.environment=z)}const ct=e.fog;r.update(k,M,O,ct.color,ct.density)},focusShadow:R,setTime(k){y=k==="evening"?1:0},hydrateScenery:p,dispose(){d=!0,e.remove(a.mesh,s.group,r.group,f,f.target,m,v,g,g.target),i&&(e.remove(i.group),i.dispose()),c&&(e.remove(c.group),c.dispose()),l&&(e.remove(l.group),l.dispose()),u&&(e.remove(u.group),u.dispose()),a.dispose(),s.dispose(),r.dispose(),x.dispose(),S?.dispose(),f.shadow.map?.dispose(),f.dispose(),m.dispose(),v.dispose(),g.dispose(),$p()}}}function Vl(o,e){const t=Zc.start.position[1],n=new an,a=new R0(70,16/9,.05,3e3),s=Ym(o,n,{rockHeight:t,deferScenery:!0}),r=new Su(16770760,3.2,34,2);r.position.set(0,108,96),n.add(r);const i=qm(o,n,a);return{scene:n,camera:a,world:s,picture:i,rockHeight:t,setSize(c,l){const u=Math.max(2,Math.floor(c)),d=Math.max(2,Math.floor(l));i.setSize(u,d),a.aspect=u/d,a.updateProjectionMatrix()},update(c,l){s.update(c,l,a)},render(c){i.render(c)}}}const jm="marble-run:players:v1";function Qm(o){const e=new Set,t=[];for(const n of o){if(t.length>=12)break;const a=Zt.find(r=>!e.has(r.id)&&r.id!=="ling")?.id??Zt.find(r=>!e.has(r.id))?.id??Zt[0].id;e.add(a);const s=String(n??"").slice(0,14);t.push({name:s||or(a,0),design:a})}return t}function Xm(o,e){const t=o,n=new Set,a=[];for(const r of e){if(a.length>=12)break;let i=r.design;(!Zt.some(l=>l.id===i)||n.has(i))&&(i=Zt.find(l=>!n.has(l.id))?.id??Zt[0].id),n.add(i);const c=String(r.name??"").slice(0,14)||or(i,0);a.push(_c(a.length,c,i,!0,t))}let s=0;for(const r of Zt){if(a.length>=12)break;n.has(r.id)||(n.add(r.id),a.push(_c(a.length,or(r.id,s++),r.id,!1,t)))}return a}function _c(o,e,t,n,a){const s=Zt.find(r=>r.id===t)??Zt[0];return{id:o,name:e,design:s.id,color:s.color,player:n,portrait:np(a,s.id,96)}}function Zm(o){try{localStorage.setItem(jm,JSON.stringify(o.slice(0,12)))}catch{}}function Km(o){let e=o*104729+7|0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function u2(o,e){const t=Km(o),n=e.map((a,s)=>s);for(let a=n.length-1;a>0;a--){const s=Math.floor(t()*(a+1)),r=n[a];n[a]=n[s],n[s]=r}return n.map(a=>{const s=e[a],r=s.x+(t()-.5)*.06,i=s.z+(t()-.5)*.06;return{position:{x:r,y:s.y,z:i},velocity:{x:0,y:0,z:0}}})}function Ul(o){let e=Math.imul(o,1664525)+1013904223>>>0;return e===o&&(e=e+1>>>0),e}class d2{samples=[{d:0,t:0}];lastD=0;lastT=0;reset(){this.samples=[{d:0,t:0}],this.lastD=0,this.lastT=0}push(e,t){if(!(!Number.isFinite(e)||!Number.isFinite(t))&&!(e<this.lastD)&&!(e===this.lastD&&t<=this.lastT)&&(this.samples.push({d:e,t}),this.lastD=e,this.lastT=t,this.samples.length>6e3)){const n=[this.samples[0]];for(let a=1;a<this.samples.length-1;a+=2)n.push(this.samples[a]);n.push(this.samples[this.samples.length-1]),this.samples=n}}at(e,t){const n=this.samples;if(e<=n[0].d)return n[0].t;const a=n[n.length-1];if(e>a.d)return t;let s=0,r=n.length-1;for(;s+1<r;){const u=s+r>>1;n[u].d<=e?s=u:r=u}const i=n[s],c=n[r],l=c.d>i.d?(e-i.d)/(c.d-i.d):0;return i.t+(c.t-i.t)*l}}function Jm(o,e){const t=o.map((n,a)=>a);return t.sort((n,a)=>{const s=e[n],r=e[a];return s!==null&&r!==null?s-r:s!==null?-1:r!==null?1:o[a]-o[n]}),t}function f2(o,e){const t=Jm(o,e),n=new Array(o.length).fill(0),a=new Array(o.length).fill("running");return t.forEach((s,r)=>{n[s]=r+1;const i=e[s];a[s]=i===null?"running":i}),{order:t,places:n,times:a}}const h2={funnel:"The Drop",pegs:"The Pins",jump:"The Leap",drum:"The Mill",turntable:"The Wheel",spiral:"The Spiral",fork:"The Fork",hammers:"The Hammers",stairs:"The Stairs",twins:"The Twins",finish:"The Finish"};function p2(o){if(!Number.isFinite(o)||o<0)return"—";const e=Math.round(o*100),t=Math.floor(e/100),n=Math.floor(t/60),a=t%60;return`${n}:${String(a).padStart(2,"0")}.${String(e%100).padStart(2,"0")}`}function v2(o,e,t){if(o.length===0)return 0;const n=o.indexOf(e);return n<0?o[0]:o[(n+t+o.length)%o.length]}function m2(o){let e=0,t=0;for(const n of o)n==="glass"?t++:e++;return t>e?"glass":"wood"}const t2=document.getElementById("stage"),Ha=document.getElementById("ui"),re=new zu({antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1});re.debug.checkShaderErrors=typeof location<"u"&&location.search.includes("shaderdebug");re.setPixelRatio(Math.min(window.devicePixelRatio||1,2));re.setSize(window.innerWidth,window.innerHeight);re.shadowMap.enabled=!0;re.shadowMap.type=Cu;re.toneMapping=_0;re.outputColorSpace=ae;re.setClearColor(723464,1);re.domElement.id="gl";t2.appendChild(re.domElement);re.domElement.addEventListener("webglcontextlost",o=>{o.preventDefault();const e=Number(sessionStorage.getItem("gl-restart")??0);e<3&&(sessionStorage.setItem("gl-restart",String(e+1)),location.reload())});window.setTimeout(()=>sessionStorage.removeItem("gl-restart"),15e3);let ho="choose",io=null,Re=null,ge=null,c0=null,$a=null,sr=[],Ol=[],on=s2(),Xe=null,jo=null,Un=!1,Fa=2,nn=Math.min(window.devicePixelRatio||1,2),Qs=null,qn=0,qa=0;const Bl=a2();function Hl(o){io&&(io.dispose(),io=null),Re||(Re=Vl(re,re.domElement)),io=Pp(re,Bl,Re,Ha,{players:o,onStart:t=>{Ol=t.map(n=>({...n})),$l(t)},onSound:t=>e2(t)}),io.setSize(window.innerWidth,window.innerHeight),Re.setSize(window.innerWidth*nn,window.innerHeight*nn),io.show(),Ha.querySelector(".choose__add")?.addEventListener("click",()=>{window.setTimeout(()=>{const t=Ha.querySelector(".choose__input");t&&t.value&&(t.value="",t.dispatchEvent(new Event("input",{bubbles:!0})))},0)})}function e2(o){fr(),Xe&&(o==="take"?Xe.peg(0,.5,0):o==="key"?Xe.step(1,.2,0):Xe.step(0,.3,0))}async function $l(o,e){const t=Ql();let n;try{n=await t}catch(r){console.error("race world",r);return}const a=io,s=a?a.cameraPose():null;a&&(io=null,a.hide(),a.beginFlight(),window.setTimeout(()=>a.dispose(),1900)),sr=Xm(re,o),e!==void 0&&(on=e>>>0),ho="race",qn=0,qa=0,n.resetRace(on,sr,s?{position:s.position,quaternion:s.quaternion,fov:s.fov,focus:s.focus,duration:1.6}:null),fr()}function ql(){!ge||sr.length===0||(on=Ul(on),ho="race",qn=0,qa=0,ge.resetRace(on,sr))}function O0(){if(!ge)return;const o=Ol;Zm(o),ge.stop(),ho="choose",on=Ul(on),Xe?.setMode("choose"),Re&&(Re.world.setTime("day"),Re.world.update(performance.now()/1e3,2,Re.camera)),Hl(o)}function fr(){if(Xe){jo&&jo.state==="suspended"&&jo.resume();return}try{const o=window.AudioContext??window.webkitAudioContext;if(!o)return;jo||(jo=new o),jo.state==="suspended"&&jo.resume(),$a||($a=D0(()=>import("./sound-CNXvNujM.js"),[]));const e=jo;$a.then(({Sound:t})=>{Xe||(Xe=new t(e),Xe.start(),Xe.setMode(ho==="choose"?"choose":"countdown"),Xe.mute(Un),e.state==="suspended"&&e.resume())})}catch(o){console.warn("audio",o)}}function Yl(){Un=!Un,Xe?.mute(Un);const o=Ha.querySelector(".race__sound");o&&(o.textContent=Un?"Sound off":"Sound on",o.setAttribute("aria-pressed",String(Un)))}function jl(o){requestAnimationFrame(jl);const e=Qs===null?.016:n2((o-Qs)/1e3,0,.1);Qs=o,!document.hidden&&(ho==="choose"?io&&(io.update(o/1e3,e),re.shadowMap.enabled=!1,Re?.render(e),re.shadowMap.enabled=!0):ge&&(ge.update(e),ge.render(e),o2(e)))}function o2(o){if(ho!=="race"||(qn+=o,qa++,qn<2))return;const e=qn/Math.max(1,qa)*1e3;qn=0,qa=0,!(e<=20)&&(Fa>0?(Fa=Fa-1,ge?.setQuality(Fa)):nn>1&&(nn=Math.max(1,nn-.25),B0()))}function B0(){const o=window.innerWidth,e=window.innerHeight;re.setPixelRatio(nn),re.setSize(o,e),io?.setSize(o,e),Re?.setSize(o*nn,e*nn),ge?.resize(o,e)}function n2(o,e,t){return o<e?e:o>t?t:o}function a2(){const e=[],t="#4a76b8",n="#9ab8d8",a="#ffd9a8",s="#6a5038";for(let i=0;i<6;i++){const c=document.createElement("canvas");c.width=256,c.height=256;const l=c.getContext("2d");if(i===2)l.fillStyle=t,l.fillRect(0,0,256,256);else if(i===3)l.fillStyle=s,l.fillRect(0,0,256,256);else{const u=l.createLinearGradient(0,0,0,256);if(u.addColorStop(0,t),u.addColorStop(.42,n),u.addColorStop(.52,a),u.addColorStop(.62,"#e8b888"),u.addColorStop(1,s),l.fillStyle=u,l.fillRect(0,0,256,256),i===1){const d=l.createRadialGradient(128,92.16,0,128,92.16,128);d.addColorStop(0,"rgba(255,250,235,1)"),d.addColorStop(.08,"rgba(255,235,190,0.9)"),d.addColorStop(.4,"rgba(255,200,140,0.25)"),d.addColorStop(1,"rgba(255,200,140,0)"),l.fillStyle=d,l.fillRect(0,0,256,256)}}e.push(c)}const r=new Tu(e);return r.colorSpace=ae,r.needsUpdate=!0,r}function s2(){try{const o=window.location.hash.replace(/^#/,""),t=new URLSearchParams(o).get("seed");if(t!==null){const s=parseInt(t,10);if(Number.isFinite(s))return s>>>0}const a=new URLSearchParams(window.location.search).get("seed");if(a!==null){const s=parseInt(a,10);if(Number.isFinite(s))return s>>>0}}catch{}return 1}function gn(){return ho==="choose"||!ge?{phase:"choose",time:0,seed:on,order:[],startOrder:[],progress:[],finished:[],camera:"director",shot:"",resets:[],frame:0,longest:0}:ge.state()}function Ql(){if(!c0){const o=Re?.world.hydrateScenery?.()??Promise.resolve();c0=Promise.all([D0(()=>import("./engine-CEIHMB2_.js"),__vite__mapDeps([0,1,2,3])),o]).then(([{RaceEngine:e}])=>e.create({renderer:re,dom:re.domElement,root:Ha,environment:Bl,sound:()=>Xe,onMute:()=>Yl(),onAgain:()=>ql(),onChange:()=>O0(),shared:Re?{scene:Re.scene,camera:Re.camera,world:Re.world,picture:Re.picture}:void 0})).then(e=>(ge=e,e.resize(window.innerWidth,window.innerHeight),e.setQuality(Fa),e)).catch(e=>{throw console.error("race world",e),e})}return c0}Re=Vl(re,re.domElement);Hl([]);B0();requestAnimationFrame(()=>{requestAnimationFrame(()=>{Ql(),$a||($a=D0(()=>import("./sound-CNXvNujM.js"),[]))})});const r2={start:async(o,e)=>{const t=Qm(Array.isArray(o)?o:[]);return await $l(t,e),gn()},skip:o=>(ge?.skip(o),gn()),camera:o=>(ge?.setCamera(o),gn()),follow:o=>(ge?.follow(o),gn()),state:gn,again:()=>(ql(),gn()),change:()=>(O0(),gn())};window.race=r2;const Xl=()=>fr();window.addEventListener("pointerdown",Xl,{once:!0,capture:!0});window.addEventListener("keydown",Xl,{once:!0,capture:!0});window.addEventListener("keydown",o=>{if(o.key==="Escape"){ho==="race"&&(o.preventDefault(),o.stopImmediatePropagation(),O0());return}if(ho!=="race")return;const e=o.target;e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA")||o.metaKey||o.ctrlKey||o.altKey||(o.key==="1"?ge?.setCamera("follow"):o.key==="2"?ge?.setCamera("director"):o.key==="3"?ge?.setCamera("marble"):o.key==="4"?ge?.setCamera("overview"):o.key==="ArrowLeft"?(o.preventDefault(),o.stopImmediatePropagation(),ge?.nextMarble(-1)):o.key==="ArrowRight"?(o.preventDefault(),o.stopImmediatePropagation(),ge?.nextMarble(1)):(o.key==="m"||o.key==="M")&&(o.preventDefault(),Yl()))},!0);let Xa=!1,Zl=0,Kl=0,H0=!1;re.domElement.addEventListener("pointerdown",o=>{fr(),ho==="race"&&(Xa=!0,Zl=o.clientX,Kl=o.clientY,H0=!1)});re.domElement.addEventListener("pointermove",o=>{Xa&&Math.hypot(o.clientX-Zl,o.clientY-Kl)>6&&(H0=!0)});re.domElement.addEventListener("pointerup",o=>{Xa&&(Xa=!1,!(ho!=="race"||H0)&&ge?.pick(o.clientX,o.clientY))});re.domElement.addEventListener("pointercancel",()=>{Xa=!1});window.addEventListener("resize",B0);document.addEventListener("visibilitychange",()=>{Qs=null,document.hidden&&ge?.pause()});requestAnimationFrame(jl);export{Zt as D,d2 as L,h2 as M,m2 as a,Xv as b,Bs as c,Ym as d,qm as e,u2 as f,f2 as g,p2 as h,Jm as i,c2 as l,Me as m,v2 as n,l2 as p,Uu as r,Co as s,Ks as t};
