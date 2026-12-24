import{Ct as e,E as t,H as n,Jn as r,Nt as i,R as a,Rn as o,d as s,dt as c,rr as l,tn as u,u as d,ut as f,wr as p}from"./three.core-BgYQu7Pj.js";var m=8.5,h=[Math.cos(.3)*Math.cos(.38),Math.sin(.3),Math.cos(.3)*Math.sin(.38)],g=[{D:-60,p:[-60,0,-42,.3,-27,1.2,-16,2.1,-8,2.7,-4,2.9,0,2.95,4,2.8,8,2.35,10,1.9,11.6,1.35,13.2,.85,15.2,.4,18.5,.1,26,0,42,0]},{D:-30,p:[-60,0,-42,.4,-27,1.5,-16,2.7,-8,3.5,-4,3.8,0,3.85,4,3.6,8,2.9,10,2.2,11.4,1.5,12.9,.95,14.8,.45,18,.1,26,0,42,0]},{D:-9,p:[-60,0,-42,.5,-27,2,-16,3.9,-8,5.4,-4,6,0,6,4,5.3,7.8,3.9,9.6,2.7,10.8,1.75,11.9,1.1,13.6,.5,17,.1,25,0,42,0]},{D:0,p:[-60,0,-42,.6,-27,2.3,-16,4.6,-8,6.6,-3.6,7.6,.6,7.9,4.6,6.7,7.9,2,7.3,2.3,4.2,5.9,.5,4.2,2.2,1.1,8.6,-.1,21,-.1,42,0]},{D:9,p:[-60,0,-42,.6,-27,2.4,-16,4.8,-8,6.9,-3.6,7.9,-.4,8.3,2.4,8.1,4.5,6.9,4,6.75,2,6.5,.9,4.3,3,1.5,9.3,.1,21.5,-.15,42,0]},{D:22,p:[-60,0,-42,.6,-27,2.4,-16,4.8,-8,6.9,-4,7.7,-1.6,7.95,.1,7.85,1.1,7.35,1.7,6.6,2.4,5.5,3.7,3.7,6.3,1.7,11.5,.35,22,-.12,42,0]},{D:55,p:[-60,0,-42,.5,-27,2,-16,4,-8,5.7,-4,6.3,-1.6,6.45,0,6.35,1.3,6.05,2.5,5.6,4.1,4.8,6.6,3.4,10,1.9,15,.6,24,0,42,0]},{D:80,p:[-60,0,-42,.4,-27,1.7,-16,3.3,-8,4.7,-4,5.2,-1.5,5.35,0,5.3,1.3,5.1,2.7,4.75,4.5,4.15,7,3,10.5,1.7,15.5,.6,24,.05,42,0]}],_=(e,t,n)=>e<t?t:e>n?n:e;function v(e,t,n,r,i){let a=i*i,o=a*i;return(2*o-3*a+1)*e+(o-2*a+i)*n+(-2*o+3*a)*t+(o-a)*r}function y(e){let t=0;for(;t<g.length-2&&e>g[t+1].D;)t++;let n=g[t],r=g[t+1],i=r.D-n.D,a=_((e-n.D)/i,0,1),o=(e,t)=>{if(e<=0||e>=g.length-1)return 0;let n=(g[e].p[t]-g[e-1].p[t])/(g[e].D-g[e-1].D),r=(g[e+1].p[t]-g[e].p[t])/(g[e+1].D-g[e].D);return n*r<=0?0:2*n*r/(n+r)};return n.p.map((e,n)=>v(e,r.p[n],o(t,n)*i,o(t+1,n)*i,a))}function b(){let e=new Float32Array(43392),t=-h[2],n=Math.hypot(t,h[1]),r=t/n,i=h[1]/n;for(let t=0;t<113;t++){let a=y(-60+140*t/112),o=(e,t)=>a[_(e,0,15)*2+t],s=[];for(let e=0;e<96;e++){let t=e/95*15,n=Math.min(14,Math.floor(t)),r=t-n,i=e=>v(o(n,e),o(n+1,e),(o(n+1,e)-o(n-1,e))/2,(o(n+2,e)-o(n,e))/2,r);s.push([i(0),i(1)])}let c=42;for(let a=95;a>=0;a--){a<95&&(c-=Math.hypot(s[a+1][0]-s[a][0],s[a+1][1]-s[a][1]));let[o,l]=s[a],u=[];for(let e=0;e<95;e++){if(e===a||e===a-1)continue;let[t,n]=s[e],c=s[e+1][0]-t,d=s[e+1][1]-n,f=c*i-d*r;if(Math.abs(f)<1e-9)continue;let p=o-t,m=l-n,h=(p*i-m*r)/f,g=(p*d-m*c)/f;h>=0&&h<1&&g>.02&&u.push(g)}u.sort((e,t)=>e-t);let d=u.length%2==1,f=0,p=0;for(let e of u)d&&(p+=e-f),f=e,d=!d;e.set([o,l,c,p/n],(t*96+a)*4)}}for(let t=0;t<3;t++){let t=Float32Array.from({length:10848},(t,n)=>e[n*4+3]);for(let n=0;n<113;n++)for(let r=0;r<96;r++){let i=0,a=0;for(let e=-2;e<=2;e++)for(let o=-1;o<=1;o++){let s=_(n+e,0,112)*96+_(r+o,0,95);i+=t[s],a++}e[(n*96+r)*4+3]=i/a}}return e}var x=null,S=()=>x||=b(),C=e=>1.1*Math.sin(e*.31)+.7*Math.sin(e*.73+1.7),w=[[.13,.35,.42,1.9],[.1,-.62,.55,2.6],[.06,1.1,.8,3.4],[.045,-1.3,1.5,4.2]];function T(e,t,n){let r=0;for(let[i,a,o,s]of w)r+=i*Math.sin(a*e+o*t-s*n);return r}function E(e,t){let n=S(),r=_((e- -60)/140,0,1)*112,i=Math.min(111,Math.floor(r)),a=r-i,o=_(t,0,95),s=Math.min(94,Math.floor(o)),c=o-s,l=[0,0,0,0];for(let e=0;e<4;e++){let t=n[(i*96+s)*4+e]*(1-c)+n[(i*96+s+1)*4+e]*c,r=n[((i+1)*96+s)*4+e]*(1-c)+n[((i+1)*96+s+1)*4+e]*c;l[e]=t*(1-a)+r*a}return l}function D(e,t){let n=0,r=95;for(let i=0;i<18;i++){let i=(n+r)/2;E(e,i)[2]<t?n=i:r=i}return(n+r)/2}function O(e,t,n,r){let i=e-n+C(e);if(t>=42)return{x:e,y:T(e,t+m*r,r),z:-t,col:95};let a=D(i,t),o=E(i,a);return{x:e,y:o[1]+T(e,o[2]+m*r,r),z:-o[0],col:a}}function k(e,t){return E(e-t+C(e),.64*95)[2]}function A(e,t,n,r,i){for(let a=1,o=0;a<n;a++){let s=n>>1;for(;o&s;s>>=1)o^=s;if(o^=s,a<o){let n=r+a*i,s=r+o*i,c=e[n];e[n]=e[s],e[s]=c,c=t[n],t[n]=t[s],t[s]=c}}for(let a=2;a<=n;a<<=1){let o=a>>1,s=2*Math.PI/a;for(let c=0;c<o;c++){let l=Math.cos(s*c),u=Math.sin(s*c);for(let s=c;s<n;s+=a){let n=r+s*i,a=n+o*i,c=e[a]*l-t[a]*u,d=e[a]*u+t[a]*l;e[a]=e[n]-c,t[a]=t[n]-d,e[n]+=c,t[n]+=d}}}}function j(e=512,t=7){let n=t>>>0,r=()=>{n=n+0x6d2b79f5|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},i=()=>Math.sqrt(-2*Math.log(1-r()))*Math.cos(2*Math.PI*r()),a=new Float64Array(e*e),o=new Float64Array(e*e),s=t=>t<e/2?t:t-e;for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=s(n),c=s(t),l=r*r+c*c;if(l<4)continue;let u=.35+c*c*.65/l,d=Math.sqrt(Math.exp(-20/l)/(l*l)*Math.exp(-l/(e*e*.06)))*u;a[t*e+n]=i()*d,o[t*e+n]=i()*d}let c=new Float64Array(e*e),l=new Float64Array(e*e);for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=t*e+n,i=(e-t)%e*e+(e-n)%e,u=a[r]+a[i],d=o[r]-o[i],f=n===e/2?0:s(n),p=t===e/2?0:s(t);c[r]=-d*f-u*p,l[r]=u*f-d*p}for(let t=0;t<e;t++)A(c,l,e,t*e,1);for(let t=0;t<e;t++)A(c,l,e,t,e);let u=0;for(let t=0;t<e*e;t++)u+=c[t]*c[t]+l[t]*l[t];let d=1/Math.sqrt(u/(e*e*2))/4,f=new Uint8Array(e*e*4),p=e=>Math.max(0,Math.min(255,Math.round(e*255)));for(let t=0;t<e*e;t++){let e=c[t]*d,n=l[t]*d;f[t*4]=p(e*.5+.5),f[t*4+1]=p(n*.5+.5),f[t*4+2]=p(e*e),f[t*4+3]=p(n*n)}return f}var M=new p(...h),N=e=>Number.isInteger(e)?`${e}.0`:`${e}`,P=`
uniform sampler2D uSky;
const vec3 SUN = vec3(${h.map(N).join(`,`)});
vec3 skyAt(vec3 d, float lod){
  float el = asin(clamp(d.y, 0.0, 1.0));
  vec2 uv = vec2(atan(d.z, d.x) * 0.15915494 + 0.5, sqrt(el * 0.63661977));
  vec3 c = textureLod(uSky, uv, lod).rgb;
  c = c * c * 6.0;
  c *= mix(0.40, 0.62, smoothstep(0.25, 1.6, dot(c, vec3(0.333)))); // deeper blue, bright clouds stay bright
  float l = dot(c, vec3(0.2, 0.7, 0.1)), mu = max(dot(d, SUN), 0.0);
  c = max(mix(vec3(l), c, 1.35), 0.0);
  c *= mix(vec3(0.80, 0.97, 1.22), vec3(1.0), smoothstep(0.2, 1.1, l));      // blue shade under the clouds
  return c * mix(vec3(1.0), vec3(1.75, 1.42, 0.98), pow(mu, 9.0) * 0.8);      // warm light around the sun
}`,F=`
uniform highp sampler2D uWave;
uniform float uTime, uBreak;
float chopAt(float x, float s){
  float t = uTime;
  return ${w.map(([e,t,n,r])=>`${N(e)}*sin(${N(t)}*x+${N(n)}*s-${N(r)}*t)`).join(`+`)};
}
float phaseAt(float x){ return x - uBreak + 1.1*sin(x*0.31) + 0.7*sin(x*0.73+1.7); }
vec4 waveAt(float D, float col){
  float r = clamp((D - ${N(-60)}) / ${N(140)}, 0.0, 1.0) * ${N(112)};
  float r0 = min(floor(r), ${N(111)}), c = clamp(col, 0.0, ${N(95)}), c0 = min(floor(c), ${N(94)});
  ivec2 i = ivec2(c0, r0); vec2 k = vec2(c - c0, r - r0);
  return mix(mix(texelFetch(uWave, i, 0), texelFetch(uWave, i+ivec2(1,0), 0), k.x),
             mix(texelFetch(uWave, i+ivec2(0,1), 0), texelFetch(uWave, i+ivec2(1,1), 0), k.x), k.y);
}`;function I(){let e=new t(S(),96,113,u,a);return e.minFilter=e.magFilter=i,e.needsUpdate=!0,e}function L(e){let n=new t(j(e),e,e,u);return n.wrapS=n.wrapT=o,n.magFilter=f,n.minFilter=c,n.generateMipmaps=!0,n.anisotropy=2,n.needsUpdate=!0,n}function R(e){let t=[],n=e?.48:.7;for(let e=-26;e<=60;e+=n)t.push(e);for(let e=60+n,r=n;e<5200;r*=1.17,e+=r)t.push(e);for(let e=-26-n,r=n;e>-5200;r*=1.2,e-=r)t.unshift(e);let r=[];for(let e=5200;e>.6;e/=1.45)r.push([0,-e]);for(let t=0;t<96;t+=e?1.25:1.75)r.push([Math.min(t,95),0]);for(let e=.7,t=.7;e<5200;t*=1.13,e+=t)r.push([95,e]);r.push([95,0]),r.sort((e,t)=>t[1]-e[1]||t[0]-e[0]);let i=new Float32Array(t.length*r.length*3),a=0;for(let[e,n]of r)for(let r of t)i[a++]=r,i[a++]=e,i[a++]=n;let o=t.length,c=new Uint32Array((o-1)*(r.length-1)*6);a=0;for(let e=0;e<r.length-1;e++)for(let t=0;t<o-1;t++){let n=e*o+t,r=n+1,i=n+o,s=i+1;c[a++]=n,c[a++]=r,c[a++]=i,c[a++]=r,c[a++]=s,c[a++]=i}let l=new s;return l.setAttribute(`position`,new d(i,3)),l.setIndex(new d(c,1)),l}var z=`
precision highp float;
${F}
uniform float uCamX;
uniform sampler2D uFoam;
out vec3 vP, vN; out vec2 vW; centroid out vec4 vI; // vI: phase, column, water to the sun, broken
float brokenAt(float D, float c){ // how much this spot is churning white water
  float a = smoothstep(1.5, -7.0, D) * smoothstep(25.0, 40.0, c) * smoothstep(86.0, 76.0, c);
  return a;
}
vec3 place(float x, float c, float e, out vec4 w, out float br){
  float D = phaseAt(x);
  w = waveAt(D, c); w.x += e; w.z += e;
  float s = w.z + ${N(m)} * uTime;
  float far = smoothstep(500.0, 60.0, abs(x - uCamX) + abs(e));
  float y = w.y + chopAt(x, s) * far;
  br = brokenAt(D, c);
  vec3 p = vec3(x, y, -w.x);
  if (br > 0.01) {
    vec2 q = vec2(x, s * 0.7 - uTime * 3.0);
    float n = textureLod(uFoam, q / 19.0, 6.0).g + 0.35 * textureLod(uFoam, q / 9.0 + 0.3, 5.5).g - 0.55;
    p.y += br * n * 1.8;
  }
  return p;
}
void main(){
  float x = position.x + uCamX, c = position.y, e = position.z; vec4 w, t; float br, u;
  vec3 p = place(x, c, e, w, br);
  float ex = 0.25 + abs(position.x) * 0.01, ec = e == 0.0 ? 0.6 : 0.0, ee = e == 0.0 ? 0.0 : 0.3 + abs(e) * 0.02;
  float c1 = min(c + ec, ${N(95)}), c0 = max(c - ec, 0.0);
  vec3 tx = place(x + ex, c, e, t, u) - place(x - ex, c, e, t, u);
  vec3 ts = place(x, c1, e + ee, t, u) - place(x, c0, e - ee, t, u);
  vec3 nn = cross(tx, -ts); vN = dot(nn, nn) > 1e-9 ? normalize(nn) : vec3(0.0, 1.0, 0.0);
  vP = p; vW = vec2(x, w.z + ${N(m)} * uTime); vI = vec4(phaseAt(x), c, w.w, br);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,B=`
