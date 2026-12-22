import{At as e,Bn as t,Nn as n,Un as r,Zt as i,f as a,h as o,w as s}from"./three.core-li43ZQWY.js";function c(t=[.38,.62,.86,1]){let n=new Uint8Array(t.length*4);t.forEach((e,t)=>{let r=Math.round(e*255);n.set([r,r,r,255],t*4)});let r=new s(n,t.length,1,i);return r.minFilter=e,r.magFilter=e,r.generateMipmaps=!1,r.needsUpdate=!0,r}var l=`
uniform float uWidth;
void main() {
  vec3 n = normalize(normalMatrix * normal);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  // push out along the view-space normal, scaled by depth: roughly constant on-screen width
  mv.xyz += n * uWidth * max(-mv.z, 1.0);
  gl_Position = projectionMatrix * mv;
}`,u=`
uniform vec3 uColor;
void main() {
  gl_FragColor = vec4(uColor, 1.0);
  #include <colorspace_fragment>
}`;function d(e=`#1c1426`,t=.0032){let n=new r({vertexShader:l,fragmentShader:u,side:1,uniforms:{uWidth:{value:t},uColor:{value:new o(e)}}});return n.userData.noTint=!0,n}function f(e,r,i,{repeat:o=null}={}){if(typeof document>`u`)return null;let s=document.createElement(`canvas`);s.width=e,s.height=r;let c=null;try{c=s.getContext(`2d`)}catch{c=null}if(!c)return null;i(c,e,r);let l=new a(s);return l.colorSpace=t,o&&(l.wrapS=l.wrapT=n,l.repeat.set(o[0],o[1])),l}function p(e=1){let t=e>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>17,t^=t<<5,t>>>=0,t/4294967296)}function m(e=`#ffffff`,t=.3,n=2.6){return{uRimColor:{value:new o(e)},uRimStrength:{value:t},uRimPower:{value:n}}}var h=m(`#fff1dc`,.32,2.6);function g(e,t=h){return!e||e.userData.rim||(e.userData.rim=t,e.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.fragmentShader=`uniform vec3 uRimColor; uniform float uRimStrength; uniform float uRimPower;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`{
  float rimF = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
  outgoingLight += uRimColor * (pow(rimF, uRimPower) * uRimStrength);
}
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`rim1`),e}function _(e){let t=e.clone();return e.userData.rim&&(t.userData={...t.userData},delete t.userData.rim,g(t,e.userData.rim)),t}export{c as a,p as c,_ as i,g as n,d as o,f as r,m as s,h as t};