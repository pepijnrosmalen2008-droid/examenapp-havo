// ═══════ VONK-SCÈNES (vonk-acts.js) ═══════
// Langere, uitgeschreven animaties van 3 tot 6 seconden bovenop de bestaande SVG-rig.
// Elk lichaamsdeel heeft een eigen tijdlijn (sleutels [tijd, waarde, versnelling]);
// het gezicht wisselt via vonkGezicht (vonk.js); rekwisieten in Vonk-stijl (vlak, twee
// tinten, geen omtrek, geen gloed) hangen aan het lijf, de kop of het hele beeld.
// Principes: aanloop, overschieten, nadeinen (oren/staart later dan het lijf), squash &
// stretch bij landen, een eindpose die rustig terugveert. Het veermodel (vonk-phys.js)
// pauzeert zolang een scène loopt.
//
//   vonkAct(doel, naam, {loop, klaar, geluid})  → {stop()}   doel = element met een Vonk-svg
//   VONK_ACTS = { naam: {duur, sleutels, golven, gezicht, props, geluid} }
//
// Draaipunten (viewBox -8 -12 136 136): lijf 60,112 · kop 60,66 · oren 33,24 / 87,24 ·
// staart 45,94 · linkerarm 40,84 (hangt) · rechterarm 80,82 (omhoog) · pet 60,15 · ogen 60,40.

(function(){
'use strict';
var EASE={
  lin:function(t){return t;},
  io:function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;},
  out:function(t){return 1-Math.pow(1-t,3);},
  in:function(t){return t*t*t;},
  sin:function(t){return -(Math.cos(Math.PI*t)-1)/2;},
  back:function(t){var c1=1.9,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2);},
  el:function(t){if(t===0||t===1)return t;return Math.pow(2,-9*t)*Math.sin((t*10-.75)*(2*Math.PI)/3.2)+1;},
  stap:function(t){return t<1?0:1;}
};
// ── Rekwisieten (lokale coördinaten rond 0,0) ──
var PROP={
  stof:'<g><circle r="7" fill="#e7dfd3"/><circle cx="7" cy="-3" r="5" fill="#f3ede4"/><circle cx="-6" cy="-2" r="4" fill="#f3ede4"/></g>',
  papier1:'<rect x="-3" y="-5" width="6" height="10" rx="1.6" fill="#ffb020"/>',
  papier2:'<rect x="-3" y="-5" width="6" height="10" rx="1.6" fill="#4c8dff"/>',
  papier3:'<rect x="-3.5" y="-3.5" width="7" height="7" rx="1.6" fill="#ff6b8a"/>',
  papier4:'<rect x="-3" y="-5" width="6" height="10" rx="1.6" fill="#2dd4bf"/>',
  lamp:'<g><g stroke="#ffb020" stroke-width="2.8" stroke-linecap="round"><path d="M-16 -12 L-22 -16"/><path d="M16 -12 L22 -16"/><path d="M0 -21 L0 -28"/><path d="M-12 2 L-18 4"/><path d="M12 2 L18 4"/></g><circle cy="-5" r="10.5" fill="#ffd45c"/><path d="M-6 -9 a6 6 0 0 1 6 -5" stroke="#fff6cf" stroke-width="3" stroke-linecap="round" fill="none"/><rect x="-5.5" y="5" width="11" height="8" rx="2.4" fill="#a3acbd"/><rect x="-5.5" y="8.2" width="11" height="1.8" fill="#8791a5"/></g>',
  ster:'<path d="M0 -6 L1.8 -1.8 L6 -1.2 L2.8 1.6 L3.6 6 L0 3.8 L-3.6 6 L-2.8 1.6 L-6 -1.2 L-1.8 -1.8 Z" fill="#ffc83d"/>',
  vlam:'<g><path d="M0 0 C-8 -6 -6 -15 0 -24 C6 -15 8 -6 0 0 Z" fill="#ff8a1f"/><path d="M0 0 C-4 -4 -3 -10 0 -15 C3 -10 4 -4 0 0 Z" fill="#ffd45c"/></g>',
  z:'<text x="0" y="0" text-anchor="middle" font-family="Bricolage Grotesque,system-ui,sans-serif" font-weight="900" font-size="15" fill="#8e9bff">z</text>',
  zweet:'<path d="M0 -7 C3.4 -1.6 4.4 1.6 0 4.4 C-4.4 1.6 -3.4 -1.6 0 -7 Z" fill="#7cc7ff"/>',
  hart:'<path d="M0 3 C-6 -1 -7 -6 -3.6 -7.4 C-1.6 -8.2 0 -6.6 0 -5 C0 -6.6 1.6 -8.2 3.6 -7.4 C7 -6 6 -1 0 3 Z" fill="#ff5a7a"/>',
  streep:'<path d="M-6 0 L6 0" stroke="#ffb020" stroke-width="3" stroke-linecap="round"/>',
  boek:'<g><path d="M0 -2 L-17 -6 L-17 10 L0 14 Z" fill="#3f6fd8"/><path d="M0 -2 L17 -6 L17 10 L0 14 Z" fill="#2f5bc0"/><path d="M0 -1 L-14 -4.4 L-14 9 L0 12.4 Z" fill="#fffaf0"/><path d="M0 -1 L14 -4.4 L14 9 L0 12.4 Z" fill="#f4ecdc"/><g stroke="#d8cdb8" stroke-width="1.2"><path d="M-12 -1 L-3 1"/><path d="M-12 2.5 L-3 4.5"/><path d="M-12 6 L-3 8"/><path d="M3 1 L12 -1"/><path d="M3 4.5 L12 2.5"/></g></g>',
  blad:'<path d="M0 -1 L14 -4.4 L14 9 L0 12.4 Z" fill="#fffdf7"/>'
};


// ── Armhoudingen: plek van de poot (linkerarm; rechts gespiegeld om x=60) ──
var POSE_DOEL={
  neer:[37,103], open:[22,96], uit:[14,84], hoog:[26,46], omhoog:[17,52], zwaai:[22,57],
  vuist:[28,49], kin:[52,71], mond:[53,66], wang:[33,64], borst:[55,88],
  buik:[51,98], boek:[42,98], zij:[30,93], duim:[30,68], achter:[30,104], tuck:[46,80]
};
function armSporen(act){var k=act.sleutels;['L','R'].forEach(function(z){var p=k['arm'+z+'.p'];if(!p)return;
  var x=[],y=[];p.forEach(function(e){var P=POSE_DOEL[e[1]]||POSE_DOEL.neer;x.push([e[0],z==='R'?120-P[0]:P[0],e[2]]);y.push([e[0],P[1],e[2]]);});
  k['h'+z+'.x']=x;k['h'+z+'.y']=y;delete k['arm'+z+'.p'];});}
window.VONK_POSE=POSE_DOEL;