precision highp float;
${P}
uniform sampler2D uSlope, uFoam;
uniform float uTime, uDebug;
in vec3 vP, vN; in vec2 vW; centroid in vec4 vI;
out vec4 outColor;
#define gl_FragColor outColor
#include <common>
#include <dithering_pars_fragment>

vec4 slopes(vec2 p, float size, vec2 drift, float amp){
  vec4 t = texture(uSlope, (p + drift * uTime) / size, 0.7);
  vec2 s = (t.rg * 2.0 - 1.0) * ${N(4)};
  vec2 v = max(t.ba * ${N(16)} - s * s, 0.0);
  return vec4(s * amp, v * amp * amp);
}
void main(){
  vec3 toCam = cameraPosition - vP; float dist = length(toCam); vec3 V = toCam / dist;
  vec3 Ng = normalize(vN); if (dot(Ng, V) < 0.0) Ng = -Ng;
  float D = vI.x, col = vI.y;
  float face = smoothstep(50.0, 60.0, col) * smoothstep(88.0, 74.0, col) * smoothstep(75.0, 40.0, D) * smoothstep(-3.0, 5.0, D);
  // ripples at four sizes, each drifting its own way; on the face they are drawn out up the wave
  vec2 w = vW; vec2 wf = vec2(w.x, w.y * mix(1.0, 0.62, face));
  vec4 a = slopes(wf, 31.0, vec2(0.5, 1.1), 0.085) + slopes(wf.yx * vec2(1.0, -1.0), 11.3, vec2(-0.6, 0.5), 0.085)
         + slopes(wf + 3.1, 3.7, vec2(0.35, -0.5), 0.07) + slopes(wf.yx, 1.13, vec2(-0.2, 0.3), 0.04 * (1.0 - 0.6 * face));
  a.xy *= mix(1.0, 0.75, face);
  vec3 T = normalize(vec3(1.0, 0.0, 0.0) - Ng * Ng.x), B = cross(Ng, T);
  if (B.z > 0.0 && Ng.y > 0.3) B = -B;
  vec3 N = normalize(Ng - T * a.x - B * a.y);
  N = normalize(N + V * max(0.22 - dot(N, V), 0.0)); float nv = clamp(dot(N, V), 0.03, 1.0);

  // sun reaching this spot: blocked by the water of the wave in front of it
  float water = vI.z;
  float lit = exp(-water * 1.3);

  // the sky in the mirror; low rays run into the wave itself
  float var = a.z + a.w;
  float rough = clamp(0.010 + var * 2.0 + 0.00008 * dist, 0.010, 0.3);
  vec3 R = reflect(-V, N); 
  float hitH = vP.y + (R.z > 0.001 ? R.y / R.z * max(-vP.z - 1.0, 0.0) : 99.0);
  float waveH = smoothstep(-45.0, 18.0, D) * 7.4 * smoothstep(130.0, 20.0, D);
  float hidden = smoothstep(56.0, 62.0, col) * smoothstep(0.0, 0.4, R.z) * smoothstep(waveH + 0.8, waveH - 1.2, hitH) * smoothstep(0.5, 2.5, waveH);
  R.y = sqrt(R.y * R.y + 0.05); // rounded: no hard line where the mirror tips under the horizon R = normalize(R);
  vec3 mirror = skyAt(R, clamp(3.6 + log2(rough * 900.0 + 1.0) * 0.5, 0.0, 8.0));
  float under = step(col, 62.0) * step(48.0, col) * smoothstep(16.0, 6.0, D); // the ceiling of the barrel
  mirror = mix(mirror, vec3(dot(mirror, vec3(0.3, 0.6, 0.1))) * vec3(0.80, 0.97, 1.16), 0.7); // silver, not brown, in front of the sun
  mirror = mix(mirror, vec3(0.03, 0.12, 0.16), max(hidden * 0.85, 0.0));
  float F = 0.02 + 0.98 * pow(1.0 - nv, 5.0) / (1.0 + 13.0 * sqrt(rough) * (1.0 - nv));

  // the body of the water: dark blue below, and light that came through the crest
  vec3 up = vec3(0.50, 0.68, 0.86);
  vec3 body = vec3(0.002, 0.020, 0.050) + vec3(0.0, 0.024, 0.044) * (0.35 + 0.65 * Ng.y);
  float fwd = max(dot(-V, SUN), 0.0);
  float thin = max(water, 0.35);
  vec3 through = exp(-thin * vec3(0.72, 0.205, 0.165));
  float onWave = smoothstep(44.0, 52.0, col) * smoothstep(82.0, 66.0, col) * smoothstep(-6.0, 3.0, D);
  body += through * vec3(1.0, 0.95, 0.86) * onWave * (0.22 + 0.85 * fwd * fwd) * 0.9;
  body += vec3(0.0, 0.032, 0.044) * face * smoothstep(0.5, 7.0, vP.y);
  float crestGlow = (1.0 - onWave) * smoothstep(3.0, 8.0, vP.y) * (0.3 + fwd);
  body += vec3(0.01, 0.12, 0.13) * crestGlow;

  // the sun's glitter
  vec3 H = normalize(V + SUN); float nh = max(dot(N, H), 0.0), al = rough * 1.6 + 0.004, al2 = al;
  float dn = nh * nh * (al2 - 1.0) + 1.0; float ggx = al2 / (PI * dn * dn);
  float sunF = 0.02 + 0.98 * pow(1.0 - max(dot(V, H), 0.0), 5.0);
  float spec = min(ggx * sunF * 0.25 / max(nv * 0.7 + 0.3, 0.1), 9.0) * smoothstep(-0.05, 0.12, dot(Ng, SUN));
  vec3 col3 = mix(body, mirror, F) + vec3(1.0, 0.86, 0.66) * spec * 5.0 * lit;

  // foam: lace on calm water, pulled into streaks up the face, solid where the wave has broken
  vec2 fw = vec2(w.x, w.y * mix(1.0, 0.45, face));
  vec3 f1 = texture(uFoam, fw / 17.0).rgb, f2 = texture(uFoam, fw / 5.3 + 0.37).rgb, f3 = texture(uFoam, fw / 61.0 + 0.11).rgb;
  float patchy = smoothstep(0.42, 0.85, f3.b);
  float amount = 0.10 + 0.36 * patchy;
  amount *= mix(1.0, 0.85, face) * smoothstep(900.0, 60.0, dist);
  float wake = smoothstep(6.0, -22.0, D) * smoothstep(-170.0, -50.0, D) * smoothstep(-70.0, -20.0, vP.z) * smoothstep(70.0, 84.0, col);       // left behind by the white water
  amount = max(amount, wake * (0.45 + 0.4 * f3.b));
  float lip = smoothstep(17.0, 9.0, D) * smoothstep(43.0, 50.0, col) * smoothstep(60.0, 53.0, col);
  amount = max(amount, lip * (0.55 + 0.35 * f1.b));
  float ridge = smoothstep(70.0, 20.0, D) * smoothstep(34.0, 42.0, col) * smoothstep(51.0, 45.0, col) * 0.42;
  amount = max(amount, ridge * (0.4 + f3.b));
  float br = vI.w;
  float lace = f1.r * 0.62 + f2.r * 0.38, solid = f1.g * 0.55 + f2.g * 0.45;
  float foam = smoothstep(1.0 - amount, 1.32 - amount * 0.72, lace + 0.12 * f2.g);
  foam = max(foam * 0.9, smoothstep(1.02 - br * 1.25, 1.35 - br * 1.25, solid + 0.25 * br));
  float edge = smoothstep(15.0, 8.0, D) * smoothstep(4.5, 0.8, abs(col - 51.0)); // the torn white rim of the lip
  foam = max(foam, smoothstep(0.0, 0.2, edge) * smoothstep(0.75 - edge * 0.75, 1.15 - edge * 0.75, lace + 0.3 * solid));
  // light on foam: soft bumps from the picture itself
  vec2 px = vec2(0.012, 0.0);
  vec2 fuv = fw / 5.3 + 0.37, gx = dFdx(fuv), gy = dFdy(fuv); float hx = 0.0, hs = 0.0;
  if (foam > 0.03) { hx = textureGrad(uFoam, fuv + px.xy, gx, gy).g - f2.g; hs = textureGrad(uFoam, fuv + px.yx, gx, gy).g - f2.g; }
  vec3 Nf = normalize(Ng - (T * hx + B * hs) * (1.0 + 2.2 * br));
  float sunOn = max(dot(Nf, SUN) * 0.75 + 0.25, 0.0) * mix(lit, 1.0, br * 0.35);
  float back = pow(max(dot(-V, SUN), 0.0), 3.0) * 0.5;
  vec3 foamCol = vec3(0.86, 0.90, 0.92) * (vec3(2.0, 1.66, 1.26) * (sunOn + back * lit) + up * (0.46 + 0.26 * max(Nf.y, -0.3)) * mix(1.0, 0.6 + 0.6 * f2.g, br) + through * vec3(0.55, 0.62, 0.60) * onWave);
  col3 += vec3(0.01, 0.10, 0.11) * smoothstep(0.55, 1.2, lace + amount) * (0.25 + 0.75 * lit) * (1.0 - foam); // bubbles under the surface
  col3 = mix(col3, foamCol, foam * 0.94);

  // air between here and the horizon
  float haze = 1.0 - exp(-dist / 2600.0);
  vec3 flat_ = normalize(vec3(-V.x, 0.012, -V.z));
  if (dist > 25.0) col3 = mix(col3, skyAt(flat_, 3.0) * vec3(0.86, 0.95, 1.0), haze * 0.9);
  outColor = vec4(clamp(col3, 0.0, 40.0), 1.0);
  if (uDebug > 0.5) outColor = vec4(uDebug < 1.5 ? N * 0.5 + 0.5 : uDebug < 2.5 ? vec3(water * 0.06) : uDebug < 3.5 ? vec3(lit, foam, F) : uDebug < 4.5 ? vec3(spec * lit) : uDebug < 5.5 ? mirror : vec3(rough * 5.0), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <dithering_fragment>
}`;function V({sky:t,foam:i,fine:a=!0}){let o={uSky:{value:t},uFoam:{value:i},uWave:{value:I()},uSlope:{value:L(a?512:256)},uTime:{value:0},uBreak:{value:0},uCamX:{value:0},uDebug:{value:0}},s=new r({vertexShader:z,fragmentShader:B,uniforms:o,side:2,glslVersion:n,dithering:!0}),c=new e(R(a),s);return c.frustumCulled=!1,{mesh:c,uniforms:o,update(e,t,n){o.uTime.value=e,o.uBreak.value=t,o.uCamX.value=n},dispose(){c.geometry.dispose(),s.dispose(),o.uWave.value.dispose(),o.uSlope.value.dispose()}}}function H(t,{sunDisc:i=!0}={}){let a=new r({side:1,depthWrite:!1,glslVersion:n,dithering:!0,uniforms:{uSky:{value:t}},vertexShader:`out vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * viewMatrix * vec4(position * 100.0 + cameraPosition, 1.0); gl_Position = p.xyww; }`,fragmentShader:`${P}
in vec3 vD; out vec4 outColor;
#define gl_FragColor outColor
#include <common>
#include <dithering_pars_fragment>
void main(){ vec3 d = normalize(vD); vec3 c = d.y > 0.0 ? skyAt(d, 0.0) : mix(skyAt(normalize(vec3(d.x, 0.01, d.z)), 2.0), vec3(0.02, 0.10, 0.15), smoothstep(0.0, -0.12, d.y));
  ${i?`float m = max(dot(d, SUN), 0.0); c += vec3(1.0, 0.88, 0.66) * (smoothstep(0.99985, 0.99997, m) * 30.0 + pow(m, 2500.0) * 3.0 + pow(m, 260.0) * 0.5);`:``}
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <dithering_fragment>
}`}),o=new e(new l(1,32,24),a);return o.frustumCulled=!1,o.renderOrder=1,o}export{L as a,D as c,O as d,C as f,H as i,k as l,M as n,m as o,V as r,h as s,P as t,E as u};