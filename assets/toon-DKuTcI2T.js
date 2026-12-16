import{An as e,Bn as t,Jt as n,Ln as r,Ot as i,f as a,h as o,w as s}from"./three.core-CiGz701e.js";function c(e=[.38,.62,.86,1]){let t=new Uint8Array(e.length*4);e.forEach((e,n)=>{let r=Math.round(e*255);t.set([r,r,r,255],n*4)});let r=new s(t,e.length,1,n);return r.minFilter=i,r.magFilter=i,r.generateMipmaps=!1,r.needsUpdate=!0,r}var l=`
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
}`;function d(e=`#1c1426`,n=.0032){let r=new t({vertexShader:l,fragmentShader:u,side:1,uniforms:{uWidth:{value:n},uColor:{value:new o(e)}}});return r.userData.noTint=!0,r}function f(t,n,i,{repeat:o=null}={}){if(typeof document>`u`)return null;let s=document.createElement(`canvas`);s.width=t,s.height=n;let c=null;try{c=s.getContext(`2d`)}catch{c=null}if(!c)return null;i(c,t,n);let l=new a(s);return l.colorSpace=r,o&&(l.wrapS=l.wrapT=e,l.repeat.set(o[0],o[1])),l}function p(e=1){let t=e>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>17,t^=t<<5,t>>>=0,t/4294967296)}export{p as i,c as n,d as r,f as t};