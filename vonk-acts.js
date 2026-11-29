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
var DEEL={
  fig:{q:'.m-fig',o:'60px 112px'}, head:{q:'.m-head',o:'60px 66px'}, earL:{q:'.m-ear-l',o:'33px 24px'}, earR:{q:'.m-ear-r',o:'87px 24px'},
  tail:{q:'.m-tail',o:'45px 94px'}, armL:{q:'.m-act-arm-l',o:'40px 84px'}, armR:{q:'.m-act-arm-r',o:'80px 84px'}, faL:{q:'.m-act-fa-l',o:'31px 94px'}, faR:{q:'.m-act-fa-r',o:'89px 94px'}, cap:{q:'.m-cap',o:'60px 15px'},
  eyes:{q:'.m-eyes',o:'60px 40px'}, pupils:{q:'.m-pupils',o:'60px 41px'}, shadow:{q:'.m-shadow',o:'60px 114px'}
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

// ── Armhoudingen ──
// Arm in twee delen: schouder (40,84) → elleboog (31,94) → poot (37,104). Een houding is een
// doelplek voor de poot (linkerarm), plus optioneel schouder omhoog (dy) en rek (s). Een kleine
// tweebeens-oplosser rekent er hoeken van; de rechterarm is het spiegelbeeld.
var ARM={sx:40,sy:84,ex:31,ey:94,hx:37,hy:104};
var POSE_DOEL={
  open:[22,94,0,1], uit:[15,84,-1,1.05], hoog:[27,48,-5,1.32], omhoog:[19,54,-4,1.3], zwaai:[23,58,-3,1.18],
  vuist:[29,50,-5,1.27], kin:[52,70,0,1.05], mond:[53,66,0,1.08], wang:[33,64,-1,1.1], borst:[54,88,0,1],
  buik:[50,97,0,1], boek:[40,97,0,1], zij:[37,95,0,1], duim:[31,68,-1,1.08]
};
var POSE={neer:{r:0,f:0,y:0,s:1}};
(function(){
  var u0=Math.atan2(ARM.ey-ARM.sy,ARM.ex-ARM.sx),f0=Math.atan2(ARM.hy-ARM.ey,ARM.hx-ARM.ex);
  var l1=Math.hypot(ARM.ex-ARM.sx,ARM.ey-ARM.sy),l2=Math.hypot(ARM.hx-ARM.ex,ARM.hy-ARM.ey);
  function norm(a){while(a>180)a-=360;while(a<=-180)a+=360;return a;}
  Object.keys(POSE_DOEL).forEach(function(k){var q=POSE_DOEL[k],sc=q[3],L1=l1*sc,L2=l2*sc,sx=ARM.sx,sy=ARM.sy+q[2];
    var dx=q[0]-sx,dy=q[1]-sy,d=Math.min(Math.hypot(dx,dy),L1+L2-.01),phi=Math.atan2(dy,dx);
    var al=Math.acos(Math.max(-1,Math.min(1,(L1*L1+d*d-L2*L2)/(2*L1*d))));
    var best=null;[phi+al,phi-al].forEach(function(ud){var ex=sx+Math.cos(ud)*L1;if(!best||ex<best.ex)best={ud:ud,ex:ex,ey:sy+Math.sin(ud)*L1};});
    var hx=sx+Math.cos(phi)*d,hy=sy+Math.sin(phi)*d,fd=Math.atan2(hy-best.ey,hx-best.ex);
    var r=norm((best.ud-u0)*180/Math.PI),f=norm((fd-f0)*180/Math.PI-r);
    POSE[k]={r:+r.toFixed(1),f:+f.toFixed(1),y:q[2],s:sc};});
})();
// 'armL.p':[[t,'houding',versnelling]] → losse sporen voor schouder, elleboog, hoogte en rek.
function armSporen(act){var k=act.sleutels;['L','R'].forEach(function(z){var p=k['arm'+z+'.p'];if(!p)return;
  var r=[],f=[],y=[],sc=[];p.forEach(function(e){var P=POSE[e[1]]||POSE.neer;r.push([e[0],P.r,e[2]]);f.push([e[0],P.f,e[2]]);y.push([e[0],P.y,e[2]]);sc.push([e[0],P.s,e[2]]);});
  k['arm'+z+'.r']=r;k['fa'+z+'.r']=f;k['arm'+z+'.y']=y;k['arm'+z+'.sx']=sc;k['arm'+z+'.sy']=sc;delete k['arm'+z+'.p'];});}
window.VONK_POSE=POSE;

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
var STD={x:0,y:0,r:0,sx:1,sy:1,o:1,s:1};
function stand(act,deel,prop,t){var k=act.sleutels[deel+'.'+prop];var v=k?waarde(k,t):STD[prop];var g=act.golven&&act.golven[deel+'.'+prop];if(g)v+=golf(g,t);return v;}
var NS='http://www.w3.org/2000/svg';
function svgVan(doel){if(!doel)return null;if(doel.tagName&&doel.tagName.toLowerCase()==='svg')return doel;return doel.querySelector&&doel.querySelector('svg.m-svg');}

window.vonkAct=function(doel,naam,opts){
  opts=opts||{};var act=A[naam];var svg=svgVan(doel);if(!act||!svg)return null;
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce){try{var eind=act.gezicht&&act.gezicht[Math.floor(act.gezicht.length/2)];if(eind&&typeof vonkEmote==='function')vonkEmote(svg,eind[1],1600);}catch(e){}return {stop:function(){}};}
  if(svg._act)svg._act.stop(true);
  var body=svg._body;if(body)body._act=true;
  svg.classList.add('m-act');
  // eigen armen voor de scène (de armen per stemming verschillen): beide hangend, draaibaar
  var OR='#fb8c3e',CR='#fff1dd';
  var poot=function(cx,cy){return '<ellipse cx="'+cx+'" cy="'+cy+'" rx="6.3" ry="6.6" fill="'+OR+'"/><ellipse cx="'+cx+'" cy="'+(cy+2.3)+'" rx="3.8" ry="2.9" fill="'+CR+'" opacity=".92"/>';};
  var figEl=svg.querySelector('.m-fig'),kopEl=svg.querySelector('.m-head'),wraps=svg.querySelectorAll('.m-armwrap'),armen=[];
  if(figEl&&kopEl&&wraps.length){
    try{var ok=svg.querySelector('.m-fig ellipse[cx="49"]');if(ok)OR=ok.getAttribute('fill')||OR;}catch(e){}
    [].forEach.call(wraps,function(w){w.style.display='none';});
    var lijn=function(a,b,c,d){return '<path d="M'+a+' '+b+' L'+c+' '+d+'" stroke="'+OR+'" stroke-width="12" stroke-linecap="round" fill="none"/>';};
    var na=kopEl.nextSibling;
    [['l',40,31,37],['r',80,89,83]].forEach(function(a){
      var g=document.createElementNS(NS,'g');g.setAttribute('class','m-act-arm-'+a[0]);
      g.innerHTML=lijn(a[1],84,a[2],94)+'<g class="m-act-fa-'+a[0]+'">'+lijn(a[2],94,a[3],103)+poot(a[3],104)+'</g>';
      figEl.insertBefore(g,na);armen.push(g);});
  }
  var delen={};for(var d in DEEL){var el=svg.querySelector(DEEL[d].q);if(el){el.style.transformOrigin=DEEL[d].o;delen[d]=el;}}
  // rekwisieten
  var props=(act.props||[]).map(function(pr){var host=pr.in==='head'?delen.head:pr.in==='fig'?delen.fig:svg;if(!host)host=svg;
    var g=document.createElementNS(NS,'g');g.setAttribute('class','m-actprop');g.innerHTML=PROP[pr.p]||'';g.style.opacity='0';host.appendChild(g);return {def:pr,el:g};});
  var start=performance.now(),ki=0,gi=0,raf=0,klaar=false,ctl={};
  var faces=(act.gezicht||[]).slice(),geluid=(act.geluid||[]).slice();
  var basis=svg.dataset.basis||((String(svg.getAttribute('class')||'').match(/m-mood-([a-z]+)/)||[])[1])||'blij';
  if(!svg.dataset.basis)svg.dataset.basis=basis;
  function frame(nu){
    var t=(nu-start)/1000;
    if(t>=act.duur){if(opts.loop){start=nu;ki=0;gi=0;t=0;}else{ctl.stop();return;}}
    teken(t);raf=requestAnimationFrame(frame);
  }
  function teken(t){
    while(ki<faces.length&&t>=faces[ki][0]){try{if(typeof vonkGezicht==='function')vonkGezicht(svg,faces[ki][1]);}catch(e){}ki++;var pu=svg.querySelector(DEEL.pupils.q);if(pu){pu.style.transformOrigin=DEEL.pupils.o;delen.pupils=pu;}}
    while(gi<geluid.length&&t>=geluid[gi][0]){if(opts.geluid){try{if(typeof playSound==='function')playSound(geluid[gi][1]);}catch(e){}}gi++;}
    for(var d in delen){var el=delen[d];
      if(d==='eyes'){el.style.transform='scaleY('+stand(act,d,'sy',t).toFixed(3)+')';continue;}
      if(d==='pupils'){el.style.transform='translate('+stand(act,d,'x',t).toFixed(2)+'px,'+stand(act,d,'y',t).toFixed(2)+'px)';continue;}
      if(d==='shadow'){el.style.transform='scaleX('+stand(act,d,'sx',t).toFixed(3)+')';continue;}
      var rr=stand(act,d,'r',t);if(d==='armR'||d==='faR')rr=-rr;
      el.style.transform='translate('+stand(act,d,'x',t).toFixed(2)+'px,'+stand(act,d,'y',t).toFixed(2)+'px) rotate('+rr.toFixed(2)+'deg) scale('+stand(act,d,'sx',t).toFixed(3)+','+stand(act,d,'sy',t).toFixed(3)+')';}
    props.forEach(function(p){var f=p.def,x=waarde(f.x,t)||0,y=waarde(f.y,t)||0,s=f.s?waarde(f.s,t):1,r=f.r?waarde(f.r,t):0,o=f.o?waarde(f.o,t):(s>0.01?1:0);
      var sx=(f.sx?waarde(f.sx,t):1)*s,sy=(f.sy?waarde(f.sy,t):1)*s;
      p.el.setAttribute('transform','translate('+x.toFixed(2)+' '+y.toFixed(2)+') rotate('+r.toFixed(1)+') scale('+sx.toFixed(3)+' '+sy.toFixed(3)+')');p.el.style.opacity=String(Math.max(0,Math.min(1,o)));});
  }
  ctl.zet=function(t){cancelAnimationFrame(raf);ki=0;gi=geluid.length;teken(t);};
  ctl.stop=function(stil){if(klaar)return;klaar=true;cancelAnimationFrame(raf);
    props.forEach(function(p){p.el.remove();});armen.forEach(function(g){g.remove();});[].forEach.call(wraps||[],function(w){w.style.display='';});
    for(var d in delen){delen[d].style.transform='';}
    svg.classList.remove('m-act');if(body)body._act=false;svg._act=null;
    try{if(typeof vonkGezicht==='function')vonkGezicht(svg,svg.dataset.basis||basis);}catch(e){}
    if(!stil&&typeof opts.klaar==='function')try{opts.klaar();}catch(e){}};
  svg._act=ctl;raf=requestAnimationFrame(frame);
  try{if(typeof trackEvent==='function'&&opts.meet)trackEvent('vonk_scene',{naam:naam});}catch(e){}
  return ctl;
};
// Het veermodel staat stil zolang er een scène loopt.
function haakFysica(){try{if(typeof VonkBody==='function'&&!VonkBody.prototype._actHaak){var o=VonkBody.prototype.step;VonkBody.prototype.step=function(dt){if(this._act)return;return o.call(this,dt);};VonkBody.prototype._actHaak=1;}}catch(e){}}
haakFysica();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',haakFysica);
})();
