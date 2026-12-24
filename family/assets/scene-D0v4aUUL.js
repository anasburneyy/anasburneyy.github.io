import{$n as e,H as t,Hn as n,I as r,It as i,J as a,K as o,Mn as s,O as c,P as l,Pn as u,Pt as d,Qn as f,Rt as p,Tt as m,U as ee,V as h,Vn as g,Vt as _,Wn as v,Xn as te,Zn as ne,_r as y,_t as b,c as re,cr as ie,ct as ae,er as oe,gr as x,h as S,j as se,jt as ce,m as le,o as C,tt as w,u as T,vt as E,wt as ue,x as de,xr as fe,yt as D,zn as O,zt as pe}from"./three.core-BN9bnm4T.js";import{r as me,t as he}from"./three.module-CY4vlojz.js";import{t as k}from"./BufferGeometryUtils-BxXMPxfS.js";import{t as ge}from"./RoundedBoxGeometry-BWRPJUU1.js";import{t as _e}from"./device-pPovTiMx.js";import{a as A,c as j,d as ve,f as M,h as ye,i as N,l as be,m as P,o as F,p as I,r as L,s as R,u as xe}from"./alley-sIsFQyCG.js";var Se=`'Big Shoulders', 'Arial Narrow', Impact, sans-serif`;function z(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}function B(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var V=null;function Ce(){V&&(V.width=V.height=1),V=null}function we(){if(V)return V;let e=1024,t=2048,[n,r]=z(e,t),i=B(39),a=e/39;for(let e=0;e<39;e++){let n=Math.round(e*a),o=Math.round((e+1)*a)-n,s=64+(i()-.5)*9,c=33+(i()-.5)*6;r.fillStyle=`hsl(${c} ${56+(i()-.5)*12}% ${s}%)`,r.fillRect(n,0,o,t),r.save(),r.beginPath(),r.rect(n,0,o,t),r.clip();for(let e=0;e<7;e++){let e=i()*t,a=180+i()*520;r.fillStyle=i()<.55?`hsla(${c-4} 60% 38% / ${.05+i()*.07})`:`hsla(${c+3} 70% 82% / ${.05+i()*.08})`;for(let s of[0,-2048,t])r.beginPath(),r.ellipse(n+o*(.25+i()*.5),e+s,o*(.3+i()*.5),a/2,0,0,Math.PI*2),r.fill()}let l=12+Math.floor(i()*9);for(let e=0;e<l;e++){let e=n+i()*o,a=.4+i()*1.8,s=1+Math.floor(i()*4),l=i()*Math.PI*2;r.strokeStyle=`hsla(${c-6} 58% ${26+i()*14}% / ${.06+i()*.13})`,r.lineWidth=.5+i()*1.2,r.beginPath();for(let n=0;n<=t;n+=16){let i=e+Math.sin(n/t*Math.PI*2*s+l)*a;n===0?r.moveTo(i,n):r.lineTo(i,n)}r.stroke()}r.fillStyle=`hsla(${c-8} 50% 30% / 0.16)`;let u=18+Math.floor(i()*20);for(let e=0;e<u;e++)r.fillRect(n+i()*o,i()*t,.8+i()*1.2,2+i()*6);r.restore(),r.fillStyle=`rgba(70, 36, 12, 0.5)`,r.fillRect(n,0,1,t),r.fillStyle=`rgba(255, 236, 200, 0.16)`,r.fillRect(n+1,0,1,t)}return V=n,n}function Te(){let[e,t]=z(8,512),n=t.createLinearGradient(0,512,0,0);n.addColorStop(0,`#efe9df`),n.addColorStop(.25,`#fbf9f5`),n.addColorStop(1,`#ffffff`),t.fillStyle=n,t.fillRect(0,0,8,512);let r=(e,n)=>{t.fillStyle=`#d72a3c`,t.fillRect(0,512-n/15*512,8,(n-e)/15*512)};return r(9.18,9.62),r(10.3,10.74),e}function Ee(){let[e,t]=z(256,32);t.fillStyle=`#ffc93c`,t.fillRect(0,0,256,32),t.fillStyle=`#16183a`;for(let e=-32;e<288;e+=32)t.beginPath(),t.moveTo(e,32),t.lineTo(e+16,32),t.lineTo(e+32,0),t.lineTo(e+16,0),t.closePath(),t.fill();return e}function H(){let[e,t]=z(512,32),n=t.createLinearGradient(0,6,0,26);n.addColorStop(0,`rgba(8, 10, 32, 0.25)`),n.addColorStop(.5,`rgba(8, 10, 32, 0.7)`),n.addColorStop(1,`rgba(8, 10, 32, 0.25)`),t.fillStyle=n,t.fillRect(0,6,512,20),t.fillStyle=`rgba(255, 176, 64, 0.9)`,t.fillRect(0,3,512,3),t.fillRect(0,26,512,3),t.globalCompositeOperation=`destination-in`;let r=t.createLinearGradient(0,0,512,0);return r.addColorStop(0,`rgba(0,0,0,0)`),r.addColorStop(.04,`rgba(0,0,0,1)`),r.addColorStop(.96,`rgba(0,0,0,1)`),r.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=r,t.fillRect(0,0,512,32),e}function De(){let[e,t]=z(128,128),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.2,`rgba(255,255,255,0.65)`),n.addColorStop(.5,`rgba(255,255,255,0.18)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),e}function Oe(){let[e,t]=z(64,64),n=t.createRadialGradient(32,32,0,32,32,31);return n.addColorStop(0,`rgba(255,255,255,0.75)`),n.addColorStop(.55,`rgba(255,255,255,0.5)`),n.addColorStop(.85,`rgba(255,255,255,0.18)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),e}function ke(e,t,n,r,i,a,o){e.font=`900 ${i}px ${Se}`,e.textAlign=`center`,e.textBaseline=`middle`;let s=i;for(;e.measureText(t).width>o&&s>20;)s-=4,e.font=`900 ${s}px ${Se}`;e.save(),e.lineJoin=`round`,e.shadowColor=a,e.shadowBlur=Math.min(40,s*.3),e.strokeStyle=a,e.globalAlpha=.55,e.lineWidth=s*.08,e.strokeText(t,n,r),e.globalAlpha=1,e.shadowBlur=Math.min(16,s*.12),e.lineWidth=s*.06,e.strokeText(t,n,r),e.shadowBlur=0,e.strokeStyle=`rgba(255,255,255,0.9)`,e.lineWidth=s*.018,e.strokeText(t,n,r),e.restore()}function U(e,t,n,r){e.save(),e.strokeStyle=t,e.shadowColor=t,e.lineCap=`round`,e.lineJoin=`round`,e.shadowBlur=Math.min(24,n*5),e.lineWidth=n,e.globalAlpha=.7,e.beginPath(),r(),e.stroke(),e.globalAlpha=1,e.shadowBlur=n*2,e.beginPath(),r(),e.stroke(),e.shadowBlur=0,e.strokeStyle=`rgba(255,255,255,0.85)`,e.lineWidth=n*.3,e.beginPath(),r(),e.stroke(),e.restore()}function W(e,t,n,r){let i=r*.32;e.moveTo(t-i*.42,n),e.bezierCurveTo(t-i*1.05,n-r*.3,t-i*.82,n-r*.5,t-i*.3,n-r*.64),e.bezierCurveTo(t-i*.62,n-r*.84,t-i*.46,n-r,t,n-r),e.bezierCurveTo(t+i*.46,n-r,t+i*.62,n-r*.84,t+i*.3,n-r*.64),e.bezierCurveTo(t+i*.82,n-r*.5,t+i*1.05,n-r*.3,t+i*.42,n),e.closePath()}function Ae(e,t,n,r,i){let a=e.createLinearGradient(0,0,0,n);a.addColorStop(0,`#0b1036`),a.addColorStop(1,r),e.fillStyle=a,e.fillRect(0,0,t,n),e.save(),e.globalAlpha=.5,e.strokeStyle=i,e.lineWidth=2;for(let r=-80;r<=80;r+=10){let i=r*Math.PI/180;e.beginPath(),e.moveTo(t/2,n*1.15),e.lineTo(t/2+Math.sin(i)*t,n*1.15-Math.cos(i)*t),e.stroke()}e.restore(),e.fillStyle=`rgba(255,255,255,0.08)`,e.fillRect(0,0,t,4),e.fillStyle=`rgba(0,0,0,0.35)`,e.fillRect(0,n-6,t,6)}function G(e,t,n,r){let i=e.getContext(`2d`),a=e.width,o=e.height;if(i.clearRect(0,0,a,o),Ae(i,a,o,`#1c1450`,`rgba(150, 110, 255, 0.16)`),n){i.save(),i.translate(a/2,o/2);for(let e=0;e<24;e++)i.rotate(Math.PI*2/24),i.fillStyle=e%2?`rgba(255, 201, 60, 0.12)`:`rgba(255, 90, 75, 0.1)`,i.beginPath(),i.moveTo(0,0),i.lineTo(a,-a*.07),i.lineTo(a,a*.07),i.closePath(),i.fill();i.restore(),ke(i,n.toUpperCase(),a/2,o*.54,o*.56,`#ffc93c`,a*.6)}else{ke(i,t.toUpperCase(),a/2,o*.53,o*.58,`#ff6fb1`,a*.54);for(let e of[-1,1]){let t=a/2+e*a*.41;U(i,r,5,()=>W(i,t,o*.8,o*.56))}}U(i,n?`#ffc93c`:`#7fa2ff`,3,()=>i.rect(14,14,a-28,o-28))}function je(e){let[t,n]=z(512,256*e.length),r=[`#4fd6e8`,`#ff8cc6`,`#ffc93c`,`#3fd9a0`,`#b48cff`,`#ff9a3d`,`#7fa2ff`];return e.forEach((e,t)=>{n.save(),n.translate(0,t*256);let i=r[t%r.length];Ae(n,512,256,t%2?`#14214f`:`#211347`,`rgba(110, 168, 255, 0.12)`),ke(n,String(e),256,133.12,158.72,i,204.8),t%2?U(n,i,3,()=>{for(let e of[-1,1])n.moveTo(256+e*512*.18,76.8),n.lineTo(256+e*512*.4,76.8),n.moveTo(256+e*512*.18,189.44),n.lineTo(256+e*512*.4,189.44)}):U(n,i,3,()=>{n.arc(112.64,140.8,43.52,0,Math.PI*2),W(n,399.36,209.92,128)}),U(n,`rgba(127, 162, 255, 0.8)`,2,()=>n.rect(12,12,488,232)),n.restore()}),t}function Me(e,t,n,r){let[i,a]=z(256,256);if((()=>{a.clearRect(0,0,256,256);let e=a.createRadialGradient(102.4,89.6,12.8,128,128,128);e.addColorStop(0,`#2a2f6e`),e.addColorStop(1,`#0d1033`),a.fillStyle=e,a.beginPath(),a.arc(128,128,128,0,Math.PI*2),a.fill(),a.font=`900 158.72px ${Se}`,a.textAlign=`center`,a.textBaseline=`middle`;let r=a.createLinearGradient(0,51.2,0,204.8);r.addColorStop(0,`#fff1b8`),r.addColorStop(.5,n),r.addColorStop(1,`#b8860b`),a.fillStyle=r,a.fillText(t.toUpperCase(),128,140.8)})(),e){let t=new Image;t.onload=()=>{a.clearRect(0,0,256,256),a.save(),a.beginPath(),a.arc(128,128,128,0,Math.PI*2),a.clip(),a.fillStyle=n,a.fillRect(0,0,256,256);let e=256/(t.naturalWidth*.86),i=t.naturalWidth*e,o=t.naturalHeight*e;a.drawImage(t,(256-i)/2,128-o*.42,i,o),a.restore(),r()},t.src=e}return i}function Ne(){let[e,t]=z(256,8);for(let e=0;e<256;e++){let n=10+Math.round(10*(.5+.5*Math.sin(e/256*Math.PI*2*14)));t.fillStyle=`rgb(${n}, ${n}, ${n+6})`,t.fillRect(e,0,1,8)}return e}function Pe(e){let t=2048,[n,r]=z(t,512),i=r.createLinearGradient(0,512,0,0);i.addColorStop(0,`#0d1238`),i.addColorStop(1,`#03051a`),r.fillStyle=i,r.fillRect(0,0,t,512);for(let e=0;e<t;e+=22)r.fillStyle=`rgba(0,0,0,0.28)`,r.fillRect(e,0,3,512),r.fillStyle=`rgba(140,160,255,0.035)`,r.fillRect(e+3,0,2,512);for(let n=0;n<e;n++){let i=(n+.5)/e*t,a=r.createRadialGradient(i,537.6,10,i,537.6,486.4);a.addColorStop(0,`rgba(255, 196, 120, 0.34)`),a.addColorStop(.5,`rgba(255, 150, 90, 0.1)`),a.addColorStop(1,`rgba(255, 150, 90, 0)`),r.fillStyle=a,r.fillRect(i-512,0,1024,512)}U(r,`#ff5a4b`,5,()=>{r.moveTo(0,256);for(let e=1;e<=34;e++)r.lineTo(e*60.23529411764706,256+(e%2?-1:1)*512*.07)}),U(r,`#b08cff`,3,()=>{r.moveTo(0,122.88),r.lineTo(t,122.88)});let a=B(21),o=[`#ffc93c`,`#7fa2ff`,`#ff8cc6`,`#4fd6e8`];for(let e=0;e<26;e++){let n=a()*t,i=512*(.06+a()*.34),s=7+a()*9;U(r,o[e%o.length],2,()=>{r.moveTo(n-s,i),r.lineTo(n+s,i),r.moveTo(n,i-s),r.lineTo(n,i+s)})}return U(r,`#ff5a4b`,4,()=>{r.moveTo(0,502),r.lineTo(t,502)}),n}var K=100*j,Fe=K/2,q=K+2*R+.17,J=[-4,-3,-2,-1,0,1,2,3,4],Ie=-8.62,Le=.62,Re=3.4,Y=q*4.5,ze=860*j,Be=-A,Ve=`
  uniform mat4 uReflMatrix;
  varying vec3 vWorld;
  varying vec4 vRefl;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorld = wp.xyz;
    vRefl = uReflMatrix * wp;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,He=P.map(e=>`vec2(${((e.x-50)*j).toFixed(4)}, ${(e.y*j).toFixed(4)})`).join(`, `),Ue=`
  uniform sampler2D uWood;
  uniform sampler2D uRefl;
  uniform float uReflOn;
  uniform vec3 uCam;
  uniform float uTime;
  uniform float uAim;
  uniform float uAimOn;
  uniform float uFlash;
  varying vec3 vWorld;
  varying vec4 vRefl;

  #define PITCH ${q.toFixed(4)}
  #define HALF ${Fe.toFixed(4)}
  #define BW ${(K/39).toFixed(5)}
  #define HEAD ${ze.toFixed(4)}
  #define DECK ${Be.toFixed(4)}

  const vec2 SPOTS[10] = vec2[10](${He});

  float hash(float n) { return fract(sin(n * 127.1 + 311.7) * 43758.5453); }

  float dot2(vec2 a, float r) { return 1.0 - smoothstep(r * 0.75, r, length(a)); }

  void main() {
    float idx = floor(vWorld.x / PITCH + 0.5);
    float u = vWorld.x - idx * PITCH;
    float v = -vWorld.z;
    float board = floor((u + HALF) / BW);
    vec3 wood = texture2D(uWood, vec2((u + HALF) / (2.0 * HALF), v * 0.25 + idx * 0.371)).rgb;

    // Maple on the heads, pine down the middle, maple again on the deck; behind the foul line the approach.
    float splice = 2.62 + hash(board + idx * 41.0) * 0.42;
    float deckAt = HEAD - 0.66 + hash(board * 3.1 + idx * 17.0) * 0.24;
    float approach = step(v, 0.0);
    float pine = step(splice, v) * (1.0 - step(deckAt, v));
    float deck = step(deckAt, v);
    vec3 albedo = wood;
    albedo *= mix(vec3(1.0), vec3(0.95, 0.86, 0.74), pine);
    albedo = mix(albedo, wood * vec3(1.05, 1.0, 0.93), deck);
    albedo = mix(albedo, wood * vec3(0.98, 0.92, 0.84), approach);
    float joint = (1.0 - smoothstep(0.0015, 0.005, abs(v - splice))) + (1.0 - smoothstep(0.0015, 0.005, abs(v - deckAt)));
    albedo *= 1.0 - 0.3 * clamp(joint, 0.0, 1.0) * (1.0 - approach);
    // The lane's edges, where it meets the gutters.
    albedo *= mix(1.0, 0.55, smoothstep(HALF - 0.006, HALF, abs(u)) * (1.0 - approach));

    // Markings: the foul line, the dots, the arrows and the pin spots.
    float ink = 1.0 - smoothstep(0.004, 0.0065, abs(v));
    float arrowGlow = 0.0;
    if (v > -1.3 && v < 1.3) {
      for (int i = 0; i < 6; i++) {
        float b = i == 0 ? 3.0 : i == 1 ? 5.0 : i == 2 ? 8.0 : i == 3 ? 11.0 : i == 4 ? 14.0 : 20.0;
        float x = HALF - (b - 0.5) * BW;
        float r = 0.0085;
        if (v > 0.0) {
          if (i < 5) ink = max(ink, max(dot2(vec2(u - x, v - 1.05), r), dot2(vec2(u + x, v - 1.05), r)));
        } else {
          ink = max(ink, max(dot2(vec2(u - x, v + 0.62), r), dot2(vec2(u + x, v + 0.62), r)));
          ink = max(ink, max(dot2(vec2(u - x, v + 1.12), r), dot2(vec2(u + x, v + 1.12), r)));
        }
      }
    }
    if (v > 1.7 && v < 2.6) {
      float k = clamp(floor(u / (5.0 * BW) + 0.5), -3.0, 3.0);
      float ax = k * 5.0 * BW;
      float tip = 2.46 - abs(k) * 0.15;
      float back = tip - v;
      float hw = 0.0125 * back / 0.17;
      float inArrow = step(0.0, back) * step(back, 0.17) * (1.0 - smoothstep(hw - 0.0015, hw + 0.0005, abs(u - ax)));
      ink = max(ink, inArrow);
      arrowGlow = inArrow * (1.0 - smoothstep(1.5 * BW, 3.0 * BW, abs(ax - uAim))) * uAimOn * step(abs(idx), 0.5);
    }
    if (v > HEAD - 0.1) {
      for (int i = 0; i < 10; i++) ink = max(ink, 0.7 * dot2(vec2(u, v) - SPOTS[i], 0.014));
    }
    albedo = mix(albedo, vec3(0.06, 0.03, 0.015), ink * 0.88 * (1.0 - arrowGlow));

    // Light: cool ambience, rows of warm ceiling light down the lanes, a hot pool over each deck. The
    // lanes further from the bowler sit in more shadow.
    float side = exp(-pow(vWorld.x / 4.6, 2.0));
    float rows = exp(-pow((v + 0.3) / 2.1, 2.0)) * 0.62 + exp(-pow((v - 3.9) / 2.3, 2.0)) * 0.5 + exp(-pow((v - 7.2) / 1.7, 2.0)) * 0.42;
    float pool = exp(-(pow(u / 0.7, 2.0) + pow((v - 9.42) / 0.9, 2.0)));
    float flash = uFlash * step(abs(idx), 0.5);
    vec3 light = vec3(0.075, 0.08, 0.13) + side * (vec3(1.0, 0.88, 0.74) * rows * 0.95 + vec3(1.0, 0.8, 0.55) * pool * (1.9 + flash * 2.2));
    vec3 col = albedo * light;

    // The oiled lane is a mirror at a low angle: strongest down the middle of the front two thirds, duller
    // on the dry back end, glossy again on the lacquered deck.
    vec2 r = vRefl.xy / vRefl.w;
    // Smeared along the lane, the way an oiled surface stretches a reflection towards you.
    float blur = mix(0.008, 0.04, smoothstep(1.0, 8.0, v)) * (1.0 - deck * 0.6) + approach * 0.03;
    vec3 refl = texture2D(uRefl, r).rgb * 0.28
      + (texture2D(uRefl, r + vec2(0.0, blur * 0.5)).rgb + texture2D(uRefl, r - vec2(0.0, blur * 0.5)).rgb) * 0.22
      + (texture2D(uRefl, r + vec2(0.0, blur)).rgb + texture2D(uRefl, r - vec2(0.0, blur)).rgb) * 0.14;
    vec3 V = normalize(uCam - vWorld);
    float fres = 0.035 + 0.965 * pow(1.0 - clamp(V.y, 0.0, 1.0), 5.0);
    float oil = mix(0.85, 0.4, smoothstep(5.6, 7.8, v));
    oil = mix(oil, 0.85, deck);
    oil = mix(oil, 0.1, approach);
    oil *= 1.0 - 0.35 * smoothstep(0.3, HALF, abs(u));
    col += refl * fres * oil * uReflOn;

    // The aim line: gold chevrons running down the lane from the ball, and the arrow it crosses lit up.
    if (uAimOn > 0.001 && abs(idx) < 0.5 && v > 0.15 && v < 8.4) {
      float d = abs(u - uAim);
      float fade = smoothstep(0.15, 0.55, v) * (1.0 - smoothstep(3.6, 8.2, v)) * uAimOn;
      float c = fract((v - uTime * 0.95) / 0.34 + d * 9.0);
      float chev = smoothstep(0.5, 0.56, c) * (1.0 - smoothstep(0.68, 0.74, c)) * (1.0 - smoothstep(0.016, 0.022, d));
      float line = (1.0 - smoothstep(0.0012, 0.0028, d)) * 0.5;
      float halo = exp(-d * d / 0.0006) * 0.18;
      col += vec3(1.0, 0.82, 0.45) * (chev * 1.6 + line + halo) * fade;
    }
    col += vec3(1.0, 0.78, 0.3) * arrowGlow * 1.8;

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,We=1024,Ge=512;function Ke(e,t,n){let r=document.createElement(`canvas`);return r.width=We,r.height=Ge,G(r,e,t,n),r}function qe(){let e=[],t=R*R/4/(2*F)+F/2,n=t-F,i=Math.asin(R/2/t);for(let r=0;r<=12;r++){let a=-i+2*i*r/12;e.push(new x(Math.sin(a)*t,n-Math.cos(a)*t))}let a=[],o=[],s=[];for(let r of[0,A-.02])for(let i of e){a.push(i.x,i.y,r);let e=-i.x/t,s=(n-i.y)/t;o.push(e,s,0)}let c=e.length;for(let e=0;e<c-1;e++)s.push(e,e+1,c+e,e+1,c+e+1,c+e);let l=new re;return l.setAttribute(`position`,new r(a,3)),l.setAttribute(`normal`,new r(o,3)),l.setIndex(s),l}function Je(e,t,n){let r=new v,i=.028,a=.02;r.moveTo(-e/2,-.06),r.lineTo(-e/2,.008),r.quadraticCurveTo(-e/2,i,-e/2+a,i),r.lineTo(e/2-a,i),r.quadraticCurveTo(e/2,i,e/2,.008),r.lineTo(e/2,-.06);let o=new l(r,{depth:t-n,bevelEnabled:!1,curveSegments:4});return o.translate(0,0,n),o}function X(e){let t=new h,o=[],c=e=>(o.push(e),e),l=Math.min(8,e.capabilities.getMaxAnisotropy()),u=c(new T(we()));u.colorSpace=O,u.wrapS=le,u.wrapT=s,u.anisotropy=l,u.minFilter=ae;let d=[];for(let e of J){let t=new i(K,Be,1,1);t.rotateX(-Math.PI/2),t.translate(e*q,0,-Be/2),d.push(t)}let f=new i(Y*2,Re,1,1);f.rotateX(-Math.PI/2),f.translate(0,0,Re/2),d.push(f);let ee=c(k(d));d.forEach(e=>e.dispose());let g=c(new n({vertexShader:Ve,fragmentShader:Ue,uniforms:{uWood:{value:u},uRefl:{value:null},uReflOn:{value:0},uReflMatrix:{value:new b},uCam:{value:new y},uTime:{value:0},uAim:{value:0},uAimOn:{value:0},uFlash:{value:0}}})),_=new E(ee,g);_.renderOrder=-1,t.add(_);let v=c(new m({color:2896208,roughness:.32,metalness:.65,envMapIntensity:.9,side:2})),ne=qe(),ie=[];for(let e of J)for(let t of[-1,1]){let n=ne.clone();n.translate(e*q+t*(Fe+R/2),0,0),ie.push(n)}ne.dispose();let oe=c(k(ie));ie.forEach(e=>e.dispose()),t.add(new E(oe,v));let x=q-K-2*R,se=c(new m({color:1448774,roughness:.28,metalness:.3,envMapIntensity:.8})),ce=[],w=[],ue=[];for(let e=-4;e<=3;e++){let t=(e+.5)*q,n=Je(x,0,-8.6);n.translate(t,0,0),ce.push(n);let r=new C(x+.04,.6799999999999999,Ie-N);r.translate(t,.6799999999999999/2-.06,(Ie+N)/2),w.push(r);let i=new C(.012,.006,8.52);i.translate(t,.03,Ie/2),ue.push(i);let a=new C(.012,Le,.012);a.translate(t,Le/2,-8.61),ue.push(a)}let de=c(k(ce));ce.forEach(e=>e.dispose()),t.add(new E(de,se));let fe=c(new m({color:1053754,roughness:.55,metalness:.15,envMapIntensity:.5})),me=c(k(w));w.forEach(e=>e.dispose());let he=new E(me,fe);he.layers.enable(1),t.add(he);let _e=c(new D({color:new S(7252223).multiplyScalar(2.4)})),ve=c(k(ue));ue.forEach(e=>e.dispose());let M=new E(ve,_e);M.layers.enable(1),t.add(M);let ye=-820*j,be=ye-A,P=.034,F=new h,I=[],L=[];for(let e of[-1,1]){let t=new ge(P,.185,be,2,.012);t.translate(e*(Fe+P/2),.11499999999999999/2,(ye+A)/2),I.push(t);let n=new C(.01,.006,be-.03);n.translate(e*(Fe+P/2),.152,(ye+A)/2),L.push(n)}let xe=c(k(I)),Se=c(k(L));[...I,...L].forEach(e=>e.dispose()),F.add(new E(xe,se),new E(Se,_e)),F.traverse(e=>e.layers.enable(1)),t.add(F);let z=[-3.5,-1.5,.5,2.5].map(e=>e*q),V=c(new ge(.34,.26,1.3,3,.07));V.translate(0,.13,.95);let Ce=c(new m({color:1712224,roughness:.3,metalness:.35,envMapIntensity:.9})),Te=new a(V,Ce,z.length),Ee=c(new C(.012,.012,1.24));Ee.translate(0,.2,.95);let H=new a(Ee,_e,z.length*2),ke=c(new te(.105,24,16)),U=c(new m({roughness:.22,metalness:.05,envMapIntensity:1.2})),W=new a(ke,U,z.length*3),Ae=[16734795,4184480,16763196,11832575,5232360,16747718,8364799],G=new b;z.forEach((e,t)=>{Te.setMatrixAt(t,G.makeTranslation(e,0,0)),H.setMatrixAt(t*2,G.makeTranslation(e-.17,0,0)),H.setMatrixAt(t*2+1,G.makeTranslation(e+.17,0,0));for(let n=0;n<3;n++)W.setMatrixAt(t*3+n,G.makeTranslation(e,.31,.6+n*.23+t*7%3*.02)),W.setColorAt(t*3+n,new S(Ae[(t*3+n)%Ae.length]))}),t.add(Te,H,W),o.push(Te,H,W);let Me=c(new C(Y*2,.82,Ie-N));Me.translate(0,2.06/2,(Ie+N)/2-.004);let ze=c(new D({color:329498})),He=new E(Me,ze);He.layers.enable(1),t.add(He);let Ke=document.createElement(`canvas`);Ke.width=We,Ke.height=Ge;let X=c(new T(Ke));X.colorSpace=O,X.anisotropy=l;let Ye=c(new D({map:X}));Ye.color.setScalar(1.35);let Xe=.7999999999999999,Ze=c(new i(q-.05,Xe)),Z=new E(Ze,Ye);Z.position.set(0,2.04/2,-8.617999999999999),Z.layers.enable(1),t.add(Z);let Qe=c(new T(De())),$e=c(new D({map:Qe,color:16734888,transparent:!0,opacity:.22,blending:2,depthWrite:!1})),et=new E(c(new i(q*1.5,Xe*2.2)),$e);et.position.set(0,2.04/2,-8.59),t.add(et);let tt=J.filter(e=>e!==0).map(e=>8+e),Q=c(new T(je(tt)));Q.colorSpace=O,Q.anisotropy=l;let $=[];tt.forEach((e,t)=>{let n=new i(q-.05,Xe),r=n.getAttribute(`uv`);for(let e=0;e<r.count;e++)r.setY(e,1-(t+1-r.getY(e))/tt.length);n.translate((e-8)*q,2.04/2,-8.617999999999999),$.push(n)});let nt=c(k($));$.forEach(e=>e.dispose());let rt=c(new D({map:Q}));rt.color.setScalar(.85);let it=new E(nt,rt);it.layers.enable(1),t.add(it);let at=c(new C(Y*2,.012,.03)),ot=c(new D({color:new S(16763274).multiplyScalar(1.4)})),st=new E(at,ot);st.position.set(0,.614,-8.59),st.layers.enable(1),t.add(st);let ct=c(new D({color:197384})),lt=c(new i(Y*2,N-A-0));lt.rotateX(-Math.PI/2),lt.translate(0,-.32,(A+N)/2),t.add(new E(lt,ct));let ut=c(new i(Y*2,.32));ut.translate(0,-.16,A-.001),t.add(new E(ut,ct));let dt=c(new T(Ne()));dt.wrapS=s,dt.repeat.set(7,1),dt.colorSpace=O;let ft=c(new i(Y*2,.96));ft.translate(0,.96/2-.34,N),t.add(new E(ft,c(new D({map:dt}))));let pt=c(new T(Pe(J.length)));pt.colorSpace=O,pt.anisotropy=l;let mt=c(new i(Y*2,1.9));mt.translate(0,2.37,-8.969999999999999);let ht=c(new D({map:pt}));ht.color.setScalar(1.25);let gt=new E(mt,ht);gt.layers.enable(1),t.add(gt);let _t=c(new i(Y*2.4,16));_t.rotateX(Math.PI/2),_t.translate(0,3.4,-4.5),t.add(new E(_t,c(new D({color:263706}))));let vt=new a(c(new C(.07,.03,2.6)),c(new D({color:new S(16773336).multiplyScalar(4)})),J.length*4),yt=new b,bt=0;for(let e of J)for(let t of[-1.6,-5.2])for(let n of[-.34,.34])vt.setMatrixAt(bt++,yt.makeTranslation(e*q+n,3.38,t));vt.layers.enable(1),t.add(vt),o.push({dispose:()=>vt.dispose()});let xt=B(7),St=[],Ct=[],wt=[16763196,16747718,7252223,11570431,5232360,16769712,16734795];for(let e=0;e<30;e++){St.push((xt()*2-1)*Y*1.05,1.77+xt()*1.5,-8.92+xt()*.25);let t=new S(wt[e%wt.length]),n=.12+xt()*.22;Ct.push(t.r*n,t.g*n,t.b*n)}let Tt=c(new re);Tt.setAttribute(`position`,new r(St,3)),Tt.setAttribute(`color`,new r(Ct,3));let Et=c(new T(Oe())),Dt=new p(Tt,c(new pe({map:Et,size:.75,vertexColors:!0,transparent:!0,blending:2,depthWrite:!1,sizeAttenuation:!0})));t.add(Dt);let Ot=1;return{group:t,lane:g,sign(e,t){X.image=e,X.needsUpdate=!0,$e.color.set(t?16763196:16734888)},signGlow(e){Ot=e,Ye.color.setScalar(1.35*e),$e.opacity=.2*e},mirror(e){Ye.color.setScalar(e?.4*Ot:1.35*Ot),rt.color.setScalar(e?.3:.85),ht.color.setScalar(e?.5:1.25)},walls(e){F.visible=e},dispose(){for(let e of o)e.dispose()}}}var Ye=`
  float bh(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
  float bn(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(bh(i), bh(i + vec3(1, 0, 0)), f.x), mix(bh(i + vec3(0, 1, 0)), bh(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(bh(i + vec3(0, 0, 1)), bh(i + vec3(1, 0, 1)), f.x), mix(bh(i + vec3(0, 1, 1)), bh(i + vec3(1, 1, 1)), f.x), f.y),
      f.z);
  }
  float bf(vec3 p) { return bn(p) * 0.55 + bn(p * 2.1 + 3.7) * 0.3 + bn(p * 4.3 + 7.1) * 0.15; }
  float hole(vec3 n, vec3 d, float r) {
    float a = acos(clamp(dot(n, normalize(d)), -1.0, 1.0));
    return 1.0 - smoothstep(r - 0.01, r, a);
  }
  float holeRim(vec3 n, vec3 d, float r) {
    float a = acos(clamp(dot(n, normalize(d)), -1.0, 1.0));
    return smoothstep(r - 0.004, r + 0.002, a) * (1.0 - smoothstep(r + 0.006, r + 0.018, a));
  }
`,Xe=.6,Ze=class{constructor(){this.group=new h,this.colA=new S,this.colB=new S,this.colC=new S,this.q=new _,this.v=new y,this.prev=new y;let t=document.createElement(`canvas`);t.width=256,t.height=256,this.medal=new T(t),this.medal.colorSpace=O,this.mat=new ue({color:16777215,roughness:.32,metalness:0,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.35});let n={uMedal:{value:this.medal},uColA:{value:this.colA},uColB:{value:this.colB},uColC:{value:this.colC}};this.mat.onBeforeCompile=e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vObj;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vObj = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\nvarying vec3 vObj;\nuniform sampler2D uMedal;\nuniform vec3 uColA;\nuniform vec3 uColB;\nuniform vec3 uColC;\n${Ye}`).replace(`#include <map_fragment>`,`
          vec3 bnrm = normalize(vObj);
          // Marbling: the surface pulled through itself twice, so the colour runs in long swirls and veins.
          vec3 qq = vec3(bf(bnrm * 1.6), bf(bnrm * 1.6 + 4.3), bf(bnrm * 1.6 + 8.1));
          float w = bf(bnrm * 2.1 + qq * 3.2);
          float vein = 0.5 + 0.5 * sin((bnrm.y * 1.1 + bnrm.x * 0.7 + w * 3.1) * 6.2832);
          float body = smoothstep(0.32, 0.68, w);
          vec3 shell = mix(uColB, uColA, body);
          shell = mix(shell, uColC, pow(vein, 7.0) * 0.75);
          shell = mix(shell, uColB * 0.55, pow(1.0 - vein, 10.0) * 0.5);
          shell *= 0.9 + 0.2 * bn(bnrm * 22.0);
          // The medallion facing the bowler, ringed in gold.
          float ringMask = 0.0;
          float cosA = bnrm.z;
          float dc = cos(${Xe.toFixed(3)});
          if (cosA > dc - 0.06) {
            vec2 muv = bnrm.xy / sin(${Xe.toFixed(3)}) * 0.5 + 0.5;
            vec4 medal = texture2D(uMedal, muv);
            float inside = smoothstep(dc + 0.002, dc + 0.01, cosA);
            ringMask = smoothstep(dc - 0.05, dc - 0.04, cosA) * (1.0 - inside);
            shell = mix(shell, medal.rgb, inside * medal.a);
            vec3 gold = mix(vec3(0.95, 0.62, 0.16), vec3(1.0, 0.86, 0.5), smoothstep(dc - 0.05, dc + 0.01, cosA));
            shell = mix(shell, gold, ringMask);
          }
          // Thumb and two fingers round the back.
          float holeMask = max(hole(bnrm, vec3(0.0, -0.3, -1.0), 0.13), max(hole(bnrm, vec3(-0.19, 0.22, -1.0), 0.1), hole(bnrm, vec3(0.19, 0.22, -1.0), 0.1)));
          float rimMask = max(holeRim(bnrm, vec3(0.0, -0.3, -1.0), 0.13), max(holeRim(bnrm, vec3(-0.19, 0.22, -1.0), 0.1), holeRim(bnrm, vec3(0.19, 0.22, -1.0), 0.1)));
          shell = mix(shell, vec3(0.01, 0.008, 0.012), holeMask);
          shell = mix(shell, shell * 1.5 + 0.06, rimMask * 0.6);
          diffuseColor.rgb = shell;
          `).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.9, holeMask);
roughnessFactor = mix(roughnessFactor, 0.18, ringMask);`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor = mix(metalnessFactor, 1.0, ringMask);`)},this.mesh=new E(new te(L,40,28),this.mat),this.mesh.layers.enable(1),this.glow=new T(De()),this.streakMat=new oe({map:this.glow,color:16777215,transparent:!0,opacity:0,blending:2,depthWrite:!1}),this.streak=new e(this.streakMat),this.group.add(this.mesh,this.streak)}setLook(e){this.colA.set(e.color);let t=new S(e.color).lerp(new S(724270),.68);this.colB.copy(t),this.colC.set(e.color).lerp(new S(16777215),.62),this.streakMat.color.set(e.color).lerp(new S(16777215),.4);let n=Me(e.face,e.initial,e.color,()=>{this.paint(n)});this.paint(n)}paint(e){let t=this.medal.image,n=t.getContext(`2d`);n.clearRect(0,0,t.width,t.height),n.drawImage(e,0,0,t.width,t.height),this.medal.needsUpdate=!0}update(e,t){if(this.mesh.visible=e.show,!e.show){this.streak.visible=!1;return}this.mesh.position.set(e.x,e.y,e.z),this.mesh.quaternion.copy(this.q.set(e.q[0],e.q[1],e.q[2],e.q[3]));let n=Math.max(0,Math.min(1,(e.speed-4.5)/4));if(this.streak.visible=n>.01,!this.streak.visible)return;this.v.set(e.x,e.y,e.z).project(t),this.prev.set(e.x,e.y,e.z+.5).project(t);let r=this.prev.x-this.v.x,i=this.prev.y-this.v.y;this.streakMat.rotation=Math.atan2(i,r);let a=.18+.32*n;this.streak.scale.set(a,L*1.6,1),this.streak.position.set(e.x,e.y,e.z+a*.45),this.streakMat.opacity=.32*n}dispose(){this.mesh.geometry.dispose(),this.mat.dispose(),this.medal.dispose(),this.glow.dispose(),this.streakMat.dispose()}},Z=.0254,Qe=[[0,2.031],[.375,2.62],[.75,2.828],[2.25,3.906],[3.375,4.51],[4.5,4.766],[5.875,4.563],[7.25,3.703],[8.625,2.472],[9.375,1.965],[10,1.797],[10.875,1.87],[11.75,2.094],[12.625,2.406],[13.5,2.547]];function $e(e,t){let n=new ne(Qe.map(([e,t])=>new x(t/2*Z,e*Z))),r=[new x(0,0)];r.push(...n.getPoints(e));let i=1.2735*Z,a=xe-i,o=r[r.length-1],s=Math.acos(Math.min(1,(o.y-a)/i)),c=Math.max(4,Math.round(e/4));for(let e=1;e<=c;e++){let t=s*(1-e/c);r.push(new x(Math.max(1e-4,Math.sin(t)*i*(o.x/(Math.sin(s)*i||1))),a+Math.cos(t)*i))}r[r.length-1].x=0;let l=new w(r,t),u=l.getAttribute(`position`),d=l.getAttribute(`uv`);for(let e=0;e<d.count;e++)d.setY(e,u.getY(e)/xe);return l}var et=`
  attribute float aAlpha;
  varying vec2 vUv;
  varying float vA;
  void main() {
    vUv = uv;
    vA = aAlpha;
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0);
  }
`,tt=`
  varying vec2 vUv;
  varying float vA;
  void main() {
    float d = length(vUv - 0.5) * 2.0;
    float a = 1.0 - smoothstep(0.0, 1.0, d);
    gl_FragColor = vec4(0.03, 0.015, 0.0, a * a * vA);
  }
`,Q=10,$=(J.length-1)*10,nt=class{constructor(e){this.group=new h,this.m=new b,this.q=new _,this.p=new y,this.s=new y,this.e=new se,this.tex=new T(Te()),this.tex.colorSpace=O,this.tex.anisotropy=e,this.mat=new m({map:this.tex,roughness:.17,metalness:0,envMapIntensity:1.15}),this.hero=new a($e(30,24),this.mat,Q),this.far=new a($e(12,10),this.mat,$),this.hero.layers.enable(1),this.far.layers.enable(1),this.hero.frustumCulled=!1,this.far.frustumCulled=!1;let t=new i(1,1);t.rotateX(-Math.PI/2);let r=Q+$+1;this.alpha=new o(new Float32Array(r),1),t.setAttribute(`aAlpha`,this.alpha);let s=new n({vertexShader:et,fragmentShader:tt,transparent:!0,depthWrite:!1});this.shadows=new a(t,s,r),this.shadows.frustumCulled=!1,this.shadows.renderOrder=1;let c=B(11),l=[[0,1,2,3,4,5,6,7,8,9],[6,9],[3,6,7],[9],[0,1,2,3,4,5,6,7,8,9],[1,3,4,7],[0,1,2,3,4,5,6,7,8,9],[2,5,9]],u=0;J.filter(e=>e!==0).forEach((e,t)=>{let n=l[(t*3+1)%l.length];for(let t=0;t<10;t++){let r=e*q+(P[t].x-50)*j,i=-P[t].y*j,a=n.includes(t);this.e.set((c()-.5)*.01,c()*Math.PI*2,(c()-.5)*.01),this.q.setFromEuler(this.e),this.m.compose(this.p.set(r,0,i),this.q,this.s.setScalar(+!!a)),this.far.setMatrixAt(u,this.m),this.setShadow(Q+u,r,i,.17,.17,0,a?.5:0),u++}}),this.far.instanceMatrix.needsUpdate=!0,this.group.add(this.hero,this.far,this.shadows)}setShadow(e,t,n,r,i,a,o,s=.0015){this.q.setFromAxisAngle(ce.DEFAULT_UP,a),this.m.compose(this.p.set(t,s,n),this.q,this.s.set(r,1,i)),this.shadows.setMatrixAt(e,this.m),this.alpha.setX(e,o)}update(e,t){for(let t=0;t<Q;t++){let n=e[t];if(!n.show){this.m.makeScale(0,0,0),this.hero.setMatrixAt(t,this.m),this.alpha.setX(t,0);continue}this.q.set(n.q[0],n.q[1],n.q[2],n.q[3]),this.m.compose(this.p.set(n.x,n.y,n.z),this.q,this.s.setScalar(1)),this.hero.setMatrixAt(t,this.m);let[r,i,a]=ve(n.q,0,1,0),[o,s,c]=ve(n.q,0,be,0),l=n.y+s,u=Math.sqrt(Math.max(0,1-i*i)),d=Math.max(0,l-.06-(1-u)*(be-.06)),f=Math.atan2(-a,r),p=l<-.04?0:.55*Math.max(.15,1-d/.35),m=1+d*1.5;this.setShadow(t,n.x+o,n.z+c,(.17+u*.27)*m,(.17-u*.03)*m,f,p)}let n=t,r=n.y-L;this.setShadow(Q+$,n.x,n.z+.012,.3,.34,0,n.show&&n.y>-.02?.62:0,r+.0015),this.hero.instanceMatrix.needsUpdate=!0,this.shadows.instanceMatrix.needsUpdate=!0,this.alpha.needsUpdate=!0}dispose(){this.hero.geometry.dispose(),this.far.geometry.dispose(),this.shadows.geometry.dispose(),this.shadows.material.dispose(),this.mat.dispose(),this.tex.dispose(),this.hero.dispose(),this.far.dispose(),this.shadows.dispose()}},rt=-860*j+.42,it=A-.3,at=class{constructor(){this.group=new h,this.mats=[],this.geos=[];let e=new m({color:2435653,roughness:.35,metalness:.75,envMapIntensity:1}),t=new D({color:new S(16763196).multiplyScalar(2)});this.mats.push(e,t);let n=new C(K+.34,.1,.045),r=new C(.03,.7,.03),i=new C(K+.3,.012,.01);this.geos.push(n,r,i),this.bar=new E(n,e);for(let t of[-1,1]){let n=new E(r,e);n.position.set(t*(K/2+.15),.38,0),this.bar.add(n)}this.light=new E(i,t),this.light.position.set(0,-.03,.024),this.bar.add(this.light),this.bar.traverse(e=>e.layers.enable(1)),this.group.add(this.bar)}update(e,t){this.bar.visible=e>.001;let n=Le+.16;this.bar.position.set(0,n+(.055-n)*e,rt+(it-rt)*t-.025)}dispose(){this.mats.forEach(e=>e.dispose()),this.geos.forEach(e=>e.dispose())}},ot=`
  varying vec2 vUv;
  varying vec3 vWorld;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorld = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,st=`
  uniform float uTime;
  uniform vec3 uCam;
  varying vec2 vUv;
  varying vec3 vWorld;
  float h(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
  float n(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y);
  }
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float a = atan(p.y, p.x);
    float edge = 0.82 + 0.1 * sin(a * 3.0 + uTime * 0.8) + 0.06 * sin(a * 7.0 - uTime * 1.3);
    float r = length(p);
    float body = 1.0 - smoothstep(edge - 0.18, edge, r);
    // Thin film: the colour shifts with thickness and the angle you see it from.
    vec3 V = normalize(uCam - vWorld);
    float t = n(vUv * 5.0 + uTime * 0.05) * 1.6 + r * 1.2 + V.y * 2.0 + uTime * 0.08;
    vec3 film = 0.5 + 0.5 * cos(6.2831 * (t + vec3(0.0, 0.33, 0.67)));
    float rim = smoothstep(edge - 0.3, edge - 0.04, r) * body;
    vec3 col = film * (0.35 + 0.6 * rim) + vec3(0.02, 0.02, 0.05);
    gl_FragColor = vec4(col * 1.25, body * (0.5 + 0.45 * rim));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,ct=class{constructor(){this.group=new h,this.o=null,this.cone=null,this.sweeper=null,this.track=null,this.beacon=null,this.oil=null,this.oilMat=null,this.wind=null,this.gusts=[],this.disposables=[],this.m=new b;let e=new T(De());this.shadowMat=new D({map:e,color:0,transparent:!0,opacity:.45,depthWrite:!1});let t=new i(1,1);t.rotateX(-Math.PI/2),this.shadow=new E(t,this.shadowMat),this.shadow.visible=!1,this.disposables.push(e,this.shadowMat,t),this.group.add(this.shadow)}prepare(){this.cone??(this.cone=this.makeCone()),this.sweeper??(this.sweeper=this.makeSweeper()),this.oil??(this.oil=this.makeOil()),this.wind??(this.wind=this.makeWind());for(let e of[this.cone,this.sweeper,this.track,this.oil,this.wind])e&&(e.visible=!0);this.shadow.visible=!0}set(e){this.o=e;for(let e of[this.cone,this.sweeper,this.track,this.oil,this.wind])e&&(e.visible=!1);if(this.shadow.visible=!1,e){if(e.kind===`cone`){let t=this.cone??(this.cone=this.makeCone());t.visible=!0,t.position.set(M(e.x),0,I(e.y)),this.shadow.visible=!0,this.shadow.position.set(M(e.x)+.02,.0015,I(e.y)+.02),this.shadow.scale.set(.3,1,.3)}else if(e.kind===`sweeper`)(this.sweeper??(this.sweeper=this.makeSweeper())).visible=!0,this.track&&(this.track.visible=!0,this.track.position.set(0,.0011,I(e.y))),this.shadow.visible=!0,this.shadow.scale.set(.56,1,.17);else if(e.kind===`oil`){let t=this.oil??(this.oil=this.makeOil());t.visible=!0,t.position.set(M(e.x),.0012,I(e.y))}else(this.wind??(this.wind=this.makeWind())).visible=!0}}makeCone(){let e=new h,t=document.createElement(`canvas`);t.width=8,t.height=128;let n=t.getContext(`2d`);n.fillStyle=`#ff6a10`,n.fillRect(0,0,8,128),n.fillStyle=`#f4f4f4`,n.fillRect(0,34,8,22),n.fillRect(0,74,8,12);let r=new T(t);r.colorSpace=O;let i=new m({map:r,roughness:.45,envMapIntensity:.8}),a=[new x(1e-4,.012),new x(.068,.012),new x(.064,.03),new x(.015,.228),new x(.011,.235),new x(1e-4,.236)],o=new w(a,24),s=o.getAttribute(`uv`),c=o.getAttribute(`position`);for(let e=0;e<s.count;e++)s.setY(e,c.getY(e)/.236);let l=new C(.16,.012,.16);l.translate(0,.006,0);let u=new m({color:13191690,roughness:.7});return e.add(new E(o,i),new E(l,u)),e.traverse(e=>e.layers.enable(1)),this.disposables.push(r,i,o,l,u),this.group.add(e),e}makeSweeper(){let e=new h,t=16*j,n=3*j,r=L+.035,a=.003,o=r-a,c=new C(t*2,o,n*2);c.translate(0,a+o/2,0);let l=[-1,1].map(e=>{let r=new de(n,n,o,20,1);return r.translate(e*t,a+o/2,0),r}),u=k([c,...l]);[c,...l].forEach(e=>e.dispose());let d=new m({color:1777744,roughness:.32,metalness:.55,envMapIntensity:1}),f=.052,p=new T(Ee());p.colorSpace=O,p.wrapS=s,p.repeat.set(t*2/f/8,1);let ee=new m({map:p,roughness:.38,envMapIntensity:.8}),g=new C(t*2,f,n*2+.003);g.translate(0,L-.02,0),this.beacon=new D({color:16752672});let _=k([-t,0,t].map(e=>{let t=new te(e===0?.017:.011,12,8,0,Math.PI*2,0,Math.PI/2);return t.translate(e,r,0),t}));e.add(new E(u,d),new E(g,ee),new E(_,this.beacon)),e.traverse(e=>e.layers.enable(1)),this.disposables.push(u,d,p,ee,g,_,this.beacon),this.group.add(e);let v=new T(H());v.colorSpace=O;let ne=new D({map:v,transparent:!0,depthWrite:!1}),y=new i(K,n*2+.03);return y.rotateX(-Math.PI/2),this.track=new E(y,ne),this.track.renderOrder=0,this.disposables.push(v,ne,y),this.group.add(this.track),e}makeOil(){let e=new i(44*j,120*j,1,1);e.rotateX(-Math.PI/2),this.oilMat=new n({vertexShader:ot,fragmentShader:st,uniforms:{uTime:{value:0},uCam:{value:new y}},transparent:!0,depthWrite:!1});let t=new E(e,this.oilMat);return t.renderOrder=0,this.disposables.push(e,this.oilMat),this.group.add(t),t}makeWind(){let e=document.createElement(`canvas`);e.width=128,e.height=8;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,128,0);n.addColorStop(0,`rgba(255,255,255,0)`),n.addColorStop(.7,`rgba(255,255,255,0.9)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,2,128,4);let r=new T(e),o=new D({map:r,transparent:!0,opacity:.85,blending:2,depthWrite:!1,side:2}),s=new i(1,.02),c=new a(s,o,34);c.frustumCulled=!1;let l=B(3);return this.gusts=Array.from({length:34},()=>({x:(l()*2-1)*.9,y:.03+l()*.5,z:-.6-l()*7.8,v:.8+l()*.9,len:.18+l()*.3})),this.disposables.push(r,o,s,c),this.group.add(c),c}update(e,t){let n=this.o;if(n){if(n.kind===`sweeper`&&this.sweeper){let t=M(e.sweeperX??ye(n,0));this.sweeper.position.set(t,0,I(n.y)),this.shadow.position.set(t+.02,.0016,I(n.y)+.03),this.beacon&&this.beacon.color.setRGB(1,.5,.07).multiplyScalar(.5+1.5*(Math.sin(e.now*9)>0))}else if(n.kind===`oil`&&this.oilMat)this.oilMat.uniforms.uTime.value=e.now,this.oilMat.uniforms.uCam.value.copy(t);else if(n.kind===`wind`&&this.wind){let t=Math.sign(n.power)||1,r=new _,i=new y,a=new y;this.gusts.forEach((n,o)=>{n.x+=t*n.v*e.dt,n.x*t>1&&(n.x=-t*1);let s=1-Math.abs(n.x);i.set(n.len*Math.max(.05,s),1,1),a.set(n.x+t*n.len*.5,n.y+Math.sin(e.now*3+o)*.01,n.z),r.set(0,t>0?0:1,0,+(t>0)),this.m.compose(a,r,i),this.wind.setMatrixAt(o,this.m)}),this.wind.instanceMatrix.needsUpdate=!0}}}dispose(){this.disposables.forEach(e=>e.dispose())}},lt=class{constructor(){this.group=new h,this.bits=[],this.flashT=9,this.disposables=[],this.m=new b,this.q=new _,this.e=new se,this.p=new y,this.s=new y,this.r=B(5),this.colours=[];let t=new i(.028,.042),n=new D({side:2,toneMapped:!1});this.confetti=new a(t,n,110),this.confetti.frustumCulled=!1,this.confetti.count=0,this.confetti.layers.enable(1);let r=new T(De());this.flashMat=new oe({map:r,color:16773840,transparent:!0,opacity:0,blending:2,depthWrite:!1}),this.flash=new e(this.flashMat);let o=new u(.8,1,48);o.rotateX(-Math.PI/2),this.ringMat=new D({color:16769704,transparent:!0,opacity:0,blending:2,depthWrite:!1}),this.ring=new E(o,this.ringMat),this.disposables.push(t,n,r,this.flashMat,o,this.ringMat,this.confetti),this.group.add(this.confetti,this.flash,this.ring)}setColours(e){this.colours=[e,`#ffc93c`,`#f7f2e8`,`#ff5a4b`,`#6ea8ff`,`#3fd9a0`].map(e=>new S(e).multiplyScalar(1.1))}impact(e,t,n){this.flashT=0,this.flash.position.set(t,.16,n+.05),this.flashMat.userData.power=e,this.ring.position.set(t,.004,n)}burst(e,t){let n=this.r;for(let r=0;r<e&&this.bits.length<110;r++){let e=n()*Math.PI*2,r=.6+n()*1.6;this.bits.push({x:(n()*2-1)*.35,y:.25+n()*.35,z:t+(n()*2-1)*.35,vx:Math.cos(e)*r*.7,vy:1.8+n()*2.2,vz:Math.sin(e)*r*.5+.8,rx:n()*6,ry:n()*6,spin:6+n()*10,life:2.4+n()*1.2,c:Math.floor(n()*6)})}}update(e){this.flashT+=e;let t=this.flashT/.32,n=this.flashMat.userData.power??1;t<1?(this.flashMat.opacity=(1-t)*(.5+.5*n),this.flash.scale.setScalar(.25+t*.9*(.6+n)),this.ringMat.opacity=(1-t)*(1-t)*.22*n,this.ring.scale.setScalar(.05+t*.45),this.flash.visible=this.ring.visible=!0):this.flash.visible=this.ring.visible=!1;let r=0;for(let t of this.bits){if(t.life-=e,t.life<=0)continue;t.vy-=3.2*e;let n=Math.exp(-2.2*e);t.vx*=n,t.vz*=n,t.vy=Math.max(t.vy*Math.exp(-.6*e),-.45),t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,t.y<.004&&(t.y=.004,t.vx=t.vz=0),t.rx+=t.spin*e,t.ry+=t.spin*.7*e,this.e.set(t.rx,t.ry,0),this.q.setFromEuler(this.e),this.m.compose(this.p.set(t.x,t.y,t.z),this.q,this.s.setScalar(Math.min(1,t.life*2))),this.confetti.setMatrixAt(r,this.m),this.confetti.setColorAt(r,this.colours[t.c%this.colours.length]),r++}this.bits=this.bits.filter(e=>e.life>0),this.confetti.count=r,this.confetti.instanceMatrix.needsUpdate=!0,this.confetti.instanceColor&&(this.confetti.instanceColor.needsUpdate=!0)}dispose(){this.disposables.forEach(e=>e.dispose())}},ut=new y(0,1.3,-8.72);function dt(){let e=new g,t=[],n=new C(14,7,26),r=new D({color:724522,side:1});e.add(new E(n,r)),t.push(n,r);let a=(n,r,a,o,s,c,l,u,d)=>{let f=new i(n,r),p=new D({color:new S(a).multiplyScalar(o),side:2}),m=new E(f,p);m.position.set(s,c,l),m.rotation.set(u,d,0),e.add(m),t.push(f,p)};for(let e of[-7,-3.5,0,3.5])for(let t of[-3,0,3])a(.9,2.2,16773336,5,t,3.4,e,Math.PI/2,0);return a(12,1.6,16764810,2.2,0,.6,-12.5,0,0),a(14,26,10115618,.55,0,-3.4,0,-Math.PI/2,0),a(20,.12,16734888,6,-6.9,2,0,0,Math.PI/2),a(20,.12,7252223,6,6.9,2,0,0,-Math.PI/2),a(20,.1,11570431,5,-6.9,.9,0,0,Math.PI/2),{scene:e,dispose:()=>t.forEach(e=>e.dispose())}}var ft=class{constructor(e){this.kind=`3d`,this.canvas=document.createElement(`canvas`),this.scene=new g,this.camera=new d(46,1,.03,40),this.mirrorCam=new d(46,1,.03,40),this.probe=new d(46,1,.03,40),this.texMat=new b,this.look=null,this.message=null,this.signs=new Map,this.painting=null,this.aimOn=0,this.w=1,this.h=1,this.dpr=1,this.scale=1,this.samples=[],this.since=0,this.v=new y,this.fwd=new y,this.up=new y,this.disposed=!1,this.fixed=!1,this.gl=new me({canvas:this.canvas,antialias:!0,powerPreference:`high-performance`,stencil:!1,preserveDrawingBuffer:this.fixed}),this.gl.toneMapping=4,this.gl.toneMappingExposure=1.08,this.gl.debug.checkShaderErrors=!1,this.lostListener=t=>{t.preventDefault(),e()},this.canvas.addEventListener(`webglcontextlost`,this.lostListener),this.scene.background=new S(263706);let n=new he(this.gl),r=dt();this.envRT=n.fromScene(r.scene,.04),r.dispose(),n.dispose(),this.scene.environment=this.envRT.texture;let i=new ee(9082623,3810320,.75),a=new c(16771020,1.35);a.position.set(.9,3.2,3.5),a.target.position.set(0,0,-6);let o=new f(16766880,30,0,.78,.75,2);o.position.copy(ut),o.target.position.set(0,0,-9.55);for(let e of[i,a,o])e.layers.enable(1);this.scene.add(i,a,a.target,o,o.target);let s=Math.min(8,this.gl.capabilities.getMaxAnisotropy());this.hall=X(this.gl),this.pins=new nt(s),this.ball=new Ze,this.rake=new at,this.surprise=new ct,this.fx=new lt,this.fx.setColours(`#ffc93c`),this.scene.add(this.hall.group,this.pins.group,this.ball.group,this.rake.group,this.surprise.group,this.fx.group);let l=this.gl.extensions.has(`EXT_color_buffer_float`)||this.gl.extensions.has(`EXT_color_buffer_half_float`);this.rt=new fe(1,1,{type:l?t:ie,depthBuffer:!0}),this.hall.lane.uniforms.uRefl.value=this.rt.texture,this.hall.lane.uniforms.uReflOn.value=1,this.mirrorCam.layers.set(1),this.surprise.prepare(),this.camera.position.set(0,1.2,2.5),this.camera.lookAt(0,0,-5.6),this.ready=this.gl.compileAsync(this.scene,this.camera).catch(()=>void 0).then(()=>this.surprise.set(null)),document.fonts?.load(`900 64px 'Big Shoulders'`).then(()=>{this.disposed||(this.signs.clear(),this.redrawSign(),this.paintAhead())}).catch(()=>{})}resize(e,t,n){this.w=Math.max(1,e),this.h=Math.max(1,t),this.dpr=Math.min(n,_e()),this.apply()}apply(){let e=this.dpr*this.scale;this.gl.setPixelRatio(e),this.gl.setSize(this.w,this.h,!1),this.camera.aspect=this.w/this.h,this.camera.updateProjectionMatrix(),this.rt.setSize(Math.max(1,Math.round(this.w*e*.5)),Math.max(1,Math.round(this.h*e*.5)))}budget(e){if(this.fixed||e<=0||(this.since+=e,this.samples.push(e*1e3),this.samples.length<45))return;let t=[...this.samples].sort((e,t)=>e-t),n=t[Math.floor(t.length*.6)];this.samples=[];let r=this.scale;n>21&&this.scale>.6?(r=Math.max(.6,this.scale-.1),this.since=0):n<15.5&&this.scale<1&&this.since>10&&(r=Math.min(1,this.scale+.05)),r!==this.scale&&(this.scale=r,this.apply())}aim(e,t){e.position.set(t.px,t.py,t.pz),e.up.set(Math.sin(t.roll),Math.cos(t.roll),0),e.lookAt(t.lx,t.ly,t.lz),e.fov!==t.fov&&(e.fov=t.fov,e.updateProjectionMatrix()),e.updateMatrixWorld()}project(e,t,n,r){return this.probe.aspect=this.w/this.h,this.probe.fov=e.fov,this.probe.updateProjectionMatrix(),this.aim(this.probe,e),this.v.set(t,n,r).project(this.probe),[(this.v.x+1)/2*this.w,(1-this.v.y)/2*this.h]}setLook(e){let t=this.look;this.look=e,this.ball.setLook(e),this.fx.setColours(e.color),(!t||t.sign!==e.sign||t.color!==e.color)&&this.signs.clear(),this.redrawSign(),this.paintAhead()}setObstacle(e){this.surprise.set(e)}setGutters(e){this.hall.walls(e===`walls`)}setMessage(e){this.message=e,this.redrawSign()}signFor(e){if(!this.look)return null;let t=e??``,n=this.signs.get(t);return n||(n=Ke(this.look.sign,e,this.look.color),this.signs.set(t,n)),n}redrawSign(){let e=this.signFor(this.message);e&&this.hall.sign(e,!!this.message)}paintAhead(){this.painting&&clearTimeout(this.painting);let e=[`Strike`,`Spare`,`Split`].filter(e=>!this.signs.has(e)),t=()=>{let n=e.shift();n&&!this.disposed&&(this.signFor(n),this.painting=setTimeout(t,120))};this.painting=setTimeout(t,400)}moment(e,t,n,r){e===`impact`?this.fx.impact(t,n,r):e===`strike`?this.fx.burst(110,-9.35):e===`spare`&&this.fx.burst(60,-9.35)}render(e){this.budget(e.dt),this.aim(this.camera,e.cam),this.pins.update(e.pins,e.ball),this.ball.update(e.ball,this.camera),this.rake.update(e.rakeDown,e.rakeSweep),this.surprise.update(e,this.camera.position),this.fx.update(e.dt),this.hall.signGlow(1+e.flash*1.4+(this.message?.12*Math.sin(e.now*10):0));let t=this.hall.lane.uniforms;t.uTime.value=e.now,t.uCam.value.copy(this.camera.position),t.uFlash.value=e.flash,this.aimOn+=((e.aim===null?0:1)-this.aimOn)*Math.min(1,e.dt*(e.aim===null?14:6)),t.uAimOn.value=this.aimOn,e.aim!==null&&(t.uAim.value=M(e.aim)),this.reflect(),this.gl.setRenderTarget(null),this.gl.render(this.scene,this.camera)}reflect(){let e=this.camera,t=this.mirrorCam;t.position.set(e.position.x,-e.position.y,e.position.z),this.fwd.set(0,0,-1).applyQuaternion(e.quaternion),this.fwd.y=-this.fwd.y,this.up.set(0,1,0).applyQuaternion(e.quaternion),this.up.y=-this.up.y,t.up.copy(this.up),t.lookAt(t.position.x+this.fwd.x,t.position.y+this.fwd.y,t.position.z+this.fwd.z),t.fov=e.fov,t.aspect=e.aspect,t.updateProjectionMatrix(),t.updateMatrixWorld(),this.texMat.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.texMat.multiply(t.projectionMatrix).multiply(t.matrixWorldInverse),this.hall.lane.uniforms.uReflMatrix.value.copy(this.texMat),this.hall.mirror(!0),this.gl.setRenderTarget(this.rt),this.gl.clear(),this.gl.render(this.scene,t),this.hall.mirror(!1)}dispose(){this.disposed=!0,this.painting&&clearTimeout(this.painting),this.signs.clear(),Ce(),this.canvas.removeEventListener(`webglcontextlost`,this.lostListener),this.hall.dispose(),this.pins.dispose(),this.ball.dispose(),this.rake.dispose(),this.surprise.dispose(),this.fx.dispose(),this.rt.dispose(),this.envRT.dispose();let e=this.gl.getContext().isContextLost();this.gl.dispose(),e||this.gl.forceContextLoss(),this.canvas.remove()}};export{ft as Scene3D};