import{A as e,Bt as t,Ct as n,Fn as r,K as i,R as a,Tr as o,d as s,dt as c,kr as l,nn as u,qn as d,wr as f,wt as p,y as m}from"./three.core-C_FybgmX.js";var h={uWetOn:{value:0}};function g(e,{amount:t=.5,puddles:n=.5,size:r=3,dark:i=.35}={}){if(!e||e.userData.wet)return e;let a=e.onBeforeCompile,o=e.customProgramCacheKey,s={uWetK:{value:[t,n,1/r,i]}};return e.userData.wet=s,e.onBeforeCompile=function(e,t){a.call(this,e,t),Object.assign(e.uniforms,h,s),e.vertexShader=`varying vec3 vWetP;\n${e.vertexShader}`.replace(`#include <project_vertex>`,`#include <project_vertex>
  vWetP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=`varying vec3 vWetP; uniform float uWetOn; uniform float uWetK[4];
float wetH(vec2 p){ p = fract(p*vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y)*p.y); }
float wetN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0 - 2.0*f); return mix(mix(wetH(i), wetH(i + vec2(1.0, 0.0)), f.x), mix(wetH(i + vec2(0.0, 1.0)), wetH(i + vec2(1.0, 1.0)), f.x), f.y); }
${e.fragmentShader}`.replace(`#include <opaque_fragment>`,`vec2 wetP = vWetP.xz*uWetK[2]; float wet = uWetOn*clamp(uWetK[0] + uWetK[1]*smoothstep(0.42, 0.62, wetN(wetP)*0.65 + wetN(wetP*2.7 + 5.0)*0.35), 0.0, 1.0);
  outgoingLight *= 1.0 - uWetK[3]*wet;
  #include <opaque_fragment>`).replace(`#include <dithering_fragment>`,`#include <dithering_fragment>
  gl_FragColor.a = 1.0 - wet;`)},e.customProgramCacheKey=function(){return`${o.call(this)}|wet`},e.needsUpdate=!0,e}var _=new t(-1,1,1,-1,0,1),v=new class extends s{constructor(){super(),this.setAttribute(`position`,new a([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new a([0,2,0,0,2,0],2))}},y=class{constructor(e){this._mesh=new p(v,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};function b(){return{bloom:.45,threshold:1,knee:.35,spread:.9,saturation:1.22,vibrance:.32,contrast:1.12,vignette:.16,fxaa:!0,split:1,curve:.22,grain:.012}}function x(e={},t=1){let n=b(),r={...n};for(let t of Object.keys(n))e&&e[t]!==void 0&&(r[t]=e[t]);let i=(e,t,n)=>Math.min(n,Math.max(t,Number.isFinite(e)?e:t));return r.bloom=i(r.bloom,0,2)*i(t,0,2),r.threshold=i(r.threshold,.2,8),r.knee=i(r.knee,.01,2),r.spread=i(r.spread,0,1.5),r.saturation=i(r.saturation,.5,1.6),r.vibrance=i(r.vibrance,0,1),r.contrast=i(r.contrast,.8,1.3),r.vignette=i(r.vignette,0,.5),r.split=i(r.split,0,2),r.curve=i(r.curve,0,.6),r.grain=i(r.grain,0,.05),r.fxaa=!!r.fxaa,r}var S=`precision highp float;
