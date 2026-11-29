// ═══════ DOELEN: TOETS OF EXAMEN PLANNEN ═══════
// "Waar leer je voor?" Een doel = een toets van school of het centraal examen, met een
// datum, een doelcijfer en de stof die erin valt (leerdoelen; domeinen zonder leerdoelen
// tellen als één geheel). Slagio plant elke dag een paar stappen tot de datum, op basis
// van de beheersing per leerdoel (ldMastery). Geen AI: alles draait op de eigen stof.
//
// Opslag per niveau: lvlCol('slagio_doelen') = {d:[doel]}
//   doel = {id, soort:'toets'|'examen', vakId, titel, sub, units:[{d,l,n}], datum, cijfer,
//           min, ts, plan:{'YYYY-MM-DD':[taak]}, log:{'YYYY-MM-DD':[taakId]},
//           instap:{pct,cijfer,ts}|null, proef:{pct,cijfer,ts}|null, echt:number|null, af:bool}
//   taak = {id, t:'instap'|'lees'|'oefen'|'herhaal'|'examen'|'proef', u:unitId, n:naam, min}
// Ingangen: rij in het Vandaag-blok (doelHubItems/doelHubKaart, lb.js), tegel Mijn toetsen
// in het menu (openDoelen), knop Toets plannen op de vakpagina en het leerdoelenscherm.

