import{E as e,Gn as t,Jn as n,Nt as r,Rn as i,_ as a,p as o,tn as s,ut as c}from"./three.core-BgYQu7Pj.js";function l(t=[.38,.62,.86,1],n=!1){let i=new Uint8Array(t.length*4);t.forEach((e,t)=>{let n=Math.round(e*255);i.set([n,n,n,255],t*4)});let a=new e(i,t.length,1,s);return a.minFilter=a.magFilter=n?c:r,a.generateMipmaps=!1,a.needsUpdate=!0,a}var u=`
uniform float uWidth;
void main() {
  vec3 n = normalize(normalMatrix * normal);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  // push out along the view-space normal, scaled by depth: roughly constant on-screen width
  mv.xyz += n * uWidth * max(-mv.z, 1.0);
  gl_Position = projectionMatrix * mv;
}`,d=`
uniform vec3 uColor;
void main() {
  gl_FragColor = vec4(uColor, 1.0);
  #include <colorspace_fragment>
}`;function f(e=`#1c1426`,t=.0032){let r=new n({vertexShader:u,fragmentShader:d,side:1,uniforms:{uWidth:{value:t},uColor:{value:new a(e)}}});return r.userData.noTint=!0,r}function p(e,n,r,{repeat:a=null}={}){if(typeof document>`u`)return null;let s=document.createElement(`canvas`);s.width=e,s.height=n;let c=null;try{c=s.getContext(`2d`)}catch{c=null}if(!c)return null;r(c,e,n);let l=new o(s);return l.colorSpace=t,a&&(l.wrapS=l.wrapT=i,l.repeat.set(a[0],a[1])),l}function m(e=1){let t=e>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>17,t^=t<<5,t>>>=0,t/4294967296)}function h(e=`#ffffff`,t=.3,n=2.6){return{uRimColor:{value:new a(e)},uRimStrength:{value:t},uRimPower:{value:n},uSheen:{value:0}}}var g=h(`#fff1dc`,.32,2.6);g.uSheen.value=.16;function _(e,t=g){return!e||e.userData.rim||(e.userData.rim=t,e.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.fragmentShader=`uniform vec3 uRimColor; uniform float uRimStrength; uniform float uRimPower; uniform float uSheen;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`{
  float rimF = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
  outgoingLight += uRimColor * (pow(rimF, uRimPower) * uRimStrength);
  outgoingLight += vec3(uSheen * pow(max(dot(normalize(normal), normalize(vec3(-0.32, 0.62, 0.72))), 0.0), 26.0));
}
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`rim1`),e}function v(e){let t=e.clone();return e.userData.rim&&(t.userData={...t.userData},delete t.userData.rim,_(t,e.userData.rim)),t}export{l as a,m as c,v as i,_ as n,f as o,p as r,h as s,g as t};