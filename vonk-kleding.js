// ═══════ VONK-KLEDING (vonk-kleding.js) ═══════
// Accessoires en complete outfits voor Vonk, als lagen die precies op zijn lichaam zitten.
// Elke laag hangt aan een lichaamsdeel, zodat hij in de pop (vonk-pop.js) meebeweegt:
//   achter   : achter het lijf (rugzak, cape)        - lijf-coördinaten, vervormt mee
//   lijf     : over het lijf (pak, vest, riem)        - lijf-coördinaten, vervormt mee
//   nek      : kraag, sjaal, bandana                  - lijf-coördinaten, vervormt mee
//   kopAchter/kopMidden/kop : op de kop (midden = onder de ogen, bv. een masker)
//   wiebel   : stukjes op de kop die naveren (hoedpunt, veer, pompon) {p:[x,y], svg}
//   cape     : wapperende cape {kleur, binnen}
//   mouw/hand/kussen/voet/voetKussen : kleuren van armen, handen en laarzen
//   verbergPet, oren (schaal van de oren, bv. onder een helm)
// Lijf-stukken: {d:'pad met absolute M/L/C/Q/Z', f:kleur, o:dekking} of {c:[cx,cy,r], f}.
// Coördinaten zijn die van mascotSVG (viewBox -8 -12 136 136).