(function(){
var KEY='slagio_doelen';
function _k(){return (typeof lvlCol==='function')?lvlCol(KEY):KEY;}
function _esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function _laad(){try{var o=JSON.parse(localStorage.getItem(_k())||'{}');if(!o||!Array.isArray(o.d))o={d:[]};return o;}catch(e){return {d:[]};}}
function _bewaar(o){try{localStorage.setItem(_k(),JSON.stringify(o));}catch(e){}}
function _ev(t,m){try{if(typeof trackEvent==='function')trackEvent(t,m||{});}catch(e){}}
function _vandaag(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function _dag(s){var p=String(s).split('-');return new Date(+p[0],+p[1]-1,+p[2]);}
function _iso(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function _dagenTot(datum){return Math.round((_dag(datum)-_dag(_vandaag()))/864e5);}
var MAAND=['jan','feb','mrt','apr','mei','jun','jul','aug','sep','okt','nov','dec'];
var DAGN=['zo','ma','di','wo','do','vr','za'];
var DAGL=['zondag','maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag'];
function _datumKort(s){var d=_dag(s);return DAGN[d.getDay()]+' '+d.getDate()+' '+MAAND[d.getMonth()];}
function _cijferTxt(c){return (Math.round(c*10)/10).toFixed(1).replace('.',',');}
function _art(n){return (typeof _msArt==='function')?_msArt(n):'';}
function _vak(id){try{return getVK().find(function(v){return v.id===id;})||null;}catch(e){return null;}}
function _kal(datum,extra){var d=_dag(datum);return '<span class="dl-kal'+(extra?' '+extra:'')+'"><i>'+MAAND[d.getMonth()]+'</i><b>'+d.getDate()+'</b></span>';}

// ── Eenheden: leerdoelen (of het domein als geheel) ──
function _unitsVanDomein(vak,dom){
  if(dom.leerdoelen&&dom.leerdoelen.length)return dom.leerdoelen.map(function(l){return {d:dom.id,l:l.id,n:l.naam};});
  return [{d:dom.id,l:null,n:dom.naam}];
}
function _uid(u){return u.l||u.d;}
function _uObj(vak,u){
  var dom=(vak.domeinen||[]).find(function(d){return d.id===u.d;});if(!dom)return null;
  if(u.l)return (dom.leerdoelen||[]).find(function(l){return l.id===u.l;})||null;
  return dom;
}
function _m(vakId,u){try{return ldMastery(vakId,{id:_uid(u),naam:u.n});}catch(e){return {hasData:false,score:0,band:'none'};}}
function _status(m){if(!m||!m.hasData)return 'niet';if(m.score>=0.8)return 'goed';if(m.score>=0.6)return 'bijna';return 'zwak';}

// Stand van een doel: beheerst, gemiddelde en de cijferschatting.
function doelStand(d){
  var n=d.units.length,goed=0,bijna=0,niet=0,som=0,metData=0;
  d.units.forEach(function(u){var m=_m(d.vakId,u),s=_status(m);if(s==='goed')goed++;else if(s==='bijna')bijna++;else if(s==='niet')niet++;
    if(m.hasData){metData++;som+=m.score;}else som+=0.3;});
  var kennis=n?som/n:0;
  var cijfer=Math.max(1,Math.min(10,1+9*kennis));
  var onbekend=metData===0&&!d.instap;
  if(d.instap&&metData===0)cijfer=d.instap.cijfer;
  return {n:n,goed:goed,bijna:bijna,niet:niet,cijfer:cijfer,onbekend:onbekend,dagen:_dagenTot(d.datum)};
}

// ── Planner: de stappen van vandaag ──
// Zwakste en nog niet geoefende leerdoelen eerst; wat beheerst is maar wegzakt komt terug
// als herhaling; in de laatste dagen examenvragen en op de dag ervoor een proeftoets.
function _heeftVragen(vak,u,soort){var o=_uObj(vak,u);if(!o)return false;var a=soort==='oe'?o.oe:o.sv;if(a&&a.length)return true;return (soort==='oe'?(o.nOe||0):(o.nSv||0))>0;}
function _maakPlan(d){
  var vak=_vak(d.vakId);if(!vak)return [];
  var st=doelStand(d),dagen=st.dagen,budget=d.min||20,taken=[],tijd=0;
  var voeg=function(t){if(tijd>=budget&&taken.length>=2)return false;taken.push(t);tijd+=t.min;return true;};
  if(dagen<0)return [];
  if(dagen===0)return [{id:'toets',t:'toets',u:'',n:'Vandaag is je toets',min:0}];
  var ongeoefend=d.units.filter(function(u){return !_m(d.vakId,u).hasData;}).length;
  if(!d.instap&&ongeoefend>=Math.ceil(d.units.length/2)&&d.units.length>=2)voeg({id:'instap',t:'instap',u:'',n:'Instaptoets: wat kun je al?',min:8});
  if(dagen===1&&!(d.proef&&d.proef.ts&&_iso(new Date(d.proef.ts))===_vandaag()))voeg({id:'proef',t:'proef',u:'',n:'Proeftoets op maat',min:15});
  var lijst=d.units.map(function(u){var m=_m(d.vakId,u);return {u:u,m:m,s:_status(m)};});
  // herhalen: beheerst maar al een week niet geoefend
  lijst.filter(function(x){return x.s==='goed'&&x.m.decayDays!=null&&x.m.decayDays>=6;}).slice(0,1).forEach(function(x){
    if(_heeftVragen(vak,x.u,'sv'))voeg({id:'herhaal-'+_uid(x.u),t:'herhaal',u:_uid(x.u),d:x.u.d,n:x.u.n,min:4});});
  var nodig=lijst.filter(function(x){return x.s!=='goed';}).sort(function(a,b){
    var ra=a.s==='niet'?0.42:a.m.score,rb=b.s==='niet'?0.42:b.m.score;return ra-rb;});
  for(var i=0;i<nodig.length&&tijd<budget;i++){
    var x=nodig[i],id=_uid(x.u);
    if(x.s==='niet'){if(!voeg({id:'lees-'+id,t:'lees',u:id,d:x.u.d,n:x.u.n,min:6}))break;
      if(_heeftVragen(vak,x.u,'sv'))voeg({id:'oefen-'+id,t:'oefen',u:id,d:x.u.d,n:x.u.n,min:6});}
    else{if(_heeftVragen(vak,x.u,'sv'))voeg({id:'oefen-'+id,t:'oefen',u:id,d:x.u.d,n:x.u.n,min:6});
      if(dagen<=4&&x.s==='zwak'&&_heeftVragen(vak,x.u,'oe'))voeg({id:'examen-'+id,t:'examen',u:id,d:x.u.d,n:x.u.n,min:7});}
  }
  if(!taken.length){ // alles beheerst: blijf scherp
    var oud=lijst.slice().sort(function(a,b){return (b.m.decayDays||0)-(a.m.decayDays||0);})[0];
    if(oud&&_heeftVragen(vak,oud.u,'sv'))taken.push({id:'herhaal-'+_uid(oud.u),t:'herhaal',u:_uid(oud.u),d:oud.u.d,n:oud.u.n,min:5});
  }
  return taken.slice(0,4);
}
function doelVandaag(d){
  var v=_vandaag();d.plan=d.plan||{};d.log=d.log||{};
  if(!d.plan[v]){d.plan[v]=_maakPlan(d);
    // oude dagen opruimen (alleen de log blijft)
    Object.keys(d.plan).forEach(function(k){if(k<v)delete d.plan[k];});
    _slaOp(d);}
  var af=d.log[v]||[];
  return d.plan[v].map(function(t){return Object.assign({},t,{af:af.indexOf(t.id)>=0});});
}
function _slaOp(d){var o=_laad(),i=o.d.findIndex(function(x){return x.id===d.id;});if(i>=0)o.d[i]=d;else o.d.push(d);_bewaar(o);}
function doelActief(){var o=_laad();var lijst=o.d.filter(function(d){return !d.af&&_dagenTot(d.datum)>=-3;});
  lijst.sort(function(a,b){return a.datum<b.datum?-1:1;});return lijst;}
function _vind(id){return _laad().d.find(function(d){return d.id===id;})||null;}
function _markeer(d,taakId){
  var v=_vandaag();d.log=d.log||{};d.log[v]=d.log[v]||[];
  if(d.log[v].indexOf(taakId)>=0)return;
  d.log[v].push(taakId);_slaOp(d);
  var plan=(d.plan&&d.plan[v])||[];var klaar=plan.length&&plan.every(function(t){return d.log[v].indexOf(t.id)>=0;});
  _ev('doel_stap',{t:taakId.split('-')[0],klaar:!!klaar});
  if(klaar){try{if(typeof addXP==='function')addXP(15);}catch(e){}
    try{if(typeof showToast==='function')showToast('Alles van vandaag gedaan. Morgen staat je volgende stap klaar.');}catch(e){}}
}

// ── Stappen uitvoeren ──
function _naarVak(vakId,cb){
  if(typeof ensureVakData==='function'&&typeof vakHydrated==='function'&&!vakHydrated(APP_LEVEL,vakId)){
    try{if(typeof vonkLoading==='function')vonkLoading('Stof laden…');}catch(e){}
    ensureVakData(APP_LEVEL,vakId,function(){try{if(typeof vonkLoadingHide==='function')vonkLoadingHide();}catch(e){}_naarVak(vakId,cb);});return;}
  var vak=_vak(vakId);if(!vak)return;ST.vak=vak;cb(vak);
}
window.doelStap=function(doelId,taakId){
  var d=_vind(doelId);if(!d)return;
  var t=(doelVandaag(d)||[]).find(function(x){return x.id===taakId;});if(!t)return;
  window._doelBezig={doel:d.id,taak:t.id,u:t.u,t:t.t};
  if(t.t==='instap'||t.t==='proef'){_doelToets(d,t.t);return;}
  if(t.t==='toets'){openDoel(d.id);return;}
  _naarVak(d.vakId,function(vak){
    var u=d.units.find(function(x){return _uid(x)===t.u;});if(!u)return;
    if(t.t==='lees'){
      _markeer(d,t.id);
      try{ST.vak=vak;if(u.l&&typeof openDomein==='function')openDomein(u.l);else if(typeof openDomein==='function')openDomein(u.d);}catch(e){}
      return;}
    var obj=_uObj(vak,u);if(!obj)return;
    ST.domein=obj;
    try{if(typeof startQ==='function')startQ(t.t==='examen'?'oud':'snel');}catch(e){}
  });
};
// Instaptoets en proeftoets: een quiz over alle leerdoelen van het doel.
function _doelToets(d,soort){
  _naarVak(d.vakId,function(vak){
    var mix=function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var x=a[i];a[i]=a[j];a[j]=x;}return a;};
    var totaal=soort==='proef'?15:10,per=Math.max(1,Math.ceil(totaal/Math.max(1,d.units.length))),qs=[];
    d.units.forEach(function(u){var o=_uObj(vak,u);var pool=((o&&o.sv)||[]).filter(function(q){var o=q&&(q.o||q.a);return o&&o.length>=2&&typeof q.c==='number';});
      mix(pool).slice(0,per).forEach(function(q){qs.push(Object.assign({},q,{_du:_uid(u)}));});});
    qs=mix(qs).slice(0,totaal);
    if(qs.length<4){try{if(typeof showToast==='function')showToast('Voor deze stof zijn nog te weinig vragen voor een toets.');}catch(e){}return;}
    var titel=soort==='proef'?'Proeftoets':'Instaptoets';
    ST.vak=vak;ST.domein={id:'doel-'+d.id,naam:titel+' · '+d.titel,sv:qs};
    ST.mode='snel';ST.isFoutenboek=true;ST.isDailyChallenge=false;ST.adaptive=false;ST._vonkTest=null;
    ST.idx=0;ST.score=0;ST.antwrd=[];ST.tijdPerVraag=[];ST.combo=0;ST.xpThisRound=0;ST.flagged=new Set();ST._interShown={};
    ST.vragen=qs;ST.shuffleMaps=qs.map(function(q){return mix((q.o||q.a).map(function(_,i){return i;}));});
    ST._doelToets={doel:d.id,soort:soort};
    try{clearQuizDraft();}catch(e){}
    var meta=document.getElementById('qmeta');if(meta)meta.textContent=titel+' · '+d.titel;
    var scq=document.getElementById('sc-quiz');if(scq)scq.classList.remove('oud-mode');
    show('sc-quiz');
    try{playSound('start');}catch(e){}
    try{if(typeof _showQuizVonk==='function')_showQuizVonk();}catch(e){}
    var skel=document.getElementById('quiz-skeleton'),body=document.getElementById('qbody-inner');
    if(skel&&body){skel.style.display='flex';body.style.display='none';}
    requestAnimationFrame(function(){requestAnimationFrame(function(){if(skel)skel.style.display='none';if(body)body.style.display='';if(typeof toonV==='function')toonV();});});
    _ev(soort==='proef'?'doel_proeftoets_start':'doel_instap_start',{n:qs.length});
  });
}
// Na elke quiz: stap afvinken; na een instap- of proeftoets de uitslag verwerken.
function _naQuiz(){
  try{
    var dt=ST._doelToets;
    if(dt){ST._doelToets=null;
      var d=_vind(dt.doel);if(!d)return;
      var goed=0,tot=0,perU={};
      (ST.antwrd||[]).forEach(function(a,i){if(!a)return;var q=ST.vragen[a.vi!=null?a.vi:i];if(!q)return;tot++;var ok=(a.pts||0)>=1;if(ok)goed++;
        var u=q._du;if(u){perU[u]=perU[u]||{g:0,n:0};perU[u].n++;if(ok)perU[u].g++;}});
      if(!tot)return;
      var pct=goed/tot,cijfer=Math.max(1,Math.min(10,1+9*pct));
      // eerste meting per leerdoel: alleen voor leerdoelen zonder eerdere score
      if(dt.soort==='instap'){var p={};try{p=getProgress();}catch(e){}
        Object.keys(perU).forEach(function(u){var k=d.vakId+'_'+u+'_snel';if(!p[k]&&perU[u].n>=1){try{saveProgress(d.vakId,u,'snel',perU[u].g,perU[u].n);}catch(e){}}});}
      d[dt.soort]={pct:pct,cijfer:cijfer,goed:goed,tot:tot,ts:Date.now()};
      _slaOp(d);_markeer(d,dt.soort);
      _ev(dt.soort==='proef'?'doel_proeftoets':'doel_instap',{pct:Math.round(pct*100),doel:d.cijfer});
      setTimeout(function(){try{if(typeof showToast==='function')showToast(dt.soort==='proef'?'Proeftoets: '+goed+' van '+tot+' goed, ongeveer een '+_cijferTxt(cijfer)+'.':'Instaptoets: '+goed+' van '+tot+' goed. Je weg is bijgewerkt.');}catch(e){}},900);
      return;}
    var b=window._doelBezig;if(!b||!ST.domein)return;
    if(ST.domein.id!==b.u)return;
    var dd=_vind(b.doel);if(!dd)return;
    if((b.t==='examen'&&ST.mode==='oud')||(b.t!=='examen'&&ST.mode==='snel'))_markeer(dd,b.taak);
    window._doelBezig=null;
  }catch(e){}
}
var _oudToonRes=null;
function _haakQuiz(){
  if(typeof toonRes!=='function'||_oudToonRes)return;
  _oudToonRes=toonRes;
  window.toonRes=toonRes=function(){var r=_oudToonRes.apply(this,arguments);_naQuiz();return r;};
}

// ── Home: Vandaag-blok ──
window.doelHubItems=function(){
  var d=doelActief()[0];if(!d)return [];
  var dagen=_dagenTot(d.datum);if(dagen<0)return [];
  var t=doelVandaag(d).filter(function(x){return !x.af&&x.t!=='toets';})[0];if(!t)return [];
  var ic={instap:'trainer',proef:'examens',lees:'mijnstof',oefen:'herhalen',herhaal:'herhalen',examen:'examens'}[t.t]||'mijnstof';
  var sub={instap:'10 vragen over je hele toets',proef:'15 vragen, net als de echte',lees:'Lezen en afvinken',oefen:'Oefenen',herhaal:'Even opfrissen',examen:'Examenvraag'}[t.t]||'';
  return [{emoji:false,rc:'var(--or)',ic:'<span class="dl-hub-art">'+_art(ic)+'</span>',title:_esc(t.n),sub:_esc(sub+' · '+t.min+' min'),onclick:"doelStap('"+d.id+"','"+t.id+"')"}];
};
window.doelPlanRij=function(){
  if(doelActief().length)return null;
  var n=0;try{n=+localStorage.getItem('slagio_quiz_n')||0;}catch(e){}
  if(n<1)return null;
  try{if(localStorage.getItem('slagio_doel_rij_weg')===_vandaag())return null;}catch(e){}
  return {emoji:false,rc:'var(--or)',ic:'<span class="dl-hub-art">'+_art('toetsen')+'</span>',title:'Toets of examen op komst?',sub:'Plan je weg ernaartoe, dag voor dag',onclick:"doelPlan()",go:'Plan'};
};
window.doelHubKaart=function(){
  var d=doelActief()[0];if(!d)return '';
  var st=doelStand(d),dagen=st.dagen,vak=_vak(d.vakId);
  var naam=(d.soort==='examen'?'Examen ':'Toets ')+(vak?vak.naam.toLowerCase():'');
  if(dagen<0)return '<button class="dl-hub" onclick="openDoel(\''+d.id+'\')"><div class="dl-hub-boven">'+_kal(d.datum,'af')+'<div class="dl-hub-wat"><small>'+_esc(naam)+'</small><b>Hoe ging je toets?</b><span>Vul je cijfer in en kijk terug</span></div></div></button>';
  if(dagen===0)return '<button class="dl-hub" onclick="openDoel(\''+d.id+'\')"><div class="dl-hub-boven">'+_kal(d.datum,'nu')+'<div class="dl-hub-wat"><small>'+_esc(naam)+'</small><b>Vandaag is het zover</b><span>'+_esc(d.titel)+'. Succes!</span></div></div></button>';
  var pos=Math.max(4,Math.min(100,(st.cijfer-1)/9*100)),doelPos=Math.max(0,Math.min(100,(d.cijfer-1)/9*100));
  var verschil=d.cijfer-st.cijfer;
  var koers=st.onbekend?'<span>Doe de instaptoets, dan zie je waar je staat</span><span class="dl-hub-rk">doel '+_cijferTxt(d.cijfer)+'</span>'
    :(verschil<=0.05?'<span>Je staat op een <b>'+_cijferTxt(st.cijfer)+'</b></span><span class="dl-hub-rk ok">op koers</span>'
    :'<span>Je staat op een <b>'+_cijferTxt(st.cijfer)+'</b></span><span class="dl-hub-rk">nog '+_cijferTxt(verschil)+' te gaan</span>');
  return '<button class="dl-hub" onclick="openDoel(\''+d.id+'\')"><div class="dl-hub-boven">'+_kal(d.datum)
    +'<div class="dl-hub-wat"><small>'+_esc(naam)+'</small><b>'+_esc(d.titel)+'</b><span>'+_esc(d.sub||'')+'</span></div>'
    +'<div class="dl-hub-nog"><b>'+dagen+'</b><span>'+(dagen===1?'dag':'dagen')+'</span></div></div>'
    +'<div class="dl-hub-koers"><div class="dl-bl"><i style="width:'+(st.onbekend?0:pos)+'%"></i><em style="left:'+doelPos+'%" data-c="'+_cijferTxt(d.cijfer)+'"></em></div>'+koers+'</div></button>';
};
window.doelHubSub=function(){var d=doelActief()[0];if(!d)return '';var n=_dagenTot(d.datum);
  if(n<0)return 'Hoe ging je toets?';if(n===0)return 'Vandaag is je toets';return 'Nog '+n+' '+(n===1?'dag':'dagen')+' tot je '+(d.soort==='examen'?'examen':'toets');};
window.doelStandMenu=function(){var d=doelActief()[0];if(!d)return null;var n=_dagenTot(d.datum);
  if(n<0)return {t:'vul je cijfer in',heet:1};if(n===0)return {t:'vandaag!',heet:1};return {t:'nog '+n+' '+(n===1?'dag':'dagen'),heet:n<=3?1:0};};

// ── Plannen (in de vorm van het menu) ──
var P=null;
function _lesmethodes(vakId){try{var L=LESMETHODES[vakId];return (L&&L[APP_LEVEL])||[];}catch(e){return [];}}
function _examenDatum(vakId){
  try{var r=(typeof EXAM_SCHEDULE_2027!=='undefined')?EXAM_SCHEDULE_2027.find(function(e){return e.vakId===vakId&&(!e.niveau||e.niveau===APP_LEVEL);}):null;
    if(r&&r.datum&&_dagenTot(r.datum)>0)return r.datum;}catch(e){}
  try{var v=_vak(vakId);var ex=(getUpcomingExams()||[]).find(function(e){return e.vakId===vakId||(v&&e.vak===v.naam);});if(ex&&ex.datum&&_dagenTot(ex.datum)>0)return String(ex.datum).slice(0,10);}catch(e){}
  return '';
}
function _woorden(s){return String(s||'').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g,'').split(/[^a-z0-9]+/).filter(function(w){return w.length>=5;});}
// Hoofdstuk → leerdoelen: de domeinen uit de lesmethode, daarbinnen de leerdoelen waarvan de naam
// woorden met de hoofdstuktitel deelt. Geen overlap? Dan alle leerdoelen van die domeinen.
// Hoofdstuk → leerdoelen: eerst de vaste, met de hand nagelopen koppeling (LESMETHODE_LD in data.js);
// anders alle leerdoelen van de domeinen van het hoofdstuk (domein zonder leerdoelen = het domein zelf).
function _unitsVanHoofdstuk(vak,h,methodeId){
  var uit=[],gezien={};var add=function(u){var k=_uid(u);if(!gezien[k]){gezien[k]=1;uit.push(u);}};
  var vast=null;try{vast=(typeof LESMETHODE_LD!=='undefined')?LESMETHODE_LD[APP_LEVEL+'|'+vak.id+'|'+(methodeId||P&&P.methode)+'|'+h.nr]:null;}catch(e){}
  if(vast&&vast.length){
    vast.forEach(function(id){(vak.domeinen||[]).forEach(function(dom){
      if(dom.id===id&&!(dom.leerdoelen&&dom.leerdoelen.length)){add({d:dom.id,l:null,n:dom.naam});return;}
      var l=(dom.leerdoelen||[]).find(function(x){return x.id===id;});if(l)add({d:dom.id,l:l.id,n:l.naam});});});
    if(uit.length)return uit;
  }
  (h.domeinen||[]).forEach(function(did){var dom=(vak.domeinen||[]).find(function(d){return d.id===did;});if(dom)_unitsVanDomein(vak,dom).forEach(add);});
  return uit;
}
function _telTxt(us){var ld=us.filter(function(u){return u.l;}).length,dm=us.length-ld,d=[];
  if(ld)d.push(ld+' '+(ld===1?'leerdoel':'leerdoelen'));if(dm)d.push(dm===1?'heel domein':dm+' hele domeinen');return d.join(' + ')||'geen stof';}
function _gekozenUnits(){
  if(!P||!P.vakId)return [];var vak=_vak(P.vakId);if(!vak)return [];
  if(P.soort==='examen'){var u=[];(vak.domeinen||[]).forEach(function(d){if(!d.ceStatus||/CE/.test(d.ceStatus))_unitsVanDomein(vak,d).forEach(function(x){u.push(x);});});return u;}
  var uit=[],gezien={};var add=function(x){var k=_uid(x);if(!gezien[k]){gezien[k]=1;uit.push(x);}};
  if(P.tab==='hfd'){var m=_lesmethodes(P.vakId).find(function(x){return x.id===P.methode;});
    if(m)m.hoofdstukken.forEach(function(h){if(P.hfd[h.nr])_unitsVanHoofdstuk(vak,h,m.id).forEach(add);});}
  else if(P.tab==='dom'){(vak.domeinen||[]).forEach(function(d){if(P.dom[d.id])_unitsVanDomein(vak,d).forEach(add);});}
  else{(vak.domeinen||[]).forEach(function(d){_unitsVanDomein(vak,d).forEach(function(u){if(P.ld[_uid(u)])add(u);});});}
  return uit;
}
function _titel(vak){
  if(P.soort==='examen')return {t:'Centraal examen '+vak.naam.toLowerCase(),s:'Alle CE-domeinen'};
  if(P.tab==='hfd'){var m=_lesmethodes(P.vakId).find(function(x){return x.id===P.methode;});
    var h=m?m.hoofdstukken.filter(function(x){return P.hfd[x.nr];}):[];
    if(h.length===1)return {t:'H'+h[0].nr+' '+h[0].titel,s:m.naam};
    if(h.length>1)return {t:h.map(function(x){return 'H'+x.nr;}).join(', ')+' · '+h[0].titel+(h.length>1?' en meer':''),s:m.naam};}
  if(P.tab==='dom'){var ds=(vak.domeinen||[]).filter(function(d){return P.dom[d.id];});
    if(ds.length===1)return {t:ds[0].naam,s:'Domein '+ds[0].id};if(ds.length)return {t:ds.map(function(d){return d.naam;}).slice(0,2).join(' en ')+(ds.length>2?' en meer':''),s:ds.length+' domeinen'};}
  var u=_gekozenUnits();return {t:u.length===1?u[0].n:(u[0]?u[0].n+' en meer':'Toets '+vak.naam.toLowerCase()),s:u.length+' leerdoelen'};
}
window.doelPlan=function(opts){
  opts=opts||{};
  var bestaand=opts.id?_vind(opts.id):null;
  var morgen=new Date();morgen.setDate(morgen.getDate()+7);
  P={soort:opts.soort||'toets',vakId:opts.vakId||(bestaand&&bestaand.vakId)||'',tab:'dom',methode:'',hfd:{},dom:{},ld:{},
     datum:(bestaand&&bestaand.datum)||_iso(morgen),cijfer:(bestaand&&bestaand.cijfer)||7,min:(bestaand&&bestaand.min)||20,id:opts.id||null};
  if(bestaand){P.soort=bestaand.soort;P.tab='ld';bestaand.units.forEach(function(u){P.ld[_uid(u)]=1;});}
  if(opts.domId){P.tab='dom';P.dom[opts.domId]=1;}
  if(P.vakId&&!bestaand&&!opts.domId)_kiesVak(P.vakId,true);
  if(P.soort==='examen'&&P.vakId){var ed=_examenDatum(P.vakId);if(ed)P.datum=ed;}
  _sheet();
  _ev('doel_plan_open',{vak:P.vakId||null,via:opts.via||''});
};
function _kiesVak(vakId,stil){
  P.vakId=vakId;P.hfd={};P.dom={};P.ld={};
  var ms=_lesmethodes(vakId);var pref='';try{pref=localStorage.getItem('slagio_methode_'+vakId)||'';}catch(e){}
  if(ms.length){P.tab='hfd';P.methode=(ms.find(function(m){return m.id===pref;})||ms[0]).id;}else P.tab='dom';
  if(P.soort==='examen'){var ed=_examenDatum(vakId);if(ed)P.datum=ed;}
  if(!stil)_render();
}
function _sheet(){
  var ov=document.getElementById('doel-sheet');if(ov)ov.remove();
  ov=document.createElement('div');ov.id='doel-sheet';ov.className='ms-ov dl-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Toets plannen');
  var vonk=(typeof mascotSVG==='function')?mascotSVG('denk',84):'';
  ov.innerHTML='<div class="ms-sheet" tabindex="-1"><div class="ms-kop"><div class="ms-vonk" aria-hidden="true">'+vonk+'</div><div class="ms-grip" aria-hidden="true"></div>'
    +'<div class="ms-kop-rij"><div><div class="ms-titel" id="dl-ptitel"></div><div class="ms-sub" id="dl-psub"></div></div></div>'
    +'<div class="dl-stap" id="dl-stap"></div>'
    +'<button class="ms-x dl-x" onclick="doelPlanDicht()" aria-label="Sluiten"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>'
    +'<div class="ms-body" id="dl-pbody"></div><div class="dl-voet" id="dl-pvoet"></div></div>';
  document.body.appendChild(ov);
  ov.addEventListener('click',function(e){if(e.target===ov)doelPlanDicht();});
  document.addEventListener('keydown',_toets);
  document.documentElement.classList.add('ms-open');
  _render();
  requestAnimationFrame(function(){requestAnimationFrame(function(){ov.classList.add('open');});});
}
function _toets(e){if(e.key==='Escape'){var t=e.target;if(t&&/INPUT|TEXTAREA/.test(t.tagName)&&t.value)return;doelPlanDicht();}}
window.doelPlanDicht=function(){var ov=document.getElementById('doel-sheet');if(!ov||ov.classList.contains('dicht'))return;
  document.removeEventListener('keydown',_toets);ov.classList.remove('open');ov.classList.add('dicht');document.documentElement.classList.remove('ms-open');setTimeout(function(){ov.remove();},420);};