// ── De scènes ──
var A={};
// Hoera: aanloop, salto, landen met stof, armen omhoog, papiertjes.
A.hoera={duur:3.4,sleutels:{
  'fig.y':[[0,0],[.26,7,'io'],[.44,-40,'out'],[.74,-46,'sin'],[1.04,0,'in'],[1.3,-11,'out'],[1.5,0,'in'],[1.62,-3,'out'],[1.74,0,'in']],
  'fig.sy':[[0,1],[.26,.84],[.42,1.16,'out'],[.7,1],[1.02,1],[1.08,.78,'out'],[1.24,1.08,'out'],[1.48,.94],[1.6,1.02],[1.74,1]],
  'fig.sx':[[0,1],[.26,1.14],[.42,.88,'out'],[.7,1],[1.02,1],[1.08,1.22,'out'],[1.24,.95,'out'],[1.48,1.05],[1.6,.99],[1.74,1]],
  'fig.r':[[0,0],[.44,0],[1.0,-360,'io'],[1.001,0]],
  'armL.p':[[0,'neer'],[.26,'open'],[.46,'hoog','out'],[1.0,'hoog'],[1.1,'uit','out'],[1.5,'hoog','back'],[2.7,'hoog'],[3.2,'neer','io']],
  'armR.p':[[0,'neer'],[.26,'open'],[.46,'hoog','out'],[1.0,'hoog'],[1.12,'uit','out'],[1.52,'hoog','back'],[2.7,'hoog'],[3.2,'neer','io']],
  'earL.r':[[0,0],[.26,-12],[.44,28,'out'],[.8,-16],[1.06,32,'out'],[1.3,-12],[1.55,7],[1.9,0]],
  'earR.r':[[0,0],[.26,12],[.44,-28,'out'],[.8,16],[1.06,-32,'out'],[1.3,12],[1.55,-7],[1.9,0]],
  'head.r':[[0,0],[1.5,0],[1.9,-7,'io'],[2.4,6,'io'],[2.9,0,'io']],
  'shadow.sx':[[0,1],[.26,1.1],[.6,.55],[.9,.55],[1.04,1.15],[1.3,.85],[1.5,1.08],[1.7,1]],
  'cap.r':[[0,0],[.44,-10],[1.0,8],[1.15,-14,'out'],[1.6,4],[2.0,0]]},
 golven:{'tail.r':[[1.4,3.4,15,10]],'fig.y':[[1.8,2.8,1.6,7]],'faL.r':[[1.6,2.7,14,13]],'faR.r':[[1.6,2.7,14,13]]},
 gezicht:[[0,'kijk'],[.24,'vastberaden'],[.44,'feest'],[2.5,'knipoog'],[3.1,'blij']],
 props:[
  {p:'stof',in:'root',s:[[0,0],[1.04,0],[1.08,.6,'out'],[1.6,1.5,'out']],o:[[1.04,0],[1.08,1],[1.6,0]],x:[[1.04,40],[1.6,22,'out']],y:[[0,112]]},
  {p:'stof',in:'root',s:[[0,0],[1.04,0],[1.08,.6,'out'],[1.6,1.5,'out']],o:[[1.04,0],[1.08,1],[1.6,0]],x:[[1.04,80],[1.6,98,'out']],y:[[0,112]]},
  {p:'papier1',in:'root',x:[[1.2,30],[3.3,18,'sin']],y:[[1.2,-20],[3.3,120,'lin']],r:[[1.2,0],[3.3,540,'lin']],o:[[1.2,0],[1.3,1],[3.0,1],[3.3,0]]},
  {p:'papier2',in:'root',x:[[1.3,92],[3.3,104,'sin']],y:[[1.3,-26],[3.3,118,'lin']],r:[[1.3,30],[3.3,-480,'lin']],o:[[1.3,0],[1.4,1],[3.0,1],[3.3,0]]},
  {p:'papier3',in:'root',x:[[1.4,58],[3.4,46,'sin']],y:[[1.4,-32],[3.4,116,'lin']],r:[[1.4,0],[3.4,420,'lin']],o:[[1.4,0],[1.5,1],[3.1,1],[3.4,0]]},
  {p:'papier4',in:'root',x:[[1.25,8],[3.2,0,'sin']],y:[[1.25,-10],[3.2,116,'lin']],r:[[1.25,10],[3.2,-360,'lin']],o:[[1.25,0],[1.35,1],[2.9,1],[3.2,0]]},
  {p:'papier1',in:'root',x:[[1.35,112],[3.4,118,'sin']],y:[[1.35,-14],[3.4,118,'lin']],r:[[1.35,0],[3.4,600,'lin']],o:[[1.35,0],[1.45,1],[3.1,1],[3.4,0]]}],
 geluid:[[.44,'combo'],[1.05,'correct']]};
// Oeps: schrik, achter de oren krabben, zucht, van je af schudden, vastberaden.
A.oeps={duur:4.4,sleutels:{
  'fig.x':[[0,0],[.12,-5,'out'],[.5,-2],[2.45,0],[2.52,3],[2.6,-3],[2.68,3],[2.76,-3],[2.84,2],[2.92,-1],[3.0,0]],
  'fig.y':[[0,0],[.12,3,'out'],[.5,0],[1.7,0],[2.1,5,'io'],[2.4,2],[2.5,0],[3.2,0],[3.35,-10,'out'],[3.55,0,'in'],[3.62,-2],[3.7,0]],
  'fig.sy':[[0,1],[.12,.94],[.4,1.02],[.6,1],[1.7,1],[2.1,.93,'io'],[2.45,.97],[2.55,1],[3.2,1],[3.3,.9],[3.42,1.07],[3.6,.96],[3.72,1]],
  'fig.sx':[[0,1],[.12,1.05],[.4,.99],[.6,1],[1.7,1],[2.1,1.05,'io'],[2.45,1.02],[2.55,1],[3.2,1],[3.3,1.08],[3.42,.95],[3.6,1.03],[3.72,1]],
  'head.r':[[0,0],[.12,-9,'out'],[.6,-3],[1.6,-6],[2.1,8,'io'],[2.45,4],[2.55,-6],[2.65,6],[2.75,-5],[2.85,3],[3.0,0],[3.6,0],[3.8,-5,'io'],[4.2,0,'io']],
  'head.y':[[0,0],[1.7,0],[2.1,3,'io'],[2.5,0]],
  'earL.r':[[0,0],[.12,24,'out'],[1.7,18],[2.1,26],[2.55,0],[2.65,-20],[2.75,16],[2.85,-8],[3.0,0],[3.3,-10],[3.6,0]],
  'earR.r':[[0,0],[.12,-24,'out'],[1.7,-18],[2.1,-26],[2.55,0],[2.65,20],[2.75,-16],[2.85,8],[3.0,0],[3.3,10],[3.6,0]],
  'armR.p':[[0,'neer'],[.12,'open','out'],[.5,'wang','io'],[1.6,'wang'],[1.95,'neer','io'],[3.2,'neer'],[3.36,'vuist','back'],[3.9,'vuist'],[4.3,'neer','io']],
  'armL.p':[[0,'neer'],[.12,'open','out'],[.6,'neer','io'],[3.2,'neer'],[3.4,'zij','back'],[3.9,'zij'],[4.3,'neer','io']],
  'pupils.x':[[0,0],[.12,0],[.5,-2],[1.0,1.5],[1.6,0]],
  'tail.r':[[0,0],[.12,18,'out'],[.6,6],[1.7,6],[2.1,22,'io'],[2.5,10],[3.0,0]]},
 golven:{'faR.r':[[.6,1.6,10,14]],'tail.r':[[3.3,4.4,10,9]]},
 gezicht:[[0,'schrik'],[.45,'oeps'],[1.7,'laag'],[2.5,'duizelig'],[3.0,'vastberaden'],[4.0,'goed']],
 props:[{p:'zweet',in:'head',x:[[0,86]],y:[[.5,20],[1.6,34,'in']],s:[[.45,0],[.6,1,'back'],[1.5,1],[1.65,0]],o:[[.45,0],[.55,1],[1.5,1],[1.65,0]]}],
 geluid:[[0,'wrong']]};
