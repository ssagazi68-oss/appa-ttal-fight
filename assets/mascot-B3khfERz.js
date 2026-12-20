var e=[`#ff5c8a`,`#ffc83d`,`#4fc3ff`,`#6fdc7a`,`#b48cff`,`#ff9a3c`],t=[`✨`,`⭐`,`💖`,`🌟`];function n(n=28,r=Math.random,i=160){let a=[];for(let o=0;o<n;o++){let s=o/n*Math.PI*2+(r()-.5)*.5,c=i*(.45+r()*.55);a.push({dx:Math.round(Math.cos(s)*c),dy:Math.round(Math.sin(s)*c*.75-i*.25),rot:Math.round((r()-.5)*720),delay:Math.round(r()*120)/1e3,color:e[o%e.length],kind:o%4==0?`sparkle`:`confetti`,emoji:t[o%t.length]})}return a}function r(e,{rnd:t=Math.random,win:r=globalThis}={}){if(!e||!e.ownerDocument)return null;try{if(r.matchMedia&&r.matchMedia(`(prefers-reduced-motion: reduce)`).matches)return null}catch{}let i=e.ownerDocument,a=i.createElement(`div`);a.className=`sp-burst`,a.setAttribute(`aria-hidden`,`true`);let o=Math.max(120,Math.min(260,(e.clientWidth||400)*.35));for(let e of n(30,t,o)){let t=i.createElement(`span`);t.className=e.kind===`sparkle`?`sp-spark`:`sp-confetti`,e.kind===`sparkle`?t.textContent=e.emoji:t.style.background=e.color,t.style.setProperty(`--dx`,`${e.dx}px`),t.style.setProperty(`--dy`,`${e.dy}px`),t.style.setProperty(`--rot`,`${e.rot}deg`),t.style.animationDelay=`${e.delay}s`,a.appendChild(t)}let s=i.createElement(`span`);return s.className=`sp-burst-ring`,a.appendChild(s),e.appendChild(a),setTimeout(()=>a.remove(),1600),a}var i=`#5a3b4a`,a=`#fff6ea`,o=`#ffc9d6`,s=`#e8394f`,c=`#b99ae8`;function l(e){if(e===`cheer`)return`<path d="M40 62 q7 -8 14 0" fill="none" stroke="${i}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M66 62 q7 -8 14 0" fill="none" stroke="${i}" stroke-width="3.5" stroke-linecap="round"/>`;let t=e===`sad`?`<path d="M38 53 l13 4" stroke="${i}" stroke-width="2.5" stroke-linecap="round"/><path d="M82 53 l-13 4" stroke="${i}" stroke-width="2.5" stroke-linecap="round"/>`:``,n=e=>`<ellipse cx="${e}" cy="63" rx="7" ry="8.5" fill="#2a1a33"/>
      <circle cx="${e+2.5}" cy="59.5" r="2.8" fill="#fff"/><circle cx="${e-2.2}" cy="66.5" r="1.3" fill="#fff"/>`;return n(46)+n(74)+t}function u(e){return e===`cheer`?`<path d="M53 76 q7 10 14 0 z" fill="#8a2a40" stroke="${i}" stroke-width="2" stroke-linejoin="round"/><ellipse cx="60" cy="81" rx="4" ry="2.4" fill="#ff9fb2"/>`:e===`sad`?`<path d="M54 81 q6 -5 12 0" fill="none" stroke="${i}" stroke-width="2.5" stroke-linecap="round"/>`:`<path d="M54 76 q3 4 6 0 q3 4 6 0" fill="none" stroke="${i}" stroke-width="2.5" stroke-linecap="round"/>`}function d(e){if(e===`cheer`)return`<path d="M38 104 q-14 -10 -16 -26" stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round"/>
      <path d="M82 104 q14 -10 16 -26" stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round"/>
      <circle cx="21" cy="74" r="7.5" fill="#fff" stroke="${i}" stroke-width="2.2"/>
      <circle cx="99" cy="74" r="7.5" fill="#fff" stroke="${i}" stroke-width="2.2"/>`;let t=e===`sad`?124:118;return`<path d="M40 104 q-8 8 -8 ${t-108}" stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M80 104 q8 8 8 ${t-108}" stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round"/>
    <circle cx="32" cy="${t}" r="7" fill="#fff" stroke="${i}" stroke-width="2.2"/>
    <circle cx="88" cy="${t}" r="7" fill="#fff" stroke="${i}" stroke-width="2.2"/>`}var f=`<g class="momo-phones">
      <path d="M24 60 q2 -44 36 -44 q34 0 36 44" fill="none" stroke="#ff5d9e" stroke-width="5" stroke-linecap="round"/>
      <rect x="15" y="52" width="14" height="22" rx="6" fill="#ff8fc4" stroke="${i}" stroke-width="2.2"/>
      <rect x="91" y="52" width="14" height="22" rx="6" fill="#ff8fc4" stroke="${i}" stroke-width="2.2"/>
      <path d="M22 60 l1.6 3.4 3.7 .5 -2.7 2.6 .7 3.7 -3.3 -1.8 -3.3 1.8 .7 -3.7 -2.7 -2.6 3.7 -.5z" fill="#ffe27a"/>
      <path d="M98 60 l1.6 3.4 3.7 .5 -2.7 2.6 .7 3.7 -3.3 -1.8 -3.3 1.8 .7 -3.7 -2.7 -2.6 3.7 -.5z" fill="#ffe27a"/>
    </g>`;function p(e=`idle`,t={}){let n=t.label||`Clara`,r=e===`sad`?14:e===`cheer`?-10:0,p=e===`sad`?`<path d="M77 72 q-3 6 0 8 q3 -2 0 -8z" fill="#9fd4ff" stroke="#5a8fc0" stroke-width="1"/>`:``;return`<svg class="momo-svg momo-${e}" viewBox="0 0 120 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${n}">
  <g class="momo-body">
    <ellipse cx="60" cy="146" rx="30" ry="4" fill="#000" opacity=".12"/>
    <!-- legs and pink shoes -->
    <rect x="47" y="126" width="9" height="12" rx="4" fill="${a}" stroke="${i}" stroke-width="2"/>
    <rect x="64" y="126" width="9" height="12" rx="4" fill="${a}" stroke="${i}" stroke-width="2"/>
    <ellipse cx="51" cy="140" rx="8" ry="5" fill="#ff8fb4" stroke="${i}" stroke-width="2"/>
    <ellipse cx="69" cy="140" rx="8" ry="5" fill="#ff8fb4" stroke="${i}" stroke-width="2"/>
    ${d(e)}
    <!-- lavender dress, white hem -->
    <path d="M44 98 L34 130 Q60 136 86 130 L76 98 Z" fill="${c}" stroke="${i}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M35 127 Q60 133 85 127" stroke="#fff" stroke-width="3" fill="none"/>
    <!-- white round collar and heart button -->
    <path d="M44 97 q8 10 16 1 q8 9 16 -1" fill="#fff" stroke="${i}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M60 108 c-4 -5 -9 0 0 6 c9 -6 4 -11 0 -6z" fill="#ff5d86" stroke="${i}" stroke-width="1.3"/>
  </g>
  <g class="momo-head">
    <!-- long floppy ears hanging at the sides -->
    <g class="momo-ear momo-ear-l" style="transform-origin:34px 46px; transform: rotate(${18+r}deg)">
      <ellipse cx="26" cy="74" rx="11" ry="30" fill="${a}" stroke="${i}" stroke-width="2.4"/>
      <ellipse cx="26" cy="77" rx="5.5" ry="22" fill="${o}"/>
    </g>
    <g class="momo-ear momo-ear-r" style="transform-origin:86px 46px; transform: rotate(${-18-r}deg)">
      <ellipse cx="94" cy="74" rx="11" ry="30" fill="${a}" stroke="${i}" stroke-width="2.4"/>
      <ellipse cx="94" cy="77" rx="5.5" ry="22" fill="${o}"/>
    </g>
    <ellipse cx="60" cy="64" rx="34" ry="31" fill="${a}" stroke="${i}" stroke-width="2.6"/>
    <ellipse cx="38" cy="74" rx="7" ry="4.5" fill="#ffb3c6" opacity=".85"/>
    <ellipse cx="82" cy="74" rx="7" ry="4.5" fill="#ffb3c6" opacity=".85"/>
    ${l(e)}
    <ellipse cx="60" cy="71" rx="3.2" ry="2.4" fill="#ff8fa8"/>
    ${u(e)}
    ${p}
    <!-- strawberry-red beret, tilted, with seeds, a stem and a leaf -->
    <g class="momo-beret" transform="rotate(-12 60 36)">
      <ellipse cx="60" cy="38" rx="30" ry="11" fill="${s}" stroke="${i}" stroke-width="2.4"/>
      <path d="M32 40 q28 8 56 0" stroke="#b8243a" stroke-width="3" fill="none"/>
      <g fill="#ffe27a"><ellipse cx="46" cy="35" rx="1.4" ry="2"/><ellipse cx="58" cy="32" rx="1.4" ry="2"/><ellipse cx="70" cy="34" rx="1.4" ry="2"/><ellipse cx="52" cy="41" rx="1.4" ry="2"/><ellipse cx="66" cy="41" rx="1.4" ry="2"/><ellipse cx="78" cy="38" rx="1.4" ry="2"/></g>
      <path d="M60 28 l1 -6" stroke="#4f8a3a" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M61 24 q9 -7 15 -1 q-7 6 -15 1z" fill="#6cc04a" stroke="#3f7a2e" stroke-width="1.5"/>
    </g>
    ${t.headphones?f:``}
  </g>
</svg>`}export{r as n,p as t};