function _tegel(art,b,small,on,act,extra){return '<button class="ms-tegel dl-keus'+(on?' aan':'')+(extra?' '+extra:'')+'" onclick="'+act+'"><span class="ms-art">'+art+'</span><span class="ms-tt"><b>'+b+'</b>'+(small?'<small>'+small+'</small>':'')+'</span></button>';}
function _vakArt(v){var k=v.kleur||'var(--or)';var l=_esc((v.naam||'?').charAt(0));
  return '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="6" width="36" height="36" rx="11" fill="'+k+'" opacity=".22"/><rect x="11" y="11" width="26" height="26" rx="8" fill="'+k+'"/><text x="24" y="30.5" text-anchor="middle" font-family="var(--font-head)" font-weight="900" font-size="15" fill="#fff">'+l+'</text></svg>';}
function _render(){
  var body=document.getElementById('dl-pbody');if(!body||!P)return;
  var vak=P.vakId?_vak(P.vakId):null;
  document.getElementById('dl-ptitel').textContent=P.id?'Doel aanpassen':(P.soort==='examen'?'Examen plannen':'Toets plannen');
  document.getElementById('dl-psub').textContent=P.soort==='examen'?'Kies je vak. De datum en de stof staan al klaar.':'Drie keuzes, dan staat je weg klaar.';
  var units=_gekozenUnits();
  var stap=!vak?1:(!units.length?2:3);
  document.getElementById('dl-stap').innerHTML='<i class="aan"></i><i class="'+(stap>=2?'aan':'')+'"></i><i class="'+(stap>=3?'aan':'')+'"></i>';
  var h='';
  // soort
  h+='<section class="ms-groep ms-g-leer"><h3 class="ms-groep-kop">Waar leer je voor?</h3><div class="ms-raster">'
    +_tegel(_art('toetsen'),'Toets','van school',P.soort==='toets',"_dlZet('soort','toets')")
    +_tegel(_art('examens'),'Examen','centraal examen',P.soort==='examen',"_dlZet('soort','examen')")+'</div></section>';
  // vak
  var vakken=[];try{vakken=getVK();}catch(e){}
  var mijn=[];try{mijn=(typeof getMijnVakken==='function')?getMijnVakken():[];}catch(e){}
  if(mijn&&mijn.length)vakken=vakken.slice().sort(function(a,b){return (mijn.indexOf(b.id)>=0)-(mijn.indexOf(a.id)>=0);});
  h+='<section class="ms-groep ms-g-leer"><h3 class="ms-groep-kop">Vak</h3><div class="ms-raster dl-vakken'+(P.vakAlle?' alle':'')+'">'
    +vakken.map(function(v){return _tegel(_vakArt(v),_esc(v.naam),'',P.vakId===v.id,"_dlVak('"+v.id+"')");}).join('')+'</div>'
    +(vakken.length>6&&!P.vakAlle?'<button class="dl-meer" onclick="_dlZet(\'vakAlle\',1)">Alle '+vakken.length+' vakken</button>':'')+'</section>';
  // stof
  if(vak&&P.soort==='toets'){
    var ms=_lesmethodes(P.vakId);
    h+='<section class="ms-groep ms-g-leer"><h3 class="ms-groep-kop">Wat moet je kennen?</h3><div class="dl-tabs">'
      +(ms.length?'<button class="'+(P.tab==='hfd'?'aan':'')+'" onclick="_dlZet(\'tab\',\'hfd\')">Hoofdstuk</button>':'')
      +'<button class="'+(P.tab==='dom'?'aan':'')+'" onclick="_dlZet(\'tab\',\'dom\')">Domein</button>'
      +'<button class="'+(P.tab==='ld'?'aan':'')+'" onclick="_dlZet(\'tab\',\'ld\')">Leerdoelen</button></div>';
    if(P.tab==='hfd'&&ms.length){
      if(ms.length>1)h+='<div class="dl-methodes">'+ms.map(function(m){return '<button class="'+(P.methode===m.id?'aan':'')+'" onclick="_dlMethode(\''+m.id+'\')">'+_esc(m.naam)+'</button>';}).join('')+'</div>';
      var m=ms.find(function(x){return x.id===P.methode;})||ms[0];
      h+='<div class="dl-lijst">'+m.hoofdstukken.map(function(hf){var us=_unitsVanHoofdstuk(vak,hf,m.id);
        return '<button class="dl-r" onclick="_dlVink(\'hfd\','+hf.nr+')"><span class="dl-vk'+(P.hfd[hf.nr]?' aan':'')+'"></span><span>H'+hf.nr+' '+_esc(hf.titel)+'<small>'+_esc(m.naam)+(hf.jaar?' · klas '+hf.jaar:'')+' · '+_telTxt(us)+'</small></span></button>';}).join('')+'</div>';
    }else if(P.tab==='dom'){
      h+='<div class="dl-lijst">'+(vak.domeinen||[]).map(function(d){var n=_unitsVanDomein(vak,d).length;
        return '<button class="dl-r" onclick="_dlVink(\'dom\',\''+d.id+'\')"><span class="dl-vk'+(P.dom[d.id]?' aan':'')+'"></span><span>'+_esc(d.naam)+'<small>Domein '+_esc(d.id)+(d.ceStatus?' · '+_esc(d.ceStatus):'')+' · '+(d.leerdoelen&&d.leerdoelen.length?n+' '+(n===1?'leerdoel':'leerdoelen'):'heel domein')+'</small></span></button>';}).join('')+'</div>';
    }else{
      h+='<div class="dl-lijst">'+(vak.domeinen||[]).map(function(d){return '<div class="dl-dkop">'+_esc(d.naam)+'</div>'+_unitsVanDomein(vak,d).map(function(u){
        return '<button class="dl-r" onclick="_dlVink(\'ld\',\''+_esc(_uid(u))+'\')"><span class="dl-vk'+(P.ld[_uid(u)]?' aan':'')+'"></span><span>'+_esc(u.n)+'</span></button>';}).join('');}).join('')+'</div>';
    }
    if(P.tab!=='ld'&&units.length){h+='<div class="dl-preview"><div class="dl-preview-k"><b>Dit zit erin</b><button onclick="_dlPasAan()">Pas aan</button></div><div class="dl-preview-l">'+units.slice(0,8).map(function(u){return '<span>'+_esc(u.n)+'</span>';}).join('')+(units.length>8?'<span class="meer">+'+(units.length-8)+' meer</span>':'')+'</div></div>';}
    h+='<p class="dl-hint">'+(P.tab==='hfd'?'Bij elk hoofdstuk staan de leerdoelen die erin zitten. Slaat je toets een deel over? Tik op Pas aan.':P.tab==='dom'?'Een domein is een deel van het examenprogramma. Weet je de hoofdstukken? Dan is Hoofdstuk preciezer.':'Vink precies aan wat er in je toets zit.')+'</p></section>';
  }else if(vak&&P.soort==='examen'){
    h+='<section class="ms-groep ms-g-leer"><h3 class="ms-groep-kop">De stof</h3><div class="dl-info"><b>Alle CE-domeinen van '+_esc(vak.naam)+'</b><span>'+units.length+' leerdoelen. Je oefent ze stuk voor stuk, met examenvragen en aan het eind een echt examen met klok.</span></div></section>';
  }
  // datum, tijd, cijfer
  if(vak){
    var dagen=P.datum?_dagenTot(P.datum):0;
    var dd=P.datum?_dag(P.datum):null;
    h+='<section class="ms-groep ms-g-plan"><h3 class="ms-groep-kop">'+(P.soort==='examen'?'Wanneer is je examen?':'Wanneer is je toets?')+'</h3>'
      +'<button class="ms-tegel dl-datum'+(P.kalOpen?' open':'')+'" onclick="_dlKal()" aria-expanded="'+(P.kalOpen?'true':'false')+'">'+(P.datum?_kal(P.datum):'<span class="ms-art">'+_art('toetsen')+'</span>')
      +'<span class="ms-tt"><b>'+(dd?DAGL[dd.getDay()].replace(/^./,function(c){return c.toUpperCase();})+' '+dd.getDate()+' '+MAANDL[dd.getMonth()]:'Kies een datum')+'</b><small>'+(P.datum?(dagen<=0?'kies een dag na vandaag':'over '+dagen+' '+(dagen===1?'dag':'dagen')):'tik om te kiezen')+'</small></span>'
      +'<span class="dl-pijl" aria-hidden="true"></span></button>'
      +(P.kalOpen?_kalender():'')
      +'</section>'
      +'<section class="ms-groep ms-g-plan"><h3 class="ms-groep-kop">Hoeveel tijd per dag?</h3><div class="dl-keuzes vier">'
      +[10,20,30,45].map(function(m){return '<button class="'+(P.min===m?'aan':'')+'" onclick="_dlZet(\'min\','+m+')">'+m+'<small>min</small></button>';}).join('')+'</div></section>'
      +'<section class="ms-groep ms-g-plan"><h3 class="ms-groep-kop">Welk cijfer wil je halen?</h3><div class="dl-keuzes">'
      +[5.5,6,6.5,7,7.5,8].map(function(c){return '<button class="'+(P.cijfer===c?'aan':'')+'" onclick="_dlZet(\'cijfer\','+c+')">'+(c===8?'8+':_cijferTxt(c).replace(',0',''))+'</button>';}).join('')+'</div>'
      +'<p class="dl-hint">Slagio laat elke dag zien of je op koers ligt.</p></section>';
  }
  body.innerHTML=h;
  var ok=vak&&units.length&&P.datum&&_dagenTot(P.datum)>=1;
  document.getElementById('dl-pvoet').innerHTML='<button class="dl-knop" '+(ok?'':'disabled')+' onclick="_dlMaak()">'+(P.id?'Bewaar mijn weg':'Maak mijn weg')+(units.length?' · '+_telTxt(units):'')+'</button>';
}
var MAANDL=['januari','februari','maart','april','mei','juni','juli','augustus','september','oktober','november','december'];
function _kalender(){
  var morgen=_dag(_vandaag());morgen.setDate(morgen.getDate()+1);
  var basis=P.kalMaand?_dag(P.kalMaand+'-01'):(P.datum?_dag(P.datum):morgen);basis=new Date(basis.getFullYear(),basis.getMonth(),1);
  var jaar=basis.getFullYear(),mnd=basis.getMonth(),eerste=(new Date(jaar,mnd,1).getDay()+6)%7,aantal=new Date(jaar,mnd+1,0).getDate();
  var kanTerug=new Date(jaar,mnd,1)>new Date(morgen.getFullYear(),morgen.getMonth(),1);
  var ce=P.vakId?_examenDatum(P.vakId):'';
  var h='<div class="dl-kalender"><div class="dl-kal-kop"><button '+(kanTerug?'':'disabled')+' onclick="_dlMaand(-1)" aria-label="Vorige maand">&#8249;</button><b>'+MAANDL[mnd]+' '+jaar+'</b><button onclick="_dlMaand(1)" aria-label="Volgende maand">&#8250;</button></div>'
    +'<div class="dl-kal-raster">'+['ma','di','wo','do','vr','za','zo'].map(function(d){return '<i>'+d+'</i>';}).join('');
  for(var x=0;x<eerste;x++)h+='<span></span>';
  for(var d=1;d<=aantal;d++){var iso=_iso(new Date(jaar,mnd,d)),voor=new Date(jaar,mnd,d)<morgen;
    h+='<button '+(voor?'disabled ':'')+'class="'+(iso===P.datum?'aan':'')+(iso===_vandaag()?' vandaag':'')+(iso===ce?' ce':'')+'" onclick="_dlDatum(\''+iso+'\')">'+d+'</button>';}
  var ceHier=ce&&ce.slice(0,7)===(jaar+'-'+String(mnd+1).padStart(2,'0'));
  h+='</div>'+(ceHier?'<div class="dl-kal-ce"><span></span>Centraal examen</div>':'')+'</div>';
  return h;
}
function _herteken(){var b=document.getElementById('dl-pbody'),y=b?b.scrollTop:0;_render();if(b)b.scrollTop=y;}
window._dlKal=function(){P.kalOpen=!P.kalOpen;P.kalMaand='';_herteken();};
window._dlMaand=function(n){var b=P.kalMaand?_dag(P.kalMaand+'-01'):(P.datum?_dag(P.datum):new Date());var m=new Date(b.getFullYear(),b.getMonth()+n,1);P.kalMaand=m.getFullYear()+'-'+String(m.getMonth()+1).padStart(2,'0');_herteken();};
window._dlDatum=function(iso){P.datum=iso;P.kalOpen=false;P.kalMaand='';_herteken();};
window._dlZet=function(k,v){P[k]=v;if(k==='soort'&&P.vakId){var ed=v==='examen'?_examenDatum(P.vakId):'';if(ed)P.datum=ed;}_herteken();};
window._dlVak=function(id){_kiesVak(id);setTimeout(function(){var b=document.getElementById('dl-pbody');var g=b&&b.querySelectorAll('.ms-groep')[2];if(g&&b)b.scrollTo({top:g.offsetTop-12,behavior:'smooth'});},30);};
window._dlPasAan=function(){var u=_gekozenUnits();P.ld={};u.forEach(function(x){P.ld[_uid(x)]=1;});P.tab='ld';_render();};
window._dlMethode=function(id){P.methode=id;P.hfd={};try{localStorage.setItem('slagio_methode_'+P.vakId,id);}catch(e){}_render();};
window._dlVink=function(soort,id){var o=P[soort];if(o[id])delete o[id];else o[id]=1;var b=document.getElementById('dl-pbody'),y=b?b.scrollTop:0;_render();if(b)b.scrollTop=y;};
window._dlTijd=function(){var r=[10,20,30,45];P.min=r[(r.indexOf(P.min)+1)%r.length];var b=document.getElementById('dl-pbody'),y=b?b.scrollTop:0;_render();if(b)b.scrollTop=y;};
window._dlMaak=function(){
  var vak=_vak(P.vakId);var units=_gekozenUnits();if(!vak||!units.length||_dagenTot(P.datum)<1)return;
  var t=_titel(vak),o=_laad();
  var d=P.id?_vind(P.id):null;
  if(!d)d={id:'d'+Date.now().toString(36),ts:Date.now(),plan:{},log:{},instap:null,proef:null,echt:null,af:false};
  Object.assign(d,{soort:P.soort,vakId:P.vakId,titel:t.t,sub:t.s+' · '+_telTxt(units),units:units,datum:P.datum,cijfer:P.cijfer,min:P.min});
  d.plan={}; // opnieuw plannen met de nieuwe keuzes
  _slaOp(d);
  _ev(P.id?'doel_aangepast':'doel_gemaakt',{soort:P.soort,vak:P.vakId,n:units.length,dagen:_dagenTot(P.datum),cijfer:P.cijfer,via:P.tab});
  doelPlanDicht();
  setTimeout(function(){openDoel(d.id);},250);
};