// Denken: blik omhoog, op de kin tikken, ogen dwalen, lampje, aha.
A.denken={duur:4.8,sleutels:{
  'head.r':[[0,0],[.4,9,'io'],[1.6,6],[2.2,11,'io'],[2.9,9],[3.1,-4,'out'],[3.6,3,'io'],[4.2,0,'io']],
  'armL.p':[[0,'neer'],[.45,'kin','io'],[3.05,'kin'],[3.3,'neer','out']],
  'armR.p':[[0,'neer'],[.4,'borst','io'],[3.0,'borst'],[3.25,'zwaai','back'],[4.0,'zwaai'],[4.5,'neer','io']],
  'pupils.x':[[0,0],[.4,1],[.9,-2.4,'io'],[1.5,2.4,'io'],[2.1,-1,'io'],[2.7,1.4,'io'],[3.0,0]],
  'pupils.y':[[0,0],[.4,-2.2,'io'],[3.0,-2.2],[3.1,-.5],[3.6,0]],
  'earL.r':[[0,0],[.4,-6],[3.0,-6],[3.1,-22,'out'],[3.4,8],[3.7,-3],[4.0,0]],
  'earR.r':[[0,0],[.4,10],[3.0,10],[3.1,22,'out'],[3.4,-8],[3.7,3],[4.0,0]],
  'fig.y':[[0,0],[3.0,0],[3.12,4],[3.3,-14,'out'],[3.55,0,'in'],[3.65,-2],[3.75,0]],
  'fig.sy':[[0,1],[3.0,1],[3.12,.9],[3.3,1.08,'out'],[3.55,.95],[3.7,1]],
  'fig.sx':[[0,1],[3.0,1],[3.12,1.08],[3.3,.95,'out'],[3.55,1.04],[3.7,1]],
  'tail.r':[[0,0],[.5,-12,'io'],[3.0,-12],[3.2,14,'out'],[3.6,0]]},
 golven:{'tail.r':[[.5,3,3,1.6],[3.3,4.8,12,9]],'fig.y':[[.4,3,.8,2.2]],'faL.r':[[1.0,1.5,7,25],[2.2,2.7,7,25]]},
 gezicht:[[0,'kijk'],[.4,'denk'],[3.05,'wow'],[3.6,'blij']],
 props:[{p:'lamp',in:'head',x:[[0,98]],y:[[2.95,18],[3.2,12,'back']],s:[[0,0],[2.95,0],[3.15,1.0,'out'],[3.35,.78],[3.5,.86],[3.6,.82]],o:[[2.95,0],[3.0,1],[4.3,1],[4.7,0]],r:[[2.95,-15],[3.3,8],[3.6,-3],[3.9,0]]}],
 geluid:[[3.05,'correct']]};
// Lezen: boek erbij, regels lezen, bladzijde omslaan, knikken.
A.lezen={duur:6,sleutels:{
  'head.r':[[0,0],[.4,4,'io'],[1.6,4],[1.75,1],[1.9,4],[3.0,4],[3.15,1],[3.3,4],[4.6,4],[4.8,-6,'out'],[5.2,2],[5.6,0]],
  'head.y':[[0,0],[.4,2,'io'],[4.6,2],[4.8,-1],[5.4,0]],
  'armL.p':[[0,'neer'],[.4,'boek','io'],[5.2,'boek'],[5.7,'neer','io']],
  'armR.p':[[0,'neer'],[.4,'boek','io'],[2.2,'boek'],[2.38,'borst','out'],[2.65,'boek','io'],[5.2,'boek'],[5.7,'neer','io']],
  'pupils.y':[[0,0],[.4,2.6,'io'],[4.6,2.6],[4.75,-1],[5.4,0]],
  'pupils.x':[[0,0],[.4,-2.2],[1.4,2.2,'lin'],[1.5,-2.2,'io'],[2.0,0,'lin'],[2.7,2.2,'lin'],[2.8,-2.2,'io'],[3.8,2.2,'lin'],[3.9,-2.2,'io'],[4.5,.8,'lin'],[4.7,0]],
  'earL.r':[[0,0],[4.6,0],[4.75,-18,'out'],[5.0,6],[5.3,0]],
  'earR.r':[[0,0],[4.6,0],[4.75,18,'out'],[5.0,-6],[5.3,0]],
  'eyes.sy':[[0,1],[1.5,1],[1.55,.12],[1.62,1],[3.6,1],[3.65,.12],[3.72,1]]},
 golven:{'tail.r':[[0,6,5,2.2]],'fig.y':[[0,6,.7,1.8]]},
 gezicht:[[0,'goed'],[4.7,'wow'],[5.2,'blij']],
 props:[
  {p:'boek',in:'fig',x:[[0,60]],y:[[0,104],[.4,92,'out'],[5.2,92],[5.6,104,'in']],s:[[0,0],[.4,1.3,'back'],[5.2,1.3],[5.55,0]],o:[[0,0],[.15,1],[5.4,1],[5.6,0]]},
  {p:'blad',in:'fig',x:[[0,60]],y:[[0,92]],s:[[0,1.3]],sx:[[2.3,1],[2.65,-1,'io'],[2.66,0]],o:[[2.29,0],[2.3,1],[2.64,1],[2.66,0]]}]};
// Gapen en rekken: grote gaap, armen omhoog, lang worden, uitschudden.
A.gapen={duur:4.4,sleutels:{
  'fig.sy':[[0,1],[.6,1.03,'io'],[1.2,1.12,'io'],[2.0,1.12],[2.3,.94,'io'],[2.6,1.02],[2.9,1]],
  'fig.sx':[[0,1],[.6,.98,'io'],[1.2,.93,'io'],[2.0,.93],[2.3,1.05,'io'],[2.6,.99],[2.9,1]],
  'fig.y':[[0,0],[1.2,-3,'io'],[2.0,-3],[2.3,0]],
  'head.r':[[0,0],[.6,-10,'io'],[1.6,-12],[2.2,3,'io'],[2.6,0]],
  'armL.p':[[0,'neer'],[.7,'omhoog','io'],[1.9,'hoog'],[2.3,'open','io'],[2.6,'neer']],
  'armR.p':[[0,'neer'],[.7,'omhoog','io'],[1.9,'hoog'],[2.3,'open','io'],[2.6,'neer']],
  'earL.r':[[0,0],[1.0,-8],[1.9,-10],[2.25,16,'out'],[2.5,-14],[2.75,8],[3.0,0]],
  'earR.r':[[0,0],[1.0,8],[1.9,10],[2.25,-16,'out'],[2.5,14],[2.75,-8],[3.0,0]],
  'fig.x':[[0,0],[2.6,0],[2.66,2],[2.72,-2],[2.78,2],[2.84,-1.5],[2.9,1],[2.96,0]],
  'eyes.sy':[[0,1],[.5,.4,'io'],[1.9,.4],[2.4,1,'io'],[3.3,1],[3.42,.1],[3.6,1],[3.9,1],[4.0,.1],[4.12,1]],
  'tail.r':[[0,0],[1.2,-20,'io'],[2.0,-20],[2.4,12,'out'],[2.8,0]]},
 golven:{'tail.r':[[2.8,4.4,8,7]]},
 gezicht:[[0,'goed'],[.4,'wow'],[2.1,'slaap'],[2.9,'goed'],[3.9,'blij']]};
