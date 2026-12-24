import{C as e,Cr as t,Ct as n,Dt as r,G as i,Jt as a,Kn as o,L as s,M as c,Or as l,Pn as u,St as d,Ut as f,Z as p,_ as m,d as h,k as g,q as _,tn as v,ut as y,v as b,wr as x,wt as S,zt as C}from"./three.core-BgYQu7Pj.js";import{n as w}from"./three.module-BwTx8PaP.js";import{c as T,r as E}from"./toon-B8FkkUrn.js";var D=w.normal_fragment_begin.replace(/gl_FrontFacing \? 1\.0 : - ?1\.0/,`1.0`);function O(e){return e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,D)},e.customProgramCacheKey=()=>`lit-both-sides`,e}var k=e=>Math.min(1,Math.max(0,e));function A(e){let t=[],n=[],r=[],i=[];for(let a of e){let e=a.index?a.toNonIndexed():a,o=e.attributes.position.count;for(let i=0;i<o*3;i++)t.push(e.attributes.position.array[i]),n.push(e.attributes.normal.array[i]),r.push(e.attributes.color?e.attributes.color.array[i]:1);for(let t=0;t<o*2;t++)i.push(e.attributes.uv?e.attributes.uv.array[t]:0);e!==a&&e.dispose(),a.dispose()}return j(t,n,r,i)}function j(e,t,n,r){let i=new h;return i.setAttribute(`position`,new s(e,3)),i.setAttribute(`normal`,new s(t,3)),i.setAttribute(`color`,new s(n,3)),i.setAttribute(`uv`,new s(r,2)),i}function M(e,t){let n=e.attributes.position,r=new Float32Array(n.count*3);for(let e=0;e<n.count;e++){let i=t(n.getX(e),n.getY(e),n.getZ(e));typeof i==`number`?r.fill(i,e*3,e*3+3):r.set(i,e*3)}return e.setAttribute(`color`,new s(r,3)),e}function N(e,t){let n=T(e),r=[[0,.12,0,.74]];for(let e=1;e<t;e++){let i=e/(t-1)*Math.PI*2+n()*.7,a=e%3==0,o=a?.3:.56+n()*.14;r.push([Math.cos(i)*o,a?.5+n()*.1:-.14+n()*.24,Math.sin(i)*o,.42+n()*.13])}return r}var P=(e,t=1)=>.5+.62*k((e+.62)/1.5)*t;function F({seed:e=3,puffs:t=7,detail:n=2,cards:r=64,leaf:i=.27}={}){let o=N(e,t),s=A(o.map(([e,t,r,i])=>{let a=new _(i,n);a.scale(1,.9,1),a.translate(e,t,r);let o=a.attributes.position,s=a.attributes.normal,c=new x;for(let n=0;n<o.count;n++){let a=o.getX(n)-e,l=o.getY(n)-t,u=o.getZ(n)-r;c.set(a/i+o.getX(n)*.5,l/i+o.getY(n)*.5,u/i+o.getZ(n)*.5).normalize(),s.setXYZ(n,c.x,c.y,c.z)}return M(a,(e,t,n)=>P(t)*(.86+.14*k(Math.hypot(e,t,n))))})),l=T(e*7+1),u=[],d=[],f=[],p=[],m=new x,h=new x,g=new a,v=new c,y=new x;for(let e=0;e<r;e++){let[t,n,r,s]=o[e%o.length],c=l()*Math.PI*2,_=-.5+l()*1.7;h.set(Math.cos(c)*Math.cos(_),Math.sin(_),Math.sin(c)*Math.cos(_)),m.set(t,n,r).addScaledVector(h,s*1.02),g.setFromUnitVectors(new x(0,0,1),h).multiply(new a().setFromEuler(v.set((l()-.5)*1.1,(l()-.5)*1.1,l()*6.28)));let b=i*(1+l()*.48),S=m.clone().normalize();for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){y.set(e*b,t*b,0).applyQuaternion(g).add(m),u.push(y.x,y.y,y.z),d.push(S.x,S.y,S.z);let n=P(y.y)*1.34;f.push(n,n,n),p.push((e+1)/2,(t+1)/2)}}return{core:s,leaves:j(u,d,f,p)}}function I(e=!1){return E(128,128,(t,n,r)=>{let i=T(e?19:11);for(let a=0;a<(e?64:58);a++){let o=i()*Math.PI*2,s=Math.sqrt(i())*n*.39,c=Math.round(186+a/60*62+i()*8);if(t.save(),t.translate(n/2+Math.cos(o)*s,r/2+Math.sin(o)*s),t.rotate(e?i()*6.28:o+(i()-.5)),t.fillStyle=`rgb(${c},${c},${c})`,t.beginPath(),e)for(let e=0;e<5;e++){let n=e*1.2566;t.moveTo(0,0),t.arc(Math.cos(n)*4.2,Math.sin(n)*4.2,3.9,0,6.2832)}else t.moveTo(-10,0),t.quadraticCurveTo(0,-7.5,11,0),t.quadraticCurveTo(0,7.5,-10,0);t.fill(),t.restore()}})}function L({petals:e=!1,glow:t=`#000000`,glowAmount:n=1}={}){let i=I(e),a={vertexColors:!0,emissive:t,emissiveIntensity:n};return{map:i,core:new r(a),leaves:O(new r({...a,map:i,alphaTest:.45,side:2}))}}function ee(){let t=(e,t)=>{let n=e.attributes.position;for(let e=0;e<n.count;e++){let r=n.getY(e);n.setX(e,n.getX(e)+Math.sin(r*3)*t)}return e.computeVertexNormals(),e},n=new e(.055,.115,1,8,5);n.translate(0,.5,0);let r=new e(.1,.17,.12,8);return r.translate(0,.06,0),A([n,r,...[-1,1].map(t=>{let n=new e(.028,.05,.42,6);return n.rotateZ(-t*.7),n.translate(t*.13,.86,0),n})].map(e=>M(t(e,.03),(e,t)=>.62+.45*k(t*1.5)+e*.6)))}function te(e=10,t=5){let n=T(t),r=[],i=[],a=[],o=[],s=(e,t)=>e.push(t[0],t[1],t[2]);for(let t=0;t<e;t++){let c=t/e*Math.PI*2+(n()-.5)*.3,l=.92+n()*.2,u=t%2?.34:.62,d=t%2?.95:.85,f=Math.cos(c),p=Math.sin(c),m=(e,t)=>{let n=e*l,r=.2*Math.sin(Math.PI*Math.min(1,.14+e*.86))+.012,i=u*e-d*e*e-Math.abs(t)*r*.55;return[f*n-p*t*r,i,p*n+f*t*r]};for(let e=0;e<6;e++){let t=e/6,n=(e+1)/6;for(let e of[-1,1]){let c=[m(t,0),m(n,0),m(n,e),m(t,e)],l=[t,n,n,t],u=[.5,.5,e<0?0:1,e<0?0:1];for(let t of[0,1,2,0,2,3]){s(r,c[t]),i.push(-p*e*.35+f*.25,.9,f*e*.35+p*.25);let n=.55+.5*l[t]+(u[t]===.5?.14:0);a.push(n,n,n*.92),o.push(u[t],l[t])}}}}return j(r,i,a,o)}function ne(){return E(64,256,(e,t,n)=>{e.fillStyle=`#ffffff`,e.fillRect(t/2-3,0,6,n);for(let r=-20;r<n+20;r+=13)for(let n of[-1,1])e.fillStyle=r/13%2?`#e4e4e4`:`#ffffff`,e.beginPath(),e.moveTo(t/2,r+12),e.lineTo(t/2+n*t*.52,r-16),e.lineTo(t/2+n*t*.52,r-9),e.lineTo(t/2,r+24),e.fill()})}function R(){let e=ne();return O(new r({map:e,alphaTest:e?.4:0,side:2,vertexColors:!0}))}function re({green:t=`#2f7d5a`,snow:n=.5,tiers:r=5,points:i=9,seed:a=4}={}){let o=T(a),s=new m(t).multiplyScalar(.55),c=new m(t).multiplyScalar(1.15),l=new m(`#f7fbff`),u=[],d=[],f=[],p=[],h=(e,t,n)=>{u.push(e[0],e[1],e[2]),d.push(...t),f.push(n.r,n.g,n.b),p.push(0,0)};for(let e=0;e<r;e++){let t=e/(r-1),a=.34*(1-t*.72),u=.14+t*.6,d=.3-t*.04,f=i*2,p=o()*6,m=[];for(let e=0;e<f;e++){let t=p+e/f*Math.PI*2,n=e%2==0,r=a*(n?1+o()*.1:.76),i=u+(n?-.035:.012);m.push([Math.cos(t)*r,i,Math.sin(t)*r,n])}let g=[0,u+d,0];for(let e=0;e<f;e++){let t=m[e],r=m[(e+1)%f],i=n*(.75+o()*.5),a=(e,t)=>[e[0]*t,g[1]+(e[1]-g[1])*t,e[2]*t],d=a(t,i),p=a(r,i),_=[t[0]*2.4,.55,t[2]*2.4],v=[r[0]*2.4,.55,r[2]*2.4];h(g,[(t[0]+r[0])*1.2,.8,(t[2]+r[2])*1.2],l),h(p,v,l),h(d,_,l);let y=t[3]?c:s,b=r[3]?c:s;h(d,_,c),h(p,v,c),h(r,v,b),h(d,_,c),h(r,v,b),h(t,_,y),h(t,[0,-1,0],s),h(r,[0,-1,0],s),h([0,u+.05,0],[0,-1,0],s)}}let g=M(new e(.03,.045,.2,7),()=>[.17,.085,.055]);return g.translate(0,.1,0),A([j(u,d,f,p),g])}function ie(){let e=[],t=[],n=[],r=[];for(let i of[.3,1.87]){let a=Math.cos(i)*.62,o=Math.sin(i)*.62;for(let[i,s]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]]){e.push(i*a,s,i*o),t.push(0,1,0);let c=s?1.3:.8;n.push(c,c,c),r.push((i+1)/2,s)}}return j(e,t,n,r)}function ae(){return E(128,128,(e,t,n)=>{let r=T(29);for(let i=0;i<26;i++){let i=t*(.12+r()*.76),a=n*(.06+r()*.5),o=(r()-.5)*t*.36,s=3.4+r()*3,c=Math.round(196+r()*58);e.fillStyle=`rgb(${c},${c},${c})`,e.beginPath(),e.moveTo(i-s,n),e.quadraticCurveTo(i-s*.3+o*.3,(n+a)/2,i+o,a),e.quadraticCurveTo(i+s+o*.3,(n+a)/2,i+s,n),e.fill()}})}function oe(){return E(128,128,(e,t,n)=>{let r=T(37);for(let[i,a]of[[.24,.42],[.52,.2],[.78,.46]]){let o=t*i,s=n*a;e.strokeStyle=`#5a9a4a`,e.lineWidth=5,e.beginPath(),e.moveTo(t*.5+(i-.5)*30,n),e.quadraticCurveTo(o,n*.8,o,s),e.stroke(),e.fillStyle=`#ffffff`;let c=r()*2;for(let t=0;t<6;t++){let n=c+t*1.047;e.beginPath(),e.arc(o+Math.cos(n)*10,s+Math.sin(n)*10,7.6,0,6.2832),e.fill()}e.fillStyle=`#ffd23f`,e.beginPath(),e.arc(o,s,7,0,6.2832),e.fill()}})}function se(e){return O(new r({map:e,alphaTest:e?.42:0,side:2,vertexColors:!0}))}function ce(){return E(64,64,(e,t,n)=>{let r=e.createRadialGradient(t/2,n/2,2,t/2,n/2,t/2);r.addColorStop(0,`rgba(255,255,255,1)`),r.addColorStop(.55,`rgba(255,255,255,0.72)`),r.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=r,e.fillRect(0,0,t,n)})}function z(e,t,{own:n=e=>e,y:r=.02,color:i=`#1d1230`,opacity:o=.55}={}){let s=n(new f(2,2));s.rotateX(-Math.PI/2);let l=n(new S({map:n(ce()),color:i,transparent:!0,opacity:o,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),u=new p(s,l,e.length);u.renderOrder=1,u.userData.noShadow=!0;let m=Math.hypot(t.x,t.z)||1,h=-t.x/m,g=-t.z/m,_=Math.min(1.1,m/Math.max(.35,t.y)),v=new d,y=new a().setFromEuler(new c(0,Math.atan2(-g,h),0));return e.forEach((e,t)=>{let n=(e.h??e.r)*_*.5;u.setMatrixAt(t,v.compose(new x(e.x+h*n*.8,r,e.z+g*n*.8),y,new x(e.r+n,1,e.r)))}),u}function B(e,{amount:t=.16,scale:n=.045}={}){return e.onBeforeCompile=e=>{e.vertexShader=`varying vec2 vGroundXZ;\n${e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vGroundXZ = (modelMatrix * vec4(position, 1.0)).xz;`)}`,e.fragmentShader=`varying vec2 vGroundXZ;\n${e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
{ vec2 g = vGroundXZ * ${n.toFixed(4)};
  float n = sin(g.x * 1.7 + sin(g.y * 1.3) * 1.6) * sin(g.y * 1.9 + sin(g.x * 1.1) * 1.4) + 0.5 * sin(g.x * 4.3 + g.y * 2.1) * sin(g.y * 5.1 - g.x * 1.7);
  diffuseColor.rgb *= 1.0 + n * ${t.toFixed(3)}; }`)}`},e.customProgramCacheKey=()=>`patches${t}-${n}`,e}function V(e,t=80){let n=new Map,r=new d,i=new m;for(let i=0;i<e.count;i++){e.getMatrixAt(i,r);let a=`${Math.floor(r.elements[12]/t)},${Math.floor(r.elements[14]/t)}`;n.has(a)||n.set(a,[]),n.get(a).push(i)}return[...n.values()].map(t=>{let n=new p(e.geometry,e.material,t.length);return t.forEach((t,a)=>{e.getMatrixAt(t,r),n.setMatrixAt(a,r),e.instanceColor&&(e.getColorAt(t,i),n.setColorAt(a,i))}),n.renderOrder=e.renderOrder,n.computeBoundingSphere(),n})}function H(e,t,r,{seed:i=5,peaks:a=!1,snow:o=0}={}){let c=T(i),l=[],u=[],d=[],f=new m,p=new m(`#ffffff`);for(let n of r){let r=l.length/3,i=[c()*6,c()*6,c()*6],s=new m(n.top),h=new m(n.foot),g=e=>{if(a){let t=(t,n)=>Math.abs((e/(Math.PI*2)*t+n)%1*2-1);return .32+.5*t(9,i[0])*t(5,i[1])+.3*t(17,i[2])+.05*Math.sin(e*41)}return .58+.2*Math.sin(e*5+i[0])+.14*Math.sin(e*9+i[1])+.08*Math.sin(e*17+i[2])};for(let i=0;i<=144;i++){let a=i/144*Math.PI*2,c=g(i===144?0:a),m=e+Math.cos(a)*n.d,_=t+Math.sin(a)*n.d;for(let e=0;e<5;e++){let t=e/4;if(l.push(m,(n.base??-4)+n.h*c*t,_),f.copy(h).lerp(s,t*t*(3-2*t)),o&&c*t>o&&f.lerp(p,.75),u.push(f.r,f.g,f.b),i<144&&e<4){let t=r+i*5+e;d.push(t,t+1,t+5,t+1,t+5+1,t+5)}}}}let g=new h;g.setAttribute(`position`,new s(l,3)),g.setAttribute(`color`,new s(u,3)),g.setIndex(d);let _=new n(g,new S({vertexColors:!0,fog:!1,side:2}));return _.renderOrder=-8,_.frustumCulled=!1,_}function U(e=`#ffffff`,t=`#d9d3f0`){return E(256,128,(n,r,i)=>{let a=T(43),o=(e,t,r,i,a)=>{let[o,s,c]=new m(i).toArray().map(e=>Math.round(255*e**(1/2.2))),l=n.createRadialGradient(e,t-r*.2,r*.2,e,t,r);l.addColorStop(0,`rgba(${o},${s},${c},${a})`),l.addColorStop(.65,`rgba(${o},${s},${c},${a*.8})`),l.addColorStop(1,`rgba(${o},${s},${c},0)`),n.fillStyle=l,n.beginPath(),n.arc(e,t,r,0,6.2832),n.fill()},s=Array.from({length:15},(e,t)=>{let n=(t+.5)/15,o=Math.sin(n*Math.PI);return[r*(.13+n*.74),i*(.72-o*.3*a()),i*(.1+o*.17+a()*.04)]});for(let[e,n,r]of s)o(e,n+5,r,t,.85);for(let[t,n,r]of s)o(t-1,n-r*.28,r*.8,e,.95)})}function W(e,t,r,{count:i=13,dist:a=430,low:o=70,high:c=170,seed:l=8,opacity:u=.92}={}){let d=T(l),f=[],p=[],m=[];for(let e=0;e<i;e++){let t=(e+d()*.6)/i*Math.PI*2,n=o+d()*(c-o),r=55+d()*60,s=r*.5,l=d()<.5,u=Math.cos(t)*a,h=Math.sin(t)*a,g=-Math.sin(t),_=Math.cos(t),v=e*4;for(let[e,t]of[[-1,0],[1,0],[1,1],[-1,1]])f.push(u+g*e*r*.5,n+(t-.5)*s,h+_*e*r*.5),p.push((l?-e:e)*.5+.5,t);m.push(v,v+1,v+2,v,v+2,v+3)}let g=new h;g.setAttribute(`position`,new s(f,3)),g.setAttribute(`uv`,new s(p,2)),g.setIndex(m);let _=new n(g,new S({map:r,transparent:!0,opacity:r?u:0,depthWrite:!1,fog:!1,side:2}));return _.position.set(e,0,t),_.renderOrder=-9,_.frustumCulled=!1,_}var le=new C(-1,1,1,-1,0,1),ue=new class extends h{constructor(){super(),this.setAttribute(`position`,new s([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new s([0,2,0,0,2,0],2))}},G=class{constructor(e){this._mesh=new n(ue,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,le)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};function K(){return{bloom:.45,threshold:1,knee:.35,spread:.9,saturation:1.22,vibrance:.32,contrast:1.12,vignette:.16,fxaa:!0}}function de(e={},t=1){let n=K(),r={...n};for(let t of Object.keys(n))e&&e[t]!==void 0&&(r[t]=e[t]);let i=(e,t,n)=>Math.min(n,Math.max(t,Number.isFinite(e)?e:t));return r.bloom=i(r.bloom,0,2)*i(t,0,2),r.threshold=i(r.threshold,.2,8),r.knee=i(r.knee,.01,2),r.spread=i(r.spread,0,1.5),r.saturation=i(r.saturation,.5,1.6),r.vibrance=i(r.vibrance,0,1),r.contrast=i(r.contrast,.8,1.3),r.vignette=i(r.vignette,0,.5),r.fxaa=!!r.fxaa,r}var q=`precision highp float;
uniform mat4 modelViewMatrix; uniform mat4 projectionMatrix;
attribute vec3 position; attribute vec2 uv;
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fe=`precision highp float;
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
}`,pe=`precision highp float;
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
}`,J=`uniform sampler2D tDepth; uniform vec2 uClip; uniform float uFocus;
float farness(vec2 uv) {
  float z = uClip.x * uClip.y / (uClip.y - texture2D(tDepth, uv).r * (uClip.y - uClip.x));
  return smoothstep(uFocus + 4.0, uFocus + 34.0, z);
}`,me=`precision highp float;
uniform sampler2D tSrc; uniform float uAspect;
${J}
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
}`,he=`precision highp float;
uniform sampler2D tScene; uniform sampler2D tBloom; uniform vec2 uTexel;
uniform float uBloom; uniform float uSaturation; uniform float uVibrance; uniform float uContrast;
uniform float uVignette; uniform float uFxaa;
uniform float uBlur; uniform float uFlash; uniform vec2 uCenter;
#ifdef DOF
uniform sampler2D tSoft;
${J}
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
}`,ge=new Map([[4,`ACES_FILMIC_TONE_MAPPING`],[6,`AGX_TONE_MAPPING`],[7,`NEUTRAL_TONE_MAPPING`],[2,`REINHARD_TONE_MAPPING`],[3,`CINEON_TONE_MAPPING`],[1,`LINEAR_TONE_MAPPING`]]);function _e(e){try{let t=e.extensions;return!(e.capabilities.isWebGL2===!1||!t.has(`EXT_color_buffer_half_float`)&&!t.has(`EXT_color_buffer_float`))}catch{return!1}}var Y=4;function X(e,n={},{dof:r=!1}={}){let a={...K(),...n},s={type:i,format:v,minFilter:y,magFilter:y,depthBuffer:!1,generateMipmaps:!1},c=new l(1,1,{...s,depthBuffer:!0});r&&(c.depthTexture=new g(1,1));let d=r?new l(1,1,s):null,f={tDepth:{value:c.depthTexture},uClip:{value:new t(.1,200)},uFocus:{value:10}},p=Array.from({length:Y},()=>new l(1,1,s)),m=Array.from({length:3},()=>new l(1,1,s)),h=new u({vertexShader:q,fragmentShader:fe,depthTest:!1,depthWrite:!1,uniforms:{tSrc:{value:null},uTexel:{value:new t},uThreshold:{value:a.threshold},uKnee:{value:a.knee},uPrefilter:{value:0}}}),_=new u({vertexShader:q,fragmentShader:pe,depthTest:!1,depthWrite:!1,uniforms:{tSrc:{value:null},tBase:{value:null},uTexel:{value:new t},uSpread:{value:a.spread}}}),x=new u({vertexShader:q,fragmentShader:he,depthTest:!1,depthWrite:!1,uniforms:{tScene:{value:c.texture},tBloom:{value:null},uTexel:{value:new t},toneMappingExposure:{value:1},uBloom:{value:a.bloom},uSaturation:{value:a.saturation},uVibrance:{value:a.vibrance},uContrast:{value:a.contrast},uVignette:{value:a.vignette},uFxaa:{value:+!!a.fxaa},uBlur:{value:0},uFlash:{value:0},uCenter:{value:new t(.5,.5)},...r?{tSoft:{value:d.texture},...f}:{}}}),S=r?new G(new u({vertexShader:q,fragmentShader:me,depthTest:!1,depthWrite:!1,uniforms:{tSrc:{value:c.texture},uAspect:{value:1},...f}})):null,C=new G(h),w=new G(_),T=new G(x),E=null,D=null,O=1,k=1;function A(){let t=b.getTransfer(e.outputColorSpace)===o;if(E===e.toneMapping&&D===t)return;E=e.toneMapping,D=t;let n=r?{DOF:``}:{};t&&(n.SRGB_TRANSFER=``);let i=ge.get(E);i&&(n[i]=``),x.defines=n,x.needsUpdate=!0}function j(e,t){if(e=Math.max(1,Math.round(e)),t=Math.max(1,Math.round(t)),e===O&&t===k)return;O=e,k=t,c.setSize(e,t),r&&(d.setSize(Math.ceil(e/2),Math.ceil(t/2)),S.material.uniforms.uAspect.value=e/t);let n=e,i=t;for(let e=0;e<Y;e++)n=Math.max(1,Math.round(n/2)),i=Math.max(1,Math.round(i/2)),p[e].setSize(n,i),e<3&&m[e].setSize(n,i);x.uniforms.uTexel.value.set(1/e,1/t)}function M(){let t=c;for(let n=0;n<Y;n++)h.uniforms.tSrc.value=t.texture,h.uniforms.uTexel.value.set(1/t.width,1/t.height),h.uniforms.uPrefilter.value=+(n===0),e.setRenderTarget(p[n]),C.render(e),t=p[n];for(let n=2;n>=0;n--)_.uniforms.tSrc.value=t.texture,_.uniforms.tBase.value=p[n].texture,_.uniforms.uTexel.value.set(.5/t.width,.5/t.height),e.setRenderTarget(m[n]),w.render(e),t=m[n];return t}function N(t,n,i=null){A();let o=e.getRenderTarget();if(e.setRenderTarget(c),e.render(t,n),r&&(f.uClip.value.set(n.near,n.far),e.setRenderTarget(d),S.render(e)),x.uniforms.tBloom.value=a.bloom>0?M().texture:p[3].texture,x.uniforms.toneMappingExposure.value=e.toneMappingExposure,e.setRenderTarget(o),T.render(e),i){let t=e.autoClear;e.autoClear=!1,e.render(i,n),e.autoClear=t}}function P(e){Object.assign(a,e),h.uniforms.uThreshold.value=a.threshold,h.uniforms.uKnee.value=a.knee,_.uniforms.uSpread.value=a.spread;let t=x.uniforms;t.uBloom.value=a.bloom,t.uSaturation.value=a.saturation,t.uVibrance.value=a.vibrance,t.uContrast.value=a.contrast,t.uVignette.value=a.vignette,t.uFxaa.value=+!!a.fxaa}function F(e,t,n,r,i){let a=x.uniforms;f.uFocus.value=e,a.uBlur.value=t,a.uFlash.value=n,a.uCenter.value.set(r,i)}function I(){A();let t=e.getRenderTarget();try{e.setRenderTarget(p[3]),C.render(e),e.setRenderTarget(m[2]),w.render(e),r&&(e.setRenderTarget(d),S.render(e)),e.setRenderTarget(null),x.uniforms.tBloom.value=m[0].texture,T.render(e)}catch{}e.setRenderTarget(t)}function L(){c.depthTexture?.dispose(),c.dispose(),r&&(d.dispose(),S.material.dispose(),S.dispose());for(let e of[...p,...m])e.dispose();for(let e of[h,_,x])e.dispose();for(let e of[C,w,T])e.dispose()}return{setSize:j,render:N,setGrade:P,setImpact:F,prewarm:I,dispose:L,get grade(){return{...a}},get target(){return c}}}var Z=`vec3 CustomToneMapping( vec3 color ) { return color; }`,Q=`vec3 CustomToneMapping( vec3 color ) {
  vec3 c = ACESFilmicToneMapping( color );
  float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
  c = clamp( mix( vec3( l ), c, 1.12 ), 0.0, 1.0 );
  return c * ( 0.94 + 0.1 * l );
}`,$=w.tonemapping_pars_fragment,ve=$.includes(Z)||$.includes(Q);$.includes(Z)&&(w.tonemapping_pars_fragment=$.replace(Z,Q));function ye(e){return!e&&ve?5:4}export{se as S,te as _,B as a,ee as b,F as c,R as d,ae as f,M as g,A as h,de as i,L as l,H as m,X as n,W as o,z as p,_e as r,U as s,ye as t,oe as u,re as v,ie as x,V as y};