// ── Het doelscherm ──
function _scherm(){
  var s=document.getElementById('sc-doel');if(s)return s;
  var home=document.getElementById('sc-home');s=document.createElement('div');s.id='sc-doel';s.className='sc';
  (home&&home.parentNode?home.parentNode:document.body).appendChild(s);return s;
}
// Dezelfde topbalk als de andere schermen (logo, Terug, nachtmodus); de notch regelt styles.css
// al voor .nav in de geïnstalleerde app. Extra knop (⋯) komt vóór de nachtmodusknop.
function _topbalk(extra){
  var bron=document.querySelector('#sc-schedule > nav.nav');
  var html=bron?bron.outerHTML:'<nav class="nav"><div class="nav-inner"><button class="bk" onclick="terug()">Terug</button></div></nav>';
  html=html.replace(/onclick="terug\(\)"/,'onclick="terug(()=>show(\'sc-home\'))"');
  if(extra)html=html.replace(/<button class="theme-btn"/,extra+'<button class="theme-btn"');
  return html;
}
window.openDoelen=function(){
  var lijst=doelActief();
  if(lijst.length===1){openDoel(lijst[0].id);return;}
  var s=_scherm();
  var oud=0;try{var m=(typeof msLaad==='function')?msLaad():null;oud=m&&m.t?m.t.length:0;}catch(e){}
  var h=_topbalk('')+'<div class="dl-pagina">'
   +'<div class="pk ms-g-leer"><div class="pk-art">'+_art('toetsen')+'</div><div><h2>Mijn toetsen</h2><p>Plan een toets of je examen. Slagio maakt er een weg van, dag voor dag.</p></div></div>'
   +(lijst.length?'<div class="dl-overzicht">'+lijst.map(function(d){var st=doelStand(d),vak=_vak(d.vakId);
      return '<button class="dl-ov-kaart" onclick="openDoel(\''+d.id+'\')">'+_kal(d.datum)+'<span class="dl-ov-tx"><small>'+_esc((d.soort==='examen'?'Examen ':'Toets ')+(vak?vak.naam.toLowerCase():''))+'</small><b>'+_esc(d.titel)+'</b><span>'+(st.dagen>0?'nog '+st.dagen+' '+(st.dagen===1?'dag':'dagen'):st.dagen===0?'vandaag':'voorbij')+' · '+st.goed+'/'+st.n+' beheerst</span></span></button>';}).join('')+'</div>'
     :'<div class="dl-leeg">'+((typeof mascotSVG==='function')?mascotSVG('blij',80):'')+'<p>Nog geen toets gepland. Zet hem erin, dan weet je elke dag wat je moet doen.</p></div>')
   +'<button class="dl-knop" onclick="doelPlan({via:\'overzicht\'})">Toets plannen</button>'
   +'<button class="dl-knop licht" onclick="doelPlan({soort:\'examen\',via:\'overzicht\'})">Examen plannen</button>'
   +(oud?'<button class="dl-link" onclick="openMijnStof(\'toets\')">Je eigen toetsen in Mijn stof ('+oud+')</button>':'')
   +'</div>';
  s.innerHTML=h;show('sc-doel');try{scrollTo(0,0);}catch(e){}
  _ev('doel_overzicht',{n:lijst.length});
};
function _vonkZin(d,st,taken){
  var open=taken.filter(function(t){return !t.af&&t.t!=='toets';});
  if(st.dagen===1)return 'Morgen is het zover. Doe de proeftoets en ga op tijd slapen.';
  if(!open.length&&taken.length)return 'Alles van vandaag staat erop. Morgen pak je het volgende stuk.';
  if(open[0]&&open[0].t==='instap')return 'Eerst kijken wat je al weet. Dan hoef je geen tijd te steken in wat al zit.';
  var gat=d.cijfer-st.cijfer;
  if(st.onbekend)return 'Begin met '+open[0].n.toLowerCase()+'. Na een paar stappen zie je waar je staat.';
  if(gat<=0.05)return 'Je ligt op koers voor je '+_cijferTxt(d.cijfer)+'. Vandaag houd je het vast met '+(open[0]?open[0].n.toLowerCase():'herhalen')+'.';
  var zwak=d.units.map(function(u){return {u:u,m:_m(d.vakId,u)};}).filter(function(x){return x.m.hasData;}).sort(function(a,b){return a.m.score-b.m.score;})[0];
  if(zwak&&zwak.m.score<0.6)return 'Nog '+_cijferTxt(gat)+' punt. Bij '+zwak.u.n.toLowerCase()+' liggen de meeste punten, daar begin je vandaag.';
  return 'Nog '+_cijferTxt(gat)+' punt te gaan. Vandaag: '+(open[0]?open[0].n.toLowerCase():'herhalen')+'.';
}
window.openDoel=function(id){
  var d=_vind(id);if(!d){openDoelen();return;}
  var s=_scherm(),vak=_vak(d.vakId),st=doelStand(d),dagen=st.dagen;
  var taken=dagen>=0?doelVandaag(d):[];
  var naam=(d.soort==='examen'?'Examen ':'Toets ')+(vak?vak.naam.toLowerCase():'');
  var kop=_esc(naam+' · '+_datumKort(d.datum));
  var niv=(typeof APP_LEVEL!=='undefined'&&APP_LEVEL)||'havo';
  var vonk=(typeof mascotSVG==='function')?mascotSVG(dagen<0?'trots':st.onbekend?'kijk':'blij',46):'';
  var h=_topbalk('<button class="dl-menu-k" onclick="_dlActies(\''+d.id+'\')" aria-label="Meer" style="margin-left:auto"><svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg></button>')+'<div class="dl-pagina">';
  // aftelklok, maar voor jouw toets
  var cd=function(v,l){return '<div class="cd-box"><div class="cd-val">'+v+'</div><div class="cd-unit">'+l+'</div></div>';};
  h+='<div class="hm-countdown dl-cd cd-'+niv+'"><div class="cd-left" data-kop="'+kop+'"><div class="cd-label">'+_esc(d.titel)+'</div><div class="cd-title">'+_esc(d.titel)+'</div><div class="cd-sub">'+_esc(d.sub||'')+' · doel '+_cijferTxt(d.cijfer)+'</div></div>'
    +'<div class="cd-nums">'+cd(Math.max(0,dagen),dagen===1?'dag':'dagen')+cd(st.goed+'/'+st.n,'beheerst')+cd(st.onbekend?'?':_cijferTxt(st.cijfer),'nu')+cd(_cijferTxt(d.cijfer),'doel')+'</div></div>';
  if(dagen<0){
    // na de toets: terugkijken
    h+='<div class="dl-vonk"><span>'+vonk+'</span><span>'+(d.echt!=null?'Je haalde een '+_cijferTxt(d.echt)+(d.echt>=d.cijfer?'. Doel gehaald!':'. Je doel was een '+_cijferTxt(d.cijfer)+'.'):'Hoe ging je toets? Vul je cijfer in, dan leert Slagio mee.')+'</span></div>';
    if(d.echt==null)h+='<div class="dl-kop">Welk cijfer had je?</div><div class="dl-echt"><input id="dl-echt-in" type="number" min="1" max="10" step="0.1" inputmode="decimal" placeholder="bv. 7,2"><button class="dl-knop" onclick="_dlEcht(\''+d.id+'\')">Bewaar</button></div>';
    h+='<button class="dl-knop'+(d.echt==null?' licht':'')+'" onclick="_dlAf(\''+d.id+'\')">Afronden en nieuwe toets plannen</button>';
  }else{
    h+='<div class="dl-vonk"><span>'+vonk+'</span><span>'+_esc(_vonkZin(d,st,taken))+'</span></div>';
    // dagstrook
    h+='<div class="dl-dagen">'+_strook(d)+'</div>';
    var af=taken.filter(function(t){return t.af;}).length,min=taken.reduce(function(s,t){return s+(t.af?0:t.min);},0);
    if(dagen===0){
      h+='<div class="dl-kop">Vandaag</div><div class="dl-info"><b>Vandaag is je toets. Succes!</b><span>Lees je samenvatting nog één keer door en ga rustig zitten. Je hebt het voorbereid.</span></div>';
    }else{
      h+='<div class="dl-kop">Vandaag · '+taken.length+' '+(taken.length===1?'stap':'stappen')+(min?' · nog '+min+' min':'')+(af&&af===taken.length?' · klaar':'')+'</div>';
      h+='<div class="ms-groep ms-g-leer dl-taken"><div class="ms-raster">'+taken.map(function(t){
        var art={instap:'trainer',proef:'examens',lees:'mijnstof',oefen:'herhalen',herhaal:'herhalen',examen:'examens'}[t.t]||'mijnstof';
        var wat={instap:'Instaptoets',proef:'Proeftoets',lees:'Lezen',oefen:'Oefenen',herhaal:'Herhalen',examen:'Examenvraag'}[t.t]||'';
        var naamT=(t.t==='instap'||t.t==='proef')?t.n:t.n;
        var sub=(t.t==='instap'?'10 vragen over alle stof':t.t==='proef'?'15 vragen, net als je echte toets':wat)+' · '+t.min+' min';
        return '<button class="ms-tegel dl-taak'+(t.af?' af':'')+'" onclick="doelStap(\''+d.id+'\',\''+t.id+'\')"><span class="ms-art">'+_art(art)+'</span><span class="ms-tt"><b>'+_esc(naamT)+'</b><small>'+_esc(sub)+'</small></span><span class="dl-rond" aria-hidden="true"></span></button>';}).join('')+'</div></div>';
      if(d.instap||d.proef){h+='<div class="dl-metingen">'+(d.instap?'<span>Instaptoets <b>'+(d.instap.tot?d.instap.goed+' van '+d.instap.tot:Math.round(d.instap.pct*100)+'%')+'</b> goed</span>':'')+(d.proef?'<span>Proeftoets <b>≈ '+_cijferTxt(d.proef.cijfer)+'</b></span>':'')+'</div>';}
    }
  }
  // leerdoelen
  h+='<div class="dl-kop">'+(d.soort==='examen'?'Leerdoelen voor je examen':'Leerdoelen voor deze toets')+'</div><div class="dl-ld">'
   +d.units.slice().map(function(u){var m=_m(d.vakId,u),s=_status(m);return {u:u,m:m,s:s};}).sort(function(a,b){var o={zwak:0,niet:1,bijna:2,goed:3};return o[a.s]-o[b.s];})
   .map(function(x){var lbl={goed:'beheerst',bijna:'bijna',zwak:'oefenen',niet:'nog niet'}[x.s];
     return '<button class="dl-ld-r" onclick="_dlLees(\''+d.id+'\',\''+_esc(_uid(x.u))+'\')"><span class="dl-ld-n">'+_esc(x.u.n)+'</span><em class="dl-st '+x.s+'">'+lbl+'</em></button>';}).join('')+'</div>';
  if(d.soort==='examen'&&dagen>=0)h+='<button class="dl-knop licht" onclick="openExamenBieb(\''+d.vakId+'\')">Maak een echt examen met klok</button>';
  h+='</div>';
  s.innerHTML=h;show('sc-doel');try{scrollTo(0,0);}catch(e){}
  _ev('doel_open',{dagen:dagen,soort:d.soort});
};
function _strook(d){
  var v=_vandaag(),start=_dag(v),eind=_dag(d.datum),uit=[];
  var begin=new Date(start);begin.setDate(begin.getDate()-Math.min(2,Math.round((start-_dag(_iso(new Date(d.ts||Date.now()))))/864e5)));
  var dagen=[];for(var x=new Date(begin);x<=eind&&dagen.length<40;x.setDate(x.getDate()+1))dagen.push(_iso(x));
  var toon=dagen;if(dagen.length>7)toon=dagen.slice(0,5).concat(['…'],[dagen[dagen.length-1]]);
  return toon.map(function(k){
    if(k==='…')return '<span class="dl-gat">···</span>';
    var dd=_dag(k),log=(d.log&&d.log[k])||[],toets=k===d.datum,nu=k===v,voorbij=k<v;
    var kl='dl-kal klein'+(toets?' toets':'')+(nu?' nu':'')+(voorbij&&log.length?' af':'')+(voorbij&&!log.length?' gemist':'');
    return '<span class="'+kl+'"><i>'+(toets?(d.soort==='examen'?'CE':'toets'):DAGN[dd.getDay()])+'</i><b>'+dd.getDate()+'</b><u></u></span>';}).join('');
}
window._dlLees=function(doelId,uid){var d=_vind(doelId);if(!d)return;var u=d.units.find(function(x){return _uid(x)===uid;});if(!u)return;
  _naarVak(d.vakId,function(vak){try{ST.vak=vak;openDomein(u.l||u.d);}catch(e){}});};
