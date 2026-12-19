import{Cr as e,Dt as t,H as n,Ht as r,In as i,X as a,mt as o,qn as s,rn as c,v as l,vr as u,w as d}from"./toon-BI1pJUJQ.js";var f=new r(-1,1,1,-1,0,1),p=new class extends l{constructor(){super(),this.setAttribute(`position`,new n([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new n([0,2,0,0,2,0],2))}},m=class{constructor(e){this._mesh=new t(p,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,f)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};function h(){return{bloom:.45,threshold:1,knee:.35,spread:.9,saturation:1.22,vibrance:.32,contrast:1.12,vignette:.16,fxaa:!0}}function g(e={},t=1){let n=h(),r={...n};for(let t of Object.keys(n))e&&e[t]!==void 0&&(r[t]=e[t]);let i=(e,t,n)=>Math.min(n,Math.max(t,Number.isFinite(e)?e:t));return r.bloom=i(r.bloom,0,2)*i(t,0,2),r.threshold=i(r.threshold,.2,8),r.knee=i(r.knee,.01,2),r.spread=i(r.spread,0,1.5),r.saturation=i(r.saturation,.5,1.6),r.vibrance=i(r.vibrance,0,1),r.contrast=i(r.contrast,.8,1.3),r.vignette=i(r.vignette,0,.5),r.fxaa=!!r.fxaa,r}var _=`precision highp float;
uniform mat4 modelViewMatrix; uniform mat4 projectionMatrix;
attribute vec3 position; attribute vec2 uv;
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,v=`precision highp float;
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
}`,y=`precision highp float;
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
}`,b=`precision highp float;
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
}`,x=new Map([[4,`ACES_FILMIC_TONE_MAPPING`],[6,`AGX_TONE_MAPPING`],[7,`NEUTRAL_TONE_MAPPING`],[2,`REINHARD_TONE_MAPPING`],[3,`CINEON_TONE_MAPPING`],[1,`LINEAR_TONE_MAPPING`]]);function S(e){try{let t=e.extensions;return!(e.capabilities.isWebGL2===!1||!t.has(`EXT_color_buffer_half_float`)&&!t.has(`EXT_color_buffer_float`))}catch{return!1}}var C=4;function w(t,n={}){let r={...h(),...n},l={type:a,format:c,minFilter:o,magFilter:o,depthBuffer:!1,generateMipmaps:!1},f=new e(1,1,{...l,depthBuffer:!0}),p=Array.from({length:C},()=>new e(1,1,l)),g=Array.from({length:3},()=>new e(1,1,l)),S=new i({vertexShader:_,fragmentShader:v,depthTest:!1,depthWrite:!1,uniforms:{tSrc:{value:null},uTexel:{value:new u},uThreshold:{value:r.threshold},uKnee:{value:r.knee},uPrefilter:{value:0}}}),w=new i({vertexShader:_,fragmentShader:y,depthTest:!1,depthWrite:!1,uniforms:{tSrc:{value:null},tBase:{value:null},uTexel:{value:new u},uSpread:{value:r.spread}}}),T=new i({vertexShader:_,fragmentShader:b,depthTest:!1,depthWrite:!1,uniforms:{tScene:{value:f.texture},tBloom:{value:null},uTexel:{value:new u},toneMappingExposure:{value:1},uBloom:{value:r.bloom},uSaturation:{value:r.saturation},uVibrance:{value:r.vibrance},uContrast:{value:r.contrast},uVignette:{value:r.vignette},uFxaa:{value:+!!r.fxaa}}}),E=new m(S),D=new m(w),O=new m(T),k=null,A=null,j=1,M=1;function N(){let e=d.getTransfer(t.outputColorSpace)===s;if(k===t.toneMapping&&A===e)return;k=t.toneMapping,A=e;let n={};e&&(n.SRGB_TRANSFER=``);let r=x.get(k);r&&(n[r]=``),T.defines=n,T.needsUpdate=!0}function P(e,t){if(e=Math.max(1,Math.round(e)),t=Math.max(1,Math.round(t)),e===j&&t===M)return;j=e,M=t,f.setSize(e,t);let n=e,r=t;for(let e=0;e<C;e++)n=Math.max(1,Math.round(n/2)),r=Math.max(1,Math.round(r/2)),p[e].setSize(n,r),e<3&&g[e].setSize(n,r);T.uniforms.uTexel.value.set(1/e,1/t)}function F(){let e=f;for(let n=0;n<C;n++)S.uniforms.tSrc.value=e.texture,S.uniforms.uTexel.value.set(1/e.width,1/e.height),S.uniforms.uPrefilter.value=+(n===0),t.setRenderTarget(p[n]),E.render(t),e=p[n];for(let n=2;n>=0;n--)w.uniforms.tSrc.value=e.texture,w.uniforms.tBase.value=p[n].texture,w.uniforms.uTexel.value.set(.5/e.width,.5/e.height),t.setRenderTarget(g[n]),D.render(t),e=g[n];return e}function I(e,n,i=null){N();let a=t.getRenderTarget();if(t.setRenderTarget(f),t.render(e,n),T.uniforms.tBloom.value=r.bloom>0?F().texture:p[3].texture,T.uniforms.toneMappingExposure.value=t.toneMappingExposure,t.setRenderTarget(a),O.render(t),i){let e=t.autoClear;t.autoClear=!1,t.render(i,n),t.autoClear=e}}function L(e){Object.assign(r,e),S.uniforms.uThreshold.value=r.threshold,S.uniforms.uKnee.value=r.knee,w.uniforms.uSpread.value=r.spread;let t=T.uniforms;t.uBloom.value=r.bloom,t.uSaturation.value=r.saturation,t.uVibrance.value=r.vibrance,t.uContrast.value=r.contrast,t.uVignette.value=r.vignette,t.uFxaa.value=+!!r.fxaa}function R(){N();let e=t.getRenderTarget();try{t.setRenderTarget(p[3]),E.render(t),t.setRenderTarget(g[2]),D.render(t),t.setRenderTarget(null),T.uniforms.tBloom.value=g[0].texture,O.render(t)}catch{}t.setRenderTarget(e)}function z(){f.dispose();for(let e of[...p,...g])e.dispose();for(let e of[S,w,T])e.dispose();for(let e of[E,D,O])e.dispose()}return{setSize:P,render:I,setGrade:L,prewarm:R,dispose:z,get grade(){return{...r}},get target(){return f}}}export{S as n,g as r,w as t};