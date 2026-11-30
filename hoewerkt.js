// ═══════ HOE WERKT SLAGIO (hoewerkt.js) ═══════
// Rondleiding in slides, geopend via showIntroModal() (menu "Hoe werkt Slagio?", info-knop
// op de home). Zelfde taal als het menu: nachtblauwe kop met gloed in de niveaukleur, Vonk
// die per slide een scène speelt (vonk-acts.js), dikke tegels met de tekeningen uit _MS_ART.
// Elke tegel brengt je meteen naar dat onderdeel. Vegen, pijltjestoetsen en Escape werken.
// Events: hoewerkt_open, hoewerkt_klaar (met slide), hoewerkt_ga (met doel).

(function(){
'use strict';
var SLIDES=[
  {g:'leer',vonk:'hallo',titel:'Welkom bij Slagio',kort:'Zo werkt het',
   tekst:'Slagio helpt je je eindexamen halen, stap voor stap en gratis. Ik ben Vonk, ik help je onderweg.',
   tegels:[['examens','Al je examenvakken','per domein en leerdoel',"openExamenBieb()"],['voortgang','Je ziet waar je staat','per leerdoel',"openRapport()"],['toetsen','Een plan voor je toets','elke dag wat je moet doen',"openDoelen()"]]},
  {g:'leer',vonk:'denken',titel:'Oefenen per leerdoel',kort:'Oefenen',
   tekst:'Kies een vak en een onderwerp. De quiz past zich aan je aan: na een fout krijg je eerst een makkelijkere vraag over hetzelfde. Na afloop laat ik zien waar het misging.',
   tegels:[['trainer','Snel oefenen','10 vragen, past zich aan',"startStreakQuiz()"],['fouten','Foutenboek','je fouten komen terug',"openFoutenboek()",'ms-rood'],['herhalen','Herhalen','op het juiste moment',"openHerhalen()"]]},
  {g:'leer',vonk:'lezen',titel:'Samenvattingen die je afvinkt',kort:'Lezen',
   tekst:'Elke samenvatting heeft figuren, formules met uitleg per letter en een vinkje per deel. Zoek je iets? Vraag het Slagio vindt het in alle stof.',
   tegels:[['mijnstof','Mijn stof','jouw samenvatting wordt een quiz',"openMijnStof('stof')"],['vonk','Vraag het Slagio','zoek in alle stof',"openZoek()"],['vonk','Vraag Vonk','als je er niet uitkomt',"openVonkChat()"]]},
  {g:'plan',vonk:'vuur',titel:'Plan je toets of examen',kort:'Plannen',
   tekst:'Vertel wanneer je toets is en welk hoofdstuk. Slagio maakt elke dag een plan dat in je tijd past: eerst lezen, dan oefenen, op tijd herhalen en een proeftoets de dag ervoor.',
   tegels:[['toetsen','Mijn toetsen','plan een toets of examen',"openDoelen()"],['rooster','Rooster','al je examendata',"show('sc-schedule');renderSchedule()"],['plan','Studieplan','per week',"show('sc-studieplan');renderStudieplan()"]]},
  {g:'plan',vonk:'trots',titel:'Zie wat je beheerst',kort:'Voortgang',
   tekst:'Per leerdoel zie je of je het beheerst, bijna hebt of nog moet oefenen. Wat wegzakt, zet Slagio voor je klaar om te herhalen.',
   tegels:[['voortgang','Voortgang','tot op leerdoel',"openRapport()"],['cijfers','Cijfers','reken je eindcijfer uit',"show('sc-calc');setTimeout(function(){try{prefillCalcFromSaved()}catch(e){}},50)"]]},
  {g:'leer',vonk:'denken',titel:'Oefen met echte examens',kort:'Examens',
   tekst:'Alle oude examens per vak, echte CE-vragen met modelantwoord en puntenverdeling, en een proefexamen met klok, zoals in de examenzaal.',
   tegels:[['examens','Examenbibliotheek','per vak en jaar',"openExamenBieb()"],['trainer','Examentrainer','je verwachte cijfer',"openExamentrainer()"]]},
  {g:'spel',vonk:'hoera',titel:'Spelen en verdienen',kort:'Spelen',
   tekst:'Met elke quiz verdien je XP en munten. Houd je streak vast, klim in de weekwedstrijd, speel Clash of bouw je eigen Kingdom met wat je weet.',
   tegels:[['wedstrijd','Weekwedstrijd','deze week',"openLeague()"],['arcade','Arcade','Clash, Kingdom en minigames',"arcadeOpen()"],['winkel','Winkel','kleding en outfits voor mij',"openShop()"]]},
  {g:'leer',vonk:'liefde',titel:'Klaar om te beginnen',kort:'Start',eind:true,
   tekst:'Begin met een korte quiz, dan zie je meteen waar je staat. Met een account staat alles op elk apparaat: je voortgang, je plan en je kleding voor mij.',
   tegels:[]}
];
var H={i:0,act:null,x0:null};
function art(n){if(n==='vonk')return '<span class="ms-art ms-art-vonk">'+(typeof mascotSVG==='function'?mascotSVG('kijk',44):'')+'</span>';return '<span class="ms-art">'+(typeof _msArt==='function'?_msArt(n):'')+'</span>';}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}

window.hwsOpen=function(start){
  var el=document.getElementById('hws');
  if(!el){el=document.createElement('div');el.id='hws';el.className='hws';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Hoe werkt Slagio?');document.body.appendChild(el);}
  H.i=start||0;
  el.innerHTML='<div class="hws-ach" onclick="hwsSluit()"></div><div class="hws-kaart" tabindex="-1">'+
    '<div class="hws-kop"><div class="hws-balk">'+SLIDES.map(function(s,i){return '<button class="hws-seg" onclick="hwsGa('+i+')" aria-label="'+esc(s.kort)+'"><i></i></button>';}).join('')+'</div>'+
    '<button class="hws-x" onclick="hwsSluit()" aria-label="Sluiten"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>'+
    '<div class="hws-podium"><div class="hws-vonk" id="hws-vonk"></div><div class="hws-zweef" id="hws-zweef"></div></div></div>'+
    '<div class="hws-body" id="hws-body"></div>'+
    '<div class="hws-voet"><button class="hws-terug" id="hws-terug" onclick="hwsStap(-1)">Terug</button><button class="hws-volg" id="hws-volg" onclick="hwsStap(1)">Volgende</button></div></div>';
  requestAnimationFrame(function(){el.classList.add('open');});
  var k=el.querySelector('.hws-kaart');
  k.addEventListener('touchstart',function(e){H.x0=e.touches[0].clientX;H.y0=e.touches[0].clientY;},{passive:true});
  k.addEventListener('touchend',function(e){if(H.x0==null)return;var dx=e.changedTouches[0].clientX-H.x0,dy=e.changedTouches[0].clientY-H.y0;H.x0=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4)hwsStap(dx<0?1:-1);},{passive:true});
  document.addEventListener('keydown',toets);
  render(0);
  try{k.focus({preventScroll:true});}catch(e){}
  try{if(typeof trackEvent==='function')trackEvent('hoewerkt_open',{});}catch(e){}
};
function toets(e){var el=document.getElementById('hws');if(!el||!el.classList.contains('open'))return;
  if(e.key==='Escape'){e.preventDefault();hwsSluit();}else if(e.key==='ArrowRight'){hwsStap(1);}else if(e.key==='ArrowLeft'){hwsStap(-1);}}
window.hwsStap=function(d){var n=H.i+d;if(n>=SLIDES.length){hwsSluit(true);return;}if(n<0)return;H.i=n;render(d);};
window.hwsGa=function(i){var d=i>H.i?1:-1;H.i=i;render(d);};
window.hwsDoe=function(code,doel){hwsSluit();try{if(typeof trackEvent==='function')trackEvent('hoewerkt_ga',{doel:doel});}catch(e){}
  setTimeout(function(){try{(new Function(code))();}catch(e){}},260);};
window.hwsSluit=function(klaar){var el=document.getElementById('hws');if(!el)return;
  try{if(H.act)H.act.stop(true);}catch(e){}H.act=null;
  el.classList.remove('open');el.classList.add('dicht');document.removeEventListener('keydown',toets);
  try{localStorage.setItem('slagio_seen_intro_v2','1');}catch(e){}
  try{if(typeof trackEvent==='function')trackEvent('hoewerkt_klaar',{slide:H.i+1,af:!!klaar});}catch(e){}
  setTimeout(function(){el.remove();},380);};
function render(richting){
  var el=document.getElementById('hws');if(!el)return;var s=SLIDES[H.i];
  el.className='hws open ms-g-'+s.g;
  [].forEach.call(el.querySelectorAll('.hws-seg'),function(b,i){b.classList.toggle('af',i<H.i);b.classList.toggle('nu',i===H.i);});
  var body=document.getElementById('hws-body');
  var tegels=s.tegels.map(function(t,i){return '<button class="ms-tegel hws-tegel'+(t[4]?' '+t[4]:'')+'" style="--j:'+i+'" onclick="hwsDoe(\''+t[3].replace(/'/g,"\\'")+'\',\''+t[0]+'\')">'+art(t[0])+'<span class="ms-tt"><b>'+esc(t[1])+'</b><small>'+esc(t[2])+'</small></span><span class="hws-pijl" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></span></button>';}).join('');
  var eind=s.eind?'<div class="hws-eind"><button class="hws-groot" onclick="hwsDoe(\'startStreakQuiz()\',\'start\')">Begin met oefenen</button>'+
    '<button class="hws-tweede" onclick="hwsDoe(\'doelPlan()\',\'plan\')">Plan een toets</button>'+
    ((typeof currentUser!=='undefined'&&currentUser)?'':'<button class="hws-link" onclick="hwsDoe(\'show(&quot;sc-auth&quot;)\',\'account\')">Maak een account</button>')+'</div>':'';
  body.innerHTML='<div class="hws-in hws-in-'+(richting<0?'l':'r')+'"><div class="hws-oog">'+(H.i+1)+' van '+SLIDES.length+' · '+esc(s.kort)+'</div><h2 class="hws-titel">'+esc(s.titel)+'</h2><p class="hws-tekst">'+esc(s.tekst)+'</p>'+
    (tegels?'<div class="hws-tegels">'+tegels+'</div>':'')+eind+'</div>';
  body.scrollTop=0;
  // zwevende tekeningen in de kop
  var z=document.getElementById('hws-zweef');
  z.innerHTML=s.tegels.slice(0,3).map(function(t,i){return '<span class="hws-z hws-z'+i+'">'+(t[0]==='vonk'?'':(typeof _msArt==='function'?_msArt(t[0]):''))+'</span>';}).filter(function(x){return x.indexOf('<svg')>=0;}).join('');
  // Vonk speelt de scène van deze slide
  var v=document.getElementById('hws-vonk');
  try{if(H.act)H.act.stop(true);}catch(e){}H.act=null;
  v.innerHTML=typeof mascotSVG==='function'?mascotSVG(s.eind?'feest':'blij',150):'';
  setTimeout(function(){if(SLIDES[H.i]!==s||typeof vonkAct!=='function')return;H.act=vonkAct(v,s.vonk,{loop:true});},s===SLIDES[0]?420:180);
  var t=document.getElementById('hws-terug'),n=document.getElementById('hws-volg');
  t.style.visibility=H.i?'visible':'hidden';n.textContent=s.eind?'Sluiten':H.i===SLIDES.length-2?'Laatste':'Volgende';n.classList.toggle('hws-zacht',!!s.eind);
}
// "Hoe werkt Slagio?" opent voortaan deze slides.
window.showIntroModal=function(){hwsOpen(0);};
})();