window._dlEcht=function(id){var d=_vind(id);if(!d)return;var i=document.getElementById('dl-echt-in');var v=parseFloat(String(i&&i.value||'').replace(',','.'));
  if(!(v>=1&&v<=10)){try{showToast('Vul een cijfer tussen 1 en 10 in.');}catch(e){}return;}
  d.echt=Math.round(v*10)/10;_slaOp(d);_ev('doel_cijfer',{cijfer:d.echt,doel:d.cijfer,gehaald:d.echt>=d.cijfer});openDoel(id);};
window._dlAf=function(id){var d=_vind(id);if(d){d.af=true;_slaOp(d);}doelPlan({vakId:d&&d.vakId,via:'na-toets'});};
window._dlActies=function(id){
  var d=_vind(id);if(!d)return;
  var o=document.createElement('div');o.className='ag-sheet';o.setAttribute('role','dialog');o.setAttribute('aria-label','Meer');
  o.innerHTML='<div class="ag-in dl-acties"><button class="ag-x" aria-label="Sluiten">✕</button><b class="ag-h">'+_esc(d.titel)+'</b>'
   +'<button data-a="agenda">Zet de toets in je agenda</button><button data-a="deel">Deel je plan</button><button data-a="pas">Stof, datum of doel aanpassen</button><button data-a="weg" class="rood">Doel verwijderen</button></div>';
  document.body.appendChild(o);requestAnimationFrame(function(){o.classList.add('on');});
  var weg=function(){o.classList.remove('on');setTimeout(function(){o.remove();},200);};
  o.addEventListener('click',function(e){if(e.target===o||e.target.closest('.ag-x')){weg();return;}var b=e.target.closest('[data-a]');if(!b)return;var a=b.dataset.a;weg();
    if(a==='agenda')_dlAgenda(d);
    else if(a==='deel')_dlDeel(d);
    else if(a==='pas')doelPlan({id:d.id,via:'aanpassen'});
    else if(a==='weg'){if(confirm('Dit doel en je weg ernaartoe verwijderen?')){var x=_laad();x.d=x.d.filter(function(y){return y.id!==d.id;});_bewaar(x);_ev('doel_verwijderd',{});try{show('sc-home');renderVandaagHub();}catch(e){}}}
  });
};
function _dlAgenda(d){
  var vak=_vak(d.vakId),p=function(n){return String(n).padStart(2,'0');},dt=_dag(d.datum);
  var dag=dt.getFullYear()+p(dt.getMonth()+1)+p(dt.getDate());var na=new Date(dt);na.setDate(na.getDate()+1);var dag2=na.getFullYear()+p(na.getMonth()+1)+p(na.getDate());
  var st=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');var niv=(typeof APP_LEVEL!=='undefined'&&APP_LEVEL)||'havo',url='https://slagio.nl/'+niv;
  var naam=(d.soort==='examen'?'Examen ':'Toets ')+(vak?vak.naam:'')+': '+d.titel;
  var ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Slagio//Toets//NL','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:slagio-doel-'+d.id+'@slagio.nl','DTSTAMP:'+st,'DTSTART;VALUE=DATE:'+dag,'DTEND;VALUE=DATE:'+dag2,
    'SUMMARY:'+naam.replace(/[,;]/g,' '),'DESCRIPTION:Je weg ernaartoe staat in Slagio.\\n'+url,'URL:'+url,'BEGIN:VALARM','TRIGGER:-P1D','ACTION:DISPLAY','DESCRIPTION:Morgen: '+naam.replace(/[,;]/g,' '),'END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
  try{var blob=new Blob([ics],{type:'text/calendar;charset=utf-8'});var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='slagio-toets.ics';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},1500);}catch(e){}
  try{showToast('Open het bestand om je toets in je agenda te zetten.');}catch(e){}
  _ev('doel_agenda',{});
}
function _dlDeel(d){
  var vak=_vak(d.vakId),st=doelStand(d);
  var tekst='Ik leer voor mijn '+(d.soort==='examen'?'examen ':'toets ')+(vak?vak.naam.toLowerCase():'')+' ('+d.titel+') op '+_datumKort(d.datum)+'. Nog '+Math.max(0,st.dagen)+' dagen, doel een '+_cijferTxt(d.cijfer)+'. Plan de jouwe ook in Slagio:';
  try{if(typeof slDeel==='function'){slDeel({bron:'doel',titel:'Mijn weg naar de toets',tekst:tekst});_ev('doel_gedeeld',{});return;}}catch(e){}
  try{navigator.clipboard.writeText(tekst+' https://slagio.nl');showToast('Tekst gekopieerd.');}catch(e){}
}

