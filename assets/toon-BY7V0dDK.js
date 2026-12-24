import{E as e,Gn as t,Jn as n,Nt as r,Rn as i,_ as a,p as o,tn as s}from"./three.core-C-KoMpvK.js";function c(t=[.38,.62,.86,1]){let n=new Uint8Array(t.length*4);t.forEach((e,t)=>{let r=Math.round(e*255);n.set([r,r,r,255],t*4)});let i=new e(n,t.length,1,s);return i.minFilter=r,i.magFilter=r,i.generateMipmaps=!1,i.needsUpdate=!0,i}var l=`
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
}`;function d(e=`#1c1426`,t=.0032){let r=new n({vertexShader:l,fragmentShader:u,side:1,uniforms:{uWidth:{value:t},uColor:{value:new a(e)}}});return r.userData.noTint=!0,r}function f(e,n,r,{repeat:a=null}={}){if(typeof document>`u`)return null;let s=document.createElement(`canvas`);s.width=e,s.height=n;let c=null;try{c=s.getContext(`2d`)}catch{c=null}if(!c)return null;r(c,e,n);let l=new o(s);return l.colorSpace=t,a&&(l.wrapS=l.wrapT=i,l.repeat.set(a[0],a[1])),l}function p(e=1){let t=e>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>17,t^=t<<5,t>>>=0,t/4294967296)}function m(e=`#ffffff`,t=.3,n=2.6){return{uRimColor:{value:new a(e)},uRimStrength:{value:t},uRimPower:{value:n}}}var h=m(`#fff1dc`,.32,2.6);function g(e,t=h){return!e||e.userData.rim||(e.userData.rim=t,e.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.fragmentShader=`uniform vec3 uRimColor; uniform float uRimStrength; uniform float uRimPower;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`{
  float rimF = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
  outgoingLight += uRimColor * (pow(rimF, uRimPower) * uRimStrength);
}
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`rim1`),e}function _(e){let t=e.clone();return e.userData.rim&&(t.userData={...t.userData},delete t.userData.rim,g(t,e.userData.rim)),t}export{c as a,p as c,_ as i,g as n,d as o,f as r,m as s,h as t};