(function(){
'use strict';
function ster(cx,cy,r,f){var p=[];for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;p.push((i?'L':'M')+(cx+Math.cos(a)*rr).toFixed(2)+' '+(cy+Math.sin(a)*rr).toFixed(2));}return {d:p.join(' ')+' Z',f:f};}
function sterSvg(cx,cy,r,f){return '<path d="'+ster(cx,cy,r,f).d+'" fill="'+f+'"/>';}
var LIJF='M60 64 C76 64 85 77 85 90 C85 104 74 110 60 110 C46 110 35 104 35 90 C35 77 44 64 60 64 Z';
var LIJF_SCH='M60 110 C74 110 85 104 85 90 C85 96 82 101 78 104 C72 108 66 109 60 109 C54 109 48 108 42 104 C38 101 35 96 35 90 C35 104 46 110 60 110 Z';

var K={};
// ── Accessoires (vervangen de oude skins, zelfde id's) ──
K.vk_glass={soort:'acc',plek:'ogen',prijs:300,naam:'Zonnebril',kop:
  '<path d="M34 40 L27 35" stroke="#1d2230" stroke-width="2.6" stroke-linecap="round"/><path d="M86 40 L93 35" stroke="#1d2230" stroke-width="2.6" stroke-linecap="round"/>'+
  '<rect x="34.5" y="32.5" width="22.5" height="16" rx="7.5" fill="#1d2230"/><rect x="63" y="32.5" width="22.5" height="16" rx="7.5" fill="#1d2230"/>'+
  '<rect x="36.5" y="34.5" width="18.5" height="12" rx="6" fill="#2c3448"/><rect x="65" y="34.5" width="18.5" height="12" rx="6" fill="#2c3448"/>'+
  '<path d="M57 38.5 Q60 36 63 38.5" stroke="#1d2230" stroke-width="2.8" fill="none"/>'+
  '<path d="M39 37.5 L46 44.5 M43 36 L49 42" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".28"/><path d="M67.5 37.5 L74.5 44.5 M71.5 36 L77.5 42" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".28"/>'};
K.vk_crown={soort:'acc',plek:'hoofd',prijs:600,naam:'Kroon',verbergPet:1,kop:
  '<path d="M40 24 L42 9 L51 17 L60 4 L69 17 L78 9 L80 24 Z" fill="#f7c626"/><path d="M60 4 L69 17 L78 9 L80 24 L60 24 Z" fill="#e8b10f"/>'+
  '<rect x="39" y="21" width="42" height="7" rx="3" fill="#e0a40c"/><rect x="39" y="21" width="42" height="2.6" rx="1.3" fill="#f9d65a"/>'+
  '<circle cx="60" cy="24.5" r="2.6" fill="#ef4058"/><circle cx="49" cy="24.5" r="2" fill="#4b8bff"/><circle cx="71" cy="24.5" r="2" fill="#22c55e"/>'+
  '<circle cx="60" cy="4" r="2.4" fill="#fff3c4"/><circle cx="42" cy="9" r="2" fill="#fff3c4"/><circle cx="78" cy="9" r="2" fill="#fff3c4"/><path d="M46 13 L48 20" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".5"/>'};
K.vk_party={soort:'acc',plek:'hoofd',prijs:350,naam:'Feesthoed',verbergPet:1,kop:
  '<path d="M60 -2 L74 24 Q60 28 46 24 Z" fill="#f45aa7"/><path d="M60 -2 L74 24 Q67 26.5 60 27 Z" fill="#db3a8c"/>'+
  '<path d="M56.2 5 L63.8 5 L66.4 10 L53.6 10 Z" fill="#ffd23f"/><path d="M51.4 14.5 L68.6 14.5 L71.2 19.5 L48.8 19.5 Z" fill="#7dd3fc"/>'+
  '<path d="M45 23.5 Q60 28.5 75 23.5 L75 26 Q60 31 45 26 Z" fill="#ffd23f"/>',
  wiebel:[{p:[60,-2],svg:'<circle cx="60" cy="-4" r="4.2" fill="#ffd23f"/><circle cx="58.6" cy="-5.4" r="1.4" fill="#fff" opacity=".6"/><path d="M60 -8 L60 -12 M56 -7 L53 -10 M64 -7 L67 -10" stroke="#ffd23f" stroke-width="1.6" stroke-linecap="round"/>'}]};
K.vk_scarf={soort:'acc',plek:'nek',prijs:350,naam:'Sjaal',nek:[
  {d:'M41 66 Q60 79 79 66 L80 72 Q60 86 40 72 Z',f:'#e5484d'},{d:'M41.5 69 Q60 82 78.5 69 L79 70.6 Q60 83.6 41 70.6 Z',f:'#ff7b7f'},
  {d:'M66 72 L75 92 L68.5 93.5 L61 74 Z',f:'#c93b3f'},{d:'M68 90 L75 92 L74.5 95 L68.5 93.5 Z',f:'#ffb3b5'}]};

// ── Outfits (nieuwe laag in de winkel) ──
K.vo_astronaut={soort:'outfit',bezet:['hoofd','oren','nek','lijf','voet','rug'],naam:'Astronaut',prijs:1600,verbergPet:1,oren:.8,
  achter:[{d:'M27 75 Q27 70 32 70 L38 70 L38 103 L32 103 Q27 103 27 98 Z',f:'#e4e9f1'},{d:'M93 75 Q93 70 88 70 L82 70 L82 103 L88 103 Q93 103 93 98 Z',f:'#e4e9f1'},
    {d:'M27 81 L38 81 L38 85 L27 85 Z',f:'#ff6b6b'},{d:'M82 81 L93 81 L93 85 L82 85 Z',f:'#ff6b6b'},{d:'M29 96 L36 96 L36 104 L29 104 Z',f:'#9aa6ba'},{d:'M84 96 L91 96 L91 104 L84 104 Z',f:'#9aa6ba'}],
  lijf:[{d:LIJF,f:'#f6f8fb'},{d:LIJF_SCH,f:'#c9d2df',o:.7},
    {d:'M49 78 Q49 76 51 76 L69 76 Q71 76 71 78 L71 90 Q71 92 69 92 L51 92 Q49 92 49 90 Z',f:'#34405e'},
    {c:[54,81,2.1],f:'#ff5a5f'},{c:[60,81,2.1],f:'#facc15'},{c:[66,81,2.1],f:'#4ade80'},{d:'M52 86 L68 86 L68 88.6 L52 88.6 Z',f:'#7dd3fc'},
    {d:'M35.6 95 Q60 102 84.4 95 L84 99.5 Q60 106.5 36 99.5 Z',f:'#c9d2df'},{c:[42,78,4.2],f:'#fb8c3e'},ster(42,78,2.6,'#fff')],
  nek:[{d:'M40.5 66 Q60 78 79.5 66 L80.5 72 Q60 85 39.5 72 Z',f:'#aab5c8'},{d:'M41 66 Q60 78 79 66 L79.4 68 Q60 80 40.6 68 Z',f:'#d5dce7'}],
  kop:'<ellipse cx="60" cy="35" rx="48" ry="41" fill="#bfe6ff" fill-opacity=".14" stroke="#eef2f7" stroke-width="4.6"/>'+
    '<ellipse cx="60" cy="35" rx="45.6" ry="38.6" fill="none" stroke="#c4cedd" stroke-width="1.2"/>'+
    '<path d="M22 30 Q27 6 52 -3" stroke="#fff" stroke-width="4.4" stroke-linecap="round" fill="none" opacity=".8"/><path d="M57 -4.6 L62 -5" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>'+
    '<path d="M92 56 Q99 47 100 37" stroke="#fff" stroke-width="2.6" stroke-linecap="round" fill="none" opacity=".5"/>'+
    '<rect x="102" y="26" width="8" height="14" rx="3" fill="#dfe5ee"/><rect x="104.5" y="20" width="3" height="7" rx="1.5" fill="#9aa6ba"/><circle cx="106" cy="19" r="2.4" fill="#ff5a5f"/>',
  mouw:'#f6f8fb',hand:'#e2e7ef',kussen:'#c9d2df',voet:'#e2e7ef',voetKussen:'#9aa6ba'};
K.vo_cowboy={soort:'outfit',bezet:['hoofd','nek','lijf','voet'],naam:'Cowboy',prijs:1400,verbergPet:1,
  lijf:[{d:'M52 67 C44 69 38 77 36 88 C35 98 38 104 44 107 L53 108 L55 92 Z',f:'#7a4a26'},{d:'M68 67 C76 69 82 77 84 88 C85 98 82 104 76 107 L67 108 L65 92 Z',f:'#7a4a26'},
    {d:'M52 67 L55 92 L53 108 L51 108 L52.6 92 L50 68 Z',f:'#5e381c'},{d:'M68 67 L65 92 L67 108 L69 108 L67.4 92 L70 68 Z',f:'#5e381c'},
    ster(44.5,85,5.2,'#f5c518'),{c:[44.5,85,1.4],f:'#d99b12'},
    {d:'M35.6 97 Q60 104 84.4 97 L84 101.5 Q60 108.5 36 101.5 Z',f:'#3b2a22'},{d:'M55.5 99.6 L64.5 99.6 L64.5 106.4 L55.5 106.4 Z',f:'#e0b33a'},{d:'M57.5 101.6 L62.5 101.6 L62.5 104.4 L57.5 104.4 Z',f:'#3b2a22'}],
  nek:[{d:'M41 66 Q60 75 79 66 L78 71 Q70 75 64 76.5 L60 88 L56 76.5 Q50 75 42 71 Z',f:'#d93b43'},{c:[50,71.5,1.3],f:'#fff'},{c:[70,71.5,1.3],f:'#fff'},{c:[60,79,1.3],f:'#fff'},{c:[60,73.5,1.3],f:'#fff'}],
  kop:'<g transform="rotate(-7 60 18)"><path d="M37 21 C35 7 41 -4 50 -1 Q60 3 70 -1 C79 -4 85 7 83 21 Z" fill="#a8703f"/><path d="M60 2 Q57.5 11 60 19" stroke="#8a5a33" stroke-width="2.4" stroke-linecap="round" fill="none"/>'+
    '<path d="M36.5 14.5 Q60 19 83.5 14.5 L83.2 20.5 Q60 25 36.8 20.5 Z" fill="#3b2a22"/><rect x="73" y="15.5" width="5" height="5" rx="1" fill="#e0b33a"/>'+
    '<path d="M12 22 Q18 13 33 16 Q60 21 87 16 Q102 13 108 22 Q102 31 86 27 Q60 23 34 27 Q18 31 12 22 Z" fill="#8a5a33"/><path d="M12 22 Q18 13 33 16 Q60 21 87 16 Q102 13 108 22 Q100 17 86 20 Q60 25 34 20 Q20 17 12 22 Z" fill="#a8703f"/></g>',
  mouw:'#5f86c9',voet:'#6b4423',voetKussen:'#4a2e17'};
K.vo_held={soort:'outfit',bezet:['hoofd','ogen','nek','lijf','voet','rug'],naam:'Superheld',prijs:1500,verbergPet:1,
  cape:{kleur:'#d93b43',binnen:'#a8262f'},
  lijf:[{d:LIJF,f:'#3e6ee0'},{d:LIJF_SCH,f:'#2851b8',o:.75},
    {d:'M51 76 L69 76 L68 88 Q66 94 60 97 Q54 94 52 88 Z',f:'#facc15'},{d:'M53.5 79 L57.6 79 L60 86.5 L62.4 79 L66.5 79 L61.6 91.5 L58.4 91.5 Z',f:'#d93b43'},
    {d:'M35.6 98 Q60 105 84.4 98 L84 102 Q60 109 36 102 Z',f:'#facc15'}],
  nek:[{c:[43.5,70.5,3.2],f:'#facc15'},{c:[76.5,70.5,3.2],f:'#facc15'},{c:[43.5,70.5,1.4],f:'#e0a40c'},{c:[76.5,70.5,1.4],f:'#e0a40c'}],
  kopMidden:'<path d="M28 41 Q30 31 44 30 Q53 30 60 34.5 Q67 30 76 30 Q90 31 92 41 Q92 51 82 53 Q71 54 60 47.5 Q49 54 38 53 Q28 51 28 41 Z" fill="#d93b43"/><path d="M29 38 Q31 32 42 31" stroke="#ff8a8f" stroke-width="2" stroke-linecap="round" fill="none"/>',
  mouw:'#3e6ee0',hand:'#d93b43',kussen:'#a8262f',voet:'#d93b43',voetKussen:'#a8262f'};
K.vo_piraat={soort:'outfit',bezet:['hoofd','lijf','voet'],naam:'Piraat',prijs:1400,verbergPet:1,
  lijf:[{d:LIJF,f:'#fbfbfd'},{d:LIJF_SCH,f:'#d5dae4',o:.8},
    {d:'M38.6 78 Q60 82.5 81.4 78 L83 82 Q60 86.5 37 82 Z',f:'#e5484d'},{d:'M35.6 86.5 Q60 91 84.4 86.5 L84.8 90.4 Q60 95 35.2 90.4 Z',f:'#e5484d'},
    {d:'M36.6 100 Q60 104.5 83.4 100 L81.6 104 Q60 108.6 38.4 104 Z',f:'#e5484d'},
    {d:'M35.3 93.4 Q60 98.4 84.7 93.4 L84.5 97.4 Q60 102.4 35.5 97.4 Z',f:'#3b2a22'},{d:'M56 95 L64 95 L64 101.4 L56 101.4 Z',f:'#e0b33a'}],
  kop:'<path d="M15 25 Q22 3 44 8 Q52 -3 60 -1 Q68 -3 76 8 Q98 3 105 25 Q84 17 60 19 Q36 17 15 25 Z" fill="#2b2b38"/>'+
    '<path d="M15 25 Q36 17 60 19 Q84 17 105 25" stroke="#e0b33a" stroke-width="2.6" fill="none" stroke-linecap="round"/>'+
    '<circle cx="60" cy="9" r="5" fill="#e0b33a"/><circle cx="60" cy="9" r="3" fill="#f6d66e"/><path d="M58.6 7.4 L61.4 10.6 M61.4 7.4 L58.6 10.6" stroke="#b8860b" stroke-width="1.2" stroke-linecap="round"/>',
  wiebel:[{p:[79,8],svg:'<path d="M79 8 Q90 -9 106 -9 Q98 0 81 10 Z" fill="#e5484d"/><path d="M80 9 Q92 -3 104 -8" stroke="#ff9a9d" stroke-width="1.4" fill="none"/>'}],
  mouw:'#fbfbfd',voet:'#2b2b38',voetKussen:'#17171f'};
K.vo_tovenaar={soort:'outfit',bezet:['hoofd','nek','lijf','voet'],naam:'Tovenaar',prijs:1500,verbergPet:1,
  lijf:[{d:LIJF,f:'#6a4fd6'},{d:LIJF_SCH,f:'#4b33a8',o:.8},{d:'M38.6 102 Q60 110.5 81.4 102 L78.6 106 Q60 113.5 41.4 106 Z',f:'#facc15'},
    ster(46,86,3.4,'#ffe27a'),ster(73,94,2.8,'#ffe27a'),ster(64,77,2.2,'#ffe27a'),{c:[54,98,1.2],f:'#ffe27a'},{c:[78,82,1],f:'#ffe27a'}],
  nek:[{d:'M42.5 66 Q60 76 77.5 66 L76.5 71 Q60 80.5 43.5 71 Z',f:'#facc15'}],
  kop:'<path d="M39 19 Q47 8 53.5 -3 L66.5 -3 Q73 8 81 19 Q60 24 39 19 Z" fill="#6a4fd6"/><path d="M60 -3 L66.5 -3 Q73 8 81 19 Q71 22.5 60 22.5 Z" fill="#5a40c4"/>'+
    sterSvg(51,9,2.8,'#ffe27a')+sterSvg(67,4,2.2,'#ffe27a')+'<circle cx="58" cy="12" r="1.2" fill="#ffe27a"/>'+
    '<path d="M38.5 16.5 Q60 21.5 81.5 16.5 L80.6 20.6 Q60 25.6 39.4 20.6 Z" fill="#facc15"/>'+
    '<path d="M18 21 Q60 6 102 21 Q60 32 18 21 Z" fill="#4b33a8"/><path d="M18 21 Q60 6 102 21 Q60 15 18 21 Z" fill="#6a4fd6"/>',
  wiebel:[{p:[60,-3],svg:'<path d="M53.5 -3 Q56 -13 67 -20 Q63 -12 66.5 -3 Z" fill="#6a4fd6"/><path d="M60 -3 Q61 -12 67 -20 Q63 -12 66.5 -3 Z" fill="#5a40c4"/>'+sterSvg(67,-20,3.4,'#facc15')}],
  mouw:'#6a4fd6',voet:'#4b33a8',voetKussen:'#33227a'};
// ── Losse kleding (combineer: één stuk per plek) ──
K.vk_beanie={soort:'acc',plek:'hoofd',prijs:300,naam:'Muts',verbergPet:1,kop:
  '<path d="M29 27 Q29 4 60 3 Q91 4 91 27 Z" fill="#2dbfa8"/><path d="M60 3 Q91 4 91 27 L60 27 Z" fill="#22a693"/>'+
  '<path d="M44 6 Q41 16 41 26 M60 3 L60 26 M76 6 Q79 16 79 26" stroke="#1f9483" stroke-width="2.2" fill="none"/>'+
  '<path d="M27 21 Q60 30 93 21 L93 30 Q60 39 27 30 Z" fill="#178a7a"/><path d="M34 25 L34 33 M44 27.4 L44 35.4 M54 28.5 L54 36.5 M66 28.5 L66 36.5 M76 27.4 L76 35.4 M86 25 L86 33" stroke="#11796b" stroke-width="2" stroke-linecap="round"/>',
  wiebel:[{p:[60,4],svg:'<circle cx="60" cy="-2" r="6.6" fill="#fff4dc"/><circle cx="57.6" cy="-4.4" r="2.2" fill="#fff" opacity=".8"/><path d="M55 1 Q60 4 65 1" stroke="#e8dcc2" stroke-width="1.6" fill="none"/>'}]};
K.vk_pet={soort:'acc',plek:'hoofd',prijs:300,naam:'Pet',verbergPet:1,kop:
  '<path d="M32 25 Q32 4 60 4 Q88 4 88 25 Z" fill="#e5484d"/><path d="M60 4 Q88 4 88 25 L60 25 Z" fill="#cc3a40"/>'+
  '<path d="M60 4 L60 25 M44 7 Q40 15 40 25" stroke="#b8323a" stroke-width="1.8" fill="none"/><circle cx="60" cy="4.5" r="2.6" fill="#b8323a"/>'+
  '<path d="M55 21 Q80 13 103 22 Q99 29 84 27.5 Q70 26 56 27 Z" fill="#b8323a"/><path d="M55 21 Q80 13 103 22 Q80 18 56 24 Z" fill="#e5484d"/>'+
  '<circle cx="47" cy="15" r="5" fill="#fff"/>'+sterSvg(47,15.2,3.4,'#e5484d')};
K.vk_koptelefoon={soort:'acc',plek:'oren',prijs:400,naam:'Koptelefoon',kop:
  '<path d="M23 42 Q20 4 60 2 Q100 4 97 42" stroke="#2b2f3a" stroke-width="5.2" fill="none" stroke-linecap="round"/><path d="M30 18 Q42 6 60 5" stroke="#4a5163" stroke-width="2" fill="none" stroke-linecap="round"/>'+
  '<rect x="15" y="33" width="15" height="23" rx="6" fill="#2b2f3a"/><rect x="90" y="33" width="15" height="23" rx="6" fill="#2b2f3a"/>'+
  '<rect x="24" y="36" width="7" height="17" rx="3.4" fill="#ff6b8a"/><rect x="89" y="36" width="7" height="17" rx="3.4" fill="#ff6b8a"/>'+
  '<path d="M18 37 L18 51" stroke="#4a5163" stroke-width="2" stroke-linecap="round"/><path d="M102 37 L102 51" stroke="#4a5163" stroke-width="2" stroke-linecap="round"/>'};
K.vk_bloem={soort:'acc',plek:'oren',prijs:200,naam:'Bloem',
  wiebel:[{p:[84,26],svg:'<path d="M84 26 Q90 30 96 28 Q92 24 84 26 Z" fill="#4caf6a"/>'+
    '<circle cx="90" cy="14" r="4.6" fill="#ff7aa8"/><circle cx="96.5" cy="18.6" r="4.6" fill="#ff7aa8"/><circle cx="94" cy="26" r="4.6" fill="#ff6b9d"/><circle cx="86" cy="26" r="4.6" fill="#ff6b9d"/><circle cx="83.5" cy="18.6" r="4.6" fill="#ff7aa8"/>'+
    '<circle cx="90" cy="20.4" r="4" fill="#ffd23f"/><circle cx="88.8" cy="19.2" r="1.3" fill="#fff" opacity=".6"/>'}]};
K.vk_nerdbril={soort:'acc',plek:'ogen',prijs:250,naam:'Ronde bril',kop:
  '<circle cx="47" cy="41" r="11.5" fill="#cfe9ff" fill-opacity=".14" stroke="#3b2a22" stroke-width="2.8"/><circle cx="73" cy="41" r="11.5" fill="#cfe9ff" fill-opacity=".14" stroke="#3b2a22" stroke-width="2.8"/>'+
  '<path d="M58.4 39.5 Q60 37.4 61.6 39.5" stroke="#3b2a22" stroke-width="2.6" fill="none"/><path d="M35.6 39 L27 35.5 M84.4 39 L93 35.5" stroke="#3b2a22" stroke-width="2.6" stroke-linecap="round"/>'+
  '<path d="M40 36 Q43 32.6 47 32.4" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none" opacity=".7"/><path d="M66 36 Q69 32.6 73 32.4" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none" opacity=".7"/>'};
K.vk_hartbril={soort:'acc',plek:'ogen',prijs:350,naam:'Hartjesbril',kop:
  '<path d="M47 51 C36 45 33 37 37 33 C40 30 45 31 47 35 C49 31 54 30 57 33 C61 37 58 45 47 51 Z" fill="#ff4d6d"/><path d="M73 51 C62 45 59 37 63 33 C66 30 71 31 73 35 C75 31 80 30 83 33 C87 37 84 45 73 51 Z" fill="#ff4d6d"/>'+
  '<path d="M57.6 37 Q60 35 62.4 37" stroke="#e0244a" stroke-width="2.6" fill="none"/><path d="M36 36 L27 32 M84 36 L93 32" stroke="#e0244a" stroke-width="2.6" stroke-linecap="round"/>'+
  '<path d="M39.5 36 Q41 34 43.5 34.4" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none" opacity=".75"/><path d="M65.5 36 Q67 34 69.5 34.4" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none" opacity=".75"/>'};
K.vk_strik={soort:'acc',plek:'nek',prijs:250,naam:'Strik',nek:[
  {d:'M 60 75.5 L 47 69 Q 44 75.5 47 82 Z',f:'#e5484d'},{d:'M 60 75.5 L 73 69 Q 76 75.5 73 82 Z',f:'#e5484d'},
  {d:'M 60 75.5 L 47 78.5 Q 46 80.5 47 82 Z',f:'#c93b3f'},{d:'M 60 75.5 L 73 78.5 Q 74 80.5 73 82 Z',f:'#c93b3f'},{c:[60,75.5,3.6],f:'#c93b3f'},{c:[59,74.5,1.2],f:'#ff8a8f'}]};
K.vk_ketting={soort:'acc',plek:'nek',prijs:500,naam:'Medaille',nek:[
  {d:'M42.5 66 Q60 81 77.5 66 L78 68 Q60 83.6 42 68 Z',f:'#e0b33a'},{d:'M57 80 L63 80 L62 84 L58 84 Z',f:'#c9971f'},
  {c:[60,88.5,6.4],f:'#f5c518'},{c:[60,88.5,4.4],f:'#e0a40c'},ster(60,88.5,3.2,'#fff3c4')]};
K.vk_hoodie={soort:'acc',plek:'lijf',prijs:500,naam:'Slagio-hoodie',
  lijf:[{d:LIJF,f:'#3e6ee0'},{d:LIJF_SCH,f:'#2851b8',o:.8},
    {d:'M46 92 Q60 89 74 92 L72 102.5 Q60 105 48 102.5 Z',f:'#3260cc'},
    {c:[60,81,5.4],f:'#fff'},{d:'M62.2 78.2 Q58 76.8 57.6 79.4 Q57.4 81 60 81.3 Q62.6 81.6 62.4 83.4 Q62 85.8 57.8 84.6',f:'none',s:'#3e6ee0',sw:1.9},
    {d:'M54.5 71 L55.6 71 L55 85 L53.6 85 Z',f:'#e9eefb'},{d:'M65.5 71 L64.4 71 L65 85 L66.4 85 Z',f:'#e9eefb'},{c:[54.3,86,1.4],f:'#e9eefb'},{c:[65.7,86,1.4],f:'#e9eefb'}],
  nek:[{d:'M39 65 Q60 57 81 65 Q83.5 72.5 77 75 Q60 69 43 75 Q36.5 72.5 39 65 Z',f:'#2851b8'},{d:'M44 68 Q60 63.5 76 68 Q60 66 44 68 Z',f:'#1f429c'}],
  mouw:'#3e6ee0',kussen:'#fff1dd'};
K.vk_trui={soort:'acc',plek:'lijf',prijs:400,naam:'Gebreide trui',
  lijf:[{d:LIJF,f:'#d93b43'},{d:LIJF_SCH,f:'#b42d35',o:.8},
    {d:'M36.6 82 L42 79 L48 82 L54 79 L60 82 L66 79 L72 82 L78 79 L83.4 82 L84 86 L78 83 L72 86 L66 83 L60 86 L54 83 L48 86 L42 83 L36 86 Z',f:'#fff'},
    {d:'M35.4 94 L42 91 L48 94 L54 91 L60 94 L66 91 L72 94 L78 91 L84.6 94 L84.4 98 L78 95 L72 98 L66 95 L60 98 L54 95 L48 98 L42 95 L35.6 98 Z',f:'#fff'},
    {c:[48,88.6,1.4],f:'#fff'},{c:[60,88.6,1.4],f:'#fff'},{c:[72,88.6,1.4],f:'#fff'}],
  nek:[{d:'M41 66 Q60 77 79 66 L79.6 70 Q60 81 40.4 70 Z',f:'#b42d35'}],
  mouw:'#d93b43'};
K.vk_sneakers={soort:'acc',plek:'voet',prijs:300,naam:'Sneakers',voet:'#f8f9fc',voetKussen:'#e5484d'};
K.vk_laarzen={soort:'acc',plek:'voet',prijs:250,naam:'Regenlaarzen',voet:'#facc15',voetKussen:'#d99b12'};
K.vk_rugzak={soort:'acc',plek:'rug',prijs:400,naam:'Rugzak',
  achter:[{d:'M27 74 Q27 67 34 67 L86 67 Q93 67 93 74 L93 103 Q93 109 87 109 L33 109 Q27 109 27 103 Z',f:'#ffb020'},
    {d:'M27 88 L35 88 L35 104 Q35 106 33 106 L29 106 Q27 106 27 104 Z',f:'#e8960b'},{d:'M93 88 L85 88 L85 104 Q85 106 87 106 L91 106 Q93 106 93 104 Z',f:'#e8960b'}],
  lijf:[{d:'M45.5 67.5 Q40 80 41.6 97 L45 97 Q44 81 49.5 68.5 Z',f:'#d98a08'},{d:'M74.5 67.5 Q80 80 78.4 97 L75 97 Q76 81 70.5 68.5 Z',f:'#d98a08'},
    {d:'M41 90 L46 90 L46 93 L41 93 Z',f:'#9aa6ba'},{d:'M74 90 L79 90 L79 93 L74 93 Z',f:'#9aa6ba'}]};
window.VONK_KLEDING=K;

function outfitAan(){try{return localStorage.getItem('slagio_vonk_outfit')||'';}catch(e){return '';}}
// Kledingkast: één los stuk per plek. Oude enkele skin (slagio_vonk_skin) gaat vanzelf mee.
window.vonkKast=function(){var o={};try{o=JSON.parse(localStorage.getItem('slagio_vonk_kast')||'null');}catch(e){o=null;}
  if(!o||typeof o!=='object'){o={};try{var oud=localStorage.getItem('slagio_vonk_skin');if(oud&&K[oud])o[K[oud].plek]=oud;}catch(e){}}
  for(var k in o)if(!K[o[k]])delete o[k];return o;};
window.vonkKastLijst=function(kast){kast=kast||vonkKast();var v=['rug','lijf','nek','voet','oren','hoofd','ogen'];return v.map(function(p){return kast[p];}).filter(Boolean);};
window.vonkOutfit=outfitAan;
// Voor winkel-previews: tijdelijk een andere outfit/accessoire tonen.
window._VONK_KLEDING_PREVIEW=null; // {outfit, acc}
// Samengevoegde lagen van outfit + accessoire (accessoire wijkt als de outfit die plek al gebruikt).
window.vonkKledingLagen=function(outfit,acc){
  var pv=window._VONK_KLEDING_PREVIEW;
  if(outfit===undefined)outfit=pv?pv.outfit:outfitAan();
  if(acc===undefined)acc=pv?pv.acc:vonkKastLijst();
  var lijst=Array.isArray(acc)?acc:(acc?[acc]:[]);
  var O=K[outfit],L={achter:[],lijf:[],nek:[],kopAchter:'',kopMidden:'',kop:'',wiebel:[],cape:null};
  function voeg(X,nietKop,nietNek){if(!X)return;['achter','lijf'].forEach(function(k){if(X[k])L[k]=L[k].concat(X[k]);});
    if(X.nek&&!nietNek)L.nek=L.nek.concat(X.nek);
    if(!nietKop){['kopAchter','kopMidden','kop'].forEach(function(k){if(X[k])L[k]+=X[k];});if(X.wiebel)L.wiebel=L.wiebel.concat(X.wiebel);if(X.verbergPet)L.verbergPet=1;}
    if(X.cape)L.cape=X.cape;['mouw','hand','kussen','voet','voetKussen','oren'].forEach(function(k){if(X[k]!=null)L[k]=X[k];});}
  voeg(O);
  var bezet=(O&&O.bezet)||[],aan=[];
  lijst.forEach(function(id){var A=K[id];if(!A||A.soort!=='acc'||bezet.indexOf(A.plek)>=0)return;voeg(A);aan.push(id);});
  L.leeg=!O&&!aan.length;L.outfit=O?outfit:'';L.acc=aan;
  return L;
};
// Lijf-stukken als vaste svg (voor mascotSVG).
window.vonkKledingSvg=function(stukken){return (stukken||[]).map(function(s){
  if(s.c)return '<circle cx="'+s.c[0]+'" cy="'+s.c[1]+'" r="'+s.c[2]+'" fill="'+s.f+'"'+(s.o!=null?' opacity="'+s.o+'"':'')+'/>';
  return '<path d="'+s.d+'" fill="'+s.f+'"'+(s.s?' stroke="'+s.s+'" stroke-width="'+(s.sw||2)+'" stroke-linecap="round"':'')+(s.o!=null?' opacity="'+s.o+'"':'')+'/>';}).join('');};
// Cape in rust of in beweging: schouders (40,72)/(80,72), zoom op y≈110.
window.vonkCapePad=function(map,dx,dy,golf){
  map=map||function(x,y){return [x,y];};dx=dx||0;dy=dy||0;golf=golf||0;
  var a=map(41,70),b=map(79,70),zl=map(27+dx,110+dy),zr=map(93+dx,110+dy),cl=map(31+dx*.4,88),cr=map(89+dx*.4,88),m=map(60+dx,113+dy+golf);
  function p(q){return q[0].toFixed(2)+' '+q[1].toFixed(2);}
  return 'M'+p(a)+' Q'+p(cl)+' '+p(zl)+' Q'+((zl[0]+m[0])/2).toFixed(2)+' '+(m[1]+golf).toFixed(2)+' '+p(m)+' Q'+((m[0]+zr[0])/2).toFixed(2)+' '+(m[1]-golf).toFixed(2)+' '+p(zr)+' Q'+p(cr)+' '+p(b)+' Z';
};
window.vonkKledingWiebelSvg=function(w,hoek){return (w||[]).map(function(x){return '<g class="vk-wiebel" transform="rotate('+(hoek||0).toFixed(2)+' '+x.p[0]+' '+x.p[1]+')">'+x.svg+'</g>';}).join('');};
})();
