import{A as e,An as t,H as n,It as r,J as i,P as a,Vn as o,W as s,Wt as c,Zt as l,bt as u,g as d,h as f,hr as p,mr as m,st as h,u as g,wt as _,x as v,xt as y,yr as b,yt as x,zt as S}from"./three.core-li43ZQWY.js";import{n as C}from"./three.module-Cfg9wOrJ.js";import{c as w,r as T}from"./toon-DFoP1S_5.js";var E=C.normal_fragment_begin.replace(/gl_FrontFacing \? 1\.0 : - ?1\.0/,`1.0`);function D(e){return e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,E)},e.customProgramCacheKey=()=>`lit-both-sides`,e}var O=e=>Math.min(1,Math.max(0,e));function k(e){let t=[],n=[],r=[],i=[];for(let a of e){let e=a.index?a.toNonIndexed():a,o=e.attributes.position.count;for(let i=0;i<o*3;i++)t.push(e.attributes.position.array[i]),n.push(e.attributes.normal.array[i]),r.push(e.attributes.color?e.attributes.color.array[i]:1);for(let t=0;t<o*2;t++)i.push(e.attributes.uv?e.attributes.uv.array[t]:0);e!==a&&e.dispose(),a.dispose()}return A(t,n,r,i)}function A(e,t,n,r){let i=new g;return i.setAttribute(`position`,new a(e,3)),i.setAttribute(`normal`,new a(t,3)),i.setAttribute(`color`,new a(n,3)),i.setAttribute(`uv`,new a(r,2)),i}function j(e,t){let n=e.attributes.position,r=new Float32Array(n.count*3);for(let e=0;e<n.count;e++){let i=t(n.getX(e),n.getY(e),n.getZ(e));typeof i==`number`?r.fill(i,e*3,e*3+3):r.set(i,e*3)}return e.setAttribute(`color`,new a(r,3)),e}function ee(e,t){let n=w(e),r=[[0,.12,0,.74]];for(let e=1;e<t;e++){let i=e/(t-1)*Math.PI*2+n()*.7,a=e%3==0,o=a?.3:.56+n()*.14;r.push([Math.cos(i)*o,a?.5+n()*.1:-.14+n()*.24,Math.sin(i)*o,.42+n()*.13])}return r}var M=(e,t=1)=>.5+.62*O((e+.62)/1.5)*t;function te({seed:t=3,puffs:n=7,detail:r=2,cards:i=64}={}){let a=ee(t,n),o=k(a.map(([e,t,n,i])=>{let a=new s(i,r);a.scale(1,.9,1),a.translate(e,t,n);let o=a.attributes.position,c=a.attributes.normal,l=new p;for(let r=0;r<o.count;r++){let a=o.getX(r)-e,s=o.getY(r)-t,u=o.getZ(r)-n;l.set(a/i+o.getX(r)*.5,s/i+o.getY(r)*.5,u/i+o.getZ(r)*.5).normalize(),c.setXYZ(r,l.x,l.y,l.z)}return j(a,(e,t,n)=>M(t)*(.86+.14*O(Math.hypot(e,t,n))))})),l=w(t*7+1),u=[],d=[],f=[],m=[],h=new p,g=new p,_=new c,v=new e,y=new p;for(let e=0;e<i;e++){let[t,n,r,i]=a[e%a.length],o=l()*Math.PI*2,s=-.5+l()*1.7;g.set(Math.cos(o)*Math.cos(s),Math.sin(s),Math.sin(o)*Math.cos(s)),h.set(t,n,r).addScaledVector(g,i*1.02),_.setFromUnitVectors(new p(0,0,1),g).multiply(new c().setFromEuler(v.set((l()-.5)*1.1,(l()-.5)*1.1,l()*6.28)));let b=.27+l()*.13,x=h.clone().normalize();for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){y.set(e*b,t*b,0).applyQuaternion(_).add(h),u.push(y.x,y.y,y.z),d.push(x.x,x.y,x.z);let n=M(y.y)*1.34;f.push(n,n,n),m.push((e+1)/2,(t+1)/2)}}return{core:o,leaves:A(u,d,f,m)}}function ne(e=!1){return T(128,128,(t,n,r)=>{let i=w(e?19:11);for(let a=0;a<(e?64:58);a++){let o=i()*Math.PI*2,s=Math.sqrt(i())*n*.39,c=Math.round(186+a/60*62+i()*8);if(t.save(),t.translate(n/2+Math.cos(o)*s,r/2+Math.sin(o)*s),t.rotate(e?i()*6.28:o+(i()-.5)),t.fillStyle=`rgb(${c},${c},${c})`,t.beginPath(),e)for(let e=0;e<5;e++){let n=e*1.2566;t.moveTo(0,0),t.arc(Math.cos(n)*4.2,Math.sin(n)*4.2,3.9,0,6.2832)}else t.moveTo(-10,0),t.quadraticCurveTo(0,-7.5,11,0),t.quadraticCurveTo(0,7.5,-10,0);t.fill(),t.restore()}})}function re({petals:e=!1,glow:t=`#000000`,glowAmount:n=1}={}){let r=ne(e),i={vertexColors:!0,emissive:t,emissiveIntensity:n};return{map:r,core:new _(i),leaves:D(new _({...i,map:r,alphaTest:.45,side:2}))}}function ie(){let e=(e,t)=>{let n=e.attributes.position;for(let e=0;e<n.count;e++){let r=n.getY(e);n.setX(e,n.getX(e)+Math.sin(r*3)*t)}return e.computeVertexNormals(),e},t=new v(.055,.115,1,8,5);t.translate(0,.5,0);let n=new v(.1,.17,.12,8);return n.translate(0,.06,0),k([t,n,...[-1,1].map(e=>{let t=new v(.028,.05,.42,6);return t.rotateZ(-e*.7),t.translate(e*.13,.86,0),t})].map(t=>j(e(t,.03),(e,t)=>.62+.45*O(t*1.5)+e*.6)))}function ae(e=10,t=5){let n=w(t),r=[],i=[],a=[],o=[],s=(e,t)=>e.push(t[0],t[1],t[2]);for(let t=0;t<e;t++){let c=t/e*Math.PI*2+(n()-.5)*.3,l=.92+n()*.2,u=t%2?.34:.62,d=t%2?.95:.85,f=Math.cos(c),p=Math.sin(c),m=(e,t)=>{let n=e*l,r=.2*Math.sin(Math.PI*Math.min(1,.14+e*.86))+.012,i=u*e-d*e*e-Math.abs(t)*r*.55;return[f*n-p*t*r,i,p*n+f*t*r]};for(let e=0;e<6;e++){let t=e/6,n=(e+1)/6;for(let e of[-1,1]){let c=[m(t,0),m(n,0),m(n,e),m(t,e)],l=[t,n,n,t],u=[.5,.5,e<0?0:1,e<0?0:1];for(let t of[0,1,2,0,2,3]){s(r,c[t]),i.push(-p*e*.35+f*.25,.9,f*e*.35+p*.25);let n=.55+.5*l[t]+(u[t]===.5?.14:0);a.push(n,n,n*.92),o.push(u[t],l[t])}}}}return A(r,i,a,o)}function oe(){return T(64,256,(e,t,n)=>{e.fillStyle=`#ffffff`,e.fillRect(t/2-3,0,6,n);for(let r=-20;r<n+20;r+=13)for(let n of[-1,1])e.fillStyle=r/13%2?`#e4e4e4`:`#ffffff`,e.beginPath(),e.moveTo(t/2,r+12),e.lineTo(t/2+n*t*.52,r-16),e.lineTo(t/2+n*t*.52,r-9),e.lineTo(t/2,r+24),e.fill()})}function se(){let e=oe();return D(new _({map:e,alphaTest:e?.4:0,side:2,vertexColors:!0}))}function N({green:e=`#2f7d5a`,snow:t=.5,tiers:n=5,points:r=9,seed:i=4}={}){let a=w(i),o=new f(e).multiplyScalar(.55),s=new f(e).multiplyScalar(1.15),c=new f(`#f7fbff`),l=[],u=[],d=[],p=[],m=(e,t,n)=>{l.push(e[0],e[1],e[2]),u.push(...t),d.push(n.r,n.g,n.b),p.push(0,0)};for(let e=0;e<n;e++){let i=e/(n-1),l=.34*(1-i*.72),u=.14+i*.6,d=.3-i*.04,f=r*2,p=a()*6,h=[];for(let e=0;e<f;e++){let t=p+e/f*Math.PI*2,n=e%2==0,r=l*(n?1+a()*.1:.76),i=u+(n?-.035:.012);h.push([Math.cos(t)*r,i,Math.sin(t)*r,n])}let g=[0,u+d,0];for(let e=0;e<f;e++){let n=h[e],r=h[(e+1)%f],i=t*(.75+a()*.5),l=(e,t)=>[e[0]*t,g[1]+(e[1]-g[1])*t,e[2]*t],d=l(n,i),p=l(r,i),_=[n[0]*2.4,.55,n[2]*2.4],v=[r[0]*2.4,.55,r[2]*2.4];m(g,[(n[0]+r[0])*1.2,.8,(n[2]+r[2])*1.2],c),m(p,v,c),m(d,_,c);let y=n[3]?s:o,b=r[3]?s:o;m(d,_,s),m(p,v,s),m(r,v,b),m(d,_,s),m(r,v,b),m(n,_,y),m(n,[0,-1,0],o),m(r,[0,-1,0],o),m([0,u+.05,0],[0,-1,0],o)}}let h=j(new v(.03,.045,.2,7),()=>[.17,.085,.055]);return h.translate(0,.1,0),k([A(l,u,d,p),h])}function P(){let e=[],t=[],n=[],r=[];for(let i of[.3,1.87]){let a=Math.cos(i)*.62,o=Math.sin(i)*.62;for(let[i,s]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]]){e.push(i*a,s,i*o),t.push(0,1,0);let c=s?1.3:.8;n.push(c,c,c),r.push((i+1)/2,s)}}return A(e,t,n,r)}function F(){return T(128,128,(e,t,n)=>{let r=w(29);for(let i=0;i<26;i++){let i=t*(.12+r()*.76),a=n*(.06+r()*.5),o=(r()-.5)*t*.36,s=3.4+r()*3,c=Math.round(196+r()*58);e.fillStyle=`rgb(${c},${c},${c})`,e.beginPath(),e.moveTo(i-s,n),e.quadraticCurveTo(i-s*.3+o*.3,(n+a)/2,i+o,a),e.quadraticCurveTo(i+s+o*.3,(n+a)/2,i+s,n),e.fill()}})}function I(){return T(128,128,(e,t,n)=>{let r=w(37);for(let[i,a]of[[.24,.42],[.52,.2],[.78,.46]]){let o=t*i,s=n*a;e.strokeStyle=`#5a9a4a`,e.lineWidth=5,e.beginPath(),e.moveTo(t*.5+(i-.5)*30,n),e.quadraticCurveTo(o,n*.8,o,s),e.stroke(),e.fillStyle=`#ffffff`;let c=r()*2;for(let t=0;t<6;t++){let n=c+t*1.047;e.beginPath(),e.arc(o+Math.cos(n)*10,s+Math.sin(n)*10,7.6,0,6.2832),e.fill()}e.fillStyle=`#ffd23f`,e.beginPath(),e.arc(o,s,7,0,6.2832),e.fill()}})}function L(e){return D(new _({map:e,alphaTest:e?.42:0,side:2,vertexColors:!0}))}function R(){return T(64,64,(e,t,n)=>{let r=e.createRadialGradient(t/2,n/2,2,t/2,n/2,t/2);r.addColorStop(0,`rgba(255,255,255,1)`),r.addColorStop(.55,`rgba(255,255,255,0.72)`),r.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=r,e.fillRect(0,0,t,n)})}function z(t,n,{own:r=e=>e,y:a=.02,color:o=`#1d1230`,opacity:s=.55}={}){let l=r(new S(2,2));l.rotateX(-Math.PI/2);let u=r(new y({map:r(R()),color:o,transparent:!0,opacity:s,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),d=new i(l,u,t.length);d.renderOrder=1,d.userData.noShadow=!0;let f=Math.hypot(n.x,n.z)||1,m=-n.x/f,h=-n.z/f,g=Math.min(1.1,f/Math.max(.35,n.y)),_=new x,v=new c().setFromEuler(new e(0,Math.atan2(-h,m),0));return t.forEach((e,t)=>{let n=(e.h??e.r)*g*.5;d.setMatrixAt(t,_.compose(new p(e.x+m*n*.8,a,e.z+h*n*.8),v,new p(e.r+n,1,e.r)))}),d}function B(e,{amount:t=.16,scale:n=.045}={}){return e.onBeforeCompile=e=>{e.vertexShader=`varying vec2 vGroundXZ;\n${e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vGroundXZ = (modelMatrix * vec4(position, 1.0)).xz;`)}`,e.fragmentShader=`varying vec2 vGroundXZ;\n${e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
{ vec2 g = vGroundXZ * ${n.toFixed(4)};
  float n = sin(g.x * 1.7 + sin(g.y * 1.3) * 1.6) * sin(g.y * 1.9 + sin(g.x * 1.1) * 1.4) + 0.5 * sin(g.x * 4.3 + g.y * 2.1) * sin(g.y * 5.1 - g.x * 1.7);
  diffuseColor.rgb *= 1.0 + n * ${t.toFixed(3)}; }`)}`},e.customProgramCacheKey=()=>`patches${t}-${n}`,e}function V(e,t=80){let n=new Map,r=new x,a=new f;for(let i=0;i<e.count;i++){e.getMatrixAt(i,r);let a=`${Math.floor(r.elements[12]/t)},${Math.floor(r.elements[14]/t)}`;n.has(a)||n.set(a,[]),n.get(a).push(i)}return[...n.values()].map(t=>{let n=new i(e.geometry,e.material,t.length);return t.forEach((t,i)=>{e.getMatrixAt(t,r),n.setMatrixAt(i,r),e.instanceColor&&(e.getColorAt(t,a),n.setColorAt(i,a))}),n.renderOrder=e.renderOrder,n.computeBoundingSphere(),n})}function H(e,t,n,{seed:r=5,peaks:i=!1,snow:o=0}={}){let s=w(r),c=[],l=[],d=[],p=new f,m=new f(`#ffffff`);for(let r of n){let n=c.length/3,a=[s()*6,s()*6,s()*6],u=new f(r.top),h=new f(r.foot),g=e=>{if(i){let t=(t,n)=>Math.abs((e/(Math.PI*2)*t+n)%1*2-1);return .32+.5*t(9,a[0])*t(5,a[1])+.3*t(17,a[2])+.05*Math.sin(e*41)}return .58+.2*Math.sin(e*5+a[0])+.14*Math.sin(e*9+a[1])+.08*Math.sin(e*17+a[2])};for(let i=0;i<=144;i++){let a=i/144*Math.PI*2,s=g(i===144?0:a),f=e+Math.cos(a)*r.d,_=t+Math.sin(a)*r.d;for(let e=0;e<5;e++){let t=e/4;if(c.push(f,(r.base??-4)+r.h*s*t,_),p.copy(h).lerp(u,t*t*(3-2*t)),o&&s*t>o&&p.lerp(m,.75),l.push(p.r,p.g,p.b),i<144&&e<4){let t=n+i*5+e;d.push(t,t+1,t+5,t+1,t+5+1,t+5)}}}}let h=new g;h.setAttribute(`position`,new a(c,3)),h.setAttribute(`color`,new a(l,3)),h.setIndex(d);let _=new u(h,new y({vertexColors:!0,fog:!1,side:2}));return _.renderOrder=-8,_.frustumCulled=!1,_}function U(e=`#ffffff`,t=`#d9d3f0`){return T(256,128,(n,r,i)=>{let a=w(43),o=(e,t,r,i,a)=>{let[o,s,c]=new f(i).toArray().map(e=>Math.round(255*e**(1/2.2))),l=n.createRadialGradient(e,t-r*.2,r*.2,e,t,r);l.addColorStop(0,`rgba(${o},${s},${c},${a})`),l.addColorStop(.65,`rgba(${o},${s},${c},${a*.8})`),l.addColorStop(1,`rgba(${o},${s},${c},0)`),n.fillStyle=l,n.beginPath(),n.arc(e,t,r,0,6.2832),n.fill()},s=Array.from({length:15},(e,t)=>{let n=(t+.5)/15,o=Math.sin(n*Math.PI);return[r*(.13+n*.74),i*(.72-o*.3*a()),i*(.1+o*.17+a()*.04)]});for(let[e,n,r]of s)o(e,n+5,r,t,.85);for(let[t,n,r]of s)o(t-1,n-r*.28,r*.8,e,.95)})}function W(e,t,n,{count:r=13,dist:i=430,low:o=70,high:s=170,seed:c=8,opacity:l=.92}={}){let d=w(c),f=[],p=[],m=[];for(let e=0;e<r;e++){let t=(e+d()*.6)/r*Math.PI*2,n=o+d()*(s-o),a=55+d()*60,c=a*.5,l=d()<.5,u=Math.cos(t)*i,h=Math.sin(t)*i,g=-Math.sin(t),_=Math.cos(t),v=e*4;for(let[e,t]of[[-1,0],[1,0],[1,1],[-1,1]])f.push(u+g*e*a*.5,n+(t-.5)*c,h+_*e*a*.5),p.push((l?-e:e)*.5+.5,t);m.push(v,v+1,v+2,v,v+2,v+3)}let h=new g;h.setAttribute(`position`,new a(f,3)),h.setAttribute(`uv`,new a(p,2)),h.setIndex(m);let _=new u(h,new y({map:n,transparent:!0,opacity:n?l:0,depthWrite:!1,fog:!1,side:2}));return _.position.set(e,0,t),_.renderOrder=-9,_.frustumCulled=!1,_}var G=new r(-1,1,1,-1,0,1),ce=new class extends g{constructor(){super(),this.setAttribute(`position`,new a([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new a([0,2,0,0,2,0],2))}},K=class{constructor(e){this._mesh=new u(ce,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,G)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};function q(){return{bloom:.45,threshold:1,knee:.35,spread:.9,saturation:1.22,vibrance:.32,contrast:1.12,vignette:.16,fxaa:!0}}function le(e={},t=1){let n=q(),r={...n};for(let t of Object.keys(n))e&&e[t]!==void 0&&(r[t]=e[t]);let i=(e,t,n)=>Math.min(n,Math.max(t,Number.isFinite(e)?e:t));return r.bloom=i(r.bloom,0,2)*i(t,0,2),r.threshold=i(r.threshold,.2,8),r.knee=i(r.knee,.01,2),r.spread=i(r.spread,0,1.5),r.saturation=i(r.saturation,.5,1.6),r.vibrance=i(r.vibrance,0,1),r.contrast=i(r.contrast,.8,1.3),r.vignette=i(r.vignette,0,.5),r.fxaa=!!r.fxaa,r}var J=`precision highp float;
uniform mat4 modelViewMatrix; uniform mat4 projectionMatrix;
attribute vec3 position; attribute vec2 uv;
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,ue=`precision highp float;
uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uThreshold; uniform float uKnee; uniform float uPrefilter;
varying vec2 vUv;
vec3 pre(vec3 c) {
  float br = max(c.r, max(c.g, c.b));
  float soft = clamp(br - uThreshold + uKnee, 0.0, 2.0 * uKnee);
  soft = soft * soft / (4.0 * uKnee + 1e-4);
  return c * (max(soft, br - uThreshold) / max(br, 1e-4));
}
void main() {
  vec2 o = uTexel;
  vec3 s = texture2D(tSrc, vUv).rgb * 4.0;
  s += texture2D(tSrc, vUv + vec2(-o.x, -o.y)).rgb;
  s += texture2D(tSrc, vUv + vec2(o.x, -o.y)).rgb;
  s += texture2D(tSrc, vUv + vec2(-o.x, o.y)).rgb;
  s += texture2D(tSrc, vUv + vec2(o.x, o.y)).rgb;
  s *= 0.125;
  if (uPrefilter > 0.5) s = pre(min(s, vec3(32.0)));
  gl_FragColor = vec4(s, 1.0);
}`,de=`precision highp float;
uniform sampler2D tSrc; uniform sampler2D tBase; uniform vec2 uTexel; uniform float uSpread;
varying vec2 vUv;
void main() {
  vec2 o = uTexel;
  vec3 s = texture2D(tSrc, vUv + vec2(-2.0 * o.x, 0.0)).rgb;
  s += texture2D(tSrc, vUv + vec2(-o.x, o.y)).rgb * 2.0;
  s += texture2D(tSrc, vUv + vec2(0.0, 2.0 * o.y)).rgb;
  s += texture2D(tSrc, vUv + vec2(o.x, o.y)).rgb * 2.0;
  s += texture2D(tSrc, vUv + vec2(2.0 * o.x, 0.0)).rgb;
  s += texture2D(tSrc, vUv + vec2(o.x, -o.y)).rgb * 2.0;
  s += texture2D(tSrc, vUv + vec2(0.0, -2.0 * o.y)).rgb;
  s += texture2D(tSrc, vUv + vec2(-o.x, -o.y)).rgb * 2.0;
  gl_FragColor = vec4(texture2D(tBase, vUv).rgb + s / 12.0 * uSpread, 1.0);
}`,fe=`precision highp float;
uniform sampler2D tScene; uniform sampler2D tBloom; uniform vec2 uTexel;
uniform float uBloom; uniform float uSaturation; uniform float uVibrance; uniform float uContrast;
uniform float uVignette; uniform float uFxaa;
#include <tonemapping_pars_fragment>
#include <colorspace_pars_fragment>
varying vec2 vUv;
float lum(vec3 c) { float l = dot(c, vec3(0.299, 0.587, 0.114)); return l / (1.0 + l); }
vec3 fxaa(vec2 uv) {
  vec3 nw = texture2D(tScene, uv + vec2(-1.0, -1.0) * uTexel).rgb;
  vec3 ne = texture2D(tScene, uv + vec2(1.0, -1.0) * uTexel).rgb;
  vec3 sw = texture2D(tScene, uv + vec2(-1.0, 1.0) * uTexel).rgb;
  vec3 se = texture2D(tScene, uv + vec2(1.0, 1.0) * uTexel).rgb;
  vec3 m = texture2D(tScene, uv).rgb;
  float lNW = lum(nw), lNE = lum(ne), lSW = lum(sw), lSE = lum(se), lM = lum(m);
  float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
  float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
  if (lMax - lMin < max(0.0312, lMax * 0.125)) return m; // flat area: no work
  vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), ((lNW + lSW) - (lNE + lSE)));
  float reduce = max((lNW + lNE + lSW + lSE) * 0.03125, 1.0 / 128.0);
  float rcpMin = 1.0 / (min(abs(dir.x), abs(dir.y)) + reduce);
  dir = clamp(dir * rcpMin, vec2(-8.0), vec2(8.0)) * uTexel;
  vec3 a = 0.5 * (texture2D(tScene, uv + dir * (1.0 / 3.0 - 0.5)).rgb + texture2D(tScene, uv + dir * (2.0 / 3.0 - 0.5)).rgb);
  vec3 b = a * 0.5 + 0.25 * (texture2D(tScene, uv - dir * 0.5).rgb + texture2D(tScene, uv + dir * 0.5).rgb);
  float lB = lum(b);
  return (lB < lMin || lB > lMax) ? a : b;
}
void main() {
  vec3 c = uFxaa > 0.5 ? fxaa(vUv) : texture2D(tScene, vUv).rgb;
  c += texture2D(tBloom, vUv).rgb * uBloom;
  #if defined( ACES_FILMIC_TONE_MAPPING )
    c = ACESFilmicToneMapping(c);
  #elif defined( AGX_TONE_MAPPING )
    c = AgXToneMapping(c);
  #elif defined( NEUTRAL_TONE_MAPPING )
    c = NeutralToneMapping(c);
  #elif defined( REINHARD_TONE_MAPPING )
    c = ReinhardToneMapping(c);
  #elif defined( CINEON_TONE_MAPPING )
    c = CineonToneMapping(c);
  #elif defined( LINEAR_TONE_MAPPING )
    c = LinearToneMapping(c);
  #endif
  // vibrance: lift the dull colours more than the already-vivid ones
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  float mx = max(c.r, max(c.g, c.b));
  float sat = (mx - min(c.r, min(c.g, c.b))) / max(mx, 1e-4);
  c = max(mix(vec3(l), c, uSaturation + uVibrance * (1.0 - sat)), 0.0);
  vec4 o = vec4(c, 1.0);
  #ifdef SRGB_TRANSFER
    o = sRGBTransferOETF(o);
  #endif
  o.rgb = clamp((o.rgb - 0.5) * uContrast + 0.5, 0.0, 1.0);
  vec2 d = vUv - 0.5;
  o.rgb *= 1.0 - uVignette * smoothstep(0.32, 0.78, length(d * vec2(1.1, 1.0)));
  // a touch of dither so 8-bit output does not band in soft gradients
  float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  o.rgb += (n - 0.5) / 255.0;
  gl_FragColor = o;
}`,pe=new Map([[4,`ACES_FILMIC_TONE_MAPPING`],[6,`AGX_TONE_MAPPING`],[7,`NEUTRAL_TONE_MAPPING`],[2,`REINHARD_TONE_MAPPING`],[3,`CINEON_TONE_MAPPING`],[1,`LINEAR_TONE_MAPPING`]]);function Y(e){try{let t=e.extensions;return!(e.capabilities.isWebGL2===!1||!t.has(`EXT_color_buffer_half_float`)&&!t.has(`EXT_color_buffer_float`))}catch{return!1}}var X=4;function me(e,r={}){let i={...q(),...r},a={type:n,format:l,minFilter:h,magFilter:h,depthBuffer:!1,generateMipmaps:!1},s=new b(1,1,{...a,depthBuffer:!0}),c=Array.from({length:X},()=>new b(1,1,a)),u=Array.from({length:3},()=>new b(1,1,a)),f=new t({vertexShader:J,fragmentShader:ue,depthTest:!1,depthWrite:!1,uniforms:{tSrc:{value:null},uTexel:{value:new m},uThreshold:{value:i.threshold},uKnee:{value:i.knee},uPrefilter:{value:0}}}),p=new t({vertexShader:J,fragmentShader:de,depthTest:!1,depthWrite:!1,uniforms:{tSrc:{value:null},tBase:{value:null},uTexel:{value:new m},uSpread:{value:i.spread}}}),g=new t({vertexShader:J,fragmentShader:fe,depthTest:!1,depthWrite:!1,uniforms:{tScene:{value:s.texture},tBloom:{value:null},uTexel:{value:new m},toneMappingExposure:{value:1},uBloom:{value:i.bloom},uSaturation:{value:i.saturation},uVibrance:{value:i.vibrance},uContrast:{value:i.contrast},uVignette:{value:i.vignette},uFxaa:{value:+!!i.fxaa}}}),_=new K(f),v=new K(p),y=new K(g),x=null,S=null,C=1,w=1;function T(){let t=d.getTransfer(e.outputColorSpace)===o;if(x===e.toneMapping&&S===t)return;x=e.toneMapping,S=t;let n={};t&&(n.SRGB_TRANSFER=``);let r=pe.get(x);r&&(n[r]=``),g.defines=n,g.needsUpdate=!0}function E(e,t){if(e=Math.max(1,Math.round(e)),t=Math.max(1,Math.round(t)),e===C&&t===w)return;C=e,w=t,s.setSize(e,t);let n=e,r=t;for(let e=0;e<X;e++)n=Math.max(1,Math.round(n/2)),r=Math.max(1,Math.round(r/2)),c[e].setSize(n,r),e<3&&u[e].setSize(n,r);g.uniforms.uTexel.value.set(1/e,1/t)}function D(){let t=s;for(let n=0;n<X;n++)f.uniforms.tSrc.value=t.texture,f.uniforms.uTexel.value.set(1/t.width,1/t.height),f.uniforms.uPrefilter.value=+(n===0),e.setRenderTarget(c[n]),_.render(e),t=c[n];for(let n=2;n>=0;n--)p.uniforms.tSrc.value=t.texture,p.uniforms.tBase.value=c[n].texture,p.uniforms.uTexel.value.set(.5/t.width,.5/t.height),e.setRenderTarget(u[n]),v.render(e),t=u[n];return t}function O(t,n,r=null){T();let a=e.getRenderTarget();if(e.setRenderTarget(s),e.render(t,n),g.uniforms.tBloom.value=i.bloom>0?D().texture:c[3].texture,g.uniforms.toneMappingExposure.value=e.toneMappingExposure,e.setRenderTarget(a),y.render(e),r){let t=e.autoClear;e.autoClear=!1,e.render(r,n),e.autoClear=t}}function k(e){Object.assign(i,e),f.uniforms.uThreshold.value=i.threshold,f.uniforms.uKnee.value=i.knee,p.uniforms.uSpread.value=i.spread;let t=g.uniforms;t.uBloom.value=i.bloom,t.uSaturation.value=i.saturation,t.uVibrance.value=i.vibrance,t.uContrast.value=i.contrast,t.uVignette.value=i.vignette,t.uFxaa.value=+!!i.fxaa}function A(){T();let t=e.getRenderTarget();try{e.setRenderTarget(c[3]),_.render(e),e.setRenderTarget(u[2]),v.render(e),e.setRenderTarget(null),g.uniforms.tBloom.value=u[0].texture,y.render(e)}catch{}e.setRenderTarget(t)}function j(){s.dispose();for(let e of[...c,...u])e.dispose();for(let e of[f,p,g])e.dispose();for(let e of[_,v,y])e.dispose()}return{setSize:E,render:O,setGrade:k,prewarm:A,dispose:j,get grade(){return{...i}},get target(){return s}}}var Z=`vec3 CustomToneMapping( vec3 color ) { return color; }`,Q=`vec3 CustomToneMapping( vec3 color ) {
  vec3 c = ACESFilmicToneMapping( color );
  float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
  c = clamp( mix( vec3( l ), c, 1.12 ), 0.0, 1.0 );
  return c * ( 0.94 + 0.1 * l );
}`,$=C.tonemapping_pars_fragment,he=$.includes(Z)||$.includes(Q);$.includes(Z)&&(C.tonemapping_pars_fragment=$.replace(Z,Q));function ge(e){return!e&&he?5:4}export{N as _,B as a,P as b,te as c,se as d,F as f,ae as g,j as h,le as i,re as l,H as m,me as n,W as o,z as p,Y as r,U as s,ge as t,I as u,V as v,L as x,ie as y};