// Staart achterna: nieuwsgierig kijken, rondjes draaien, duizelig, giechelen.
A.staart={duur:5,sleutels:{
  'head.r':[[0,0],[.4,-14,'io'],[1.0,-14],[1.1,-18],[1.2,-14]],
  'pupils.x':[[0,0],[.4,-2.6,'io'],[1.3,-2.6],[1.4,0]],
  'pupils.y':[[0,0],[.4,1.6,'io'],[1.3,1.6],[1.4,0]],
  'tail.r':[[0,0],[.6,0],[.7,18,'out'],[.85,-8],[1.0,14],[1.15,0]],
  'fig.sx':[[0,1],[1.35,1],[1.55,-1,'io'],[1.75,1,'io'],[1.95,-1,'io'],[2.15,1,'io'],[2.35,-1,'io'],[2.55,1,'io'],[2.8,1]],
  'fig.x':[[0,0],[1.35,0],[1.55,-6,'io'],[1.75,0,'io'],[1.95,6,'io'],[2.15,0,'io'],[2.35,-6,'io'],[2.55,0,'io']],
  'fig.y':[[0,0],[1.35,0],[1.45,-6,'out'],[1.55,0,'in'],[1.65,-6,'out'],[1.75,0,'in'],[1.85,-6,'out'],[1.95,0,'in'],[2.05,-6,'out'],[2.15,0,'in'],[2.25,-6,'out'],[2.35,0,'in'],[2.45,-6,'out'],[2.55,0,'in']],
  'fig.r':[[0,0],[2.6,0],[2.8,-9,'out'],[3.05,8,'io'],[3.3,-6,'io'],[3.55,4,'io'],[3.8,-2,'io'],[4.0,0,'io']],
  'earL.r':[[0,0],[1.4,0],[1.5,20],[1.7,-20],[1.9,20],[2.1,-20],[2.3,20],[2.5,-20],[2.7,10],[3.0,0]],
  'earR.r':[[0,0],[1.4,0],[1.5,-20],[1.7,20],[1.9,-20],[2.1,20],[2.3,-20],[2.5,20],[2.7,-10],[3.0,0]],
  'armR.p':[[0,'neer'],[1.35,'neer'],[1.5,'open'],[2.55,'open'],[2.8,'uit','out'],[3.6,'uit'],[4.4,'neer','io']],
  'armL.p':[[0,'neer'],[1.35,'neer'],[1.5,'open'],[2.55,'open'],[2.8,'uit','out'],[3.6,'uit'],[4.0,'mond','back'],[4.4,'mond'],[4.8,'neer','io']]},
 golven:{'tail.r':[[1.35,2.6,25,12]]},
 gezicht:[[0,'kijk'],[1.35,'giechel'],[2.6,'duizelig'],[3.8,'giechel'],[4.6,'blij']],
 props:[0,1,2].map(function(i){return {p:'ster',in:'head',x:[[2.6,60+Math.cos(i*2.1)*20],[3.0,60+Math.cos(i*2.1+2)*20],[3.4,60+Math.cos(i*2.1+4)*20],[3.8,60+Math.cos(i*2.1+6)*20]],
   y:[[2.6,6+Math.sin(i*2.1)*5],[3.0,6+Math.sin(i*2.1+2)*5],[3.4,6+Math.sin(i*2.1+4)*5],[3.8,6+Math.sin(i*2.1+6)*5]],s:[[2.6,0],[2.75,1.1,'back'],[3.7,1],[3.9,0]],r:[[2.6,0],[3.9,360,'lin']]};})};
// Hallo: laag weggedoken, omhoog veren, groot zwaaien, oor-knip, knipoog.
A.hallo={duur:3.4,sleutels:{
  'fig.y':[[0,30],[.25,34],[.5,-14,'out'],[.72,0,'in'],[.82,-4,'out'],[.92,0,'in']],
  'fig.sy':[[0,.8],[.25,.74],[.45,1.16,'out'],[.72,.9],[.84,1.04],[.95,1]],
  'fig.sx':[[0,1.18],[.25,1.24],[.45,.88,'out'],[.72,1.1],[.84,.97],[.95,1]],
  'shadow.sx':[[0,1.2],[.45,.7],[.72,1.1],[.95,1]],
  'armR.p':[[0,'neer'],[.45,'zwaai','back'],[2.6,'zwaai'],[3.1,'neer','io']],
  'earL.r':[[0,18],[.45,-24,'out'],[.75,10],[1.0,0],[1.6,0],[1.7,-22],[1.85,4],[2.0,0]],
  'earR.r':[[0,-18],[.45,24,'out'],[.75,-10],[1.0,0]],
  'head.r':[[0,4],[.5,-6,'out'],[.9,3],[1.2,0],[2.2,0],[2.5,-8,'io'],[3.0,0,'io']]},
 golven:{'faR.r':[[.6,2.6,30,15]],'armR.r':[[.6,2.6,5,15]],'tail.r':[[.6,3.4,14,8]]},
 gezicht:[[0,'kijk'],[.45,'blij'],[2.4,'knipoog'],[3.1,'blij']]};
// Vuur: combo. Vuisten om de beurt omhoog, kleine sprongetjes op de maat, vlammetjes.
A.vuur={duur:4,sleutels:(function(){var k={'fig.y':[[0,0]],'fig.sy':[[0,1]],'fig.sx':[[0,1]],'armL.p':[[0,'neer']],'armR.p':[[0,'neer']],'head.r':[[0,0]]};
  for(var i=0;i<8;i++){var t=.3+i*.4;
    k['fig.y'].push([t,3],[t+.1,-13,'out'],[t+.3,0,'in']);
    k['fig.sy'].push([t,.9],[t+.1,1.08,'out'],[t+.3,.96],[t+.36,1]);
    k['fig.sx'].push([t,1.08],[t+.1,.94,'out'],[t+.3,1.04],[t+.36,1]);
    k['armL.p'].push([t+.08,i%2?'borst':'vuist','out']);k['armR.p'].push([t+.08,i%2?'vuist':'borst','out']);
    k['head.r'].push([t+.1,i%2?-6:6,'out']);}
  k['armL.p'].push([3.9,'neer','io']);k['armR.p'].push([3.9,'neer','io']);k['head.r'].push([3.9,0]);return k;})(),
 golven:{'tail.r':[[0,4,18,13]],'earL.r':[[.3,3.5,10,15]],'earR.r':[[.3,3.5,10,15]]},
 gezicht:[[0,'vastberaden'],[1.1,'feest'],[3.5,'trots']],
 props:[-1,1].map(function(z){return {p:'vlam',in:'root',x:[[0,60+z*30]],y:[[0,114]],s:[[0,0],[.3,1,'back'],[3.6,1],[3.9,0]],sy:[[0,1],[.4,1.3],[.6,.9],[.8,1.25],[1.0,.92],[1.2,1.3],[1.4,.9],[1.6,1.25],[1.8,.95],[2.0,1.3],[2.2,.9],[2.4,1.25],[2.6,.92],[2.8,1.3],[3.0,.9],[3.2,1.2],[3.4,1]]};}),
 geluid:[[.3,'combo']]};
