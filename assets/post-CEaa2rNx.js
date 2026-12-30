import{A as e,Bt as t,Fn as n,K as r,R as i,d as a,dt as o,kr as s,nn as c,qn as l,wr as u,wt as d,y as f}from"./three.core-C_FybgmX.js";var p=new t(-1,1,1,-1,0,1),m=new class extends a{constructor(){super(),this.setAttribute(`position`,new i([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new i([0,2,0,0,2,0],2))}},h=class{constructor(e){this._mesh=new d(m,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,p)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};function g(){return{bloom:.45,threshold:1,knee:.35,spread:.9,saturation:1.22,vibrance:.32,contrast:1.12,vignette:.16,fxaa:!0}}function _(e={},t=1){let n=g(),r={...n};for(let t of Object.keys(n))e&&e[t]!==void 0&&(r[t]=e[t]);let i=(e,t,n)=>Math.min(n,Math.max(t,Number.isFinite(e)?e:t));return r.bloom=i(r.bloom,0,2)*i(t,0,2),r.threshold=i(r.threshold,.2,8),r.knee=i(r.knee,.01,2),r.spread=i(r.spread,0,1.5),r.saturation=i(r.saturation,.5,1.6),r.vibrance=i(r.vibrance,0,1),r.contrast=i(r.contrast,.8,1.3),r.vignette=i(r.vignette,0,.5),r.fxaa=!!r.fxaa,r}var v=`precision highp float;
uniform mat4 modelViewMatrix; uniform mat4 projectionMatrix;
attribute vec3 position; attribute vec2 uv;
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,y=`precision highp float;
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
}`,b=`precision highp float;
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
}`,x=`uniform sampler2D tDepth; uniform vec2 uClip; uniform float uFocus;
float farness(vec2 uv) {
  float z = uClip.x * uClip.y / (uClip.y - texture2D(tDepth, uv).r * (uClip.y - uClip.x));
  return smoothstep(uFocus + 4.0, uFocus + 34.0, z);
}`,S=`precision highp float;
uniform sampler2D tSrc; uniform float uAspect;
${x}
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
}`,C=`precision highp float;
uniform sampler2D tScene; uniform sampler2D tBloom; uniform vec2 uTexel;
uniform float uBloom; uniform float uSaturation; uniform float uVibrance; uniform float uContrast;
uniform float uVignette; uniform float uFxaa;
uniform float uBlur; uniform float uFlash; uniform vec2 uCenter;
#ifdef DOF
uniform sampler2D tSoft;
${x}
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
}`,w=new Map([[4,`ACES_FILMIC_TONE_MAPPING`],[6,`AGX_TONE_MAPPING`],[7,`NEUTRAL_TONE_MAPPING`],[2,`REINHARD_TONE_MAPPING`],[3,`CINEON_TONE_MAPPING`],[1,`LINEAR_TONE_MAPPING`]]);function T(e){try{let t=e.extensions;return!(e.capabilities.isWebGL2===!1||!t.has(`EXT_color_buffer_half_float`)&&!t.has(`EXT_color_buffer_float`))}catch{return!1}}var E=4;function D(t,i={},{dof:a=!1,depth:d=a}={}){let p={...g(),...i},m={type:r,format:c,minFilter:o,magFilter:o,depthBuffer:!1,generateMipmaps:!1},_=new s(1,1,{...m,depthBuffer:!0});d&&(_.depthTexture=new e(1,1));let x=a?new s(1,1,m):null,T={tDepth:{value:_.depthTexture},uClip:{value:new u(.1,200)},uFocus:{value:10}},D=Array.from({length:E},()=>new s(1,1,m)),O=Array.from({length:3},()=>new s(1,1,m)),k=new n({vertexShader:v,fragmentShader:y,depthTest:!1,depthWrite:!1,uniforms:{tSrc:{value:null},uTexel:{value:new u},uThreshold:{value:p.threshold},uKnee:{value:p.knee},uPrefilter:{value:0}}}),A=new n({vertexShader:v,fragmentShader:b,depthTest:!1,depthWrite:!1,uniforms:{tSrc:{value:null},tBase:{value:null},uTexel:{value:new u},uSpread:{value:p.spread}}}),j=new n({vertexShader:v,fragmentShader:C,depthTest:!1,depthWrite:!1,uniforms:{tScene:{value:_.texture},tBloom:{value:null},uTexel:{value:new u},toneMappingExposure:{value:1},uBloom:{value:p.bloom},uSaturation:{value:p.saturation},uVibrance:{value:p.vibrance},uContrast:{value:p.contrast},uVignette:{value:p.vignette},uFxaa:{value:+!!p.fxaa},uBlur:{value:0},uFlash:{value:0},uCenter:{value:new u(.5,.5)},...a?{tSoft:{value:x.texture},...T}:{}}}),M=a?new h(new n({vertexShader:v,fragmentShader:S,depthTest:!1,depthWrite:!1,uniforms:{tSrc:{value:_.texture},uAspect:{value:1},...T}})):null,N=new h(k),P=new h(A),F=new h(j),I=null,L=null,R=1,z=1;function B(){let e=f.getTransfer(t.outputColorSpace)===l;if(I===t.toneMapping&&L===e)return;I=t.toneMapping,L=e;let n=a?{DOF:``}:{};e&&(n.SRGB_TRANSFER=``);let r=w.get(I);r&&(n[r]=``),j.defines=n,j.needsUpdate=!0}function V(e,t){if(e=Math.max(1,Math.round(e)),t=Math.max(1,Math.round(t)),e===R&&t===z)return;R=e,z=t,_.setSize(e,t),a&&(x.setSize(Math.ceil(e/2),Math.ceil(t/2)),M.material.uniforms.uAspect.value=e/t);let n=e,r=t;for(let e=0;e<E;e++)n=Math.max(1,Math.round(n/2)),r=Math.max(1,Math.round(r/2)),D[e].setSize(n,r),e<3&&O[e].setSize(n,r);j.uniforms.uTexel.value.set(1/e,1/t)}function H(){let e=_;for(let n=0;n<E;n++)k.uniforms.tSrc.value=e.texture,k.uniforms.uTexel.value.set(1/e.width,1/e.height),k.uniforms.uPrefilter.value=+(n===0),t.setRenderTarget(D[n]),N.render(t),e=D[n];for(let n=2;n>=0;n--)A.uniforms.tSrc.value=e.texture,A.uniforms.tBase.value=D[n].texture,A.uniforms.uTexel.value.set(.5/e.width,.5/e.height),t.setRenderTarget(O[n]),P.render(t),e=O[n];return e}function U(e,n,r=null,i=null){B();let o=t.getRenderTarget();if(t.setRenderTarget(_),t.render(e,n),i&&i(),a&&(T.uClip.value.set(n.near,n.far),t.setRenderTarget(x),M.render(t)),j.uniforms.tBloom.value=p.bloom>0?H().texture:D[3].texture,j.uniforms.toneMappingExposure.value=t.toneMappingExposure,t.setRenderTarget(o),F.render(t),r){let e=t.autoClear;t.autoClear=!1,t.render(r,n),t.autoClear=e}}function W(e){Object.assign(p,e),k.uniforms.uThreshold.value=p.threshold,k.uniforms.uKnee.value=p.knee,A.uniforms.uSpread.value=p.spread;let t=j.uniforms;t.uBloom.value=p.bloom,t.uSaturation.value=p.saturation,t.uVibrance.value=p.vibrance,t.uContrast.value=p.contrast,t.uVignette.value=p.vignette,t.uFxaa.value=+!!p.fxaa}function G(e,t,n,r,i){let a=j.uniforms;T.uFocus.value=e,a.uBlur.value=t,a.uFlash.value=n,a.uCenter.value.set(r,i)}function K(){B();let e=t.getRenderTarget();try{t.setRenderTarget(D[3]),N.render(t),t.setRenderTarget(O[2]),P.render(t),a&&(t.setRenderTarget(x),M.render(t)),t.setRenderTarget(null),j.uniforms.tBloom.value=O[0].texture,F.render(t)}catch{}t.setRenderTarget(e)}function q(){_.depthTexture?.dispose(),_.dispose(),a&&(x.dispose(),M.material.dispose(),M.dispose());for(let e of[...D,...O])e.dispose();for(let e of[k,A,j])e.dispose();for(let e of[N,P,F])e.dispose()}return{setSize:V,render:U,setGrade:W,setImpact:G,prewarm:K,dispose:q,get grade(){return{...p}},get target(){return _}}}export{T as n,_ as r,D as t};