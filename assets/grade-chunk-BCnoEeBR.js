import{C as e,Dt as t,Et as n,H as r,Jn as i,Kt as a,Ln as o,Ot as s,Q as c,R as l,Ut as u,X as d,Zt as f,br as p,c as m,in as h,jt as g,k as _,mt as v,r as y,tt as b,v as x,w as ee,wr as S,yr as C}from"./toon-Dvu3SyIF.js";import{n as w}from"./three.module-C0FvyxZI.js";var T=w.normal_fragment_begin.replace(/gl_FrontFacing \? 1\.0 : - ?1\.0/,`1.0`);function E(e){return e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,T)},e.customProgramCacheKey=()=>`lit-both-sides`,e}var D=e=>Math.min(1,Math.max(0,e));function O(e){let t=[],n=[],r=[],i=[];for(let a of e){let e=a.index?a.toNonIndexed():a,o=e.attributes.position.count;for(let i=0;i<o*3;i++)t.push(e.attributes.position.array[i]),n.push(e.attributes.normal.array[i]),r.push(e.attributes.color?e.attributes.color.array[i]:1);for(let t=0;t<o*2;t++)i.push(e.attributes.uv?e.attributes.uv.array[t]:0);e!==a&&e.dispose(),a.dispose()}return k(t,n,r,i)}function k(e,t,n,i){let a=new x;return a.setAttribute(`position`,new r(e,3)),a.setAttribute(`normal`,new r(t,3)),a.setAttribute(`color`,new r(n,3)),a.setAttribute(`uv`,new r(i,2)),a}function A(e,t){let n=e.attributes.position,i=new Float32Array(n.count*3);for(let e=0;e<n.count;e++){let r=t(n.getX(e),n.getY(e),n.getZ(e));typeof r==`number`?i.fill(r,e*3,e*3+3):i.set(r,e*3)}return e.setAttribute(`color`,new r(i,3)),e}function te(e,t){let n=m(e),r=[[0,.12,0,.74]];for(let e=1;e<t;e++){let i=e/(t-1)*Math.PI*2+n()*.7,a=e%3==0,o=a?.3:.56+n()*.14;r.push([Math.cos(i)*o,a?.5+n()*.1:-.14+n()*.24,Math.sin(i)*o,.42+n()*.13])}return r}var j=(e,t=1)=>.5+.62*D((e+.62)/1.5)*t;function ne({seed:e=3,puffs:t=7,detail:n=2,cards:r=64}={}){let i=te(e,t),a=O(i.map(([e,t,r,i])=>{let a=new c(i,n);a.scale(1,.9,1),a.translate(e,t,r);let o=a.attributes.position,s=a.attributes.normal,l=new p;for(let n=0;n<o.count;n++){let a=o.getX(n)-e,c=o.getY(n)-t,u=o.getZ(n)-r;l.set(a/i+o.getX(n)*.5,c/i+o.getY(n)*.5,u/i+o.getZ(n)*.5).normalize(),s.setXYZ(n,l.x,l.y,l.z)}return A(a,(e,t,n)=>j(t)*(.86+.14*D(Math.hypot(e,t,n))))})),o=m(e*7+1),s=[],u=[],d=[],h=[],g=new p,_=new p,v=new f,y=new l,b=new p;for(let e=0;e<r;e++){let[t,n,r,a]=i[e%i.length],c=o()*Math.PI*2,l=-.5+o()*1.7;_.set(Math.cos(c)*Math.cos(l),Math.sin(l),Math.sin(c)*Math.cos(l)),g.set(t,n,r).addScaledVector(_,a*1.02),v.setFromUnitVectors(new p(0,0,1),_).multiply(new f().setFromEuler(y.set((o()-.5)*1.1,(o()-.5)*1.1,o()*6.28)));let m=.27+o()*.13,x=g.clone().normalize();for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){b.set(e*m,t*m,0).applyQuaternion(v).add(g),s.push(b.x,b.y,b.z),u.push(x.x,x.y,x.z);let n=j(b.y)*1.34;d.push(n,n,n),h.push((e+1)/2,(t+1)/2)}}return{core:a,leaves:k(s,u,d,h)}}function re(e=!1){return y(128,128,(t,n,r)=>{let i=m(e?19:11);for(let a=0;a<(e?64:58);a++){let o=i()*Math.PI*2,s=Math.sqrt(i())*n*.39,c=Math.round(186+a/60*62+i()*8);if(t.save(),t.translate(n/2+Math.cos(o)*s,r/2+Math.sin(o)*s),t.rotate(e?i()*6.28:o+(i()-.5)),t.fillStyle=`rgb(${c},${c},${c})`,t.beginPath(),e)for(let e=0;e<5;e++){let n=e*1.2566;t.moveTo(0,0),t.arc(Math.cos(n)*4.2,Math.sin(n)*4.2,3.9,0,6.2832)}else t.moveTo(-10,0),t.quadraticCurveTo(0,-7.5,11,0),t.quadraticCurveTo(0,7.5,-10,0);t.fill(),t.restore()}})}function ie({petals:e=!1,glow:t=`#000000`,glowAmount:n=1}={}){let r=re(e),i={vertexColors:!0,emissive:t,emissiveIntensity:n};return{map:r,core:new g(i),leaves:E(new g({...i,map:r,alphaTest:.45,side:2}))}}function ae(){let e=(e,t)=>{let n=e.attributes.position;for(let e=0;e<n.count;e++){let r=n.getY(e);n.setX(e,n.getX(e)+Math.sin(r*3)*t)}return e.computeVertexNormals(),e},t=new _(.055,.115,1,8,5);t.translate(0,.5,0);let n=new _(.1,.17,.12,8);return n.translate(0,.06,0),O([t,n,...[-1,1].map(e=>{let t=new _(.028,.05,.42,6);return t.rotateZ(-e*.7),t.translate(e*.13,.86,0),t})].map(t=>A(e(t,.03),(e,t)=>.62+.45*D(t*1.5)+e*.6)))}function oe(e=10,t=5){let n=m(t),r=[],i=[],a=[],o=[],s=(e,t)=>e.push(t[0],t[1],t[2]);for(let t=0;t<e;t++){let c=t/e*Math.PI*2+(n()-.5)*.3,l=.92+n()*.2,u=t%2?.34:.62,d=t%2?.95:.85,f=Math.cos(c),p=Math.sin(c),m=(e,t)=>{let n=e*l,r=.2*Math.sin(Math.PI*Math.min(1,.14+e*.86))+.012,i=u*e-d*e*e-Math.abs(t)*r*.55;return[f*n-p*t*r,i,p*n+f*t*r]};for(let e=0;e<6;e++){let t=e/6,n=(e+1)/6;for(let e of[-1,1]){let c=[m(t,0),m(n,0),m(n,e),m(t,e)],l=[t,n,n,t],u=[.5,.5,e<0?0:1,e<0?0:1];for(let t of[0,1,2,0,2,3]){s(r,c[t]),i.push(-p*e*.35+f*.25,.9,f*e*.35+p*.25);let n=.55+.5*l[t]+(u[t]===.5?.14:0);a.push(n,n,n*.92),o.push(u[t],l[t])}}}}return k(r,i,a,o)}function se(){return y(64,256,(e,t,n)=>{e.fillStyle=`#ffffff`,e.fillRect(t/2-3,0,6,n);for(let r=-20;r<n+20;r+=13)for(let n of[-1,1])e.fillStyle=r/13%2?`#e4e4e4`:`#ffffff`,e.beginPath(),e.moveTo(t/2,r+12),e.lineTo(t/2+n*t*.52,r-16),e.lineTo(t/2+n*t*.52,r-9),e.lineTo(t/2,r+24),e.fill()})}function M(){let e=se();return E(new g({map:e,alphaTest:e?.4:0,side:2,vertexColors:!0}))}function N({green:t=`#2f7d5a`,snow:n=.5,tiers:r=5,points:i=9,seed:a=4}={}){let o=m(a),s=new e(t).multiplyScalar(.55),c=new e(t).multiplyScalar(1.15),l=new e(`#f7fbff`),u=[],d=[],f=[],p=[],h=(e,t,n)=>{u.push(e[0],e[1],e[2]),d.push(...t),f.push(n.r,n.g,n.b),p.push(0,0)};for(let e=0;e<r;e++){let t=e/(r-1),a=.34*(1-t*.72),u=.14+t*.6,d=.3-t*.04,f=i*2,p=o()*6,m=[];for(let e=0;e<f;e++){let t=p+e/f*Math.PI*2,n=e%2==0,r=a*(n?1+o()*.1:.76),i=u+(n?-.035:.012);m.push([Math.cos(t)*r,i,Math.sin(t)*r,n])}let g=[0,u+d,0];for(let e=0;e<f;e++){let t=m[e],r=m[(e+1)%f],i=n*(.75+o()*.5),a=(e,t)=>[e[0]*t,g[1]+(e[1]-g[1])*t,e[2]*t],d=a(t,i),p=a(r,i),_=[t[0]*2.4,.55,t[2]*2.4],v=[r[0]*2.4,.55,r[2]*2.4];h(g,[(t[0]+r[0])*1.2,.8,(t[2]+r[2])*1.2],l),h(p,v,l),h(d,_,l);let y=t[3]?c:s,b=r[3]?c:s;h(d,_,c),h(p,v,c),h(r,v,b),h(d,_,c),h(r,v,b),h(t,_,y),h(t,[0,-1,0],s),h(r,[0,-1,0],s),h([0,u+.05,0],[0,-1,0],s)}}let g=A(new _(.03,.045,.2,7),()=>[.17,.085,.055]);return g.translate(0,.1,0),O([k(u,d,f,p),g])}function P(){let e=[],t=[],n=[],r=[];for(let i of[.3,1.87]){let a=Math.cos(i)*.62,o=Math.sin(i)*.62;for(let[i,s]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]]){e.push(i*a,s,i*o),t.push(0,1,0);let c=s?1.3:.8;n.push(c,c,c),r.push((i+1)/2,s)}}return k(e,t,n,r)}function F(){return y(128,128,(e,t,n)=>{let r=m(29);for(let i=0;i<26;i++){let i=t*(.12+r()*.76),a=n*(.06+r()*.5),o=(r()-.5)*t*.36,s=3.4+r()*3,c=Math.round(196+r()*58);e.fillStyle=`rgb(${c},${c},${c})`,e.beginPath(),e.moveTo(i-s,n),e.quadraticCurveTo(i-s*.3+o*.3,(n+a)/2,i+o,a),e.quadraticCurveTo(i+s+o*.3,(n+a)/2,i+s,n),e.fill()}})}function I(){return y(128,128,(e,t,n)=>{let r=m(37);for(let[i,a]of[[.24,.42],[.52,.2],[.78,.46]]){let o=t*i,s=n*a;e.strokeStyle=`#5a9a4a`,e.lineWidth=5,e.beginPath(),e.moveTo(t*.5+(i-.5)*30,n),e.quadraticCurveTo(o,n*.8,o,s),e.stroke(),e.fillStyle=`#ffffff`;let c=r()*2;for(let t=0;t<6;t++){let n=c+t*1.047;e.beginPath(),e.arc(o+Math.cos(n)*10,s+Math.sin(n)*10,7.6,0,6.2832),e.fill()}e.fillStyle=`#ffd23f`,e.beginPath(),e.arc(o,s,7,0,6.2832),e.fill()}})}function L(e){return E(new g({map:e,alphaTest:e?.42:0,side:2,vertexColors:!0}))}function R(){return y(64,64,(e,t,n)=>{let r=e.createRadialGradient(t/2,n/2,2,t/2,n/2,t/2);r.addColorStop(0,`rgba(255,255,255,1)`),r.addColorStop(.55,`rgba(255,255,255,0.72)`),r.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=r,e.fillRect(0,0,t,n)})}function z(e,t,{own:r=e=>e,y:i=.02,color:o=`#1d1230`,opacity:c=.55}={}){let u=r(new a(2,2));u.rotateX(-Math.PI/2);let d=r(new s({map:r(R()),color:o,transparent:!0,opacity:c,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),m=new b(u,d,e.length);m.renderOrder=1,m.userData.noShadow=!0;let h=Math.hypot(t.x,t.z)||1,g=-t.x/h,_=-t.z/h,v=Math.min(1.1,h/Math.max(.35,t.y)),y=new n,x=new f().setFromEuler(new l(0,Math.atan2(-_,g),0));return e.forEach((e,t)=>{let n=(e.h??e.r)*v*.5;m.setMatrixAt(t,y.compose(new p(e.x+g*n*.8,i,e.z+_*n*.8),x,new p(e.r+n,1,e.r)))}),m}function B(e,{amount:t=.16,scale:n=.045}={}){return e.onBeforeCompile=e=>{e.vertexShader=`varying vec2 vGroundXZ;\n${e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vGroundXZ = (modelMatrix * vec4(position, 1.0)).xz;`)}`,e.fragmentShader=`varying vec2 vGroundXZ;\n${e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
{ vec2 g = vGroundXZ * ${n.toFixed(4)};
  float n = sin(g.x * 1.7 + sin(g.y * 1.3) * 1.6) * sin(g.y * 1.9 + sin(g.x * 1.1) * 1.4) + 0.5 * sin(g.x * 4.3 + g.y * 2.1) * sin(g.y * 5.1 - g.x * 1.7);
  diffuseColor.rgb *= 1.0 + n * ${t.toFixed(3)}; }`)}`},e.customProgramCacheKey=()=>`patches${t}-${n}`,e}function V(t,r=80){let i=new Map,a=new n,o=new e;for(let e=0;e<t.count;e++){t.getMatrixAt(e,a);let n=`${Math.floor(a.elements[12]/r)},${Math.floor(a.elements[14]/r)}`;i.has(n)||i.set(n,[]),i.get(n).push(e)}return[...i.values()].map(e=>{let n=new b(t.geometry,t.material,e.length);return e.forEach((e,r)=>{t.getMatrixAt(e,a),n.setMatrixAt(r,a),t.instanceColor&&(t.getColorAt(e,o),n.setColorAt(r,o))}),n.renderOrder=t.renderOrder,n.computeBoundingSphere(),n})}function H(n,i,a,{seed:o=5,peaks:c=!1,snow:l=0}={}){let u=m(o),d=[],f=[],p=[],h=new e,g=new e(`#ffffff`);for(let t of a){let r=d.length/3,a=[u()*6,u()*6,u()*6],o=new e(t.top),s=new e(t.foot),m=e=>{if(c){let t=(t,n)=>Math.abs((e/(Math.PI*2)*t+n)%1*2-1);return .32+.5*t(9,a[0])*t(5,a[1])+.3*t(17,a[2])+.05*Math.sin(e*41)}return .58+.2*Math.sin(e*5+a[0])+.14*Math.sin(e*9+a[1])+.08*Math.sin(e*17+a[2])};for(let e=0;e<=144;e++){let a=e/144*Math.PI*2,c=m(e===144?0:a),u=n+Math.cos(a)*t.d,_=i+Math.sin(a)*t.d;for(let n=0;n<5;n++){let i=n/4;if(d.push(u,(t.base??-4)+t.h*c*i,_),h.copy(s).lerp(o,i*i*(3-2*i)),l&&c*i>l&&h.lerp(g,.75),f.push(h.r,h.g,h.b),e<144&&n<4){let t=r+e*5+n;p.push(t,t+1,t+5,t+1,t+5+1,t+5)}}}}let _=new x;_.setAttribute(`position`,new r(d,3)),_.setAttribute(`color`,new r(f,3)),_.setIndex(p);let v=new t(_,new s({vertexColors:!0,fog:!1,side:2}));return v.renderOrder=-8,v.frustumCulled=!1,v}function U(t=`#ffffff`,n=`#d9d3f0`){return y(256,128,(r,i,a)=>{let o=m(43),s=(t,n,i,a,o)=>{let[s,c,l]=new e(a).toArray().map(e=>Math.round(255*e**(1/2.2))),u=r.createRadialGradient(t,n-i*.2,i*.2,t,n,i);u.addColorStop(0,`rgba(${s},${c},${l},${o})`),u.addColorStop(.65,`rgba(${s},${c},${l},${o*.8})`),u.addColorStop(1,`rgba(${s},${c},${l},0)`),r.fillStyle=u,r.beginPath(),r.arc(t,n,i,0,6.2832),r.fill()},c=Array.from({length:15},(e,t)=>{let n=(t+.5)/15,r=Math.sin(n*Math.PI);return[i*(.13+n*.74),a*(.72-r*.3*o()),a*(.1+r*.17+o()*.04)]});for(let[e,t,r]of c)s(e,t+5,r,n,.85);for(let[e,n,r]of c)s(e-1,n-r*.28,r*.8,t,.95)})}function W(e,n,i,{count:a=13,dist:o=430,low:c=70,high:l=170,seed:u=8,opacity:d=.92}={}){let f=m(u),p=[],h=[],g=[];for(let e=0;e<a;e++){let t=(e+f()*.6)/a*Math.PI*2,n=c+f()*(l-c),r=55+f()*60,i=r*.5,s=f()<.5,u=Math.cos(t)*o,d=Math.sin(t)*o,m=-Math.sin(t),_=Math.cos(t),v=e*4;for(let[e,t]of[[-1,0],[1,0],[1,1],[-1,1]])p.push(u+m*e*r*.5,n+(t-.5)*i,d+_*e*r*.5),h.push((s?-e:e)*.5+.5,t);g.push(v,v+1,v+2,v,v+2,v+3)}let _=new x;_.setAttribute(`position`,new r(p,3)),_.setAttribute(`uv`,new r(h,2)),_.setIndex(g);let v=new t(_,new s({map:i,transparent:!0,opacity:i?d:0,depthWrite:!1,fog:!1,side:2}));return v.position.set(e,0,n),v.renderOrder=-9,v.frustumCulled=!1,v}var G=new u(-1,1,1,-1,0,1),ce=new class extends x{constructor(){super(),this.setAttribute(`position`,new r([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new r([0,2,0,0,2,0],2))}},K=class{constructor(e){this._mesh=new t(ce,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,G)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};function q(){return{bloom:.45,threshold:1,knee:.35,spread:.9,saturation:1.22,vibrance:.32,contrast:1.12,vignette:.16,fxaa:!0}}function le(e={},t=1){let n=q(),r={...n};for(let t of Object.keys(n))e&&e[t]!==void 0&&(r[t]=e[t]);let i=(e,t,n)=>Math.min(n,Math.max(t,Number.isFinite(e)?e:t));return r.bloom=i(r.bloom,0,2)*i(t,0,2),r.threshold=i(r.threshold,.2,8),r.knee=i(r.knee,.01,2),r.spread=i(r.spread,0,1.5),r.saturation=i(r.saturation,.5,1.6),r.vibrance=i(r.vibrance,0,1),r.contrast=i(r.contrast,.8,1.3),r.vignette=i(r.vignette,0,.5),r.fxaa=!!r.fxaa,r}var J=`precision highp float;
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
}`,pe=new Map([[4,`ACES_FILMIC_TONE_MAPPING`],[6,`AGX_TONE_MAPPING`],[7,`NEUTRAL_TONE_MAPPING`],[2,`REINHARD_TONE_MAPPING`],[3,`CINEON_TONE_MAPPING`],[1,`LINEAR_TONE_MAPPING`]]);function Y(e){try{let t=e.extensions;return!(e.capabilities.isWebGL2===!1||!t.has(`EXT_color_buffer_half_float`)&&!t.has(`EXT_color_buffer_float`))}catch{return!1}}var X=4;function me(e,t={}){let n={...q(),...t},r={type:d,format:h,minFilter:v,magFilter:v,depthBuffer:!1,generateMipmaps:!1},a=new S(1,1,{...r,depthBuffer:!0}),s=Array.from({length:X},()=>new S(1,1,r)),c=Array.from({length:3},()=>new S(1,1,r)),l=new o({vertexShader:J,fragmentShader:ue,depthTest:!1,depthWrite:!1,uniforms:{tSrc:{value:null},uTexel:{value:new C},uThreshold:{value:n.threshold},uKnee:{value:n.knee},uPrefilter:{value:0}}}),u=new o({vertexShader:J,fragmentShader:de,depthTest:!1,depthWrite:!1,uniforms:{tSrc:{value:null},tBase:{value:null},uTexel:{value:new C},uSpread:{value:n.spread}}}),f=new o({vertexShader:J,fragmentShader:fe,depthTest:!1,depthWrite:!1,uniforms:{tScene:{value:a.texture},tBloom:{value:null},uTexel:{value:new C},toneMappingExposure:{value:1},uBloom:{value:n.bloom},uSaturation:{value:n.saturation},uVibrance:{value:n.vibrance},uContrast:{value:n.contrast},uVignette:{value:n.vignette},uFxaa:{value:+!!n.fxaa}}}),p=new K(l),m=new K(u),g=new K(f),_=null,y=null,b=1,x=1;function w(){let t=ee.getTransfer(e.outputColorSpace)===i;if(_===e.toneMapping&&y===t)return;_=e.toneMapping,y=t;let n={};t&&(n.SRGB_TRANSFER=``);let r=pe.get(_);r&&(n[r]=``),f.defines=n,f.needsUpdate=!0}function T(e,t){if(e=Math.max(1,Math.round(e)),t=Math.max(1,Math.round(t)),e===b&&t===x)return;b=e,x=t,a.setSize(e,t);let n=e,r=t;for(let e=0;e<X;e++)n=Math.max(1,Math.round(n/2)),r=Math.max(1,Math.round(r/2)),s[e].setSize(n,r),e<3&&c[e].setSize(n,r);f.uniforms.uTexel.value.set(1/e,1/t)}function E(){let t=a;for(let n=0;n<X;n++)l.uniforms.tSrc.value=t.texture,l.uniforms.uTexel.value.set(1/t.width,1/t.height),l.uniforms.uPrefilter.value=+(n===0),e.setRenderTarget(s[n]),p.render(e),t=s[n];for(let n=2;n>=0;n--)u.uniforms.tSrc.value=t.texture,u.uniforms.tBase.value=s[n].texture,u.uniforms.uTexel.value.set(.5/t.width,.5/t.height),e.setRenderTarget(c[n]),m.render(e),t=c[n];return t}function D(t,r,i=null){w();let o=e.getRenderTarget();if(e.setRenderTarget(a),e.render(t,r),f.uniforms.tBloom.value=n.bloom>0?E().texture:s[3].texture,f.uniforms.toneMappingExposure.value=e.toneMappingExposure,e.setRenderTarget(o),g.render(e),i){let t=e.autoClear;e.autoClear=!1,e.render(i,r),e.autoClear=t}}function O(e){Object.assign(n,e),l.uniforms.uThreshold.value=n.threshold,l.uniforms.uKnee.value=n.knee,u.uniforms.uSpread.value=n.spread;let t=f.uniforms;t.uBloom.value=n.bloom,t.uSaturation.value=n.saturation,t.uVibrance.value=n.vibrance,t.uContrast.value=n.contrast,t.uVignette.value=n.vignette,t.uFxaa.value=+!!n.fxaa}function k(){w();let t=e.getRenderTarget();try{e.setRenderTarget(s[3]),p.render(e),e.setRenderTarget(c[2]),m.render(e),e.setRenderTarget(null),f.uniforms.tBloom.value=c[0].texture,g.render(e)}catch{}e.setRenderTarget(t)}function A(){a.dispose();for(let e of[...s,...c])e.dispose();for(let e of[l,u,f])e.dispose();for(let e of[p,m,g])e.dispose()}return{setSize:T,render:D,setGrade:O,prewarm:k,dispose:A,get grade(){return{...n}},get target(){return a}}}var Z=`vec3 CustomToneMapping( vec3 color ) { return color; }`,Q=`vec3 CustomToneMapping( vec3 color ) {
  vec3 c = ACESFilmicToneMapping( color );
  float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
  c = clamp( mix( vec3( l ), c, 1.12 ), 0.0, 1.0 );
  return c * ( 0.94 + 0.1 * l );
}`,$=w.tonemapping_pars_fragment,he=$.includes(Z)||$.includes(Q);$.includes(Z)&&(w.tonemapping_pars_fragment=$.replace(Z,Q));function ge(e){return!e&&he?5:4}export{N as _,B as a,P as b,ne as c,M as d,F as f,oe as g,A as h,le as i,ie as l,H as m,me as n,W as o,z as p,Y as r,U as s,ge as t,I as u,V as v,L as x,ae as y};