uniform mat4 modelViewMatrix; uniform mat4 projectionMatrix;
attribute vec3 position; attribute vec2 uv;
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,C=`precision highp float;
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
}`,w=`precision highp float;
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
}`,T=`uniform sampler2D tDepth; uniform vec2 uClip; uniform float uFocus;
float farness(vec2 uv) {
  float z = uClip.x * uClip.y / (uClip.y - texture2D(tDepth, uv).r * (uClip.y - uClip.x));
  return smoothstep(uFocus + 4.0, uFocus + 34.0, z);
}`,E=`precision highp float;
uniform sampler2D tSrc; uniform float uAspect;
${T}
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
}`,D=`precision highp float;
uniform sampler2D tSrc; uniform sampler2D tDepth; uniform mat4 uProj; uniform mat4 uUnproj; uniform mat4 uWorld; uniform vec3 uUp; uniform vec3 uSide; uniform vec2 uTexel; uniform float uTime; uniform float uFlat;
varying vec2 vUv;
vec3 at(vec2 uv) { vec4 p = uUnproj * vec4(vec3(uv, texture2D(tDepth, uv).r) * 2.0 - 1.0, 1.0); return p.xyz / p.w; }
vec3 put(vec3 p) { vec4 q = uProj * vec4(p, 1.0); return q.xyz / q.w * 0.5 + 0.5; }
float h(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.y); }
float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), f.x), f.y); }
void main() {
  float wet = 1.0 - texture2D(tSrc, vUv).a;
  if (wet < 0.02) { gl_FragColor = vec4(0.0); return; }
  vec3 p = at(vUv); vec3 up = uUp;
  if (uFlat < 0.5) { up = normalize(cross(at(vUv + vec2(uTexel.x, 0.0)) - p, at(vUv + vec2(0.0, uTexel.y)) - p)); }
  vec3 eye = normalize(p); vec3 w = (uWorld * vec4(p, 1.0)).xyz; float far = -p.z;
  vec2 rip = vec2(n(w.xz * 3.1 + uTime * 0.25), n(w.zx * 3.1 + 9.0 - uTime * 0.22)) - 0.5; rip += (vec2(n(w.xz * 11.0), n(w.zx * 11.0 + 4.0)) - 0.5) * 0.5;
  vec3 nn = normalize(up + (uSide * rip.x + cross(up, uSide) * rip.y) * 0.09 / (1.0 + far * 0.04));
  vec3 ray = reflect(eye, nn); float facing = clamp(-dot(eye, up), 0.0, 1.0);
  float jit = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float t = 0.0; float dt = 0.12 + far * 0.012; float hit = 0.0; vec2 uv = vUv; float last = 0.0;
  for (int i = 0; i < 18; i++) {
    last = t; t += dt * (i == 0 ? 0.4 + jit : 1.0); dt *= 1.32;
    vec3 q = p + ray * t; if (q.z > -0.05) break;
    vec3 s = put(q); if (s.x < 0.0 || s.x > 1.0 || s.y > 1.0 || s.y < 0.0) break;
    float gap = at(s.xy).z - q.z;
    if (gap > 0.02 + far * 0.002 && gap < 0.6 + dt * 1.6) { hit = 1.0; break; }
  }
  vec3 c;
  if (hit > 0.5) {
    float a = last; float b = t;
    for (int i = 0; i < 4; i++) { float m = (a + b) * 0.5; vec3 q = p + ray * m; if (at(put(q).xy).z > q.z) b = m; else a = m; }
    uv = put(p + ray * b).xy;
  } else { // nothing in the way: the sky in that direction, or the nearest sky the picture has
    vec3 q = ray.z < -0.02 ? put(p + ray * 900.0) : vec3(vUv.x, 1.0, 1.0); uv = clamp(q.xy, vec2(0.02), vec2(0.98)); if (uv.y < vUv.y) uv.y = 0.98;
  }
  c = min(texture2D(tSrc, uv).rgb, vec3(9.0));
  float k = wet * mix(0.16, 0.92, pow(1.0 - facing, 2.6)) * (hit > 0.5 ? 1.0 : 1.0 - smoothstep(-0.55, -0.03, ray.z)); // where the mirrored sky is out of the picture the shine fades
  gl_FragColor = vec4(c * k, k);
}`,O=`precision highp float;
#ifdef WET
uniform sampler2D tWet; uniform vec2 uWetTexel;
#endif
uniform float uFast; uniform float uSplit; uniform float uCurve; uniform float uGrain; uniform float uSeed;
uniform sampler2D tScene; uniform sampler2D tBloom; uniform vec2 uTexel;
uniform float uBloom; uniform float uSaturation; uniform float uVibrance; uniform float uContrast;
uniform float uVignette; uniform float uFxaa;
uniform float uBlur; uniform float uFlash; uniform vec2 uCenter;
#ifdef DOF
uniform sampler2D tSoft;
${T}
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
  if (uFast > 0.01) { // at speed the edges of the picture stream past
    vec2 d = vUv - vec2(0.5, 0.53); float q = smoothstep(0.20, 0.62, length(d * vec2(0.85, 0.75))) * 0.075 * uFast;
    if (q > 0.001) { float j = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5) * 0.8; vec3 s = c; for (int i = 1; i < 8; i++) s += texture2D(tScene, vUv - d * q * (float(i) - j) / 7.0).rgb; c = s / 8.0; }
  }
  #ifdef WET
    float wet = 1.0 - texture2D(tScene, vUv).a;
    if (wet > 0.02) { // what the water mirrors, drawn out up and down like on a real road
      vec4 r = texture2D(tWet, vUv) * 2.0;
      for (int i = 1; i < 4; i++) { float k = float(i); vec2 o = vec2(uWetTexel.x * (k - 2.0) * 0.6, uWetTexel.y * k * 1.5); r += (texture2D(tWet, vUv + o) + texture2D(tWet, vUv - o)) * (1.0 - k * 0.22); }
      if (r.a > 0.001) c = mix(c, r.rgb / r.a, min(r.a / 5.36, 1.0));
    }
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
  l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = max(c + (vec3(-0.012, 0.010, 0.020) * (1.0 - smoothstep(0.0, 0.35, l)) + vec3(0.030, 0.010, -0.022) * smoothstep(0.35, 0.95, l)) * uSplit, 0.0);
  c = mix(c, c * c * (3.0 - 2.0 * min(c, 1.0)), uCurve);
  vec4 o = vec4(c, 1.0);
  #ifdef SRGB_TRANSFER
    o = sRGBTransferOETF(o);
  #endif
  o.rgb = clamp((o.rgb - 0.5) * uContrast + 0.5, 0.0, 1.0);
  vec2 d = vUv - 0.5;
  o.rgb *= 1.0 - uVignette * smoothstep(0.32, 0.78, length(d * vec2(1.1, 1.0)));
  // a touch of dither so 8-bit output does not band in soft gradients
  float n = fract(sin(dot(gl_FragCoord.xy + uSeed, vec2(12.9898, 78.233))) * 43758.5453);
  o.rgb += (n - 0.5) * (1.0 / 255.0 + uGrain);
  gl_FragColor = o;
}`,k=new Map([[4,`ACES_FILMIC_TONE_MAPPING`],[6,`AGX_TONE_MAPPING`],[7,`NEUTRAL_TONE_MAPPING`],[2,`REINHARD_TONE_MAPPING`],[3,`CINEON_TONE_MAPPING`],[1,`LINEAR_TONE_MAPPING`]]);function A(e){try{let t=e.extensions;return!(e.capabilities.isWebGL2===!1||!t.has(`EXT_color_buffer_half_float`)&&!t.has(`EXT_color_buffer_float`))}catch{return!1}}var j=4;function M(t,a={},{dof:s=!1,wet:p=0,depth:g=s||p>0}={}){let _={...b(),...a},v={type:i,format:u,minFilter:c,magFilter:c,depthBuffer:!1,generateMipmaps:!1},x=new l(1,1,{...v,depthBuffer:!0});g&&(x.depthTexture=new e(1,1));let T=s?new l(1,1,v):null,A=p?new l(1,1,v):null,M={tDepth:{value:x.depthTexture},uClip:{value:new f(.1,200)},uFocus:{value:10}},N=Array.from({length:j},()=>new l(1,1,v)),P=Array.from({length:3},()=>new l(1,1,v)),F=new r({vertexShader:S,fragmentShader:C,depthTest:!1,depthWrite:!1,uniforms:{tSrc:{value:null},uTexel:{value:new f},uThreshold:{value:_.threshold},uKnee:{value:_.knee},uPrefilter:{value:0}}}),I=new r({vertexShader:S,fragmentShader:w,depthTest:!1,depthWrite:!1,uniforms:{tSrc:{value:null},tBase:{value:null},uTexel:{value:new f},uSpread:{value:_.spread}}}),L=new r({vertexShader:S,fragmentShader:O,depthTest:!1,depthWrite:!1,uniforms:{tScene:{value:x.texture},tBloom:{value:null},uTexel:{value:new f},toneMappingExposure:{value:1},uBloom:{value:_.bloom},uSaturation:{value:_.saturation},uVibrance:{value:_.vibrance},uContrast:{value:_.contrast},uVignette:{value:_.vignette},uFxaa:{value:+!!_.fxaa},uBlur:{value:0},uFlash:{value:0},uCenter:{value:new f(.5,.5)},uFast:{value:0},uSplit:{value:_.split},uCurve:{value:_.curve},uGrain:{value:_.grain},uSeed:{value:0},...p?{tWet:{value:A.texture},uWetTexel:{value:new f}}:{},...s?{tSoft:{value:T.texture},...M}:{}}}),R=s?new y(new r({vertexShader:S,fragmentShader:E,depthTest:!1,depthWrite:!1,uniforms:{tSrc:{value:x.texture},uAspect:{value:1},...M}})):null,z=p?new y(new r({vertexShader:S,fragmentShader:D,depthTest:!1,depthWrite:!1,uniforms:{tSrc:{value:x.texture},tDepth:{value:x.depthTexture},uProj:{value:new n},uUnproj:{value:new n},uWorld:{value:new n},uUp:{value:new o},uSide:{value:new o},uTexel:{value:new f},uTime:{value:0},uFlat:{value:1}}})):null,B=new y(F),V=new y(I),H=new y(L),U=null,W=null,G=1,K=1;function q(){let e=m.getTransfer(t.outputColorSpace)===d;if(U===t.toneMapping&&W===e)return;U=t.toneMapping,W=e;let n={...s?{DOF:``}:{},...p?{WET:``}:{}};e&&(n.SRGB_TRANSFER=``);let r=k.get(U);r&&(n[r]=``),L.defines=n,L.needsUpdate=!0}function J(e,t){if(e=Math.max(1,Math.round(e)),t=Math.max(1,Math.round(t)),e===G&&t===K)return;if(G=e,K=t,x.setSize(e,t),s&&(T.setSize(Math.ceil(e/2),Math.ceil(t/2)),R.material.uniforms.uAspect.value=e/t),p){let n=Math.ceil(e*p),r=Math.ceil(t*p);A.setSize(n,r),z.material.uniforms.uTexel.value.set(1/n,1/r),L.uniforms.uWetTexel.value.set(1/n,1/r)}let n=e,r=t;for(let e=0;e<j;e++)n=Math.max(1,Math.round(n/2)),r=Math.max(1,Math.round(r/2)),N[e].setSize(n,r),e<3&&P[e].setSize(n,r);L.uniforms.uTexel.value.set(1/e,1/t)}function Y(){let e=x;for(let n=0;n<j;n++)F.uniforms.tSrc.value=e.texture,F.uniforms.uTexel.value.set(1/e.width,1/e.height),F.uniforms.uPrefilter.value=+(n===0),t.setRenderTarget(N[n]),B.render(t),e=N[n];for(let n=2;n>=0;n--)I.uniforms.tSrc.value=e.texture,I.uniforms.tBase.value=N[n].texture,I.uniforms.uTexel.value.set(.5/e.width,.5/e.height),t.setRenderTarget(P[n]),V.render(t),e=P[n];return e}function X(e){let n=z.material.uniforms;n.uProj.value.copy(e.projectionMatrix),n.uUnproj.value.copy(e.projectionMatrixInverse),n.uWorld.value.copy(e.matrixWorld),n.uUp.value.set(0,1,0).transformDirection(e.matrixWorldInverse),n.uSide.value.set(1,0,0).transformDirection(e.matrixWorldInverse),n.uTime.value=performance.now()/1e3%1e3,n.uFlat.value=+!!Z,t.setRenderTarget(A),z.render(t)}let Z=!0;function Q(e,n,r=null,i=null){q(),h.uWetOn.value=+!!p;let a=t.getRenderTarget();if(t.setRenderTarget(x),t.render(e,n),i&&i(),s&&(M.uClip.value.set(n.near,n.far),t.setRenderTarget(T),R.render(t)),p&&X(n),L.uniforms.uSeed.value=_.grain?Math.random()*61:0,L.uniforms.tBloom.value=_.bloom>0?Y().texture:N[3].texture,L.uniforms.toneMappingExposure.value=t.toneMappingExposure,t.setRenderTarget(a),H.render(t),h.uWetOn.value=0,r){let e=t.autoClear;t.autoClear=!1,t.render(r,n),t.autoClear=e}}function $(e){Object.assign(_,e),F.uniforms.uThreshold.value=_.threshold,F.uniforms.uKnee.value=_.knee,I.uniforms.uSpread.value=_.spread;let t=L.uniforms;t.uBloom.value=_.bloom,t.uSaturation.value=_.saturation,t.uVibrance.value=_.vibrance,t.uContrast.value=_.contrast,t.uVignette.value=_.vignette,t.uFxaa.value=+!!_.fxaa,t.uSplit.value=_.split,t.uCurve.value=_.curve,t.uGrain.value=_.grain}function ee(e,t=!0){L.uniforms.uFast.value=e,Z=t}function te(e,t,n,r,i){let a=L.uniforms;M.uFocus.value=e,a.uBlur.value=t,a.uFlash.value=n,a.uCenter.value.set(r,i)}function ne(){q();let e=t.getRenderTarget();try{t.setRenderTarget(N[3]),B.render(t),t.setRenderTarget(P[2]),V.render(t),s&&(t.setRenderTarget(T),R.render(t)),p&&(t.setRenderTarget(A),z.render(t)),t.setRenderTarget(null),L.uniforms.tBloom.value=P[0].texture,H.render(t)}catch{}t.setRenderTarget(e)}function re(){x.depthTexture?.dispose(),x.dispose(),s&&(T.dispose(),R.material.dispose(),R.dispose()),p&&(A.dispose(),z.material.dispose(),z.dispose());for(let e of[...N,...P])e.dispose();for(let e of[F,I,L])e.dispose();for(let e of[B,V,H])e.dispose()}return{setSize:J,render:Q,setGrade:$,setImpact:te,setMotion:ee,prewarm:ne,dispose:re,get grade(){return{..._}},get target(){return x}}}export{g as i,A as n,x as r,M as t};