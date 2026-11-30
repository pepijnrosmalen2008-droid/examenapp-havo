// ═══════ VONK-POP (vonk-pop.js) ═══════
// Vonk als echte animatiepop: elk beeld (60 per seconde) wordt hij opnieuw getekend uit
// een set getallen, in dezelfde vorm en kleuren als mascotSVG (mascotte.js).
//  - Lijf vervormt (platter/langer, hellen) met de voeten op de grond; de kop zit op de nek.
//  - Gezicht uit parameters: oogleden boven en onder, pupillen, wenkbrauwen, een mond die
//    van vorm verandert (breedte, lach, open, tong, tanden). Emoties lopen in elkaar over.
//  - Buigzame armen (zachte boog van schouder naar poot), staart als veerketting,
//    oren en kwastje veren na. Ademen, knipperen en rondkijken gaan vanzelf.
//   var p = new VonkPop(svgElement)  → p.zet(staat) per beeld, of p.leef(dt) voor rust.
// Coördinaten zijn die van mascotSVG (viewBox -8 -12 136 136, grond y≈112).

(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
var OR='#fb8c3e',SH='#e9701f',CR='#fff1dd',DK='#2e2a39',NO='#3b2a22';
function mk(tag,at,ouder){var e=document.createElementNS(NS,tag);for(var k in at)e.setAttribute(k,at[k]);if(ouder)ouder.appendChild(e);return e;}
function r2(n){return Math.round(n*100)/100;}
function klem(v,a,b){return v<a?a:v>b?b:v;}
function mix(a,b,t){return a+(b-a)*t;}
// pad met absolute M/L/C/Q/Z → functie die alle punten door een afbeelding haalt
function padVorm(d){var t=d.match(/[MLCQZ]|-?\d*\.?\d+/g),uit=[],i=0;
  while(i<t.length){var c=t[i++];if(c==='Z'){uit.push([c]);continue;}var n=c==='C'?3:c==='Q'?2:1,p=[c];for(var k=0;k<n;k++){p.push(+t[i++],+t[i++]);}uit.push(p);}
  return function(f){var s='';for(var j=0;j<uit.length;j++){var o=uit[j];s+=o[0];for(var q=1;q<o.length;q+=2){var r=f(o[q],o[q+1]);s+=r2(r[0])+' '+r2(r[1])+' ';}}return s;};}
// ── veer (kritisch/onderkritisch gedempt) ──
function Veer(x,k,c){this.x=x;this.v=0;this.k=k;this.c=c;}
Veer.prototype.stap=function(doel,dt){var a=(doel-this.x)*this.k-this.v*this.c;this.v+=a*dt;this.x+=this.v*dt;return this.x;};

// ── Gezichten ──
var GZ0={open:1,blij:.12,wijd:0,px:0,py:0,ps:1,kantel:0,wink:0,hart:0,duizel:0,bril:0,bo:0,by:0,bt:0,bc:1,mw:11,ms:.7,mo:.38,mt:.8,mtt:0,mx:0,bl:0,traan:0,zweet:0};
var GEZICHT={
  blij:{bl:.9}, goed:{mo:.04,ms:.75,mw:7,mt:0,blij:.2},
  trots:{blij:1,open:.04,mo:.55,ms:1,mw:11,bl:.55,bo:.8,by:-3,bt:-.25},
  feest:{blij:1,open:.04,mo:.9,ms:1,mw:12,mt:.85,bl:.6},
  lach:{blij:1,open:.04,mo:.72,ms:1,mw:11,mt:.75,bl:.55},
  giechel:{blij:1,open:.04,mo:.38,ms:1,mw:9,mt:.5,bl:.75},
  knipoog:{wink:1,mo:.3,ms:1,mw:9,mx:-.5,mt:.4,bl:.4},
  kijk:{py:-.55,px:.25,mo:.1,ms:.1,mw:5,mt:0,bo:.9,by:-2,bt:-.35,wijd:.15},
  denk:{py:-.85,px:.55,mo:0,ms:-.1,mw:6,mx:.8,bo:1,by:-1,bt:.2,open:.82,mt:0},
  oeps:{wijd:.35,ps:.85,mo:.5,ms:-.25,mw:9,mtt:1,mt:0,bo:1,by:-1,bt:-.75,bl:.1,zweet:1},
  laag:{open:.72,py:.35,mo:.02,ms:-.6,mw:8,mt:0,bo:1,bt:-.85,by:1},
  verdrietig:{open:.68,py:.45,mo:.08,ms:-.95,mw:7,mt:0,bo:1,bt:-1,ps:1.18,traan:1},
  schrik:{wijd:1,ps:.68,mo:.78,ms:-.35,mw:5,mt:0,bo:1,by:-6,bt:-.45,zweet:1},
  wow:{wijd:.85,ps:.78,mo:.72,ms:0,mw:5,mt:.2,bo:1,by:-5,bt:0},
  vastberaden:{open:.76,kantel:.6,mo:.03,ms:.45,mw:8,mx:.55,mt:0,bo:1,bt:.95,by:1.5},
  slaap:{open:0,blij:0,mo:.04,ms:.25,mw:4,mt:0},
  cool:{bril:1,mo:.03,ms:.55,mx:.85,mw:9,mt:0},
  liefde:{hart:1,mo:.78,ms:1,mw:12,bl:.85},
  verlegen:{open:.88,py:.55,px:-.45,blij:.3,mo:.02,ms:.4,mw:5,mt:0,bl:1},
  duizelig:{duizel:1,mo:.12,ms:-.2,mx:.85,mw:7,mt:0,zweet:.6},
  gaap:{open:.12,blij:.25,mo:1,ms:-.15,mw:6.5,mt:.9,bo:.8,by:-3,bt:-.3},
  kus:{mo:.22,mw:3,ms:0,mt:0,blij:.6,open:.5,bl:.75},
  lees:{py:.75,mo:.04,ms:.4,mw:5,mt:0,open:.85},
  boos:{open:.7,kantel:.9,mo:.1,ms:-.5,mw:7,mt:0,bo:1,bt:1,by:2}
};
GEZICHT.liefde.zweet=0;
function gezichtVan(naam){var g=GEZICHT[naam]||GEZICHT.blij,o={};for(var k in GZ0)o[k]=(k in g)?g[k]:GZ0[k];return o;}
window.VONK_GEZICHT=GEZICHT;window.VONK_GZ0=GZ0;

var ID=0;
function VonkPop(svg,opt){
  opt=opt||{};this.svg=svg;var id='vp'+(++ID)+'_';this.id=id;
  svg.setAttribute('viewBox','-8 -12 136 136');svg.style.overflow='visible';
  var defs=mk('defs',{},svg);
  var grad=mk('radialGradient',{id:id+'wang',cx:'.5',cy:'.5',r:'.5'},defs);
  mk('stop',{offset:'0','stop-color':'#ff8fa3','stop-opacity':'.8'},grad);mk('stop',{offset:'1','stop-color':'#ff8fa3','stop-opacity':'0'},grad);
  var E=this.e={};
  E.schaduw=mk('ellipse',{cx:60,cy:115,rx:30,ry:6,fill:'#2e2a39',opacity:'.12'},svg);
  var KL=this.kl=opt.kleding||((typeof vonkKledingLagen==='function')?vonkKledingLagen():null);var me0=this;
  // kleding die meevervormt met het lijf: [element, padvorm|cirkel]
  this.klLijf=[];
  function klStuk(st,ouder){if(st.c){var c=mk('circle',{fill:st.f},ouder);if(st.o!=null)c.setAttribute('opacity',st.o);me0.klLijf.push({el:c,c:st.c});}
    else{var e=mk('path',{fill:st.f},ouder);if(st.s){e.setAttribute('stroke',st.s);e.setAttribute('stroke-width',st.sw||2);e.setAttribute('stroke-linecap','round');}if(st.o!=null)e.setAttribute('opacity',st.o);me0.klLijf.push({el:e,v:padVorm(st.d)});}}
  if(KL&&KL.cape){E.capeIn=mk('path',{fill:KL.cape.binnen},svg);E.cape=mk('path',{fill:KL.cape.kleur},svg);}
  if(KL)(KL.achter||[]).forEach(function(st){klStuk(st,svg);});
  E.staart=mk('path',{fill:OR},svg);E.staartPunt=mk('path',{fill:CR},svg);
  E.voetL=mk('g',{},svg);E.voetR=mk('g',{},svg);
  [E.voetL,E.voetR].forEach(function(g){mk('ellipse',{cx:0,cy:0,rx:9.5,ry:6.2,fill:(KL&&KL.voet)||OR},g);mk('ellipse',{cx:0,cy:1.5,rx:5.8,ry:3.4,fill:(KL&&KL.voetKussen)||CR,opacity:'.92'},g);});
  E.lijf=mk('path',{fill:OR},svg);E.buik=mk('path',{fill:CR},svg);E.lijfSch=mk('path',{fill:SH,opacity:'.35'},svg);
  this.vLijf=padVorm('M60 64 C76 64 85 77 85 90 C85 104 74 110 60 110 C46 110 35 104 35 90 C35 77 44 64 60 64 Z');
  this.vBuik=padVorm('M60 66 C71 66 79 78 79 92 C79 103 71 107 60 107 C49 107 41 103 41 92 C41 78 49 66 60 66 Z');
  this.vSch=padVorm('M60 110 C74 110 85 104 85 90 C85 96 82 101 78 104 C72 108 66 109 60 109 C54 109 48 108 42 104 C38 101 35 96 35 90 C35 104 46 110 60 110 Z');
  // lijf-rekwisieten (boek e.d.) zitten tussen lijf en armen
  if(KL){(KL.lijf||[]).forEach(function(st){klStuk(st,svg);});(KL.nek||[]).forEach(function(st){klStuk(st,svg);});}
  E.lijfProps=mk('g',{},svg);
  // kop
  var K=E.kop=mk('g',{},svg);
  if(KL&&KL.kopAchter){var ka=mk('g',{},K);ka.innerHTML=KL.kopAchter;}
  var ors=(KL&&KL.oren)||1;
  E.oorL=mk('g',{},K);E.oorL=mk('g',{transform:'translate(33 24) scale('+ors+') translate(-33 -24)'},E.oorL);mk('path',{d:'M43 27 C33 9 20 8 23 23 C25 33 37 34 43 27 Z',fill:OR},E.oorL);mk('path',{d:'M40 24 C34 15 28 15 30 23 C31 29 37 29 40 24 Z',fill:CR},E.oorL);
  E.oorR=mk('g',{},K);E.oorR=mk('g',{transform:'translate(87 24) scale('+ors+') translate(-87 -24)'},E.oorR);mk('path',{d:'M77 27 C87 9 100 8 97 23 C95 33 83 34 77 27 Z',fill:OR},E.oorR);mk('path',{d:'M80 24 C86 15 92 15 90 23 C89 29 83 29 80 24 Z',fill:CR},E.oorR);
  mk('path',{d:'M60 12 C39 12 27 27 27 45 C27 63 40 72 60 72 C80 72 93 63 93 45 C93 27 81 12 60 12 Z',fill:OR},K);
  mk('ellipse',{cx:47,cy:30,rx:15,ry:10,fill:'#ffb877',opacity:'.5'},K);
  mk('path',{d:'M31 50 C24 55 21 62 27 63 C33 64 36 58 35 53 Z',fill:CR},K);
  mk('path',{d:'M89 50 C96 55 99 62 93 63 C87 64 84 58 85 53 Z',fill:CR},K);
  E.pet=null;
  if(!opt.geenPet&&!(KL&&KL.verbergPet)){E.pet=mk('g',{},K);
    mk('path',{d:'M60 3 L89 15 L60 27 L31 15 Z',fill:'#2e3350'},E.pet);mk('path',{d:'M60 3 L89 15 L60 20 Z',fill:'#3c4374'},E.pet);
    mk('circle',{cx:60,cy:15,r:2.5,fill:'#facc15'},E.pet);
    E.kwast=mk('path',{stroke:'#facc15','stroke-width':2,fill:'none','stroke-linecap':'round'},E.pet);E.kwastBol=mk('circle',{r:3.4,fill:'#f59e0b'},E.pet);}
  mk('path',{d:'M35 46 C40 41 47 41 51 45 C55 49 65 49 69 45 C73 41 80 41 85 46 C88 59 76 71 60 71 C44 71 32 59 35 46 Z',fill:CR},K);
  // ogen
  if(KL&&KL.kopMidden){var km=mk('g',{},K);km.innerHTML=KL.kopMidden;}
  var self=this;E.oog=[47,73].map(function(cx,i){var o={cx:cx,zij:i?1:-1};
    var cp=mk('clipPath',{id:id+'oog'+i},defs);o.clip=mk('ellipse',{},cp);
    o.g=mk('g',{},K);var b=mk('g',{'clip-path':'url(#'+id+'oog'+i+')'},o.g);
    o.wit=mk('ellipse',{fill:'#fff'},b);
    o.pup=mk('circle',{fill:DK},b);o.gl1=mk('circle',{fill:'#fff'},b);o.gl2=mk('circle',{fill:'#fff',opacity:'.85'},b);
    o.boven=mk('path',{fill:OR},b);o.onder=mk('path',{fill:CR},b);
    o.lijnB=mk('path',{stroke:DK,'stroke-width':2.8,fill:'none','stroke-linecap':'round'},o.g);
    o.lijnO=mk('path',{stroke:DK,'stroke-width':2.8,fill:'none','stroke-linecap':'round'},o.g);
    o.hart=mk('path',{d:'M0 -1 C-2.6 -5 -8 -2.4 -6.4 1.4 C-5.2 4.2 -1.4 6 0 8 C1.4 6 5.2 4.2 6.4 1.4 C8 -2.4 2.6 -5 0 -1 Z',fill:'#ff5a7a'},o.g);
    o.kolk=mk('g',{fill:'none',stroke:DK,'stroke-width':2.2,'stroke-linecap':'round'},o.g);mk('circle',{r:6.6,fill:'#fff',stroke:'none'},o.kolk);mk('path',{d:'M0 0 m0 -4.4 a4.4 4.4 0 1 1 -3.1 1.3 M0 0 m0 -1.8 a1.8 1.8 0 1 1 -1.3 .6'},o.kolk);
    return o;});
  E.bril=mk('g',{},K);
  E.bril.innerHTML='<path d="M33 39 L28 34" stroke="#20242e" stroke-width="2.6" stroke-linecap="round"/><path d="M87 39 L92 34" stroke="#20242e" stroke-width="2.6" stroke-linecap="round"/><rect x="34" y="33" width="22" height="15" rx="7" fill="#20242e"/><rect x="64" y="33" width="22" height="15" rx="7" fill="#20242e"/><path d="M56 38 Q60 36 64 38" stroke="#20242e" stroke-width="2.6" fill="none"/><path d="M38 37 l6 3" stroke="#5b6b86" stroke-width="2" stroke-linecap="round" opacity=".7"/><path d="M68 37 l6 3" stroke="#5b6b86" stroke-width="2" stroke-linecap="round" opacity=".7"/>';
  E.wbL=mk('path',{fill:'#a84a17'},K);E.wbR=mk('path',{fill:'#a84a17'},K);
  mk('circle',{cx:36,cy:56,r:6.5,fill:'url(#'+id+'wang)'},K);mk('circle',{cx:84,cy:56,r:6.5,fill:'url(#'+id+'wang)'},K);
  E.blos=mk('g',{fill:'#ff7a95'},K);mk('ellipse',{cx:37,cy:55,rx:7.5,ry:4.6},E.blos);mk('ellipse',{cx:83,cy:55,rx:7.5,ry:4.6},E.blos);
  mk('path',{d:'M54 49 Q60 45 66 49 Q64 57 60 58 Q56 57 54 49 Z',fill:NO},K);
  mk('path',{d:'M60 58 v3',stroke:NO,'stroke-width':1.8,'stroke-linecap':'round'},K);
  // mond
  var mcp=mk('clipPath',{id:id+'mond'},defs);E.mondClip=mk('path',{},mcp);
  E.mond=mk('path',{stroke:NO,'stroke-width':3,'stroke-linecap':'round','stroke-linejoin':'round'},K);
  var mb=mk('g',{'clip-path':'url(#'+id+'mond)'},K);
  E.tong=mk('ellipse',{fill:'#ff8a9e'},mb);E.tanden=mk('path',{fill:'#fff'},mb);
  E.zweet=mk('path',{d:'M0 -7 C3.4 -1.6 4.4 1.6 0 4.4 C-4.4 1.6 -3.4 -1.6 0 -7 Z',fill:'#7cc7ff'},K);
  E.traan=mk('path',{d:'M0 -5 C2.6 -1 3.4 1.4 0 3.6 C-3.4 1.4 -2.6 -1 0 -5 Z',fill:'#7cc7ff'},K);
  if(KL&&KL.kop){var kk=mk('g',{},K);kk.innerHTML=KL.kop;}
  E.wiebel=[];if(KL)(KL.wiebel||[]).forEach(function(w){var g=mk('g',{},K);g.innerHTML=w.svg;E.wiebel.push({el:g,p:w.p});});
  E.kopProps=mk('g',{},K);
  // armen (voor lijf en kop)
  E.arm=[0,1].map(function(i){var g=mk('g',{},svg);return {g:g,lijn:mk('path',{stroke:(KL&&KL.mouw)||OR,'stroke-width':11.5,'stroke-linecap':'round',fill:'none'},g),
    poot:mk('ellipse',{rx:6.3,ry:6.6,fill:(KL&&KL.hand)||OR},g),kussen:mk('ellipse',{rx:3.8,ry:2.9,fill:(KL&&KL.kussen)||CR,opacity:'.92'},g)};});
  E.figProps=mk('g',{},svg);E.rootProps=mk('g',{},svg);
  // veren voor naveren
  this.v={capeX:new Veer(0,60,5),capeY:new Veer(0,80,6),kop:new Veer(0,170,13),oorL:new Veer(0,230,9),oorR:new Veer(0,230,9),kwast:new Veer(0,70,4.5),
    hL:[new Veer(37,300,24),new Veer(103,300,24)],hR:[new Veer(83,300,24),new Veer(103,300,24)],
    staart:[0,1,2,3,4].map(function(i){return new Veer(0,150-i*18,9-i*.6);})};
  this.vorig={y:0,x:0,r:0,kop:0};this.t=0;
  this.knip={t:2+Math.random()*2,d:0};this.blik={t:1.5,x:0,y:0,dx:0,dy:0};
}
window.VonkPop=VonkPop;

// staat S: {x,y,r,sx,sy,hel, kr,kx,ky, oorL,oorR, st (staartstand), sw (kwispel), hL:[x,y], hR:[x,y], vL,vR (voet optillen), pet, gz:{gezicht}}
VonkPop.prototype.teken=function(S,dt){
  var E=this.e,V=this.v,me=this;dt=Math.min(dt||1/60,1/20);this.t+=dt;var T=this.t;
  // ── automatische laag: ademen, knipperen, rondkijken ──
  var adem=Math.sin(T*2.3)*.012;
  var kn=this.knip;kn.t-=dt;if(kn.t<=0&&kn.d<=0){kn.d=.15;kn.t=2.2+Math.random()*3.4;if(Math.random()<.22)kn.dubbel=.32;}
  var knipV=1;if(kn.d>0){kn.d-=dt;knipV=1-Math.sin((1-kn.d/.15)*Math.PI)*.96;}else if(kn.dubbel>0){kn.dubbel-=dt;if(kn.dubbel<=.15){var q=1-kn.dubbel/.15;knipV=1-Math.sin(q*Math.PI)*.96;}}
  var bl=this.blik;bl.t-=dt;if(bl.t<=0){bl.t=.9+Math.random()*2.4;bl.dx=(Math.random()-.5)*.36;bl.dy=(Math.random()-.5)*.2;}
  bl.x+=(bl.dx-bl.x)*Math.min(1,dt*22);bl.y+=(bl.dy-bl.y)*Math.min(1,dt*22);
  // ── lijf ──
  var vy=(S.y-this.vorig.y)/dt,vx=(S.x-this.vorig.x)/dt,vr=(S.r-this.vorig.r)/dt;this.vorig.y=S.y;this.vorig.x=S.x;this.vorig.r=S.r;
  var lucht=S.y<-3,rek=lucht?klem(-vy*.0007,-.08,.1):0;
  var sxr=S.sx;if(Math.abs(sxr)<.3)sxr=(sxr<0?-.3:.3);var sx=sxr*(1-rek*.7-adem*.6),sy=S.sy*(1+rek+adem),hel=S.hel||0,rr=S.r*Math.PI/180,c=Math.cos(rr),s=Math.sin(rr);
  var lijf=function(x,y){var h=110-y,nx=60+(x-60)*sx+hel*h/46,ny=110-h*sy,dx=nx-60,dy=ny-112;return [60+dx*c-dy*s+S.x,112+dx*s+dy*c+S.y];};
  this.klLijf.forEach(function(k){if(k.v)k.el.setAttribute('d',k.v(lijf));else{var q=lijf(k.c[0],k.c[1]);k.el.setAttribute('cx',r2(q[0]));k.el.setAttribute('cy',r2(q[1]));k.el.setAttribute('r',r2(k.c[2]*Math.abs(sx)));}});
  if(E.cape){var cdx=V.capeX.stap(klem(-vx*.09-hel*.4,-14,14)+Math.sin(T*2.4)*1.5,dt),cdy=V.capeY.stap(klem(vy*.05,-10,8),dt),gl=Math.sin(T*5.2)*1.6;
    E.cape.setAttribute('d',vonkCapePad(lijf,cdx,cdy,gl));E.capeIn.setAttribute('d',vonkCapePad(lijf,cdx*1.15,cdy+2.5,-gl*.8));}
  E.lijf.setAttribute('d',this.vLijf(lijf));E.buik.setAttribute('d',this.vBuik(lijf));E.lijfSch.setAttribute('d',this.vSch(lijf));
  // voeten: op de grond, behalve in de lucht of bij draaien
  var w=klem(Math.max(-S.y/6,Math.abs(S.r)/25),0,1);
  [[E.voetL,49,S.vL||0],[E.voetR,71,S.vR||0]].forEach(function(f){var vast=[60+(f[1]-60)*(1+(Math.abs(sx)-1)*.35)+S.x,109+Math.max(0,0)+Math.min(0,S.y)-f[2]],mee=lijf(f[1],109);
    var px=mix(vast[0],mee[0],w),py=mix(vast[1],mee[1]-f[2],w);f[0].setAttribute('transform','translate('+r2(px)+' '+r2(py)+') rotate('+r2(S.r*w)+') scale('+r2(sx<0?-1:1)+' 1)');});
  // schaduw
  var hoog=Math.max(0,-S.y);E.schaduw.setAttribute('cx',r2(60+S.x));E.schaduw.setAttribute('rx',r2(30*klem(1-hoog/80,.45,1.2)*(1+(Math.abs(sx)-1)*.5)));E.schaduw.setAttribute('opacity',r2(.13*klem(1-hoog/90,.4,1)));
  // ── kop (veert na) ──
  var kopDoel=(S.kr||0)-vr*.04-vx*.12;var kr=V.kop.stap(kopDoel,dt);
  var nek=lijf(60,66),ksx=Math.abs(sx)<1?sx:1+(sx-1)*.45,ksy=1+(sy-1)*.45;
  E.kop.setAttribute('transform','translate('+r2(nek[0]+(S.kx||0))+' '+r2(nek[1]+(S.ky||0))+') rotate('+r2(S.r+kr)+') scale('+r2(ksx*(S.ksx||1))+' '+r2(ksy*(S.ksy||1))+') translate(-60 -66)');
  var kv=(kr-this.vorig.kop)/dt;this.vorig.kop=kr;
  // oren: hangen na bij beweging
  var oL=V.oorL.stap((S.oorL||0)+vy*.05+kv*.06,dt),oR=V.oorR.stap((S.oorR||0)+vy*.05-kv*.06,dt);
  E.oorL.setAttribute('transform','rotate('+r2(oL)+' 33 24)');E.oorR.setAttribute('transform','rotate('+r2(-oR)+' 87 24)');
  if(E.pet){var pr=S.pet||0;E.pet.setAttribute('transform','rotate('+r2(pr)+' 60 15)');
    var kw=V.kwast.stap(-(S.r+kr+pr)*.7-vx*.25,dt)*Math.PI/180,kc=Math.cos(kw),ks=Math.sin(kw);
    var ex=60+15*kc-17*ks,ey=15+15*ks+17*kc,cx=60+14*kc-2*ks,cy=15+14*ks+2*kc;
    E.kwastHoek=kw;E.kwast.setAttribute('d','M60 15 Q'+r2(cx)+' '+r2(cy)+' '+r2(ex)+' '+r2(ey));E.kwastBol.setAttribute('cx',r2(ex));E.kwastBol.setAttribute('cy',r2(ey+1));}
  // ── staart: veerketting ──
  var basis=lijf(45,95),sw=(S.sw==null?1:S.sw),st=(S.st||0)+Math.sin(T*3.1)*6*sw;
  var hoek=172+S.r,pts=[basis],lens=[10,10.5,10,9,7.5],ww=[10,14,17,17.5,15,9];
  for(var i=0;i<5;i++){var doel=st*(.5+i*.25)-vx*.08*(i+1)-vr*.02*(i+1);var a=V.staart[i].stap(doel,dt);hoek+=(i?26:0)+a*.45;var hr=hoek*Math.PI/180,pp=pts[pts.length-1];pts.push([pp[0]+Math.cos(hr)*lens[i],pp[1]+Math.sin(hr)*lens[i]]);}
  if(sx<0){pts=pts.map(function(p){return [2*basis[0]-p[0],p[1]];});}
  E.staart.setAttribute('d',buisPad(pts,ww,0));E.staartPunt.setAttribute('d',buisPad(pts,ww.map(function(x){return x*.9;}),3.45));
  // ── armen: buigzaam ──
  [[0,'hL',40,-1],[1,'hR',80,1]].forEach(function(a){var doel=S[a[1]]||[a[0]?83:37,103];var hx=V[a[1]][0].stap(doel[0],dt),hy=V[a[1]][1].stap(doel[1],dt);
    var Sh=lijf(a[2],84),H=lijf(hx,hy),dx=H[0]-Sh[0],dy=H[1]-Sh[1],d=Math.hypot(dx,dy)||1,L=27,bocht=d<L?Math.sqrt(L*L/4-d*d/4):0;
    var nx=-dy/d,ny=dx/d;if(nx*a[3]<0||(Math.abs(nx)<.15&&ny<0)){nx=-nx;ny=-ny;}
    var mx=(Sh[0]+H[0])/2+nx*bocht,my=(Sh[1]+H[1])/2+ny*bocht,cx=2*mx-(Sh[0]+H[0])/2,cy=2*my-(Sh[1]+H[1])/2;
    var A=E.arm[a[0]];A.lijn.setAttribute('d','M'+r2(Sh[0])+' '+r2(Sh[1])+' Q'+r2(cx)+' '+r2(cy)+' '+r2(H[0])+' '+r2(H[1]));
    var rx=H[0]-cx,ry=H[1]-cy,rl=Math.hypot(rx,ry)||1;
    A.poot.setAttribute('cx',r2(H[0]));A.poot.setAttribute('cy',r2(H[1]));A.kussen.setAttribute('cx',r2(H[0]+rx/rl*2.4));A.kussen.setAttribute('cy',r2(H[1]+ry/rl*2.4));});
  if(E.wiebel.length){var wh=this.v.wieb=(this.v.wieb||new Veer(0,90,5));var wa=wh.stap(-(S.r+kr)*.9-vx*.3+(oL-oR)*.2,dt);
    E.wiebel.forEach(function(w){w.el.setAttribute('transform','rotate('+r2(wa)+' '+w.p[0]+' '+w.p[1]+')');});}
  E.figProps.setAttribute('transform','translate('+r2(S.x)+' '+r2(S.y)+') rotate('+r2(S.r)+' 60 112)');
  E.lijfProps.setAttribute('transform','translate('+r2(S.x)+' '+r2(S.y)+') rotate('+r2(S.r)+' 60 112)');
  // ── gezicht ──
  this.gezicht(S.gz||gezichtVan('blij'),knipV,bl,T);
};
// dikke buis langs punten (staart), vanaf index 'van' (in stukken van segmenten)
function buisPad(p,w,van){var L=[],R=[];var s0=Math.floor(van),fr=van-s0;
  for(var i=s0;i<p.length;i++){var a=p[Math.max(0,i-1)],b=p[Math.min(p.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d;
    var px=p[i][0],py=p[i][1],ww=w[i];if(i===s0&&fr){var q=p[i+1];px=mix(px,q[0],fr);py=mix(py,q[1],fr);ww=mix(w[i],w[i+1],fr);}
    L.push([px+nx*ww/2,py+ny*ww/2]);R.push([px-nx*ww/2,py-ny*ww/2]);}
  var e=p[p.length-1],q2=p[p.length-2],ex=e[0]+(e[0]-q2[0])*.75,ey=e[1]+(e[1]-q2[1])*.75;
  var s='M'+r2(L[0][0])+' '+r2(L[0][1]);for(var j=1;j<L.length;j++){var m=[(L[j-1][0]+L[j][0])/2,(L[j-1][1]+L[j][1])/2];s+=' Q'+r2(L[j-1][0])+' '+r2(L[j-1][1])+' '+r2(m[0])+' '+r2(m[1]);}
  s+=' Q'+r2(L[L.length-1][0])+' '+r2(L[L.length-1][1])+' '+r2(ex)+' '+r2(ey);
  s+=' Q'+r2(R[R.length-1][0])+' '+r2(R[R.length-1][1])+' ';var rr=R.slice().reverse();s+=r2((rr[0][0]+rr[1][0])/2)+' '+r2((rr[0][1]+rr[1][1])/2);
  for(var k=1;k<rr.length-1;k++){s+=' Q'+r2(rr[k][0])+' '+r2(rr[k][1])+' '+r2((rr[k][0]+rr[k+1][0])/2)+' '+r2((rr[k][1]+rr[k+1][1])/2);}
  s+=' L'+r2(rr[rr.length-1][0])+' '+r2(rr[rr.length-1][1])+' Z';return s;}

VonkPop.prototype.gezicht=function(G,knipV,bl,T){
  var E=this.e;
  E.oog.forEach(function(o){var cx=o.cx,cy=41,zij=o.zij,binnen=-zij;
    var wijd=G.wijd,rx=9*(1+.28*wijd),ry=10.5*(1+.22*wijd);
    var open=G.open*knipV,blij=G.blij;if(zij>0&&G.wink){open=mix(open,0,G.wink);blij=mix(blij,1,G.wink);}
    o.clip.setAttribute('cx',cx);o.clip.setAttribute('cy',cy);o.clip.setAttribute('rx',r2(rx));o.clip.setAttribute('ry',r2(ry));
    o.wit.setAttribute('cx',cx);o.wit.setAttribute('cy',cy);o.wit.setAttribute('rx',r2(rx));o.wit.setAttribute('ry',r2(ry));
    var pr=5.4*G.ps*(1-.18*wijd),px=klem(G.px+bl.x,-1,1),py=klem(G.py+.09+bl.y,-1,1);
    var pcx=cx+px*(rx-pr-1.2)*.85,pcy=cy+py*(ry-pr-1.2)*.8;
    o.pup.setAttribute('cx',r2(pcx));o.pup.setAttribute('cy',r2(pcy));o.pup.setAttribute('r',r2(pr));
    o.gl1.setAttribute('cx',r2(pcx+2.1*G.ps));o.gl1.setAttribute('cy',r2(pcy-2.7*G.ps));o.gl1.setAttribute('r',r2(2.2*Math.max(.7,G.ps)));
    o.gl2.setAttribute('cx',r2(pcx-1.8));o.gl2.setAttribute('cy',r2(pcy+2.5));o.gl2.setAttribute('r',1.1);
    // bovenlid (met kanteling: boos = binnenkant omlaag)
    var dicht=1-open,yl=cy-ry-1+(ry*1.35+1)*dicht,kt=G.kantel*5.5,yB=yl+kt,yU=yl-kt*.5,xB=cx+binnen*13,xU=cx-binnen*13,ym=(yB+yU)/2+2.4*(open<.98?1:0);
    o.boven.setAttribute('d','M'+r2(xU)+' '+r2(cy-ry-9)+' L'+r2(xB)+' '+r2(cy-ry-9)+' L'+r2(xB)+' '+r2(yB)+' Q'+cx+' '+r2(ym)+' '+r2(xU)+' '+r2(yU)+' Z');
    var dichtB=klem(dicht*3-.15,0,1)+klem(G.kantel*1.2,0,.9);o.lijnB.setAttribute('d','M'+r2(cx-binnen*Math.min(rx,9.5))+' '+r2(mix(yU,yB,.08))+' Q'+cx+' '+r2(ym)+' '+r2(cx+binnen*Math.min(rx,9.5))+' '+r2(mix(yB,yU,.08)));
    o.lijnB.setAttribute('opacity',r2(klem(dichtB,0,1)*klem(1-blij*1.4+G.kantel,0,1)));
    // onderlid (blij = lachoogjes)
    var zak=dicht*ry*.55*(1-blij),ye=cy+ry*.92-blij*ry*.55-zak,yc=cy+ry+2-blij*ry*2.35-zak;
    o.onder.setAttribute('d','M'+(cx-14)+' '+r2(cy+ry+8)+' L'+(cx-14)+' '+r2(ye)+' Q'+cx+' '+r2(yc)+' '+(cx+14)+' '+r2(ye)+' L'+(cx+14)+' '+r2(cy+ry+8)+' Z');
    var xo=Math.min(rx,9)-.5;o.lijnO.setAttribute('d','M'+r2(cx-xo)+' '+r2(mix(ye,yc,.18)+1)+' Q'+cx+' '+r2(yc+.5)+' '+r2(cx+xo)+' '+r2(mix(ye,yc,.18)+1));
    o.lijnO.setAttribute('opacity',r2(klem((blij-.35)*2.4,0,1)));
    // hartjes/draaikolk
    var h=G.hart;o.hart.setAttribute('transform','translate('+cx+' 41) scale('+r2(h*(1.35+Math.sin(T*9)*.08))+')');o.hart.setAttribute('opacity',h>.02?1:0);
    o.wit.setAttribute('opacity',r2(1-h));o.pup.setAttribute('opacity',r2(1-h));
    var dz=G.duizel;o.kolk.setAttribute('transform','translate('+cx+' 41) rotate('+r2(T*480*zij)+') scale('+r2(dz)+')');o.kolk.setAttribute('opacity',dz>.02?1:0);
  });
  E.bril.setAttribute('transform','translate(0 '+r2((1-G.bril)*-26)+')');E.bril.setAttribute('opacity',r2(klem(G.bril*1.6,0,1)));
  // wenkbrauwen (plukje vacht)
  [[E.wbL,46.5,1],[E.wbR,73.5,-1]].forEach(function(b){var cx=b[1],bin=b[2],y=28.5+G.by-(G.wijd*3);
    var ix=cx+bin*6.3,iy=y+G.bt*3,ux=cx-bin*6.3,uy=y-G.bt*1.6,qx=cx,qy=y-G.bc*2.2-(G.bt<0?-G.bt*1.4:0);
    b[0].setAttribute('d','M'+r2(ux)+' '+r2(uy)+' Q'+r2(qx)+' '+r2(qy-2.3)+' '+r2(ix)+' '+r2(iy)+' Q'+r2(qx)+' '+r2(qy+2.1)+' '+r2(ux)+' '+r2(uy)+' Z');b[0].setAttribute('opacity',r2(G.bo));});
  E.blos.setAttribute('opacity',r2(G.bl*.6));
  // mond
  var mw=G.mw,ms=G.ms,mo=G.mo,mx=G.mx,yL=60-ms*3+mx*2.2,yR=60-ms*3-mx*2.2,xL=60-mw,xR=60+mw,uc=60+ms*5-mo*1.2,lc=uc+mo*20+Math.max(ms,0)*3.5;
  var dicht=mo<.07,d='M'+r2(xL)+' '+r2(yL)+' Q60 '+r2(uc)+' '+r2(xR)+' '+r2(yR);
  if(!dicht)d+=' Q60 '+r2(lc)+' '+r2(xL)+' '+r2(yL)+' Z';
  E.mond.setAttribute('d',d);E.mond.setAttribute('fill',dicht?'none':NO);E.mond.setAttribute('stroke-width',3);E.mondClip.setAttribute('d',d);
  var bodem=(yL+yR)/4+lc/2;E.tong.setAttribute('cx',r2(60+mx*1.5));E.tong.setAttribute('cy',r2(bodem-1.4));E.tong.setAttribute('rx',r2(mw*.55));E.tong.setAttribute('ry',r2(3.8));
  E.tong.setAttribute('opacity',dicht?0:r2(G.mt));
  E.tanden.setAttribute('d','M'+r2(xL)+' '+r2(yL-2)+' Q60 '+r2(uc-2)+' '+r2(xR)+' '+r2(yR-2)+' L'+r2(xR)+' '+r2(yR+2.2)+' Q60 '+r2(uc+2.4)+' '+r2(xL)+' '+r2(yL+2.2)+' Z');E.tanden.setAttribute('opacity',dicht?0:r2(G.mtt));
  // zweet en traan
  var zv=(T*1.3)%1;E.zweet.setAttribute('transform','translate(88 '+r2(20+zv*10)+') scale('+r2(G.zweet*(zv<.85?1:(1-zv)/.15))+')');
  var tv=(T*.8)%1;E.traan.setAttribute('transform','translate(42 '+r2(50+tv*16)+') scale('+r2(G.traan*(tv<.8?1:(1-tv)/.2))+')');
};
})();