// ── Kleine ingangen: vakpagina en leerdoelenscherm ──
function _chipVak(){
  try{var meta=document.querySelector('#sc-detail .exam-meta');if(!meta||meta.querySelector('.dl-chip')||!ST.vak)return;
    var b=document.createElement('button');b.className='em-chip dl-chip';b.type='button';
    b.innerHTML='<span class="dl-chip-art">'+_art('toetsen')+'</span>Toets plannen';
    b.onclick=function(){doelPlan({vakId:ST.vak.id,via:'vakpagina'});};meta.appendChild(b);}catch(e){}
}
function _knopLeerdoelen(domId){
  try{var lst=document.getElementById('ld-list');if(!lst||!ST.vak)return;var oud=document.getElementById('dl-ld-knop');if(oud)oud.remove();
    var b=document.createElement('button');b.id='dl-ld-knop';b.className='dl-ld-knop';b.type='button';
    b.innerHTML='<span class="dl-chip-art">'+_art('toetsen')+'</span><span><b>Toets over dit domein?</b><small>Plan je weg ernaartoe</small></span>';
    b.onclick=function(){doelPlan({vakId:ST.vak.id,domId:domId,via:'leerdoelen'});};lst.parentNode.insertBefore(b,lst);}catch(e){}
}
function _haakVak(){
  if(typeof openVak==='function'&&!openVak._dl){var o=openVak;window.openVak=openVak=function(){var r=o.apply(this,arguments);setTimeout(_chipVak,60);setTimeout(_chipVak,900);return r;};openVak._dl=1;}
  if(typeof openLeerdoelen==='function'&&!openLeerdoelen._dl){var l=openLeerdoelen;window.openLeerdoelen=openLeerdoelen=function(domId){var r=l.apply(this,arguments);var a=arguments;setTimeout(function(){_knopLeerdoelen(a[0]);},60);setTimeout(function(){_knopLeerdoelen(a[0]);},900);return r;};openLeerdoelen._dl=1;}
}
function _start(){_haakQuiz();_haakVak();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',_start);else setTimeout(_start,0);
window.doelStand=doelStand;window.doelActief=doelActief;window.doelVandaag=doelVandaag;
})();