// Trots: borst vooruit, pet scheef, zonnebril, handen in de zij, duim omhoog.
A.trots={duur:3.8,sleutels:{
  'fig.sy':[[0,1],[.4,.94],[.75,1.07,'back'],[3.2,1.07],[3.6,1,'io']],
  'fig.sx':[[0,1],[.4,1.05],[.75,1.03,'back'],[3.2,1.03],[3.6,1,'io']],
  'fig.r':[[0,0],[.75,-4,'io'],[3.2,-4],[3.6,0,'io']],
  'cap.r':[[0,0],[.6,0],[.9,-16,'back'],[3.2,-16],[3.6,0,'io']],
  'head.r':[[0,0],[.75,-5,'io'],[1.6,-5],[1.8,4,'out'],[2.0,-3],[2.2,2],[2.4,-5],[3.6,0,'io']],
  'armL.p':[[0,'neer'],[.6,'zij','io'],[3.2,'zij'],[3.6,'neer','io']],
  'armR.p':[[0,'neer'],[.6,'zij','io'],[1.8,'zij'],[2.05,'duim','back'],[2.8,'duim'],[3.4,'neer','io']],
  'earL.r':[[0,0],[.75,-12,'out'],[1.1,4],[1.4,-6],[3.2,-6],[3.6,0]],
  'earR.r':[[0,0],[.75,12,'out'],[1.1,-4],[1.4,6],[3.2,6],[3.6,0]],
  'tail.r':[[0,0],[.75,-24,'io'],[3.2,-24],[3.6,0]]},
 golven:{'tail.r':[[.8,3.2,12,6]]},
 gezicht:[[0,'goed'],[.75,'cool'],[2.0,'cool'],[3.3,'trots']],
 props:[{p:'ster',in:'head',x:[[0,98]],y:[[0,34]],s:[[2.05,0],[2.2,1.3,'back'],[2.5,1],[2.7,0]],r:[[2.05,0],[2.7,90]]}]};
// Slapen: ademen, wegdommelen, schrikken, weer slapen, zzz.
A.slapen={duur:6.4,sleutels:{
  'head.r':[[0,0],[.6,7,'io'],[2.4,10,'io'],[2.6,12],[2.75,-4,'out'],[3.3,-2],[3.9,6,'io'],[6.0,8,'io']],
  'head.y':[[0,0],[.6,3,'io'],[2.6,4],[2.75,0,'out'],[3.9,3,'io']],
  'earL.r':[[0,0],[.6,14,'io'],[2.6,16],[2.75,-16,'out'],[3.0,6],[3.3,-4],[3.9,14,'io']],
  'earR.r':[[0,0],[.6,-14,'io'],[2.6,-16],[2.75,16,'out'],[3.0,-6],[3.3,4],[3.9,-14,'io']],
  'armR.p':[[0,'neer'],[.6,'buik','io'],[6.2,'buik']],
  'armL.p':[[0,'neer'],[.6,'buik','io'],[6.2,'buik']],
  'tail.r':[[0,0],[.6,-22,'io'],[2.6,-22],[2.75,10,'out'],[3.2,-18,'io']],
  'pupils.x':[[0,0],[2.75,0],[2.9,-2.4,'out'],[3.2,2.4,'io'],[3.45,0]]},
 golven:{'fig.sy':[[0,6.4,.025,2.1]],'fig.sx':[[0,6.4,-.015,2.1]]},
 gezicht:[[0,'goed'],[.5,'slaap'],[2.72,'schrik'],[3.0,'kijk'],[3.6,'slaap']],
 props:[0,1,2].map(function(i){var t=.9+i*.6;return {p:'z',in:'root',x:[[t,86],[t+1.5,100+i*4,'sin']],y:[[t,10],[t+1.5,-12-i*3,'lin']],s:[[t,.4],[t+1.5,1.2+i*.2,'out']],o:[[t,0],[t+.2,1],[t+1.2,1],[t+1.5,0]],r:[[t,-10],[t+1.5,12,'sin']]};})
  .concat([0,1,2].map(function(i){var t=4.0+i*.6;return {p:'z',in:'root',x:[[t,86],[t+1.5,100+i*4,'sin']],y:[[t,10],[t+1.5,-12-i*3,'lin']],s:[[t,.4],[t+1.5,1.2+i*.2,'out']],o:[[t,0],[t+.2,1],[t+1.1,1],[t+1.4,0]],r:[[t,-10],[t+1.5,12,'sin']]};}))};
// Liefde: verlegen, hartjes, knuffel met zichzelf.
A.liefde={duur:3.6,sleutels:{
  'armL.p':[[0,'neer'],[.4,'borst','io'],[2.6,'borst'],[3.1,'neer','io']],
  'armR.p':[[0,'neer'],[.4,'borst','io'],[2.6,'borst'],[3.1,'neer','io']],
  'fig.r':[[0,0],[.5,-5,'io'],[1.1,5,'io'],[1.7,-5,'io'],[2.3,5,'io'],[2.8,0,'io']],
  'head.r':[[0,0],[.5,-9,'io'],[1.1,9,'io'],[1.7,-9,'io'],[2.3,9,'io'],[2.8,0,'io']],
  'earL.r':[[0,0],[.4,14],[2.6,14],[3.0,0]],'earR.r':[[0,0],[.4,-14],[2.6,-14],[3.0,0]]},
 golven:{'tail.r':[[.3,3.3,10,5]]},
 gezicht:[[0,'verlegen'],[.6,'liefde'],[3.0,'blij']],
 props:[0,1,2,3].map(function(i){var t=.5+i*.45;return {p:'hart',in:'root',x:[[t,50+i*7],[t+1.4,40+i*12,'sin']],y:[[t,40],[t+1.4,-18,'out']],s:[[t,0],[t+.2,1.2,'back'],[t+1.4,.8]],o:[[t,0],[t+.1,1],[t+1.1,1],[t+1.4,0]]};})};

// ── Extra laag: gewicht, voetjes, mond (bovenop de bestaande sleutels) ──
function plus(n,k,g){var a=A[n];for(var x in k)a.sleutels[x]=k[x];a.golven=a.golven||{};for(var y in (g||{}))a.golven[y]=(a.golven[y]||[]).concat(g[y]);}
plus('hoera',{'fig.hel':[[0,0],[.26,-7,'io'],[.44,4,'out'],[1.0,0],[1.08,6,'out'],[1.3,-3],[1.6,0]],
  'voet.l':[[0,0],[1.9,0],[2.0,5,'out'],[2.12,0,'in'],[2.5,0],[2.6,5,'out'],[2.72,0,'in']],'voet.r':[[0,0],[2.2,0],[2.3,5,'out'],[2.42,0,'in'],[2.8,0],[2.9,5,'out'],[3.02,0,'in']],
  'head.x':[[0,0],[1.9,0],[2.0,-2],[2.3,2],[2.6,-2],[2.9,2],[3.2,0]]});
