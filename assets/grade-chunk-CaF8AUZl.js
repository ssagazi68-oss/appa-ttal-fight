import{A as e,Bt as t,Ct as n,Fn as r,J as i,K as a,N as o,Ot as s,Q as c,R as l,Tr as u,Tt as d,Wt as f,Yt as p,d as m,dt as h,kr as g,nn as _,qn as v,v as y,w as b,wr as x,wt as S,y as ee}from"./three.core-C_FybgmX.js";import{n as C}from"./three.module-D32dIPIb.js";import{c as w,r as T}from"./toon-CGbUOwsc.js";var E=C.normal_fragment_begin.replace(/gl_FrontFacing \? 1\.0 : - ?1\.0/,`1.0`);function D(e){return e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,E)},e.customProgramCacheKey=()=>`lit-both-sides`,e}var O=e=>Math.min(1,Math.max(0,e));function k(e){let t=[],n=[],r=[],i=[];for(let a of e){let e=a.index?a.toNonIndexed():a,o=e.attributes.position.count;for(let i=0;i<o*3;i++)t.push(e.attributes.position.array[i]),n.push(e.attributes.normal.array[i]),r.push(e.attributes.color?e.attributes.color.array[i]:1);for(let t=0;t<o*2;t++)i.push(e.attributes.uv?e.attributes.uv.array[t]:0);e!==a&&e.dispose(),a.dispose()}return A(t,n,r,i)}function A(e,t,n,r){let i=new m;return i.setAttribute(`position`,new l(e,3)),i.setAttribute(`normal`,new l(t,3)),i.setAttribute(`color`,new l(n,3)),i.setAttribute(`uv`,new l(r,2)),i}function j(e,t){let n=e.attributes.position,r=new Float32Array(n.count*3);for(let e=0;e<n.count;e++){let i=t(n.getX(e),n.getY(e),n.getZ(e));typeof i==`number`?r.fill(i,e*3,e*3+3):r.set(i,e*3)}return e.setAttribute(`color`,new l(r,3)),e}function M(e,t){let n=w(e),r=[[0,.12,0,.74]];for(let e=1;e<t;e++){let i=e/(t-1)*Math.PI*2+n()*.7,a=e%3==0,o=a?.3:.56+n()*.14;r.push([Math.cos(i)*o,a?.5+n()*.1:-.14+n()*.24,Math.sin(i)*o,.42+n()*.13])}return r}var N=(e,t=1)=>.5+.62*O((e+.62)/1.5)*t;function P({seed:e=3,puffs:t=7,detail:n=2,cards:r=64,leaf:a=.27}={}){let s=M(e,t),c=k(s.map(([e,t,r,a])=>{let o=new i(a,n);o.scale(1,.9,1),o.translate(e,t,r);let s=o.attributes.position,c=o.attributes.normal,l=new u;for(let n=0;n<s.count;n++){let i=s.getX(n)-e,o=s.getY(n)-t,u=s.getZ(n)-r;l.set(i/a+s.getX(n)*.5,o/a+s.getY(n)*.5,u/a+s.getZ(n)*.5).normalize(),c.setXYZ(n,l.x,l.y,l.z)}return j(o,(e,t,n)=>N(t)*(.86+.14*O(Math.hypot(e,t,n))))})),l=w(e*7+1),d=[],f=[],m=[],h=[],g=new u,_=new u,v=new p,y=new o,b=new u;for(let e=0;e<r;e++){let[t,n,r,i]=s[e%s.length],o=l()*Math.PI*2,c=-.5+l()*1.7;_.set(Math.cos(o)*Math.cos(c),Math.sin(c),Math.sin(o)*Math.cos(c)),g.set(t,n,r).addScaledVector(_,i*1.02),v.setFromUnitVectors(new u(0,0,1),_).multiply(new p().setFromEuler(y.set((l()-.5)*1.1,(l()-.5)*1.1,l()*6.28)));let x=a*(1+l()*.48),S=g.clone().normalize();for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){b.set(e*x,t*x,0).applyQuaternion(v).add(g),d.push(b.x,b.y,b.z),f.push(S.x,S.y,S.z);let n=N(b.y)*1.34;m.push(n,n,n),h.push((e+1)/2,(t+1)/2)}}return{core:c,leaves:A(d,f,m,h)}}function F(e=!1){return T(128,128,(t,n,r)=>{let i=w(e?19:11);for(let a=0;a<(e?64:58);a++){let o=i()*Math.PI*2,s=Math.sqrt(i())*n*.39,c=Math.round(186+a/60*62+i()*8);if(t.save(),t.translate(n/2+Math.cos(o)*s,r/2+Math.sin(o)*s),t.rotate(e?i()*6.28:o+(i()-.5)),t.fillStyle=`rgb(${c},${c},${c})`,t.beginPath(),e)for(let e=0;e<5;e++){let n=e*1.2566;t.moveTo(0,0),t.arc(Math.cos(n)*4.2,Math.sin(n)*4.2,3.9,0,6.2832)}else t.moveTo(-10,0),t.quadraticCurveTo(0,-7.5,11,0),t.quadraticCurveTo(0,7.5,-10,0);t.fill(),t.restore()}})}function I({petals:e=!1,glow:t=`#000000`,glowAmount:n=1}={}){let r=F(e),i={vertexColors:!0,emissive:t,emissiveIntensity:n};return{map:r,core:new s(i),leaves:D(new s({...i,map:r,alphaTest:.45,side:2}))}}function L(){let e=(e,t)=>{let n=e.attributes.position;for(let e=0;e<n.count;e++){let r=n.getY(e);n.setX(e,n.getX(e)+Math.sin(r*3)*t)}return e.computeVertexNormals(),e},t=new b(.055,.115,1,8,5);t.translate(0,.5,0);let n=new b(.1,.17,.12,8);return n.translate(0,.06,0),k([t,n,...[-1,1].map(e=>{let t=new b(.028,.05,.42,6);return t.rotateZ(-e*.7),t.translate(e*.13,.86,0),t})].map(t=>j(e(t,.03),(e,t)=>.62+.45*O(t*1.5)+e*.6)))}function te(e=10,t=5){let n=w(t),r=[],i=[],a=[],o=[],s=(e,t)=>e.push(t[0],t[1],t[2]);for(let t=0;t<e;t++){let c=t/e*Math.PI*2+(n()-.5)*.3,l=.92+n()*.2,u=t%2?.34:.62,d=t%2?.95:.85,f=Math.cos(c),p=Math.sin(c),m=(e,t)=>{let n=e*l,r=.2*Math.sin(Math.PI*Math.min(1,.14+e*.86))+.012,i=u*e-d*e*e-Math.abs(t)*r*.55;return[f*n-p*t*r,i,p*n+f*t*r]};for(let e=0;e<6;e++){let t=e/6,n=(e+1)/6;for(let e of[-1,1]){let c=[m(t,0),m(n,0),m(n,e),m(t,e)],l=[t,n,n,t],u=[.5,.5,e<0?0:1,e<0?0:1];for(let t of[0,1,2,0,2,3]){s(r,c[t]),i.push(-p*e*.35+f*.25,.9,f*e*.35+p*.25);let n=.55+.5*l[t]+(u[t]===.5?.14:0);a.push(n,n,n*.92),o.push(u[t],l[t])}}}}return A(r,i,a,o)}function R(){return T(64,256,(e,t,n)=>{e.fillStyle=`#ffffff`,e.fillRect(t/2-3,0,6,n);for(let r=-20;r<n+20;r+=13)for(let n of[-1,1])e.fillStyle=r/13%2?`#e4e4e4`:`#ffffff`,e.beginPath(),e.moveTo(t/2,r+12),e.lineTo(t/2+n*t*.52,r-16),e.lineTo(t/2+n*t*.52,r-9),e.lineTo(t/2,r+24),e.fill()})}function ne(){let e=R();return D(new s({map:e,alphaTest:e?.4:0,side:2,vertexColors:!0}))}function re({green:e=`#2f7d5a`,snow:t=.5,tiers:n=5,points:r=9,seed:i=4}={}){let a=w(i),o=new y(e).multiplyScalar(.55),s=new y(e).multiplyScalar(1.15),c=new y(`#f7fbff`),l=[],u=[],d=[],f=[],p=(e,t,n)=>{l.push(e[0],e[1],e[2]),u.push(...t),d.push(n.r,n.g,n.b),f.push(0,0)};for(let e=0;e<n;e++){let i=e/(n-1),l=.34*(1-i*.72),u=.14+i*.6,d=.3-i*.04,f=r*2,m=a()*6,h=[];for(let e=0;e<f;e++){let t=m+e/f*Math.PI*2,n=e%2==0,r=l*(n?1+a()*.1:.76),i=u+(n?-.035:.012);h.push([Math.cos(t)*r,i,Math.sin(t)*r,n])}let g=[0,u+d,0];for(let e=0;e<f;e++){let n=h[e],r=h[(e+1)%f],i=t*(.75+a()*.5),l=(e,t)=>[e[0]*t,g[1]+(e[1]-g[1])*t,e[2]*t],d=l(n,i),m=l(r,i),_=[n[0]*2.4,.55,n[2]*2.4],v=[r[0]*2.4,.55,r[2]*2.4];p(g,[(n[0]+r[0])*1.2,.8,(n[2]+r[2])*1.2],c),p(m,v,c),p(d,_,c);let y=n[3]?s:o,b=r[3]?s:o;p(d,_,s),p(m,v,s),p(r,v,b),p(d,_,s),p(r,v,b),p(n,_,y),p(n,[0,-1,0],o),p(r,[0,-1,0],o),p([0,u+.05,0],[0,-1,0],o)}}let m=j(new b(.03,.045,.2,7),()=>[.17,.085,.055]);return m.translate(0,.1,0),k([A(l,u,d,f),m])}function ie(){let e=[],t=[],n=[],r=[];for(let i of[.3,1.87]){let a=Math.cos(i)*.62,o=Math.sin(i)*.62;for(let[i,s]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]]){e.push(i*a,s,i*o),t.push(0,1,0);let c=s?1.3:.8;n.push(c,c,c),r.push((i+1)/2,s)}}return A(e,t,n,r)}function ae(){return T(128,128,(e,t,n)=>{let r=w(29);for(let i=0;i<26;i++){let i=t*(.12+r()*.76),a=n*(.06+r()*.5),o=(r()-.5)*t*.36,s=3.4+r()*3,c=Math.round(196+r()*58);e.fillStyle=`rgb(${c},${c},${c})`,e.beginPath(),e.moveTo(i-s,n),e.quadraticCurveTo(i-s*.3+o*.3,(n+a)/2,i+o,a),e.quadraticCurveTo(i+s+o*.3,(n+a)/2,i+s,n),e.fill()}})}function oe(){return T(128,128,(e,t,n)=>{let r=w(37);for(let[i,a]of[[.24,.42],[.52,.2],[.78,.46]]){let o=t*i,s=n*a;e.strokeStyle=`#5a9a4a`,e.lineWidth=5,e.beginPath(),e.moveTo(t*.5+(i-.5)*30,n),e.quadraticCurveTo(o,n*.8,o,s),e.stroke(),e.fillStyle=`#ffffff`;let c=r()*2;for(let t=0;t<6;t++){let n=c+t*1.047;e.beginPath(),e.arc(o+Math.cos(n)*10,s+Math.sin(n)*10,7.6,0,6.2832),e.fill()}e.fillStyle=`#ffd23f`,e.beginPath(),e.arc(o,s,7,0,6.2832),e.fill()}})}function se(e){return D(new s({map:e,alphaTest:e?.42:0,side:2,vertexColors:!0}))}function ce(){return T(64,64,(e,t,n)=>{let r=e.createRadialGradient(t/2,n/2,2,t/2,n/2,t/2);r.addColorStop(0,`rgba(255,255,255,1)`),r.addColorStop(.55,`rgba(255,255,255,0.72)`),r.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=r,e.fillRect(0,0,t,n)})}function z(e,t,{own:r=e=>e,y:i=.02,color:a=`#1d1230`,opacity:s=.55}={}){let l=r(new f(2,2));l.rotateX(-Math.PI/2);let m=r(new d({map:r(ce()),color:a,transparent:!0,opacity:s,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),h=new c(l,m,e.length);h.renderOrder=1,h.userData.noShadow=!0;let g=Math.hypot(t.x,t.z)||1,_=-t.x/g,v=-t.z/g,y=Math.min(1.1,g/Math.max(.35,t.y)),b=new n,x=new p().setFromEuler(new o(0,Math.atan2(-v,_),0));return e.forEach((e,t)=>{let n=(e.h??e.r)*y*.5;h.setMatrixAt(t,b.compose(new u(e.x+_*n*.8,i,e.z+v*n*.8),x,new u(e.r+n,1,e.r)))}),h}function B(e,{amount:t=.16,scale:n=.045}={}){return e.onBeforeCompile=e=>{e.vertexShader=`varying vec2 vGroundXZ;\n${e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vGroundXZ = (modelMatrix * vec4(position, 1.0)).xz;`)}`,e.fragmentShader=`varying vec2 vGroundXZ;\n${e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
{ vec2 g = vGroundXZ * ${n.toFixed(4)};
  float n = sin(g.x * 1.7 + sin(g.y * 1.3) * 1.6) * sin(g.y * 1.9 + sin(g.x * 1.1) * 1.4) + 0.5 * sin(g.x * 4.3 + g.y * 2.1) * sin(g.y * 5.1 - g.x * 1.7);
  diffuseColor.rgb *= 1.0 + n * ${t.toFixed(3)}; }`)}`},e.customProgramCacheKey=()=>`patches${t}-${n}`,e}function V(e,t=80){let r=new Map,i=new n,a=new y;for(let n=0;n<e.count;n++){e.getMatrixAt(n,i);let a=`${Math.floor(i.elements[12]/t)},${Math.floor(i.elements[14]/t)}`;r.has(a)||r.set(a,[]),r.get(a).push(n)}return[...r.values()].map(t=>{let n=new c(e.geometry,e.material,t.length);return t.forEach((t,r)=>{e.getMatrixAt(t,i),n.setMatrixAt(r,i),e.instanceColor&&(e.getColorAt(t,a),n.setColorAt(r,a))}),n.renderOrder=e.renderOrder,n.computeBoundingSphere(),n})}function H(e,t,n,{seed:r=5,peaks:i=!1,snow:a=0}={}){let o=w(r),s=[],c=[],u=[],f=new y,p=new y(`#ffffff`);for(let r of n){let n=s.length/3,l=[o()*6,o()*6,o()*6],d=new y(r.top),m=new y(r.foot),h=e=>{if(i){let t=(t,n)=>Math.abs((e/(Math.PI*2)*t+n)%1*2-1);return .32+.5*t(9,l[0])*t(5,l[1])+.3*t(17,l[2])+.05*Math.sin(e*41)}return .58+.2*Math.sin(e*5+l[0])+.14*Math.sin(e*9+l[1])+.08*Math.sin(e*17+l[2])};for(let i=0;i<=144;i++){let o=i/144*Math.PI*2,l=h(i===144?0:o),g=e+Math.cos(o)*r.d,_=t+Math.sin(o)*r.d;for(let e=0;e<5;e++){let t=e/4;if(s.push(g,(r.base??-4)+r.h*l*t,_),f.copy(m).lerp(d,t*t*(3-2*t)),a&&l*t>a&&f.lerp(p,.75),c.push(f.r,f.g,f.b),i<144&&e<4){let t=n+i*5+e;u.push(t,t+1,t+5,t+1,t+5+1,t+5)}}}}let h=new m;h.setAttribute(`position`,new l(s,3)),h.setAttribute(`color`,new l(c,3)),h.setIndex(u);let g=new S(h,new d({vertexColors:!0,fog:!1,side:2}));return g.renderOrder=-8,g.frustumCulled=!1,g}function U(e=`#ffffff`,t=`#d9d3f0`){return T(256,128,(n,r,i)=>{let a=w(43),o=(e,t,r,i,a)=>{let[o,s,c]=new y(i).toArray().map(e=>Math.round(255*e**(1/2.2))),l=n.createRadialGradient(e,t-r*.2,r*.2,e,t,r);l.addColorStop(0,`rgba(${o},${s},${c},${a})`),l.addColorStop(.65,`rgba(${o},${s},${c},${a*.8})`),l.addColorStop(1,`rgba(${o},${s},${c},0)`),n.fillStyle=l,n.beginPath(),n.arc(e,t,r,0,6.2832),n.fill()},s=Array.from({length:15},(e,t)=>{let n=(t+.5)/15,o=Math.sin(n*Math.PI);return[r*(.13+n*.74),i*(.72-o*.3*a()),i*(.1+o*.17+a()*.04)]});for(let[e,n,r]of s)o(e,n+5,r,t,.85);for(let[t,n,r]of s)o(t-1,n-r*.28,r*.8,e,.95)})}function W(e,t,n,{count:r=13,dist:i=430,low:a=70,high:o=170,seed:s=8,opacity:c=.92}={}){let u=w(s),f=[],p=[],h=[];for(let e=0;e<r;e++){let t=(e+u()*.6)/r*Math.PI*2,n=a+u()*(o-a),s=55+u()*60,c=s*.5,l=u()<.5,d=Math.cos(t)*i,m=Math.sin(t)*i,g=-Math.sin(t),_=Math.cos(t),v=e*4;for(let[e,t]of[[-1,0],[1,0],[1,1],[-1,1]])f.push(d+g*e*s*.5,n+(t-.5)*c,m+_*e*s*.5),p.push((l?-e:e)*.5+.5,t);h.push(v,v+1,v+2,v,v+2,v+3)}let g=new m;g.setAttribute(`position`,new l(f,3)),g.setAttribute(`uv`,new l(p,2)),g.setIndex(h);let _=new S(g,new d({map:n,transparent:!0,opacity:n?c:0,depthWrite:!1,fog:!1,side:2}));return _.position.set(e,0,t),_.renderOrder=-9,_.frustumCulled=!1,_}var le=new t(-1,1,1,-1,0,1),G=new class extends m{constructor(){super(),this.setAttribute(`position`,new l([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new l([0,2,0,0,2,0],2))}},K=class{constructor(e){this._mesh=new S(G,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,le)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};function q(){return{bloom:.45,threshold:1,knee:.35,spread:.9,saturation:1.22,vibrance:.32,contrast:1.12,vignette:.16,fxaa:!0}}function ue(e={},t=1){let n=q(),r={...n};for(let t of Object.keys(n))e&&e[t]!==void 0&&(r[t]=e[t]);let i=(e,t,n)=>Math.min(n,Math.max(t,Number.isFinite(e)?e:t));return r.bloom=i(r.bloom,0,2)*i(t,0,2),r.threshold=i(r.threshold,.2,8),r.knee=i(r.knee,.01,2),r.spread=i(r.spread,0,1.5),r.saturation=i(r.saturation,.5,1.6),r.vibrance=i(r.vibrance,0,1),r.contrast=i(r.contrast,.8,1.3),r.vignette=i(r.vignette,0,.5),r.fxaa=!!r.fxaa,r}var J=`precision highp float;
uniform mat4 modelViewMatrix; uniform mat4 projectionMatrix;
attribute vec3 position; attribute vec2 uv;
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,de=`precision highp float;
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
}`,fe=`precision highp float;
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
}`,Y=`uniform sampler2D tDepth; uniform vec2 uClip; uniform float uFocus;
float farness(vec2 uv) {
  float z = uClip.x * uClip.y / (uClip.y - texture2D(tDepth, uv).r * (uClip.y - uClip.x));
  return smoothstep(uFocus + 4.0, uFocus + 34.0, z);
}`,pe=`precision highp float;
uniform sampler2D tSrc; uniform float uAspect;
${Y}
varying vec2 vUv;
void main() {
  float own = farness(vUv);
  vec3 sum = vec3(0.0); float all = 0.0;
  for (int i = 0; i < 10; i++) {
    float f = float(i); float r = sqrt((f + 0.5) / 10.0) * 0.0068 * max(own, 0.35); float a = f * 2.39996;
    vec2 uv = vUv + vec2(cos(a) / uAspect, sin(a)) * r;
    float w = farness(uv) + 0.0005;
    sum += min(texture2D(tSrc, uv).rgb, vec3(6.0)) * w; all += w;
  }
  gl_FragColor = vec4(sum / all, 1.0);
}`,me=`precision highp float;
uniform sampler2D tScene; uniform sampler2D tBloom; uniform vec2 uTexel;
uniform float uBloom; uniform float uSaturation; uniform float uVibrance; uniform float uContrast;
uniform float uVignette; uniform float uFxaa;
uniform float uBlur; uniform float uFlash; uniform vec2 uCenter;
#ifdef DOF
uniform sampler2D tSoft;
${Y}
#endif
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
  #ifdef DOF
    c = mix(c, texture2D(tSoft, vUv).rgb, smoothstep(0.02, 0.3, farness(vUv)));
  #endif
  if (uBlur > 0.004) { // a blow: streaks away from it, colours pulled apart at the edges
    vec2 ray = (vUv - uCenter) * uBlur * smoothstep(0.08, 0.75, length(vUv - uCenter));
    vec3 s = c;
    for (int i = 1; i < 7; i++) {
      float k = float(i) / 6.0;
      s += vec3(texture2D(tScene, vUv - ray * k * 1.25).r, texture2D(tScene, vUv - ray * k).g, texture2D(tScene, vUv - ray * k * 0.75).b);
    }
    c = s / 7.0;
  }
  c += texture2D(tBloom, vUv).rgb * uBloom;
  c += vec3(1.0, 0.93, 0.8) * uFlash;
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
}`,he=new Map([[4,`ACES_FILMIC_TONE_MAPPING`],[6,`AGX_TONE_MAPPING`],[7,`NEUTRAL_TONE_MAPPING`],[2,`REINHARD_TONE_MAPPING`],[3,`CINEON_TONE_MAPPING`],[1,`LINEAR_TONE_MAPPING`]]);function ge(e){try{let t=e.extensions;return!(e.capabilities.isWebGL2===!1||!t.has(`EXT_color_buffer_half_float`)&&!t.has(`EXT_color_buffer_float`))}catch{return!1}}var X=4;function _e(t,n={},{dof:i=!1,depth:o=i}={}){let s={...q(),...n},c={type:a,format:_,minFilter:h,magFilter:h,depthBuffer:!1,generateMipmaps:!1},l=new g(1,1,{...c,depthBuffer:!0});o&&(l.depthTexture=new e(1,1));let u=i?new g(1,1,c):null,d={tDepth:{value:l.depthTexture},uClip:{value:new x(.1,200)},uFocus:{value:10}},f=Array.from({length:X},()=>new g(1,1,c)),p=Array.from({length:3},()=>new g(1,1,c)),m=new r({vertexShader:J,fragmentShader:de,depthTest:!1,depthWrite:!1,uniforms:{tSrc:{value:null},uTexel:{value:new x},uThreshold:{value:s.threshold},uKnee:{value:s.knee},uPrefilter:{value:0}}}),y=new r({vertexShader:J,fragmentShader:fe,depthTest:!1,depthWrite:!1,uniforms:{tSrc:{value:null},tBase:{value:null},uTexel:{value:new x},uSpread:{value:s.spread}}}),b=new r({vertexShader:J,fragmentShader:me,depthTest:!1,depthWrite:!1,uniforms:{tScene:{value:l.texture},tBloom:{value:null},uTexel:{value:new x},toneMappingExposure:{value:1},uBloom:{value:s.bloom},uSaturation:{value:s.saturation},uVibrance:{value:s.vibrance},uContrast:{value:s.contrast},uVignette:{value:s.vignette},uFxaa:{value:+!!s.fxaa},uBlur:{value:0},uFlash:{value:0},uCenter:{value:new x(.5,.5)},...i?{tSoft:{value:u.texture},...d}:{}}}),S=i?new K(new r({vertexShader:J,fragmentShader:pe,depthTest:!1,depthWrite:!1,uniforms:{tSrc:{value:l.texture},uAspect:{value:1},...d}})):null,C=new K(m),w=new K(y),T=new K(b),E=null,D=null,O=1,k=1;function A(){let e=ee.getTransfer(t.outputColorSpace)===v;if(E===t.toneMapping&&D===e)return;E=t.toneMapping,D=e;let n=i?{DOF:``}:{};e&&(n.SRGB_TRANSFER=``);let r=he.get(E);r&&(n[r]=``),b.defines=n,b.needsUpdate=!0}function j(e,t){if(e=Math.max(1,Math.round(e)),t=Math.max(1,Math.round(t)),e===O&&t===k)return;O=e,k=t,l.setSize(e,t),i&&(u.setSize(Math.ceil(e/2),Math.ceil(t/2)),S.material.uniforms.uAspect.value=e/t);let n=e,r=t;for(let e=0;e<X;e++)n=Math.max(1,Math.round(n/2)),r=Math.max(1,Math.round(r/2)),f[e].setSize(n,r),e<3&&p[e].setSize(n,r);b.uniforms.uTexel.value.set(1/e,1/t)}function M(){let e=l;for(let n=0;n<X;n++)m.uniforms.tSrc.value=e.texture,m.uniforms.uTexel.value.set(1/e.width,1/e.height),m.uniforms.uPrefilter.value=+(n===0),t.setRenderTarget(f[n]),C.render(t),e=f[n];for(let n=2;n>=0;n--)y.uniforms.tSrc.value=e.texture,y.uniforms.tBase.value=f[n].texture,y.uniforms.uTexel.value.set(.5/e.width,.5/e.height),t.setRenderTarget(p[n]),w.render(t),e=p[n];return e}function N(e,n,r=null,a=null){A();let o=t.getRenderTarget();if(t.setRenderTarget(l),t.render(e,n),a&&a(),i&&(d.uClip.value.set(n.near,n.far),t.setRenderTarget(u),S.render(t)),b.uniforms.tBloom.value=s.bloom>0?M().texture:f[3].texture,b.uniforms.toneMappingExposure.value=t.toneMappingExposure,t.setRenderTarget(o),T.render(t),r){let e=t.autoClear;t.autoClear=!1,t.render(r,n),t.autoClear=e}}function P(e){Object.assign(s,e),m.uniforms.uThreshold.value=s.threshold,m.uniforms.uKnee.value=s.knee,y.uniforms.uSpread.value=s.spread;let t=b.uniforms;t.uBloom.value=s.bloom,t.uSaturation.value=s.saturation,t.uVibrance.value=s.vibrance,t.uContrast.value=s.contrast,t.uVignette.value=s.vignette,t.uFxaa.value=+!!s.fxaa}function F(e,t,n,r,i){let a=b.uniforms;d.uFocus.value=e,a.uBlur.value=t,a.uFlash.value=n,a.uCenter.value.set(r,i)}function I(){A();let e=t.getRenderTarget();try{t.setRenderTarget(f[3]),C.render(t),t.setRenderTarget(p[2]),w.render(t),i&&(t.setRenderTarget(u),S.render(t)),t.setRenderTarget(null),b.uniforms.tBloom.value=p[0].texture,T.render(t)}catch{}t.setRenderTarget(e)}function L(){l.depthTexture?.dispose(),l.dispose(),i&&(u.dispose(),S.material.dispose(),S.dispose());for(let e of[...f,...p])e.dispose();for(let e of[m,y,b])e.dispose();for(let e of[C,w,T])e.dispose()}return{setSize:j,render:N,setGrade:P,setImpact:F,prewarm:I,dispose:L,get grade(){return{...s}},get target(){return l}}}var Z=`vec3 CustomToneMapping( vec3 color ) { return color; }`,Q=`vec3 CustomToneMapping( vec3 color ) {
  vec3 c = ACESFilmicToneMapping( color );
  float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
  c = clamp( mix( vec3( l ), c, 1.12 ), 0.0, 1.0 );
  return c * ( 0.94 + 0.1 * l );
}`,$=C.tonemapping_pars_fragment,ve=$.includes(Z)||$.includes(Q);$.includes(Z)&&(C.tonemapping_pars_fragment=$.replace(Z,Q));function ye(e){return!e&&ve?5:4}export{se as S,te as _,B as a,L as b,P as c,ne as d,ae as f,j as g,k as h,ue as i,I as l,H as m,_e as n,W as o,z as p,ge as r,U as s,ye as t,oe as u,re as v,ie as x,V as y};