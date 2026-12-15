"use strict";
/* Spot the Difference — Three Little Worlds (make.fun entry build)
   Three scenes, seven differences each: find them all against the clock.
   Every scene is hand-drawn SVG generated in code. No external assets.
   Each scene function takes v=0 (original) or v=1 (changed) and flips
   exactly the seven details listed in that level's `diffs` array. */

/* ============================ SCENE 1 · CAFÉ ============================ */
function cafeScene(v){
  const s = v ? "R" : "L";
  const bird = v ? "" : `
    <g stroke="#33566e" stroke-width="4" fill="none" stroke-linecap="round">
      <path d="M168 172 q10 -12 20 0 q10 -12 20 0"/>
      <path d="M196 150 q7 -9 15 0 q7 -9 15 0" stroke-width="3.4"/>
    </g>`;
  const pendantOn = !v; // right pendant (x=470) goes dark in the changed picture
  const clockHands = v
    ? `<line x1="688" y1="112" x2="688" y2="84" stroke="#333" stroke-width="5" stroke-linecap="round"/>
       <line x1="688" y1="112" x2="712" y2="124" stroke="#333" stroke-width="4" stroke-linecap="round"/>`
    : `<line x1="688" y1="112" x2="670" y2="92" stroke="#333" stroke-width="5" stroke-linecap="round"/>
       <line x1="688" y1="112" x2="714" y2="104" stroke="#333" stroke-width="4" stroke-linecap="round"/>`;
  const cupColor = v ? "#15917b" : "#d64550";
  const cupDark  = v ? "#0d6e5c" : "#a9323d";
  const bell = v ? "" : `<circle cx="478" cy="452" r="8" fill="#ffd166" stroke="#c99327" stroke-width="2"/><circle cx="478" cy="455" r="2.4" fill="#8a6414"/>`;
  const cherry = v ? "" : `<circle cx="668" cy="320" r="9" fill="#c9184a"/><path d="M668 312 q6 -10 14 -11" stroke="#386641" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const flowerCenter = v ? "" : `
    <g><circle cx="92" cy="398" r="11" fill="#ef476f"/><circle cx="92" cy="398" r="4.5" fill="#ffd166"/></g>`;
  return `
<svg class="scene" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs>
  <linearGradient id="cafeWall${s}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#f9e7c8"/><stop offset=".62" stop-color="#f3d7ae"/><stop offset="1" stop-color="#e8c491"/>
  </linearGradient>
  <linearGradient id="cafeSky${s}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#aee3f5"/><stop offset=".7" stop-color="#dff4fb"/><stop offset="1" stop-color="#fff3d6"/>
  </linearGradient>
  <linearGradient id="cafeFloor${s}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#b07a4a"/><stop offset="1" stop-color="#7d4f28"/>
  </linearGradient>
  <radialGradient id="cafeGlow${s}" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#ffe9a8" stop-opacity=".95"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="cafeCounter${s}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#2a7f76"/><stop offset="1" stop-color="#175e57"/>
  </linearGradient>
</defs>

<rect width="800" height="600" fill="url(#cafeWall${s})"/>
<g stroke="#e2bd8a" stroke-width="2" opacity=".55">
  ${[0,1,2,3,4,5,6,7].map(i=>`<line x1="0" y1="${52+i*58}" x2="800" y2="${52+i*58}"/>`).join("")}
</g>
<rect y="492" width="800" height="108" fill="url(#cafeFloor${s})"/>
<g stroke="#6b3f1d" stroke-width="3" opacity=".6">
  ${[0,1,2,3,4,5,6,7,8].map(i=>`<line x1="${i*105-40}" y1="600" x2="${i*88+30}" y2="492"/>`).join("")}
  <line x1="0" y1="528" x2="800" y2="528"/><line x1="0" y1="562" x2="800" y2="562"/>
</g>
<ellipse cx="400" cy="556" rx="255" ry="34" fill="#a63d50"/>
<ellipse cx="400" cy="556" rx="228" ry="27" fill="none" stroke="#e8b4b8" stroke-width="3" stroke-dasharray="10 8"/>
<ellipse cx="400" cy="556" rx="168" ry="18" fill="none" stroke="#f2d5a0" stroke-width="3"/>

<!-- window -->
<g>
  <path d="M62 338 V150 a108 92 0 0 1 216 0 V338 Z" fill="url(#cafeSky${s})"/>
  <circle cx="112" cy="128" r="27" fill="#ffd93d"/><circle cx="112" cy="128" r="38" fill="#ffd93d" opacity=".25"/>
  <g fill="#ffffff" opacity=".92"><ellipse cx="215" cy="112" rx="34" ry="14"/><ellipse cx="238" cy="104" rx="24" ry="12"/><ellipse cx="118" cy="205" rx="28" ry="11"/></g>
  ${bird}
  <g><rect x="70" y="262" width="46" height="76" fill="#e5989b"/><rect x="122" y="238" width="54" height="100" fill="#b5838d"/>
     <rect x="182" y="272" width="42" height="66" fill="#e5989b"/><rect x="228" y="250" width="44" height="88" fill="#8d6e8c"/>
     <g fill="#fff3c4">${[82,96,136,152,194,242].map((x,i)=>`<rect x="${x}" y="${282+(i%3)*18}" width="9" height="12"/>`).join("")}</g>
     <path d="M62 338 q60 -26 108 0 q54 -26 108 0 V338 Z" fill="#7fb069"/></g>
  <path d="M62 338 V150 a108 92 0 0 1 216 0 V338" fill="none" stroke="#7c4a2d" stroke-width="11"/>
  <line x1="170" y1="62" x2="170" y2="338" stroke="#7c4a2d" stroke-width="7"/>
  <line x1="62" y1="215" x2="278" y2="215" stroke="#7c4a2d" stroke-width="7"/>
  <rect x="48" y="334" width="244" height="15" rx="6" fill="#8a5a36"/>
  <path d="M62 92 q26 90 6 190 l26 0 q14 -105 -6 -196 Z" fill="#c75146" opacity=".92"/>
  <path d="M278 92 q-26 90 -6 190 l-26 0 q-14 -105 6 -196 Z" fill="#c75146" opacity=".92"/>
  <g><rect x="196" y="306" width="34" height="28" rx="4" fill="#b5654d"/>
     <path d="M213 306 q-18 -26 -30 -24 M213 306 q0 -30 10 -38 M213 306 q18 -22 30 -20" stroke="#386641" stroke-width="5" fill="none" stroke-linecap="round"/>
     <circle cx="183" cy="282" r="8" fill="#6a994e"/><circle cx="224" cy="268" r="9" fill="#6a994e"/><circle cx="244" cy="286" r="8" fill="#386641"/></g>
</g>

<!-- pendant lights -->
${[330,470].map((x,i)=>{
  const on = i===0 || pendantOn;
  return `<g><line x1="${x}" y1="0" x2="${x}" y2="66" stroke="#4a3728" stroke-width="4"/>
    ${on?`<circle cx="${x}" cy="104" r="52" fill="url(#cafeGlow${s})"/>`:""}
    <path d="M${x-34} 104 L${x-13} 64 H${x+13} L${x+34} 104 Z" fill="${on?"#264653":"#5a6b73"}"/>
    <rect x="${x-36}" y="102" width="72" height="8" rx="4" fill="${on?"#e9c46a":"#8a979e"}"/>
    <circle cx="${x}" cy="116" r="10" fill="${on?"#fff3b0":"#cfd8dc"}"/></g>`;
}).join("")}

<!-- clock -->
<g>
  <circle cx="688" cy="112" r="47" fill="#fffaf0" stroke="#7c4a2d" stroke-width="8"/>
  ${[0,30,60,90,120,150,180,210,240,270,300,330].map(a=>{
    const r1=a%90===0?32:36, rad=a*Math.PI/180;
    return `<line x1="${688+r1*Math.sin(rad)}" y1="${112-r1*Math.cos(rad)}" x2="${688+40*Math.sin(rad)}" y2="${112-40*Math.cos(rad)}" stroke="#7c4a2d" stroke-width="${a%90===0?4:2.4}"/>`;
  }).join("")}
  ${clockHands}<circle cx="688" cy="112" r="5.5" fill="#c75146"/>
</g>

<!-- menu board -->
<g>
  <rect x="548" y="176" width="206" height="128" rx="10" fill="#2f3e46" stroke="#7c4a2d" stroke-width="7"/>
  <text x="651" y="208" text-anchor="middle" font-family="Georgia,serif" font-size="24" letter-spacing="5" fill="#f2d5a0">MENU</text>
  <line x1="578" y1="220" x2="724" y2="220" stroke="#f2d5a0" stroke-width="2" stroke-dasharray="4 5"/>
  <g font-family="Georgia,serif" font-size="16.5" fill="#eef3ec">
    <text x="578" y="246">Espresso</text><text x="724" y="246" text-anchor="end">$3</text>
    <text x="578" y="272">Café latte</text><text x="724" y="272" text-anchor="end">$4</text>
    <text x="578" y="298">Croissant</text><text x="724" y="298" text-anchor="end">$3</text>
  </g>
</g>

<!-- shelves -->
<g>
  ${[212,282].map(y=>`<rect x="318" y="${y}" width="214" height="11" rx="5" fill="#8a5a36"/>
    <path d="M336 ${y+11} l12 20 M514 ${y+11} l-12 20" stroke="#6b3f1d" stroke-width="6"/>`).join("")}
  <g>
    ${[338,372,406].map((x,i)=>`<rect x="${x}" y="${176-i*3}" width="27" height="${36+i*3}" rx="5" fill="${["#e9c46a","#a8dadc","#f4a261"][i]}"/>
      <rect x="${x}" y="${176-i*3}" width="27" height="9" rx="4" fill="#7c4a2d"/>`).join("")}
    ${[452,482,506].map((x,i)=>`<rect x="${x}" y="${168+i*5}" width="15" height="${44-i*5}" rx="3" fill="${["#c75146","#2a7f76","#e9c46a"][i]}"/>`).join("")}
    ${[340,378,416,454].map((x,i)=>`<path d="M${x} 252 h30 l-4 30 h-22 Z" fill="${["#ffffff","#ffd6a5","#caf0f8","#ffc8dd"][i]}"/>
      <path d="M${x+30} 258 q13 4 0 15" fill="none" stroke="${["#ffffff","#ffd6a5","#caf0f8","#ffc8dd"][i]}" stroke-width="5"/>`).join("")}
    <path d="M500 252 q-4 34 10 48 M512 252 q8 30 -2 46" stroke="#386641" stroke-width="4" fill="none"/>
    <circle cx="510" cy="300" r="7" fill="#6a994e"/><circle cx="510" cy="298" r="6" fill="#386641"/>
    <rect x="492" y="230" width="32" height="24" rx="5" fill="#b5654d"/>
  </g>
</g>

<!-- counter + cake -->
<g>
  <rect x="540" y="392" width="232" height="128" rx="10" fill="url(#cafeCounter${s})"/>
  ${[562,622,682].map(x=>`<rect x="${x}" y="416" width="46" height="82" rx="8" fill="none" stroke="#0f4c46" stroke-width="5"/>`).join("")}
  <rect x="528" y="376" width="256" height="20" rx="9" fill="#8a5a36"/>
  <g>
    <ellipse cx="668" cy="386" rx="58" ry="9" fill="#d9d9d9"/>
    <rect x="662" y="364" width="12" height="20" fill="#bdbdbd"/>
    <path d="M622 364 a46 34 0 0 1 92 0 Z" fill="#ffffff" opacity=".34"/>
    <path d="M634 364 v-26 h68 v26 Z" fill="#f7cad9"/>
    <path d="M634 338 q17 14 34 0 q17 14 34 0 v-9 h-68 Z" fill="#fff0f3"/>
    <rect x="634" y="350" width="68" height="7" fill="#ef476f" opacity=".75"/>
    ${cherry}
  </g>
  <g>
    <rect x="556" y="322" width="52" height="54" rx="8" fill="#495057"/>
    <rect x="564" y="330" width="36" height="20" rx="4" fill="#adb5bd"/>
    <path d="M574 356 h16 l-3 14 h-10 Z" fill="#ffffff"/>
    <circle cx="598" cy="340" r="4" fill="#e63946"/>
  </g>
  <g>${[0,1,2].map(i=>`<circle cx="${724+i*17}" cy="362" r="10" fill="#d9a05b"/><circle cx="${721+i*17}" cy="359" r="2.2" fill="#7c4a2d"/><circle cx="${728+i*17}" cy="366" r="2.2" fill="#7c4a2d"/>`).join("")}
     <path d="M714 374 h54 l-5 -34 h-44 Z" fill="#caf0f8" opacity=".45"/></g>
  ${[585,690].map(x=>`<g><ellipse cx="${x}" cy="540" rx="34" ry="10" fill="#a63d50"/>
    <line x1="${x}" y1="546" x2="${x}" y2="582" stroke="#5a3a22" stroke-width="7"/>
    <line x1="${x-24}" y1="584" x2="${x+24}" y2="584" stroke="#5a3a22" stroke-width="6" stroke-linecap="round"/></g>`).join("")}
</g>

<!-- plant, bottom left -->
<g>
  <path d="M92 470 q-34 -44 -52 -46 M92 470 q-16 -58 -34 -72 M92 470 q2 -64 14 -84 M92 470 q24 -52 44 -60 M92 470 q36 -34 52 -34"
        stroke="#386641" stroke-width="6" fill="none" stroke-linecap="round"/>
  <g fill="#6a994e">
    <ellipse cx="42" cy="424" rx="17" ry="9" transform="rotate(-38 42 424)"/>
    <ellipse cx="58" cy="398" rx="17" ry="9" transform="rotate(-55 58 398)"/>
    <ellipse cx="108" cy="386" rx="17" ry="9" transform="rotate(-72 108 386)"/>
    <ellipse cx="138" cy="412" rx="17" ry="9" transform="rotate(-30 138 412)"/>
    <ellipse cx="146" cy="438" rx="16" ry="8" transform="rotate(-8 146 438)"/>
  </g>
  <g><circle cx="58" cy="430" r="10" fill="#ff8fab"/><circle cx="58" cy="430" r="4" fill="#ffd166"/>
     <circle cx="128" cy="424" r="10" fill="#ff8fab"/><circle cx="128" cy="424" r="4" fill="#ffd166"/></g>
  ${flowerCenter}
  <path d="M58 470 h68 l-9 58 h-50 Z" fill="#b5654d"/>
  <rect x="52" y="458" width="80" height="17" rx="7" fill="#96503a"/>
</g>

<!-- table with cup -->
<g>
  <path d="M168 520 q-6 -52 14 -78 M342 520 q6 -52 -14 -78" stroke="#6b3f1d" stroke-width="10" fill="none"/>
  <ellipse cx="255" cy="452" rx="112" ry="26" fill="#8a5a36"/>
  <ellipse cx="255" cy="444" rx="112" ry="26" fill="#c98d54"/>
  <ellipse cx="255" cy="444" rx="92" ry="19" fill="none" stroke="#e9c9a0" stroke-width="3"/>
  <line x1="255" y1="470" x2="255" y2="548" stroke="#5a3a22" stroke-width="11"/>
  <path d="M205 552 h100" stroke="#5a3a22" stroke-width="9" stroke-linecap="round"/>
  <g>
    <ellipse cx="222" cy="446" rx="34" ry="8" fill="#e9ecef"/>
    <path d="M198 414 h48 l-6 30 h-36 Z" fill="${cupColor}"/>
    <path d="M246 420 q24 4 14 18 q-6 9 -20 6" fill="none" stroke="${cupDark}" stroke-width="7"/>
    <ellipse cx="222" cy="414" rx="24" ry="6" fill="#6f4e37"/>
    <path d="M212 402 q6 -10 0 -20 M230 402 q6 -10 0 -20" stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/>
    <path d="M206 428 q16 8 32 0" stroke="#ffffff" stroke-width="4" fill="none" opacity=".8"/>
  </g>
  <g>
    <ellipse cx="312" cy="442" rx="36" ry="9" fill="#e9ecef"/>
    <path d="M284 438 q28 -30 56 0 q-28 12 -56 0" fill="#e0a458"/>
    <path d="M296 430 q16 -14 32 0 M304 424 q8 -7 16 0" stroke="#b97a35" stroke-width="4" fill="none"/>
  </g>
  <g>
    <path d="M272 438 l6 -30 h12 l6 30 Z" fill="#a8dadc"/>
    <path d="M284 408 q-2 -22 -14 -32 M284 408 q4 -24 16 -34" stroke="#386641" stroke-width="4" fill="none"/>
    <circle cx="268" cy="374" r="10" fill="#ef476f"/><circle cx="268" cy="374" r="4" fill="#ffd166"/>
    <circle cx="302" cy="372" r="10" fill="#ffd166"/><circle cx="302" cy="372" r="4" fill="#ef476f"/>
  </g>
</g>

<!-- cat on a chair -->
<g>
  <rect x="416" y="452" width="122" height="16" rx="8" fill="#8a5a36"/>
  <path d="M428 468 v78 M526 468 v78" stroke="#6b3f1d" stroke-width="10"/>
  <path d="M428 452 V372 M526 452 V372 M428 396 h98 M428 424 h98" stroke="#8a5a36" stroke-width="10"/>
  <path d="M512 448 q52 6 46 -38 q-3 -24 -24 -26" fill="none" stroke="#e07a3f" stroke-width="17" stroke-linecap="round"/>
  <path d="M540 392 l14 6 M550 414 l14 2" stroke="#b3541e" stroke-width="6" stroke-linecap="round"/>
  <ellipse cx="478" cy="430" rx="46" ry="34" fill="#f08c46"/>
  <ellipse cx="478" cy="442" rx="27" ry="20" fill="#ffd9b3"/>
  <path d="M448 406 q30 -12 60 0" stroke="#b3541e" stroke-width="6" fill="none"/>
  <circle cx="478" cy="384" r="35" fill="#f08c46"/>
  <path d="M450 362 l-8 -30 l30 16 Z M506 362 l8 -30 l-30 16 Z" fill="#f08c46"/>
  <path d="M452 356 l-4 -17 l17 9 Z M504 356 l4 -17 l-17 9 Z" fill="#ffb3c6"/>
  <path d="M462 356 v12 M478 352 v13 M494 356 v12" stroke="#b3541e" stroke-width="5" stroke-linecap="round"/>
  <path d="M455 384 q7 -7 14 0 M487 384 q7 -7 14 0" stroke="#4a2c14" stroke-width="4.5" fill="none" stroke-linecap="round"/>
  <path d="M472 396 h12 l-6 7 Z" fill="#c9184a"/>
  <path d="M478 403 q0 8 -10 8 M478 403 q0 8 10 8" stroke="#4a2c14" stroke-width="3.4" fill="none" stroke-linecap="round"/>
  <g stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity=".9">
    <path d="M446 394 l-26 -4 M447 404 l-24 6 M510 394 l26 -4 M509 404 l24 6"/></g>
  <path d="M450 416 q28 16 56 0 l-4 15 q-24 12 -48 0 Z" fill="#c9184a"/>
  ${bell}
  <ellipse cx="450" cy="462" rx="17" ry="9" fill="#f08c46"/><ellipse cx="506" cy="462" rx="17" ry="9" fill="#f08c46"/>
</g>
</svg>`;
}

/* ========================= SCENE 2 · LIGHTHOUSE ========================= */
function lighthouseScene(v){
  const s = v ? "R" : "L";
  const beam = v ? "" : `
    <polygon points="648,128 315,205 315,292" fill="#ffe9a8" opacity=".20"/>
    <polygon points="648,128 790,84 790,176" fill="#ffe9a8" opacity=".22"/>`;
  const lampFill = v ? "#8d99ae" : "#fff3b0";
  const windowLit = v ? "#33415c" : "#ffd93d";
  const gullMid = v ? "" : `
    <g stroke="#3d348b" stroke-width="4.4" fill="none" stroke-linecap="round">
      <path d="M226 158 q13 -15 26 0 q13 -15 26 0"/></g>`;
  const sailEmblem = v ? "" : `
    <circle cx="196" cy="398" r="17" fill="#ffd166"/>
    <g stroke="#ffd166" stroke-width="4" stroke-linecap="round">
      <path d="M196 372 v-9 M196 424 v9 M170 398 h-9 M222 398 h9 M178 380 l-7 -7 M214 380 l7 -7"/></g>`;
  const umbrellaSeg = v ? "#118ab2" : "#ef476f";
  const crabClaw = v ? "" : `
    <path d="M398 540 q-26 -22 -40 -8 q16 4 14 16 q14 8 28 -4 Z" fill="#e63946"/>`;
  const starColor = v ? "#9d4edd" : "#fb8500";
  const starDark  = v ? "#6d28a8" : "#c25e00";
  return `
<svg class="scene" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs>
  <linearGradient id="seaSky${s}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#3d348b"/><stop offset=".38" stop-color="#9d4edd"/>
    <stop offset=".68" stop-color="#ef476f"/><stop offset="1" stop-color="#ffb35c"/>
  </linearGradient>
  <linearGradient id="seaWater${s}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#f4845f"/><stop offset=".25" stop-color="#7b5ea7"/>
    <stop offset="1" stop-color="#1d3557"/>
  </linearGradient>
  <linearGradient id="seaSand${s}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#ffe3ae"/><stop offset="1" stop-color="#f2c078"/>
  </linearGradient>
  <radialGradient id="seaSun${s}" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#fff3b0"/><stop offset=".55" stop-color="#ffd93d"/><stop offset="1" stop-color="#ff9e5e"/>
  </radialGradient>
</defs>

<rect width="800" height="356" fill="url(#seaSky${s})"/>
<g fill="#ffffff">
  ${[[70,60,2.6],[150,38,2],[330,52,2.4],[430,34,1.8],[540,66,2.2],[720,44,2.6],[770,110,1.8],[250,88,1.7],[480,104,1.6]]
    .map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" opacity=".85"/>`).join("")}
</g>
<circle cx="302" cy="330" r="86" fill="#ffb35c" opacity=".35"/>
<circle cx="302" cy="330" r="58" fill="url(#seaSun${s})"/>
<g fill="#5a3d7a" opacity=".9">
  <ellipse cx="118" cy="200" rx="72" ry="19"/><circle cx="88" cy="188" r="24"/><circle cx="126" cy="180" r="30"/><circle cx="164" cy="190" r="22"/>
  <ellipse cx="452" cy="154" rx="62" ry="16"/><circle cx="428" cy="143" r="20"/><circle cx="464" cy="136" r="25"/><circle cx="498" cy="145" r="18"/>
  <ellipse cx="702" cy="230" rx="66" ry="15"/><circle cx="678" cy="220" r="19"/><circle cx="716" cy="214" r="23"/>
</g>
<g fill="#ff9e9e" opacity=".7">
  <ellipse cx="118" cy="211" rx="64" ry="11"/><ellipse cx="452" cy="163" rx="54" ry="9"/><ellipse cx="702" cy="239" rx="58" ry="9"/>
</g>
<g stroke="#2b2350" stroke-width="4.4" fill="none" stroke-linecap="round">
  <path d="M120 128 q12 -14 24 0 q12 -14 24 0"/>
  <path d="M330 104 q10 -12 20 0 q10 -12 20 0" stroke-width="3.6"/>
  <path d="M540 188 q10 -12 20 0 q10 -12 20 0" stroke-width="3.6"/>
</g>
${gullMid}

<rect y="352" width="800" height="158" fill="url(#seaWater${s})"/>
<g fill="#ffd93d" opacity=".75">
  ${[0,1,2,3,4,5].map(i=>`<rect x="${268-i*7}" y="${362+i*21}" width="${68+i*14}" height="7" rx="3.5" opacity="${.85-i*.1}"/>`).join("")}
</g>
<g stroke="#caf0f8" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8">
  <path d="M36 396 q22 -13 44 0 q22 13 44 0"/>
  <path d="M420 414 q22 -13 44 0 q22 13 44 0"/>
  <path d="M90 468 q22 -13 44 0 q22 13 44 0"/>
  <path d="M470 478 q22 -13 44 0 q22 13 44 0"/>
  <path d="M640 442 q20 -12 40 0 q20 12 40 0"/>
</g>

<!-- boat -->
<g transform="translate(150,-8)">
  <path d="M196 338 v118" stroke="#5a3a22" stroke-width="7" stroke-linecap="round"/>
  <path d="M196 344 L196 452 L262 452 Z" fill="#fff8ec"/>
  <path d="M186 360 L186 452 L132 452 Z" fill="#ffe3ae"/>
  ${sailEmblem}
  <path d="M196 338 l34 10 l-34 11 Z" fill="#ef476f"/>
  <path d="M104 456 h196 l-28 40 h-136 Z" fill="#9c4a2f"/>
  <rect x="104" y="450" width="196" height="13" rx="6" fill="#c96f4a"/>
  <g fill="#ffd93d"><circle cx="152" cy="476" r="8"/><circle cx="202" cy="476" r="8"/><circle cx="252" cy="476" r="8"/></g>
  <ellipse cx="202" cy="508" rx="104" ry="10" fill="#ffffff" opacity=".28"/>
</g>

<!-- lighthouse on rocks -->
<g>
  ${beam}
  <path d="M520 512 l44 -66 h150 l66 66 Z" fill="#4a4458"/>
  <path d="M552 512 l40 -44 h92 l44 44 Z" fill="#5d5670"/>
  <path d="M596 448 l14 -292 h76 l14 292 Z" fill="#fff8ec"/>
  <path d="M603 368 l4 -52 h82 l4 52 Z" fill="#e63946"/>
  <path d="M610 264 l4 -52 h68 l4 52 Z" fill="#e63946"/>
  <path d="M596 448 l3 -30 h98 l3 30 Z" fill="#e63946"/>
  <path d="M596 448 l14 -292 h20 l-12 292 Z" fill="#000000" opacity=".10"/>
  <rect x="632" y="282" width="30" height="40" rx="13" fill="#33415c"/>
  <rect x="638" y="288" width="18" height="28" rx="8" fill="${windowLit}"/>
  <rect x="634" y="386" width="28" height="62" rx="13" fill="#5a3a22"/>
  <circle cx="654" cy="418" r="4" fill="#ffd93d"/>
  <rect x="600" y="140" width="96" height="17" rx="7" fill="#2b2d42"/>
  <g stroke="#2b2d42" stroke-width="5"><path d="M608 140 v-26 M632 140 v-26 M664 140 v-26 M688 140 v-26"/></g>
  <rect x="618" y="96" width="60" height="48" rx="7" fill="#2b2d42"/>
  <rect x="626" y="103" width="44" height="34" rx="5" fill="${lampFill}"/>
  <circle cx="648" cy="120" r="11" fill="${v?"#6c7a89":"#fff8d6"}"/>
  <path d="M610 98 L648 62 L686 98 Z" fill="#c9184a"/>
  <line x1="648" y1="62" x2="648" y2="38" stroke="#2b2d42" stroke-width="5" stroke-linecap="round"/>
  <path d="M648 38 l30 8 l-30 9 Z" fill="#ffd166"/>
  <g fill="#ffffff" opacity=".85">
    <path d="M520 512 q26 -14 52 0 q-26 10 -52 0"/>
    <path d="M694 512 q30 -15 60 0 q-30 11 -60 0"/>
  </g>
</g>

<!-- beach -->
<path d="M0 510 q210 -34 420 -12 q220 22 380 -6 V600 H0 Z" fill="url(#seaSand${s})"/>
<path d="M0 510 q210 -34 420 -12 q220 22 380 -6" fill="none" stroke="#ffffff" stroke-width="7" opacity=".8"/>
<g fill="#e0aa6e" opacity=".8">
  ${[[60,566],[300,580],[520,566],[740,582],[390,552]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="17" ry="4"/>`).join("")}
</g>

<!-- umbrella + towel -->
<g>
  <path d="M238 592 L196 486" stroke="#8a5a36" stroke-width="7" stroke-linecap="round"/>
  <path d="M78 506 a96 96 0 0 1 192 0 q-24 -17 -48 0 q-24 -17 -48 0 q-24 -17 -48 0 q-24 -17 -48 0 Z" fill="#ffd166"/>
  <path d="M126 506 a96 96 0 0 1 48 -84 l0 84 q-24 -17 -48 0 Z" fill="#ef476f"/>
  <path d="M174 506 l0 -84 a96 96 0 0 1 48 28 l-24 56 q-12 -8 -24 0 Z" fill="${umbrellaSeg}"/>
  <path d="M222 450 a96 96 0 0 1 48 56 q-24 -17 -48 0 Z" fill="#ffd166"/>
  <circle cx="174" cy="410" r="8" fill="#c9184a"/>
  <g transform="rotate(-7 300 566)">
    <rect x="238" y="544" width="132" height="46" rx="9" fill="#4cc9f0"/>
    <rect x="238" y="556" width="132" height="9" fill="#ffffff"/>
    <rect x="238" y="574" width="132" height="9" fill="#ef476f"/>
  </g>
  <g transform="translate(92,4)"><path d="M386 566 h44 l-6 30 h-32 Z" fill="#ef476f"/>
     <path d="M388 566 a20 15 0 0 1 40 0" fill="none" stroke="#c9184a" stroke-width="5"/>
     <path d="M408 566 l16 -30" stroke="#ffd166" stroke-width="7" stroke-linecap="round"/>
     <path d="M424 536 l22 8 l-18 12 Z" fill="#ffd166"/></g>
</g>

<!-- crab -->
<g transform="translate(0,-16)">
  ${crabClaw}
  <path d="M452 540 q26 -22 40 -8 q-16 4 -14 16 q-14 8 -28 -4 Z" fill="#e63946"/>
  <g stroke="#c1121f" stroke-width="6" stroke-linecap="round" fill="none">
    <path d="M402 560 l-26 12 M406 570 l-20 16 M448 560 l26 12 M444 570 l20 16"/></g>
  <ellipse cx="425" cy="552" rx="34" ry="23" fill="#ef476f"/>
  <path d="M398 542 q27 -13 54 0" stroke="#c1121f" stroke-width="5" fill="none"/>
  <path d="M412 534 v-15 M438 534 v-15" stroke="#c1121f" stroke-width="5" stroke-linecap="round"/>
  <circle cx="412" cy="514" r="8" fill="#ffffff"/><circle cx="438" cy="514" r="8" fill="#ffffff"/>
  <circle cx="412" cy="515" r="3.6" fill="#22223b"/><circle cx="438" cy="515" r="3.6" fill="#22223b"/>
  <path d="M414 556 q11 9 22 0" stroke="#7f1d2d" stroke-width="4" fill="none" stroke-linecap="round"/>
  <circle cx="400" cy="552" r="6" fill="#ff8fab" opacity=".8"/><circle cx="450" cy="552" r="6" fill="#ff8fab" opacity=".8"/>
</g>

<!-- starfish + shells -->
<g transform="translate(0,-14)">
  <path d="M650 512 l13 30 l32 3 l-24 21 l8 31 l-29 -18 l-29 18 l8 -31 l-24 -21 l32 -3 Z"
        fill="${starColor}" stroke="${starDark}" stroke-width="4" stroke-linejoin="round"/>
  <g fill="#ffffff" opacity=".85">
    <circle cx="650" cy="552" r="4"/><circle cx="650" cy="532" r="3.2"/><circle cx="628" cy="552" r="3.2"/>
    <circle cx="672" cy="552" r="3.2"/><circle cx="638" cy="576" r="3.2"/><circle cx="662" cy="576" r="3.2"/></g>
  <g><path d="M556 566 a19 15 0 0 1 38 0 Z" fill="#ffc8dd"/>
     <path d="M562 566 a13 10 0 0 1 26 0 M569 566 a6 5 0 0 1 12 0" fill="none" stroke="#ef476f" stroke-width="3"/></g>
  <g><path d="M724 548 q26 -18 34 4 q6 18 -14 24 q-22 5 -28 -10 q-4 -12 8 -18" fill="#f4a261"/>
     <path d="M730 552 q14 -8 20 3 q4 10 -8 14" fill="none" stroke="#c96f4a" stroke-width="4"/></g>
</g>
</svg>`;
}

/* ========================= SCENE 3 · NIGHT MARKET ========================= */
function marketScene(v){
  const s = v ? "R" : "L";
  const moon = v
    ? `<circle cx="678" cy="92" r="36" fill="#ffe9a8"/><circle cx="696" cy="80" r="31" fill="#1b1f4b"/>`
    : `<circle cx="678" cy="92" r="36" fill="#ffe9a8"/>
       <circle cx="664" cy="80" r="7" fill="#f2d38a"/><circle cx="690" cy="104" r="9" fill="#f2d38a"/><circle cx="688" cy="76" r="5" fill="#f2d38a"/>`;
  const lanternMid = v ? "#2ec4b6" : "#e63946";
  const lanternMidDark = v ? "#15917b" : "#b21e35";
  const price = v ? "$9" : "$8";
  const balloonGone = v ? "" : `
    <g><ellipse cx="72" cy="196" rx="27" ry="33" fill="#ffd166"/>
       <path d="M72 229 l-5 10 h10 Z" fill="#e0a93e"/>
       <ellipse cx="62" cy="184" rx="8" ry="13" fill="#ffffff" opacity=".55"/></g>`;
  const awningStripe = v ? "#2ec4b6" : "#e63946";
  const bulbOff = v; // one string bulb (x=300) goes dark
  const steamerTop = v ? "" : `
    <g><rect x="212" y="404" width="92" height="27" rx="9" fill="#d9a05b"/>
       <path d="M212 417 h92" stroke="#a9713a" stroke-width="4"/>
       <ellipse cx="258" cy="404" rx="46" ry="9" fill="#e9bc7d"/>
       <path d="M238 392 q7 -11 0 -21 M262 392 q7 -11 0 -21" stroke="#ffffff" stroke-width="4.4" fill="none" stroke-linecap="round" opacity=".85"/></g>`;
  const bulbs = (y0, sag, n, x0, x1, offIndex) => {
    let out = `<path d="M${x0} ${y0} Q ${(x0+x1)/2} ${y0+sag*2} ${x1} ${y0}" fill="none" stroke="#0e1030" stroke-width="3.4"/>`;
    for(let i=0;i<n;i++){
      const t = n===1 ? .5 : i/(n-1);
      const x = x0 + (x1-x0)*t;
      const y = y0 + 2*sag*t*(1-t)*2 - 0; // quadratic bezier midpoint height
      const yy = (1-t)*(1-t)*y0 + 2*(1-t)*t*(y0+sag*2) + t*t*y0;
      const off = offIndex === i;
      const colors = ["#ffd166","#ef476f","#4cc9f0","#06d6a0","#ff9e5e"];
      const c = off ? "#4a4e69" : colors[i % colors.length];
      out += `<line x1="${x}" y1="${yy}" x2="${x}" y2="${yy+11}" stroke="#0e1030" stroke-width="3"/>
        ${off?"":`<circle cx="${x}" cy="${yy+22}" r="17" fill="${c}" opacity=".28"/>`}
        <circle cx="${x}" cy="${yy+22}" r="8.5" fill="${c}"/>`;
    }
    return out;
  };
  return `
<svg class="scene" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs>
  <linearGradient id="mktSky${s}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#12163d"/><stop offset=".55" stop-color="#23265e"/><stop offset="1" stop-color="#3d2c63"/>
  </linearGradient>
  <linearGradient id="mktGround${s}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#3a3358"/><stop offset="1" stop-color="#241e3d"/>
  </linearGradient>
  <radialGradient id="mktGlow${s}" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#ffcf87" stop-opacity=".9"/><stop offset="1" stop-color="#ffcf87" stop-opacity="0"/>
  </radialGradient>
</defs>

<rect width="800" height="600" fill="url(#mktSky${s})"/>
<g fill="#ffffff">
  ${[[40,44,2.4],[120,80,1.8],[210,36,2.2],[300,66,1.7],[392,40,2.4],[470,84,1.8],[556,44,2.1],[612,120,1.7],[748,168,2],[88,140,1.6],[520,140,1.5]]
    .map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" opacity=".9"/>`).join("")}
  <path d="M160 108 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" fill="#ffe9a8"/>
  <path d="M448 118 l2.6 7 7 2.6 -7 2.6 -2.6 7 -2.6 -7 -7 -2.6 7 -2.6 Z" fill="#ffe9a8"/>
</g>
<circle cx="678" cy="92" r="58" fill="#ffe9a8" opacity=".16"/>
${moon}

<!-- skyline -->
<g fill="#171a3d">
  <rect x="0" y="238" width="86" height="180"/><rect x="330" y="218" width="96" height="200"/>
  <rect x="716" y="246" width="84" height="172"/>
</g>
<g fill="#ffd93d" opacity=".9">
  ${[[18,268],[46,300],[18,336],[352,250],[388,282],[352,322],[736,278],[764,312]].map(([x,y])=>`<rect x="${x}" y="${y}" width="13" height="17"/>`).join("")}
</g>

<!-- string lights -->
${bulbs(96, 34, 9, 30, 560, bulbOff ? 4 : -1)}
${bulbs(150, 28, 7, 430, 786, -1)}

<rect y="492" width="800" height="108" fill="url(#mktGround${s})"/>
<g stroke="#171233" stroke-width="3" opacity=".7">
  <line x1="0" y1="528" x2="800" y2="528"/><line x1="0" y1="564" x2="800" y2="564"/>
  ${[0,1,2,3,4,5,6].map(i=>`<line x1="${i*130-30}" y1="600" x2="${i*118+40}" y2="492"/>`).join("")}
</g>
<ellipse cx="400" cy="540" rx="360" ry="42" fill="#ffcf87" opacity=".10"/>

<!-- balloons, far left -->
<g>
  <path d="M72 239 q-8 60 14 108 M118 222 q2 62 -8 124 M40 252 q18 52 44 94" stroke="#cfd2ff" stroke-width="2.6" fill="none"/>
  <ellipse cx="118" cy="188" rx="28" ry="35" fill="#ef476f"/>
  <path d="M118 223 l-5 10 h10 Z" fill="#c9184a"/>
  <ellipse cx="108" cy="175" rx="8" ry="14" fill="#ffffff" opacity=".5"/>
  <ellipse cx="40" cy="220" rx="24" ry="30" fill="#4cc9f0"/>
  <path d="M40 250 l-5 9 h10 Z" fill="#2b8fb8"/>
  <ellipse cx="32" cy="208" rx="7" ry="12" fill="#ffffff" opacity=".5"/>
  ${balloonGone}
</g>

<!-- left stall -->
<g>
  <rect x="96" y="330" width="248" height="168" fill="#5c3a52"/>
  <rect x="96" y="330" width="248" height="168" fill="#ffcf87" opacity=".14"/>
  <rect x="84" y="448" width="272" height="20" rx="8" fill="#8a5a36"/>
  <rect x="96" y="466" width="248" height="44" fill="#7c4a2d"/>
  ${[0,1,2,3].map(i=>`<rect x="${112+i*60}" y="474" width="44" height="28" rx="5" fill="none" stroke="#5a3418" stroke-width="4"/>`).join("")}
  <path d="M78 330 L112 262 H328 L362 330 q-24 -18 -47 0 q-24 -18 -47 0 q-24 -18 -48 0 q-24 -18 -47 0 q-24 -18 -48 0 q-23 -18 -47 0 Z" fill="#e63946"/>
  <path d="M159 262 h47 l12 62 q-24 -16 -47 0 Z M253 262 h47 l12 62 q-24 -16 -47 0 Z" fill="#fff3e2"/>
  <path d="M78 330 L112 262 h47 l-12 62 q-23 -16 -47 0 l-22 6 Z" fill="#fff3e2" opacity=".0"/>
  <rect x="104" y="300" width="14" height="150" fill="#4a2c14"/><rect x="322" y="300" width="14" height="150" fill="#4a2c14"/>
  <g>
    <rect x="112" y="338" width="216" height="46" rx="10" fill="#ffd166" stroke="#b97a1e" stroke-width="4"/>
    <text x="196" y="369" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="23" fill="#6b3410">DUMPLINGS</text>
    <text x="292" y="369" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="23" fill="#c9184a">${price}</text>
  </g>
  <!-- steamer stack -->
  <g>
    ${steamerTop}
    <rect x="212" y="430" width="92" height="27" rx="9" fill="#c98d54"/>
    <path d="M212 443 h92" stroke="#96622e" stroke-width="4"/>
    <ellipse cx="258" cy="430" rx="46" ry="9" fill="#e0aa6e"/>
    <path d="M206 457 h104 l-8 14 h-88 Z" fill="#495057"/>
    <circle cx="258" cy="478" r="7" fill="#ff9e5e" opacity=".9"/>
  </g>
  <g>
    ${[0,1,2].map(i=>`<g><path d="M${118+i*30} 448 v-34" stroke="#8a5a36" stroke-width="4"/>
      <circle cx="${118+i*30}" cy="404" r="12" fill="${["#ef476f","#ffd166","#06d6a0"][i]}"/>
      <circle cx="${118+i*30}" cy="424" r="10" fill="${["#ffd166","#06d6a0","#ef476f"][i]}"/></g>`).join("")}
    <rect x="104" y="444" width="76" height="12" rx="6" fill="#495057"/>
  </g>
  <circle cx="220" cy="392" r="86" fill="url(#mktGlow${s})" opacity=".5"/>
</g>

<!-- centre lantern -->
<g>
  <line x1="405" y1="150" x2="405" y2="176" stroke="#0e1030" stroke-width="3.4"/>
  <circle cx="405" cy="208" r="52" fill="url(#mktGlow${s})"/>
  <ellipse cx="405" cy="208" rx="31" ry="34" fill="${lanternMid}"/>
  <path d="M386 180 q-9 28 0 56 M405 174 v68 M424 180 q9 28 0 56" stroke="${lanternMidDark}" stroke-width="3.4" fill="none"/>
  <rect x="390" y="170" width="30" height="9" rx="4" fill="#ffd166"/>
  <rect x="390" y="237" width="30" height="9" rx="4" fill="#ffd166"/>
  <path d="M405 246 v24 M396 246 l-3 20 M414 246 l3 20" stroke="#ffd166" stroke-width="3.4" stroke-linecap="round"/>
  <path d="M405 190 l16 18 l-16 18 l-16 -18 Z" fill="none" stroke="#fff3e2" stroke-width="3.4"/><circle cx="405" cy="208" r="5" fill="#fff3e2"/>
</g>

<!-- right stall -->
<g>
  <rect x="466" y="336" width="252" height="162" fill="#2e4a5e"/>
  <rect x="466" y="336" width="252" height="162" fill="#ffcf87" opacity=".13"/>
  <rect x="454" y="448" width="276" height="20" rx="8" fill="#8a5a36"/>
  <rect x="466" y="466" width="252" height="44" fill="#6e4525"/>
  ${[0,1,2,3].map(i=>`<rect x="${482+i*60}" y="474" width="44" height="28" rx="5" fill="none" stroke="#4a2c14" stroke-width="4"/>`).join("")}
  <path d="M448 336 L482 268 H702 L736 336 q-24 -18 -48 0 q-24 -18 -48 0 q-24 -18 -48 0 q-24 -18 -48 0 q-24 -18 -48 0 q-24 -18 -48 0 Z" fill="#118ab2"/>
  <path d="M530 268 h48 l12 62 q-24 -16 -48 0 Z" fill="#fff3e2"/>
  <path d="M626 268 h48 l12 62 q-24 -16 -48 0 Z" fill="${awningStripe}"/>
  <rect x="474" y="306" width="14" height="144" fill="#3d2b18"/><rect x="696" y="306" width="14" height="144" fill="#3d2b18"/>
  <g>
    <rect x="522" y="344" width="142" height="44" rx="10" fill="#2ec4b6" stroke="#0f766e" stroke-width="4"/>
    <text x="593" y="375" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="26" fill="#07332f">NOODLES</text>
  </g>
  <g>
    <ellipse cx="540" cy="440" rx="40" ry="11" fill="#e9ecef"/>
    <path d="M504 436 a36 24 0 0 0 72 0 Z" fill="#e63946"/>
    <path d="M512 430 q28 -14 56 0" stroke="#ffd166" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M548 424 l34 -34 M560 428 l38 -28" stroke="#8a5a36" stroke-width="5" stroke-linecap="round"/>
    <path d="M526 414 q7 -11 0 -21 M548 414 q7 -11 0 -21" stroke="#ffffff" stroke-width="4.4" fill="none" stroke-linecap="round" opacity=".85"/>
  </g>
  <g>
    ${[0,1,2,3].map(i=>`<rect x="${622+i*24}" y="${404-(i%2)*8}" width="17" height="44" rx="5" fill="${["#ef476f","#ffd166","#06d6a0","#4cc9f0"][i]}"/>
      <rect x="${626+i*24}" y="${394-(i%2)*8}" width="9" height="12" rx="3" fill="#e9ecef"/>`).join("")}
  </g>
  <g>
    <ellipse cx="512" cy="404" rx="19" ry="22" fill="#ff9e5e"/>
    <path d="M498 388 q-6 16 0 32 M512 382 v44 M526 388 q6 16 0 32" stroke="#d96f26" stroke-width="3" fill="none"/>
    <rect x="502" y="378" width="20" height="7" rx="3" fill="#ffd166"/>
  </g>
  <circle cx="592" cy="398" r="90" fill="url(#mktGlow${s})" opacity=".45"/>
</g>

<!-- shoppers -->
<g>
  <circle cx="398" cy="452" r="17" fill="#f2c29b"/>
  <path d="M381 448 a17 17 0 0 1 34 0 l0 -6 a17 13 0 0 0 -34 0 Z" fill="#2b2d42"/>
  <path d="M380 470 q18 -12 36 0 l6 52 h-48 Z" fill="#ef476f"/>
  <path d="M384 522 v40 M412 522 v40" stroke="#2b2d42" stroke-width="11" stroke-linecap="round"/>
  <path d="M382 482 q-22 12 -26 34 M414 482 q20 6 30 -8" stroke="#f2c29b" stroke-width="10" fill="none" stroke-linecap="round"/>
  <rect x="432" y="452" width="30" height="38" rx="6" fill="#ffd166"/>
  <path d="M438 452 a9 10 0 0 1 18 0" fill="none" stroke="#b97a1e" stroke-width="4"/>
  <circle cx="391" cy="454" r="2.6" fill="#22223b"/><circle cx="405" cy="454" r="2.6" fill="#22223b"/>
  <path d="M392 463 q6 5 12 0" stroke="#8a4b2a" stroke-width="3" fill="none" stroke-linecap="round"/>
</g>
<g>
  <circle cx="150" cy="528" r="6" fill="#ffd166" opacity=".55"/><circle cx="660" cy="540" r="7" fill="#4cc9f0" opacity=".4"/>
  <circle cx="420" cy="572" r="6" fill="#ef476f" opacity=".4"/>
</g>
</svg>`;
}

/* ============================== GAME DATA ============================== */
const LEVELS = [
  {
    name: "Morning Café", emoji: "☕", sub: "Warm light, one sleepy cat", par: 90,
    scene: cafeScene,
    diffs: [
      { x: 688, y: 112, r: 48, label: "The clock tells a different time" },
      { x: 470, y: 96,  r: 42, label: "One pendant lamp has gone dark" },
      { x: 188, y: 162, r: 40, label: "The birds outside the window vanished" },
      { x: 222, y: 428, r: 38, label: "The coffee cup changed colour" },
      { x: 478, y: 448, r: 36, label: "The cat lost the bell on its collar" },
      { x: 668, y: 322, r: 36, label: "The cherry on the cake is missing" },
      { x: 92,  y: 398, r: 38, label: "A pink flower disappeared from the plant" },
    ],
  },
  {
    name: "Lighthouse at Dusk", emoji: "🌅", sub: "Sunset, sea spray and a crab", par: 100,
    scene: lighthouseScene,
    diffs: [
      { x: 648, y: 120, r: 44, label: "The lighthouse lamp is out — no beam" },
      { x: 252, y: 150, r: 38, label: "One seagull flew away" },
      { x: 346, y: 390, r: 42, label: "The sun emblem left the sail" },
      { x: 647, y: 302, r: 34, label: "The lighthouse window went dark" },
      { x: 198, y: 462, r: 42, label: "A stripe of the beach umbrella changed colour" },
      { x: 378, y: 522, r: 36, label: "The crab is missing a claw" },
      { x: 650, y: 540, r: 42, label: "The starfish turned purple" },
    ],
  },
  {
    name: "Night Market", emoji: "🏮", sub: "Lanterns, steam and string lights", par: 110,
    scene: marketScene,
    diffs: [
      { x: 678, y: 92,  r: 44, label: "The full moon became a crescent" },
      { x: 405, y: 208, r: 42, label: "The centre lantern changed colour" },
      { x: 292, y: 361, r: 34, label: "Dumplings went up by a dollar" },
      { x: 72,  y: 196, r: 40, label: "The yellow balloon floated away" },
      { x: 650, y: 298, r: 44, label: "A stripe of the noodle-stall awning changed colour" },
      { x: 295, y: 152, r: 34, label: "One string-light bulb burnt out" },
      { x: 258, y: 420, r: 44, label: "A steamer basket is missing from the stack" },
    ],
  },
];

/* ============================== STATE ============================== */
const $ = id => document.getElementById(id);
const boards = [$("boardL"), $("boardR")];
let levelIdx = 0;
let found = new Set();
let score = 0, misses = 0, hintsLeft = 3, hintsUsed = 0, streak = 0;
let seconds = 0, timerId = null, playing = false, hintBusy = false;
let soundOn = true, audioCtx = null;

function store(key, val){
  try {
    if (val === undefined) return JSON.parse(localStorage.getItem(key) || "null");
    localStorage.setItem(key, JSON.stringify(val));
  } catch(e){ return null; }
}
let completed = new Set(store("spotdiff-completed") || []);

/* ============================== SOUND ============================== */
function beep(freq, dur, type, vol, delay){
  if (!soundOn) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const t = audioCtx.currentTime + (delay || 0);
    const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
    osc.type = type || "sine"; osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(vol || .12, t);
    gain.gain.exponentialRampToValueAtTime(.0001, t + dur);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t); osc.stop(t + dur);
  } catch(e){ /* audio unavailable — game continues silently */ }
}
const sfx = {
  found(){ beep(660,.14,"sine",.14); beep(880,.18,"sine",.14,.09); beep(1320,.22,"sine",.1,.18); },
  miss(){ beep(180,.2,"sawtooth",.05); },
  hint(){ beep(1046,.16,"triangle",.12); beep(1568,.2,"triangle",.1,.1); },
  win(){ [523,659,784,1046,1318].forEach((f,i)=>beep(f,.32,"triangle",.14,i*.13)); },
};

/* ============================== UI HELPERS ============================== */
let toastTimer = null;
function toast(msg){
  const el = $("toast");
  el.textContent = msg; el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>el.classList.remove("show"), 2600);
}
function fmtTime(sec){
  return String(Math.floor(sec/60)).padStart(2,"0") + ":" + String(sec%60).padStart(2,"0");
}
function addMarker(board, x, y, r, cls){
  const m = document.createElement("div");
  m.className = "marker " + cls;
  m.style.left = (x/800*100) + "%";
  m.style.top = (y/600*100) + "%";
  m.style.width = (r*2/800*100) + "%";
  m.style.height = (r*2/600*100) + "%";
  board.appendChild(m);
  return m;
}
function floatScore(board, x, y, text, negative){
  const el = document.createElement("div");
  el.className = "float-score" + (negative ? " neg" : "");
  el.textContent = text;
  el.style.left = (x/800*100) + "%";
  el.style.top = (y/600*100) + "%";
  board.appendChild(el);
  setTimeout(()=>el.remove(), 1050);
}
function updateHUD(){
  const lvl = LEVELS[levelIdx];
  $("foundVal").textContent = found.size + " / " + lvl.diffs.length;
  $("scoreVal").textContent = score;
  $("missVal").textContent = misses;
  $("hintCount").textContent = hintsLeft;
  $("hintBtn").disabled = hintsLeft <= 0 || !playing;
  $("comboVal").textContent = streak >= 2 ? "🔥 " + streak + " in a row" : "";
  $("progressDots").innerHTML =
    lvl.diffs.map((_,i)=>`<i class="${i < found.size ? "on" : ""}"></i>`).join("");
}
function buildTabs(){
  $("levelTabs").innerHTML = LEVELS.map((l,i)=>`
    <button class="level-tab ${i===levelIdx?"active":""} ${completed.has(i)?"completed":""}" data-level="${i}">
      <span class="emoji">${l.emoji}</span>
      <span><span class="lt-name">${i+1}. ${l.name}</span><span class="lt-sub">${l.sub} · ${l.diffs.length} differences</span></span>
      <span class="lt-done">✓</span>
    </button>`).join("");
  document.querySelectorAll(".level-tab").forEach(tab=>{
    tab.addEventListener("click", ()=>loadLevel(Number(tab.dataset.level)));
  });
}

/* ============================== GAME FLOW ============================== */
function loadLevel(idx){
  levelIdx = idx;
  const lvl = LEVELS[idx];
  found = new Set(); score = 0; misses = 0; hintsLeft = 3; hintsUsed = 0; streak = 0;
  seconds = 0; playing = true; hintBusy = false;
  boards[0].innerHTML = lvl.scene(0);
  boards[1].innerHTML = lvl.scene(1);
  boards.forEach(b=>b.classList.remove("shake"));
  $("sceneNameL").textContent = lvl.name;
  $("sceneNameR").textContent = lvl.name;
  $("parVal").textContent = "par " + fmtTime(lvl.par);
  $("timeVal").textContent = "00:00";
  $("instruction").innerHTML =
    `Find the <strong>${lvl.diffs.length} differences</strong> in <strong>${lvl.name}</strong>. Click on either picture — a correct spot rings green on both.`;
  $("overlay").hidden = true;
  buildTabs(); updateHUD();
  clearInterval(timerId);
  timerId = setInterval(()=>{
    if (!playing) return;
    seconds++;
    $("timeVal").textContent = fmtTime(seconds);
  }, 1000);
}

function onBoardClick(board, ev){
  if (!playing) return;
  const rect = board.getBoundingClientRect();
  const x = (ev.clientX - rect.left) / rect.width * 800;
  const y = (ev.clientY - rect.top) / rect.height * 600;
  const lvl = LEVELS[levelIdx];

  let best = -1, bestDist = Infinity;
  lvl.diffs.forEach((d,i)=>{
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= Math.max(d.r * 1.12, 36) && dist < bestDist){ best = i; bestDist = dist; }
  });

  if (best >= 0 && found.has(best)){
    toast("Already found that one — " + lvl.diffs[best].label.toLowerCase() + ".");
    return;
  }
  if (best >= 0){
    found.add(best); streak++;
    const gained = 100 + Math.min(streak - 1, 5) * 10;
    score += gained;
    const d = lvl.diffs[best];
    boards.forEach(b=>addMarker(b, d.x, d.y, d.r, "found"));
    floatScore(board, d.x, d.y - d.r - 8, "+" + gained, false);
    sfx.found();
    toast("✓ " + d.label + "  (" + found.size + "/" + lvl.diffs.length + ")");
    updateHUD();
    if (found.size === lvl.diffs.length) finishLevel();
  } else {
    misses++; streak = 0;
    score = Math.max(0, score - 25);
    const m = addMarker(board, x, y, 26, "miss");
    setTimeout(()=>m.remove(), 650);
    floatScore(board, x, y - 34, "−25", true);
    board.classList.remove("shake"); void board.offsetWidth; board.classList.add("shake");
    sfx.miss();
    updateHUD();
  }
}

function useHint(){
  if (!playing || hintBusy) return;
  if (hintsLeft <= 0){ toast("No hints left — trust your eyes!"); return; }
  const lvl = LEVELS[levelIdx];
  const remaining = lvl.diffs.map((d,i)=>i).filter(i=>!found.has(i));
  if (!remaining.length) return;
  const pick = remaining[Math.floor(Math.random() * remaining.length)];
  const d = lvl.diffs[pick];
  hintsLeft--; hintsUsed++; streak = 0;
  score = Math.max(0, score - 30);
  hintBusy = true;
  const markers = boards.map(b=>addMarker(b, d.x, d.y, d.r, "hinting"));
  sfx.hint();
  toast("💡 Look inside the golden ring…");
  updateHUD();
  setTimeout(()=>{ markers.forEach(m=>m.remove()); hintBusy = false; }, 2400);
}

function finishLevel(){
  playing = false;
  clearInterval(timerId);
  const lvl = LEVELS[levelIdx];
  const timeBonus = Math.max(0, (lvl.par * 2 - seconds)) * 2;
  score += timeBonus;
  completed.add(levelIdx);
  store("spotdiff-completed", [...completed]);

  const bestKey = "spotdiff-best-" + levelIdx;
  const prevBest = store(bestKey);
  const isBest = !prevBest || score > prevBest.score;
  if (isBest) store(bestKey, { score, seconds });

  let stars = 3;
  if (misses >= 4 || hintsUsed >= 2) stars--;
  if (misses >= 8 || seconds > lvl.par * 1.8) stars--;
  stars = Math.max(1, stars);

  $("stars").innerHTML = [1,2,3].map(i=>i <= stars ? "★" : '<span class="dim">★</span>').join("");
  const allDone = completed.size === LEVELS.length;
  $("modalTitle").textContent = allDone && levelIdx === LEVELS.length - 1
    ? "🎉 All three worlds solved!" : lvl.emoji + " " + lvl.name + " complete!";
  $("modalSub").textContent =
    `You spotted all ${lvl.diffs.length} differences` +
    (timeBonus ? ` and earned a +${timeBonus} time bonus.` : ".");
  $("statTime").textContent = fmtTime(seconds);
  $("statScore").textContent = score;
  $("statMiss").textContent = misses;
  $("statHints").textContent = hintsUsed;
  $("bestLine").textContent = isBest
    ? "🏆 New personal best for this level!"
    : "Best so far: " + prevBest.score + " pts in " + fmtTime(prevBest.seconds);
  $("nextBtn").textContent = levelIdx < LEVELS.length - 1
    ? "Next: " + LEVELS[levelIdx+1].name + " →" : "↺ Back to level 1";

  buildTabs(); updateHUD();
  sfx.win();
  confetti();
  setTimeout(()=>{ $("overlay").hidden = false; $("nextBtn").focus(); }, 650);
}

function confetti(){
  const box = $("confetti");
  box.innerHTML = "";
  const colors = ["#ffd166","#ef476f","#4cc9f0","#06d6a0","#ff9e5e","#c77dff"];
  for (let i = 0; i < 80; i++){
    const p = document.createElement("i");
    p.style.left = Math.random()*100 + "%";
    p.style.background = colors[i % colors.length];
    p.style.animationDuration = (2.2 + Math.random()*2.2) + "s";
    p.style.animationDelay = (Math.random()*0.7) + "s";
    p.style.transform = "rotate(" + Math.random()*360 + "deg)";
    box.appendChild(p);
  }
  setTimeout(()=>{ box.innerHTML = ""; }, 5600);
}

/* ============================== WIRING ============================== */
boards.forEach(b=>b.addEventListener("click", ev=>onBoardClick(b, ev)));
$("hintBtn").addEventListener("click", useHint);
$("restartBtn").addEventListener("click", ()=>{ loadLevel(levelIdx); toast("Level restarted — fresh eyes!"); });
$("replayBtn").addEventListener("click", ()=>loadLevel(levelIdx));
$("nextBtn").addEventListener("click", ()=>loadLevel((levelIdx + 1) % LEVELS.length));
$("soundBtn").addEventListener("click", ()=>{
  soundOn = !soundOn;
  $("soundBtn").textContent = soundOn ? "🔊" : "🔇";
  if (soundOn) sfx.hint();
});
document.addEventListener("keydown", ev=>{
  if (ev.key === "h" || ev.key === "H") useHint();
  else if (ev.key === "r" || ev.key === "R") loadLevel(levelIdx);
  else if (["1","2","3"].includes(ev.key)) loadLevel(Number(ev.key) - 1);
});

/* Deep-link for screenshots / sharing: ?level=2 opens that level directly. */
const startLevel = Math.min(LEVELS.length - 1,
  Math.max(0, (parseInt(new URLSearchParams(location.search).get("level"), 10) || 1) - 1));
loadLevel(startLevel);