plus('oeps',{'fig.hel':[[0,0],[.12,-9,'out'],[.6,-3],[1.7,0],[2.1,4,'io'],[2.5,0],[3.25,0],[3.4,3,'out'],[3.8,0]],
  'voet.r':[[0,0],[.1,4,'out'],[.3,0,'in'],[3.2,0],[3.32,3],[3.45,0]],'gz.mo':[[0,.78],[.45,.5],[1.7,.06],[2.5,.08],[3.0,.03]]},
  {'gz.mx':[[.6,1.6,.5,9]]});
plus('denken',{'fig.hel':[[0,0],[.5,3,'io'],[3.0,3],[3.15,-4,'out'],[3.5,1],[3.9,0]],
  'voet.r':[[0,0],[.9,0],[1.0,3.5,'out'],[1.12,0,'in'],[1.3,3.5,'out'],[1.42,0,'in'],[1.6,3.5,'out'],[1.72,0,'in'],[1.9,3.5,'out'],[2.02,0,'in'],[2.2,3.5,'out'],[2.32,0,'in']]},
  {'gz.mx':[[.6,2.9,.5,3.2]]});
plus('lezen',{'fig.hel':[[0,0],[.4,2.5,'io'],[4.6,2.5],[4.8,-3,'out'],[5.3,0]],'voet.l':[[0,0],[1.0,0],[1.3,2.5,'io'],[1.6,0,'io'],[3.4,0],[3.7,2.5,'io'],[4.0,0,'io']]},
  {'head.r':[[.6,4.5,1.2,11]]});
plus('gapen',{'fig.hel':[[0,0],[.6,-3,'io'],[1.9,-5],[2.3,2,'io'],[2.7,0]],'voet.l':[[0,0],[.8,0],[1.2,2,'io'],[2.0,2],[2.3,0,'io']],'voet.r':[[0,0],[.8,0],[1.2,2,'io'],[2.0,2],[2.3,0,'io']]});
plus('hallo',{'fig.hel':[[0,0],[.45,-3,'out'],[.9,4,'io'],[2.6,4],[3.1,0,'io']],'voet.l':[[0,0],[1.0,0],[1.2,4,'out'],[1.5,0,'in']]});
plus('vuur',{'fig.hel':[[0,0],[.3,0]].concat([0,1,2,3,4,5,6,7].map(function(i){return [.4+i*.4,i%2?4:-4,'io'];})).concat([[3.9,0]])});
plus('trots',{'fig.hel':[[0,0],[.75,-5,'io'],[3.2,-5],[3.6,0,'io']],'voet.r':[[0,0],[1.0,0],[1.1,3],[1.25,0],[1.4,3],[1.55,0],[2.4,0],[2.5,3],[2.65,0],[2.8,3],[2.95,0]]});
plus('slapen',{},{'fig.hel':[[.6,6.2,2.2,1.3]],'gz.mo':[[.6,2.6,.05,2.1],[3.6,6.2,.05,2.1]]});
plus('liefde',{'voet.r':[[0,0],[.5,0],[.8,5,'io'],[2.6,5],[2.9,0,'io']]},{'fig.hel':[[.4,2.8,4,5.2]]});
Object.keys(A).forEach(function(n){armSporen(A[n]);});
window.VONK_ACTS=A;

// ── Motor ──
function waarde(keys,t){
  if(!keys||!keys.length)return null;
  if(t<=keys[0][0])return keys[0][1];
  for(var i=1;i<keys.length;i++){var b=keys[i];if(t<=b[0]){var a=keys[i-1],span=b[0]-a[0];if(span<=0)return b[1];
    var p=(t-a[0])/span;return a[1]+(b[1]-a[1])*(EASE[b[2]||'io']||EASE.io)(p);}}
  return keys[keys.length-1][1];
}
function golf(list,t){var s=0;(list||[]).forEach(function(g){if(t<g[0]||t>g[1])return;var d=g[1]-g[0],u=t-g[0];
  var env=Math.min(1,u/.25,(d-u)/.25);s+=Math.sin(u*g[3])*g[2]*Math.max(0,env);});return s;}
function spoor(act,naam,t,std){var k=act.sleutels[naam];var v=k?waarde(k,t):std;var g=act.golven&&act.golven[naam];if(g)v+=golf(g,t);return v;}
var NS='http://www.w3.org/2000/svg';
function svgVan(doel){if(!doel)return null;if(doel.tagName&&doel.tagName.toLowerCase()==='svg')return doel;return doel.querySelector&&doel.querySelector('svg.m-svg');}
// armen per stemming van de stilstaande Vonk (zodat begin en eind naadloos aansluiten)
function armenVan(mood){var a=(typeof VONK_M!=='undefined'&&VONK_M[mood]&&VONK_M[mood].arms)||'down';
  var L=[37,103],R=[83,103];if(a==='wave')R=[97,60];else if(a==='cheer'){L=[32,50];R=[88,50];}else if(a==='hips'){L=[34,92];R=[86,92];}else if(a==='chin')R=[61,66];
  return {L:L,R:R};}
var MOOD_GZ={goed:'goed',knipoog:'knipoog',feest:'feest',giechel:'giechel',trots:'trots',laag:'laag',kijk:'kijk',denk:'denk',oeps:'oeps',liefde:'liefde',slaap:'slaap',lees:'lees',wow:'wow',cool:'cool',verlegen:'verlegen',kus:'kus',duizelig:'duizelig',vastberaden:'vastberaden',verdrietig:'verdrietig',schrik:'schrik'};
function gz(m){return VONK_GEZICHT[MOOD_GZ[m]||m]?(MOOD_GZ[m]||m):'blij';}

// Eén scène op een pop. Geeft {stap(dt) → klaar?}
function Speler(pop,act,basis,opts){
  this.pop=pop;this.act=act;this.t=0;this.opts=opts||{};this.basis=basis;this.uit=0;
  var arm=armenVan(basis);this.arm0=arm;
  pop.v.hL[0].x=arm.L[0];pop.v.hL[1].x=arm.L[1];pop.v.hR[0].x=arm.R[0];pop.v.hR[1].x=arm.R[1];
  this.gz=gezichtVan(gz(basis));this.van=null;this.naar=null;this.gt=0;this.gd=.16;this.fi=0;this.gi=0;
  var P=pop.e;this.props=(act.props||[]).map(function(pr){var host=pr.in==='head'?P.kopProps:pr.in==='fig'?P.figProps:P.rootProps;
    var g=document.createElementNS(NS,'g');g.innerHTML=PROP[pr.p]||'';g.style.opacity='0';host.appendChild(g);return {def:pr,el:g};});
}
function gezichtVan(n){var o={},g=VONK_GEZICHT[n]||{},z=window.VONK_GZ0;for(var k in z)o[k]=(k in g)?g[k]:z[k];return o;}
Speler.prototype.wissel=function(naam,dur){this.van={};for(var k in this.gz)this.van[k]=this.gz[k];this.naar=gezichtVan(gz(naam));this.gt=0;this.gd=dur||.16;};
Speler.prototype.stap=function(dt){
  var A=this.act,t=this.t,o=this.opts,klaar=false;
  if(t>=A.duur){if(o.loop){this.t=t=0;this.fi=0;this.gi=0;}else{this.uit+=dt;}}
  var eind=this.uit>0;
  if(!eind){while(this.fi<(A.gezicht||[]).length&&t>=A.gezicht[this.fi][0]){this.wissel(A.gezicht[this.fi][1],A.gezicht[this.fi][2]);this.fi++;}
    while(this.gi<(A.geluid||[]).length&&t>=A.geluid[this.gi][0]){if(o.geluid){try{if(typeof playSound==='function')playSound(A.geluid[this.gi][1]);}catch(e){}}this.gi++;}}
  else if(!this._terug){this._terug=1;this.wissel(this.basis,.22);}
  if(this.naar){this.gt+=dt;var p=Math.min(1,this.gt/this.gd),e=EASE.out(p);for(var k in this.naar)this.gz[k]=this.van[k]+(this.naar[k]-this.van[k])*e;if(p>=1)this.naar=null;}
  var G={};for(var k2 in this.gz)G[k2]=this.gz[k2];
  var S;
  if(!eind){
    var hl=[spoor(A,'hL.x',t,37),spoor(A,'hL.y',t,103)],hr=[spoor(A,'hR.x',t,83),spoor(A,'hR.y',t,103)];
    var wl=spoor(A,'faL.r',t,0),wr=spoor(A,'faR.r',t,0);hl[0]-=wl*.2;hl[1]-=Math.abs(wl)*.04;hr[0]+=wr*.2;hr[1]-=Math.abs(wr)*.04;
    S={x:spoor(A,'fig.x',t,0),y:spoor(A,'fig.y',t,0),r:spoor(A,'fig.r',t,0),sx:spoor(A,'fig.sx',t,1),sy:spoor(A,'fig.sy',t,1),hel:spoor(A,'fig.hel',t,0),
      kr:spoor(A,'head.r',t,0),kx:spoor(A,'head.x',t,0),ky:spoor(A,'head.y',t,0),oorL:spoor(A,'earL.r',t,0),oorR:-spoor(A,'earR.r',t,0),
      st:spoor(A,'tail.r',t,0),sw:spoor(A,'tail.w',t,1),pet:spoor(A,'cap.r',t,0),vL:spoor(A,'voet.l',t,0),vR:spoor(A,'voet.r',t,0),hL:hl,hR:hr};
    var px=A.sleutels['pupils.x'],py=A.sleutels['pupils.y'],es=A.sleutels['eyes.sy'];
    if(px)G.px=klemv(G.px+waarde(px,t)/2.6);if(py)G.py=klemv(G.py+waarde(py,t)/2.6);if(es)G.open*=waarde(es,t);
    var gk={};for(var n in A.sleutels)if(n.indexOf('gz.')===0)gk[n]=1;for(var n2 in (A.golven||{}))if(n2.indexOf('gz.')===0)gk[n2]=1;
    for(var n3 in gk){var nm=n3.slice(3);G[nm]=spoor(A,n3,t,G[nm]);}
  }else{S={x:0,y:0,r:0,sx:1,sy:1,hel:0,kr:0,oorL:0,oorR:0,st:0,sw:1,pet:0,hL:this.arm0.L,hR:this.arm0.R};if(this.uit>=.4)klaar=true;}
  S.gz=G;this.pop.teken(S,dt);
  var tt=eind?A.duur:t;
  this.props.forEach(function(p){var f=p.def,x=waarde(f.x,tt)||0,y=waarde(f.y,tt)||0,s=f.s?waarde(f.s,tt):1,r=f.r?waarde(f.r,tt):0,op=f.o?waarde(f.o,tt):(s>0.01?1:0);
    var sx=(f.sx?waarde(f.sx,tt):1)*s,sy=(f.sy?waarde(f.sy,tt):1)*s;if(eind)op=0;
    p.el.setAttribute('transform','translate('+x.toFixed(2)+' '+y.toFixed(2)+') rotate('+r.toFixed(1)+') scale('+sx.toFixed(3)+' '+sy.toFixed(3)+')');p.el.style.opacity=String(Math.max(0,Math.min(1,op)));});
  if(!eind)this.t+=dt;
  return klaar;
};
function klemv(v){return v<-1.2?-1.2:v>1.2?1.2:v;}

window.vonkAct=function(doel,naam,opts){
  opts=opts||{};var act=A[naam];var svg=svgVan(doel);if(!act||!svg||typeof VonkPop!=='function')return null;
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce&&!opts.toch){try{var eind=act.gezicht&&act.gezicht[Math.floor(act.gezicht.length/2)];if(eind&&typeof vonkEmote==='function')vonkEmote(svg,eind[1],1600);}catch(e){}return {stop:function(){},zet:function(){}};}
  if(svg._act)svg._act.stop(true);
  var basis=svg.dataset.gezicht||svg.dataset.basis||((String(svg.getAttribute('class')||'').match(/m-mood-([a-z]+)/)||[])[1])||'blij';
  var ps=document.createElementNS(NS,'svg');ps.setAttribute('class','m-svg m-pop');
  ps.setAttribute('width',svg.getAttribute('width')||svg.getBoundingClientRect().width||96);ps.setAttribute('height',svg.getAttribute('height')||svg.getBoundingClientRect().height||96);
  ps.setAttribute('aria-hidden','true');if(svg.getAttribute('style'))ps.setAttribute('style',svg.getAttribute('style'));
  svg.parentNode.insertBefore(ps,svg.nextSibling);var oudDisplay=svg.style.display;svg.style.display='none';
  var body=svg._body;if(body)body._act=true;
  var pop,sp,raf=0,klaar=false,vorig=0,ctl={};
  function maak(){ps.innerHTML='';pop=new VonkPop(ps,{geenPet:!svg.querySelector('.m-cap')&&!(opts.kleding&&opts.kleding.verbergPet),kleding:opts.kleding});sp=new Speler(pop,act,basis,opts);}
  maak();
  function frame(nu){var dt=vorig?(nu-vorig)/1000:1/60;vorig=nu;if(dt>.1)dt=1/60;
    if(sp.stap(dt)){ctl.stop();return;}raf=requestAnimationFrame(frame);}
  ctl.zet=function(t){cancelAnimationFrame(raf);maak();var n=Math.round(t*60);for(var i=0;i<n;i++)sp.stap(1/60);if(!n)sp.stap(0.0001);};
  ctl.stap=function(dt){cancelAnimationFrame(raf);return sp.stap(dt);};
  ctl.stop=function(stil){if(klaar)return;klaar=true;cancelAnimationFrame(raf);ps.remove();svg.style.display=oudDisplay;if(body)body._act=false;svg._act=null;
    if(!stil&&typeof opts.klaar==='function')try{opts.klaar();}catch(e){}};
  svg._act=ctl;raf=requestAnimationFrame(frame);
  try{if(typeof trackEvent==='function'&&opts.meet)trackEvent('vonk_scene',{naam:naam});}catch(e){}
  return ctl;
};
// ═══════ SCÈNES IN DE APP ═══════
// vonkScene(naam, {el, kans, dwing}) speelt een scène op de zichtbare Vonk, met rust ertussen:
// hooguit één scène tegelijk, en ongevraagde scènes (idle, binnenkomst) minstens 40 s uit elkaar.
var SC={tot:0,laatste:0,teller:{}};
function zichtbaar(svg){if(!svg||!document.body.contains(svg))return false;if(svg.offsetParent===null)return false;var r=svg.getBoundingClientRect();return r.width>20&&r.bottom>0&&r.top<innerHeight;}
function actiefSvg(el){try{if(el){var s=svgVan(el);if(s)return s;}}catch(e){}
  try{if(typeof VonkFX!=='undefined'&&VonkFX.primary&&zichtbaar(VonkFX.primary))return VonkFX.primary;}catch(e){}
  var c=document.querySelector('#vonk-corner svg.m-svg');return zichtbaar(c)?c:null;}
window.vonkScene=function(naam,o){
  o=o||{};try{
    if(!A[naam])return false;
    if(typeof window.slagioLite==='function'&&window.slagioLite())return false;
    var nu=Date.now();if(nu<SC.tot&&!o.dwing)return false;
    if(o.rustig&&nu-SC.laatste<40000)return false;
    if(o.kans!=null&&Math.random()>o.kans)return false;
    var svg=actiefSvg(o.el);if(!svg||!zichtbaar(svg))return false;
    if(svg._act&&!o.dwing)return false;
    var c=vonkAct(svg,naam,{geluid:!!o.geluid,klaar:o.klaar});if(!c)return false;
    SC.tot=nu+A[naam].duur*1000+400;SC.laatste=nu;SC.teller[naam]=(SC.teller[naam]||0)+1;
    try{if(typeof trackEvent==='function'&&(SC.teller[naam]===1))trackEvent('vonk_scene',{naam:naam});}catch(e){}
    return true;
  }catch(e){return false;}
};
// Gebeurtenissen uit de app → scène (bovenop de bestaande korte reactie).
var EVENT_SCENE={combo_5:['vuur',.8],combo_8:['hoera',1],level_up:['hoera',1],promotion:['trots',1],streak:['trots',1],greet:['hallo',1],evolve:['hoera',1]};
var _foutReeks=0;
function haakEvents(){
  if(typeof window.vonkEvent!=='function'||window.vonkEvent._scene)return;
  var oud=window.vonkEvent;
  window.vonkEvent=function(naam,opts){var r=oud.apply(this,arguments);
    try{var m=EVENT_SCENE[naam];if(naam==='answer_wrong'){_foutReeks++;if(_foutReeks===2)m=['oeps',.6];}else if(naam==='answer_correct'||naam.indexOf('combo')===0)_foutReeks=0;
      if(m)setTimeout(function(){vonkScene(m[0],{el:opts&&opts.el,kans:m[1]});},120);}catch(e){}
    return r;};
  window.vonkEvent._scene=1;
}
// Idle: na een tijdje stil een langere scène (passend bij het uur), niet te vaak.
function idleScene(){
  try{if(typeof VonkFX==='undefined')return;var stil=(Date.now()-(VonkFX.lastEvt||0))/1000;if(stil<18)return;
    var h=new Date().getHours(),pool=(h>=22||h<7)?['slapen','gapen','slapen']:['gapen','staart','denken','hallo','lezen'];
    if(stil>60)pool=pool.concat(['slapen','gapen']);
    vonkScene(pool[Math.floor(Math.random()*pool.length)],{rustig:true,kans:.45});}catch(e){}
}
// Binnenkomst op schermen en momenten.
function haakSchermen(){
  if(typeof window.updateVonkCorner!=='function'||window.updateVonkCorner._scene)return;
  var oud=window.updateVonkCorner;
  window.updateVonkCorner=function(id){var r=oud.apply(this,arguments);
    try{id=id||((document.querySelector('.sc.on')||{}).id);var na=function(n,ms,o){setTimeout(function(){vonkScene(n,o||{});},ms||900);};
      if(id==='sc-res'){var a=(typeof ST!=='undefined'&&ST.antwrd)?ST.antwrd:[],som=0;a.forEach(function(x){som+=(x&&x.pts)||0;});var pct=a.length?som/a.length:0;
        if(pct>=.85)na('hoera',800);else if(pct>=.6)na('trots',900,{kans:.6});else if(a.length)na('oeps',900,{kans:.4});}
      else if(id==='sc-home'){var dag=new Date().toISOString().slice(0,10),k='slagio_vonk_hallo';var weg=0;
        try{var vorig=localStorage.getItem('slagio_vonk_laatst');if(vorig)weg=(Date.now()-(+vorig))/864e5;localStorage.setItem('slagio_vonk_laatst',String(Date.now()));}catch(e){}
        var gezien='';try{gezien=localStorage.getItem(k)||'';}catch(e){}
        if(gezien!==dag){try{localStorage.setItem(k,dag);}catch(e){}na(weg>=3?'staart':'hallo',1100);}}
      else if(id==='sc-zoek')na('denken',900,{rustig:true,kans:.5});
      else if(id==='sc-shop')na('trots',900,{rustig:true,kans:.4});
      else if(id==='sc-profiel')na('trots',900,{rustig:true,kans:.5});
      else if(id==='sc-league')na('vuur',900,{rustig:true,kans:.4});
    }catch(e){}
    return r;};
  window.updateVonkCorner._scene=1;
}
// Samenvatting open → Vonk pakt er ook een boek bij (soms).
function haakLezen(){
  if(typeof window.samMooi!=='function'||window.samMooi._scene)return;
  var oud=window.samMooi;window.samMooi=function(){var r=oud.apply(this,arguments);try{setTimeout(function(){vonkScene('lezen',{rustig:true,kans:.5});},1400);}catch(e){}return r;};
  window.samMooi._scene=1;
}
// Kleding gekocht → Vonk is er blij mee.
function haakWinkel(){
  if(typeof window.buyCosmetic!=='function'||window.buyCosmetic._scene)return;
  var oud=window.buyCosmetic;window.buyCosmetic=function(id){var had=(typeof cosmeticOwned==='function')&&cosmeticOwned(id);var r=oud.apply(this,arguments);
    try{if(!had&&cosmeticOwned(id))setTimeout(function(){vonkScene('liefde',{dwing:true});},900);}catch(e){}return r;};
  window.buyCosmetic._scene=1;
}
function haakAlles(){haakEvents();haakSchermen();haakLezen();haakWinkel();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){haakAlles();setTimeout(haakAlles,1500);});else{haakAlles();setTimeout(haakAlles,1500);}
setInterval(idleScene,12000);
window.vonkSceneTest=function(n){return vonkScene(n,{dwing:true,geluid:true});};

// Het veermodel staat stil zolang er een scène loopt.
function haakFysica(){try{if(typeof VonkBody==='function'&&!VonkBody.prototype._actHaak){var o=VonkBody.prototype.step;VonkBody.prototype.step=function(dt){if(this._act)return;return o.call(this,dt);};VonkBody.prototype._actHaak=1;}}catch(e){}}
haakFysica();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',haakFysica);
})();
