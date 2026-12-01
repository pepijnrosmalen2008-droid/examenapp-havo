// ═══════ SLAGIO AI (slice 5) ═══════
// Client-seam naar de AI-uitleg. LEEG = uit: de app valt dan terug op de al
// aanwezige, voorgegenereerde uo/uh-uitleg (werkt, gratis). Zet dit ná het
// deployen van de Edge Function op de functie-URL, dan lichten de AI-knoppen op:
//   const SLAGIO_AI_ENDPOINT='https://wcfenegohryxhatzxvtw.supabase.co/functions/v1/slagio-ai';
const SLAGIO_AI_ENDPOINT='https://wcfenegohryxhatzxvtw.supabase.co/functions/v1/slagio-ai';
const AI_DAILY=3; // gratis AI-uitleggen per dag (client-side; server enforced later)
function aiEnabled(){return !!SLAGIO_AI_ENDPOINT;}
function _aiDayKey(){return 'slagio_ai_'+new Date().toISOString().slice(0,10);}
function aiQuotaLeft(){try{const n=parseInt(localStorage.getItem(_aiDayKey())||'0',10);return Math.max(0,AI_DAILY-(isNaN(n)?0:n));}catch(e){return AI_DAILY;}}
function _aiConsume(){try{const k=_aiDayKey();const n=parseInt(localStorage.getItem(k)||'0',10);localStorage.setItem(k,String((isNaN(n)?0:n)+1));}catch(e){}}
// Vraagt de AI om een persoonlijke uitleg. Geeft {text} bij succes, {limit:true}
// als de dag-limiet op is, of null (→ de aanroeper gebruikt de content-fallback).
// Haalt het access-token van de ingelogde gebruiker op. De edge function heeft
// dit nodig om server-side te bepalen wie je bent (en of je Plus bent). Geen
// sessie → lege string → de server weigert de AI-call en de app valt terug op
// de gratis, voorgegenereerde content.
async function _aiUserToken(){
  try{ const {data:{session}}=await SB.auth.getSession(); return (session&&session.access_token)||''; }
  catch(e){ return ''; }
}
async function callSlagioAI(payload){
  if(!SLAGIO_AI_ENDPOINT)return null;
  if(aiQuotaLeft()<=0)return {limit:true};
  try{
    const tok=await _aiUserToken();
    const r=await fetch(SLAGIO_AI_ENDPOINT,{method:'POST',headers:{'content-type':'application/json','apikey':SUPABASE_KEY,'authorization':'Bearer '+(tok||SUPABASE_KEY)},body:JSON.stringify(payload||{})});
    if(!r.ok)return null;
    const j=await r.json().catch(()=>null);
    if(j&&j.limit)return {limit:true};
    if(j&&j.text){_aiConsume();try{trackEvent('ai_uitleg',{vak:payload&&payload.vak,domein:payload&&payload.domein});}catch(e){}return {text:String(j.text)};}
    return null;
  }catch(e){return null;}
}

// ─────────────────────────────────────────────────────────────────────────
// SLAGIO PLUS · client-seam voor AI-nakijken (Fase 1)
// De backend is de bron van waarheid; de client mag Plus alleen WEERGEVEN.
// Zolang betalen nog niet live is, bepaalt een lokaal 'plus_until'-datumveld of
// Plus actief is (later gezet door de Mollie-webhook + cloudsync). Gratis
// gebruikers krijgen een proef van AI_GRADE_WEEKLY nakijkbeurten per week.
// ─────────────────────────────────────────────────────────────────────────
// TIJDELIJK ruim: zolang er weinig gebruikers zijn en betalen nog niet kan
// (geen KVK/inschrijving), staat de gratis AI ruim open. De API-kosten hebben
// een eigen plafond, dus dit kan geen ontsporende rekening geven. Zet dit later
// terug naar een krappere waarde zodra Plus/betalen live gaat. LET OP: de edge
// function (WEEKLY_TRIAL) is leidend — pas die óók aan en deploy 'm opnieuw.
const AI_GRADE_WEEKLY = 25; // gratis AI-beurten per week (server dwingt het echte plafond af)
function _plusUntil(){ try{ return localStorage.getItem('slagio_plus_until')||''; }catch(e){ return ''; } }
// Betalen kan nog niet (geen KVK/inschrijving), dus er is nog geen echte "Plus"
// om te verkopen. Zolang dit false is, staat de hele examentrainer + AI gewoon
// GRATIS open voor iedereen en tonen we nergens prijzen of een betaalmuur.
// Zet dit op true zodra betalen live gaat; dan bepaalt een echte aankoop
// (plus_until, gezet door de betaal-webhook) weer wie Plus heeft.
const PLUS_PAYMENTS_LIVE = false;
// plusActive() is ALLEEN voor de UI (knoppen tonen/vergrendelen). Het is GEEN
// beveiliging: de edge function checkt Plus zelf server-side. Zolang betalen niet
// live is, geeft dit voor iedereen true → alles is gratis ontgrendeld.
function plusActive(){
  if(!PLUS_PAYMENTS_LIVE) return true;
  const d=_plusUntil(); if(!d) return false; const t=Date.parse(d); return !isNaN(t) && t>Date.now();
}
// Vraagt de server "ben ik Plus?" en spiegelt dat naar localStorage voor de UI.
// Faalt stil (offline / tabellen nog niet aangemaakt) → UI valt terug op de
// laatst bekende waarde.
async function refreshPlusStatus(){
  try{
    if(!currentUser) return false;
    const {data,error}=await SB.rpc('plus_check');
    if(error) return plusActive();
    const row=Array.isArray(data)?data[0]:data;
    const until=row&&row.plus_until;
    try{
      if(until && Date.parse(until)>Date.now()) localStorage.setItem('slagio_plus_until',until);
      else localStorage.removeItem('slagio_plus_until');
    }catch(e){}
    try{ if(typeof renderPlusDashboard==='function' && document.getElementById('sc-plus') && document.getElementById('sc-plus').classList.contains('on')) renderPlusDashboard(); }catch(e){}
    return plusActive();
  }catch(e){ return plusActive(); }
}
// Zodra de auth-staat bekend is, één keer de Plus-status van de server halen.
// setTimeout: _onAuthReady/currentUser staan verderop in dit bestand; deze regel
// draait pas ná het volledig inladen ervan.
setTimeout(function(){ try{ _onAuthReady(function(u){ if(u) refreshPlusStatus(); }); }catch(e){} },0);
function aiGradeAvailable(){ return aiEnabled(); }               // endpoint gezet?
function _aiGradeWeekKey(){ return 'slagio_aigrade_'+Math.floor(Date.now()/6048e5); } // 7-daagse bucket
function aiGradeTrialLeft(){ try{ const n=parseInt(localStorage.getItem(_aiGradeWeekKey())||'0',10); return Math.max(0,AI_GRADE_WEEKLY-(isNaN(n)?0:n)); }catch(e){ return AI_GRADE_WEEKLY; } }
function _aiGradeConsume(){ try{ const k=_aiGradeWeekKey(); const n=parseInt(localStorage.getItem(k)||'0',10); localStorage.setItem(k,String((isNaN(n)?0:n)+1)); }catch(e){} }

// Laat de AI een open vraag nakijken. Geeft:
//   {result:{score,max_score,points[],summary,improvement_tip}} bij succes
//   {limit:true} als de gratis proef op is en Plus niet actief is
//   {error:true} bij een fout, of null als de AI-laag uit staat (endpoint leeg)
async function aiGradeOpen(payload){
  if(!SLAGIO_AI_ENDPOINT) return null;
  // AI-nakijken vereist een (gratis) account: de server telt het quotum per
  // gebruiker. Niet ingelogd → vraag om een account (geen "gratis op"-melding,
  // en geen verspilde call).
  if(!currentUser) return {login:true};
  const isPlus = plusActive();
  if(!isPlus && aiGradeTrialLeft()<=0) return {limit:true};
  try{
    const tok=await _aiUserToken();
    const r=await fetch(SLAGIO_AI_ENDPOINT,{method:'POST',headers:{'content-type':'application/json','apikey':SUPABASE_KEY,'authorization':'Bearer '+(tok||SUPABASE_KEY)},body:JSON.stringify(Object.assign({mode:'grade'},payload||{}))});
    const j=await r.json().catch(()=>null);
    // Niet ingelogd volgens de server → account nodig (aparte melding).
    if(r.status===401 || (j && j.reason==='login')) return {login:true};
    // Quotum/proef op → nette upsell.
    if(j && (j.locked || j.limit)) return {limit:true, plus:!!(j&&j.plus)};
    if(!r.ok) return {error:true};
    if(j && Array.isArray(j.points)){
      if(!isPlus) _aiGradeConsume();
      try{ trackEvent('ai_nakijken',{vak:payload&&payload.vak, plus:isPlus}); }catch(e){}
      return {result:j};
    }
    return {error:true};
  }catch(e){ return {error:true}; }
}

// Aantal gratis AI-vragen deze week (gedeeld met AI-nakijken; server is leidend).
function aiWeekLeft(){ return (typeof aiGradeTrialLeft==='function')?aiGradeTrialLeft():AI_GRADE_WEEKLY; }
// Vonk-chat: leergerichte AI-coach met gesprekshistorie. `messages` = [{role,content}]
// (role 'user'/'assistant'), ctx = {vak, niveau, onderwerp}. Geeft:
//   {text} bij succes · {login:true} (account nodig) · {limit:true} (quota op)
//   {error:true} bij een fout of als de AI-laag uit staat.
async function aiVonkChat(messages, ctx){
  if(!SLAGIO_AI_ENDPOINT) return {error:true};
  if(!currentUser) return {login:true};
  const isPlus = plusActive();
  if(!isPlus && aiGradeTrialLeft()<=0) return {limit:true};
  try{
    const tok=await _aiUserToken();
    const body=Object.assign({mode:'chat', messages:messages||[]}, ctx||{});
    const r=await fetch(SLAGIO_AI_ENDPOINT,{method:'POST',headers:{'content-type':'application/json','apikey':SUPABASE_KEY,'authorization':'Bearer '+(tok||SUPABASE_KEY)},body:JSON.stringify(body)});
    const j=await r.json().catch(()=>null);
    if(r.status===401 || (j && j.reason==='login')) return {login:true};
    if(j && (j.locked||j.limit)) return {limit:true, plus:!!(j&&j.plus)};
    if(!r.ok) return {error:true};
    if(j && j.text){ if(!isPlus) _aiGradeConsume(); try{ trackEvent('ai_chat',{vak:ctx&&ctx.vak, plus:isPlus}); }catch(e){} return {text:String(j.text)}; }
    return {error:true};
  }catch(e){ return {error:true}; }
}

// Genereert een verse set meerkeuze-oefenvragen op een onderwerp (#3).
// Eén AI-call → hele set; de client kijkt zelf na. Zelfde poort als de andere
// AI-functies (login → plus/quota → call). Retourneert {vragen:[...]} of een
// nette foutstatus ({login|limit|error}).
async function aiGenereerVragen(opts){
  opts=opts||{};
  if(!SLAGIO_AI_ENDPOINT) return {error:true};
  if(!currentUser) return {login:true};
  const isPlus = plusActive();
  if(!isPlus && aiGradeTrialLeft()<=0) return {limit:true};
  try{
    const tok=await _aiUserToken();
    const body={mode:'generate', vak:opts.vak||'', niveau:opts.niveau||(typeof APP_LEVEL!=='undefined'?APP_LEVEL:'havo'),
      onderwerp:opts.onderwerp||'', voorbeelden:opts.voorbeelden||[], aantal:opts.aantal||5};
    if(opts.stof) body.stof=String(opts.stof).slice(0,9000);   // eigen samenvatting (mijnstof.js)
    const r=await fetch(SLAGIO_AI_ENDPOINT,{method:'POST',headers:{'content-type':'application/json','apikey':SUPABASE_KEY,'authorization':'Bearer '+(tok||SUPABASE_KEY)},body:JSON.stringify(body)});
    const j=await r.json().catch(()=>null);
    if(r.status===401 || (j && j.reason==='login')) return {login:true};
    if(j && (j.locked||j.limit)) return {limit:true, plus:!!(j&&j.plus)};
    if(!r.ok) return {error:true};
    // Met eigen stof alleen accepteren als de server bevestigt dat hij die tekst gebruikte (bron:'stof').
    if(opts.stof && !(j && j.bron==='stof')) return {error:true, oudeServer:true};
    if(j && Array.isArray(j.vragen) && j.vragen.length){ if(!isPlus) _aiGradeConsume(); try{ trackEvent('ai_generate',{vak:opts.vak, onderwerp:opts.onderwerp, n:j.vragen.length, plus:isPlus, stof:!!opts.stof}); }catch(e){} return {vragen:j.vragen, bron:j.bron||''}; }
    return {error:true};
  }catch(e){ return {error:true}; }
}

// Huiswerk nakijken (#6b): foto van opdracht + antwoord, vrije feedback.
// Zelfde poort (login → plus/quota). Retourneert {text} of {login|limit|error}.
async function aiHuiswerkNakijk(opts){
  opts=opts||{};
  if(!SLAGIO_AI_ENDPOINT) return {error:true};
  if(!currentUser) return {login:true};
  const isPlus = plusActive();
  if(!isPlus && aiGradeTrialLeft()<=0) return {limit:true};
  if(!opts.antwoordImage) return {error:true};
  try{
    const tok=await _aiUserToken();
    const body={mode:'huiswerk', vak:opts.vak||'', niveau:opts.niveau||(typeof APP_LEVEL!=='undefined'?APP_LEVEL:'havo'),
      onderwerp:opts.onderwerp||'', opdrachtImage:opts.opdrachtImage||'', antwoordImage:opts.antwoordImage};
    const r=await fetch(SLAGIO_AI_ENDPOINT,{method:'POST',headers:{'content-type':'application/json','apikey':SUPABASE_KEY,'authorization':'Bearer '+(tok||SUPABASE_KEY)},body:JSON.stringify(body)});
    const j=await r.json().catch(()=>null);
    if(r.status===401 || (j && j.reason==='login')) return {login:true};
    if(j && (j.locked||j.limit)) return {limit:true, plus:!!(j&&j.plus)};
    if(!r.ok) return {error:true};
    // Alleen accepteren als de nieuwe huiswerk-handler draait (kind-handshake);
    // een oude edge-function zonder deze mode valt terug op uitleg → niet tonen.
    if(j && j.text && j.kind==='huiswerk'){ if(!isPlus) _aiGradeConsume(); try{ trackEvent('ai_huiswerk',{vak:opts.vak, plus:isPlus}); }catch(e){} return {text:String(j.text)}; }
    return {error:true};
  }catch(e){ return {error:true}; }
}

// Mijn stof: foto('s) van een schrift → tekst met "begrip: uitleg"-regels.
// Retourneert {text} of {login|limit|error}; alleen geaccepteerd met kind:'foto'.
async function aiFotoNaarTekst(opts){
  opts=opts||{};
  if(!SLAGIO_AI_ENDPOINT) return {error:true};
  if(!currentUser) return {login:true};
  const isPlus = plusActive();
  if(!isPlus && aiGradeTrialLeft()<=0) return {limit:true};
  const fotos=(opts.fotos||[]).filter(Boolean).slice(0,4);
  if(!fotos.length) return {error:true};
  try{
    const tok=await _aiUserToken();
    const r=await fetch(SLAGIO_AI_ENDPOINT,{method:'POST',headers:{'content-type':'application/json','apikey':SUPABASE_KEY,'authorization':'Bearer '+(tok||SUPABASE_KEY)},body:JSON.stringify({mode:'foto',vak:opts.vak||'',fotos})});
    const j=await r.json().catch(()=>null);
    if(r.status===401 || (j && j.reason==='login')) return {login:true};
    if(j && (j.locked||j.limit)) return {limit:true, plus:!!(j&&j.plus)};
    if(!r.ok) return {error:true};
    if(j && j.text && j.kind==='foto'){ if(!isPlus) _aiGradeConsume(); try{ trackEvent('ai_foto',{n:fotos.length, plus:isPlus}); }catch(e){} return {text:String(j.text)}; }
    return {error:true, oudeServer:true};
  }catch(e){ return {error:true}; }
}

// ═══════ SUPABASE ═══════
const SUPABASE_URL='https://wcfenegohryxhatzxvtw.supabase.co';
const SUPABASE_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndjZmVuZWdvaHJ5eGhhdHp4dnR3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODEyODcwMDAsImV4cCI6MjA5Njg2MzAwMH0.B3ygpkosBybQd53VLiRxqIbVxBPWw4V-Nj2IS3k4UFo';

// ── Uitstap-tracking: op welk scherm verlaten bezoekers de site? ───────────
// Eén 'exit'-event bij het sluiten/verlaten, via keepalive-fetch (die overleeft
// het unloaden, anders dan een gewone insert). Getthrottled zodat pagehide +
// visibilitychange niet dubbel loggen. Zo zie je in het admin-dashboard waar de
// conversie lekt, en of het aan de intro ligt (meta.onboardDone).
function _trackExit(){
  try{
    const now=Date.now();
    if(window._lastExitTs && now-window._lastExitTs<4000) return;
    window._lastExitTs=now;
    const screen=window._curScreen||'sc-home';
    const niveau=(typeof APP_LEVEL!=='undefined')?APP_LEVEL:null;
    const _mob=/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)||window.innerWidth<=768;
    const _pwa=window.matchMedia('(display-mode:standalone)').matches||!!navigator.standalone;
    const device=_mob?(_pwa?'mobile-pwa':'mobile'):'desktop';
    const sec=window._screenSince?Math.round((now-window._screenSince)/1000):null;
    const onboardDone=!!(function(){try{return localStorage.getItem('slagio_onboard_v3');}catch(e){return false;}})();
    const row={
      user_id:(typeof currentUser!=='undefined'&&currentUser)?currentUser.id:null,
      naam:(_safeLocalGet('profiel',{}).naam)||null,
      event_type:'exit', niveau,
      meta:{ screen, sec, onboardDone, device, did:(typeof _DID!=='undefined'?_DID:null) }
    };
    fetch(SUPABASE_URL+'/rest/v1/events',{method:'POST',keepalive:true,
      headers:{apikey:SUPABASE_KEY,authorization:'Bearer '+SUPABASE_KEY,'content-type':'application/json',prefer:'return=minimal'},
      body:JSON.stringify(row)}).catch(()=>{});
  }catch(e){}
}
try{
  window.addEventListener('pagehide', _trackExit);
  document.addEventListener('visibilitychange', function(){ if(document.visibilityState==='hidden') _trackExit(); });
}catch(e){}
// Supabase-client. Als de (cross-origin) library niet geladen is - offline, CDN plat,
// of geblokkeerd door een adblocker - mag de app NIET stuklopen: dan draaien we op een
// veilige offline-stub zodat alles op lokale data blijft werken (vakken, quiz, samenvattingen).
function _sbOfflineStub(){
  var res=function(v){return Promise.resolve(v);};
  var q={then:function(r){try{r&&r({data:[],error:{message:'offline'}});}catch(e){}return q;},
         catch:function(){return q;},finally:function(f){try{f&&f();}catch(e){}return q;}};
  var chain=new Proxy(q,{get:function(t,p){return (p in t)?t[p]:function(){return chain;};}});
  return {
    from:function(){return chain;},
    rpc:function(){return chain;},
    channel:function(){return {on:function(){return this;},subscribe:function(){return {unsubscribe:function(){}};}};},
    removeChannel:function(){},
    auth:{
      getSession:function(){return res({data:{session:null},error:null});},
      getUser:function(){return res({data:{user:null},error:null});},
      onAuthStateChange:function(cb){try{setTimeout(function(){cb&&cb('INITIAL_SESSION',null);},0);}catch(e){}return {data:{subscription:{unsubscribe:function(){}}}};},
      signInWithPassword:function(){return res({data:{user:null,session:null},error:{message:'Geen internetverbinding'}});},
      signUp:function(){return res({data:{user:null,session:null},error:{message:'Geen internetverbinding'}});},
      signOut:function(){return res({error:null});},
      resetPasswordForEmail:function(){return res({data:{},error:{message:'Geen internetverbinding'}});},
      updateUser:function(){return res({data:{user:null},error:{message:'Geen internetverbinding'}});}
    }
  };
}
const _sbLib=window.supabase;
const SB=(_sbLib&&_sbLib.createClient)?_sbLib.createClient(SUPABASE_URL,SUPABASE_KEY):_sbOfflineStub();
if(!(_sbLib&&_sbLib.createClient)){try{console.warn('[Slagio] Supabase niet beschikbaar - offline modus; lokale data blijft werken.');}catch(e){}}
// Persistent device ID - generated once, stored in localStorage
const _DID=(()=>{try{let id=localStorage.getItem('slagio_did');if(!id){id=(crypto.randomUUID?crypto.randomUUID():'x'+Math.random().toString(36).slice(2)+Date.now().toString(36));localStorage.setItem('slagio_did',id);}return id;}catch(e){return null;}})();
// Appversie (de SW-cachenaam, bv. slagio-v923) gaat mee met elke meting, zodat
// Jarvis ziet of een fout nog op de nieuwste versie voorkomt.
try{if(window.caches&&caches.keys)caches.keys().then(k=>{window._appVersie=(k.filter(x=>/^slagio-v\d+$/.test(x)).sort((a,b)=>+b.slice(8)-+a.slice(8))[0])||null;}).catch(()=>{});}catch(e){}
async function trackEvent(type,meta){
  try{
    const vak=typeof ST!=='undefined'?ST?.vak:null;
    const niveau=typeof APP_LEVEL!=='undefined'?APP_LEVEL:'havo';
    const naam=_safeLocalGet('profiel',{}).naam||null;
    const _mob=/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)||window.innerWidth<=768;
    const _pwa=window.matchMedia('(display-mode:standalone)').matches||!!navigator.standalone;
    const device=_mob?(_pwa?'mobile-pwa':'mobile'):'desktop';
    SB.from('events').insert({
      user_id:currentUser?.id||null,
      naam:naam,
      event_type:type,
      vak_naam:vak?.naam||null,
      niveau:niveau,
      meta:{...(meta||{}),device,did:_DID,versie:window._appVersie||null}
    }).then(()=>{}).catch(()=>{});
  }catch(e){}
}

// ═══════ FOUT-MONITORING → bestaande events-tabel (geen Supabase-wijziging nodig) ═══════
// Vangt live JS-fouten, niet-afgehandelde promises en mislukte bron-loads op en logt ze
// als event_type 'js_error' (in meta). Gededupliceerd + gecapt zodat het nooit spamt.
(function initErrorMonitor(){
  var seen={}, sent=0, MAX=12;
  function report(kind,msg,src,line,col,stack){
    try{
      if(sent>=MAX)return;
      msg=String(msg||'').slice(0,300);
      // Ruis van browserextensies, in-app-browsers en zoekmachinebots is geen fout van Slagio.
      if(/__firefox__|ethereum|_AutofillCallbackHandler|^Script error\.?$/.test(msg))return;
      if(/bot|crawler|spider|Headless/i.test(navigator.userAgent))return;
      var sig=kind+'|'+msg+'|'+(line||0);
      if(seen[sig])return; seen[sig]=1; sent++;
      var scr=''; try{var on=document.querySelector('.sc.on');scr=on?on.id:'';}catch(e){}
      if(typeof trackEvent==='function')trackEvent('js_error',{
        kind:kind, message:msg,
        source:String(src||'').replace(location.origin,'').slice(0,140),
        line:line||null, col:col||null,
        stack:String(stack||'').slice(0,700),
        screen:scr, path:location.pathname,
        online:navigator.onLine, ua:navigator.userAgent.slice(0,170)
      });
    }catch(e){}
  }
  window.addEventListener('error',function(e){
    if(e&&e.message)report('error',e.message,e.filename,e.lineno,e.colno,e.error&&e.error.stack);
    else if(e&&e.target&&(e.target.src||e.target.href)){
      // Geen echte fouten: vooraf ophalen (rel=prefetch/preload) dat wordt afgebroken, alles
      // wat nog laadt terwijl de pagina sluit, en een plaatje dat mislukt voordat iemand
      // iets heeft aangeraakt (bots die de app laden en na een paar seconden weer weg zijn).
      var tg=e.target.tagName;
      if(tg==='LINK'&&/prefetch|preload|icon/.test(e.target.rel||''))return;
      if(window._slWeg)return;
      try{ if(tg!=='SCRIPT'&&!sessionStorage.getItem('_slagio_fn_interact'))return; }catch(_){}
      var bron=e.target.src||e.target.href;
      report('resource','bron kon niet laden: '+bron,bron);
      // Een app-script dat bij het opstarten niet laadt (haperende verbinding) laat de
      // app half werken ("chooseLevel is not defined"). Eén keer per sessie opnieuw laden.
      try{
        if(e.target.tagName==='SCRIPT'&&!e.target.async&&bron.indexOf(location.origin+'/')===0&&performance.now()<20000&&!sessionStorage.getItem('slagio_herlaad')){
          sessionStorage.setItem('slagio_herlaad','1');
          setTimeout(function(){location.reload();},1500);
        }
      }catch(_){}
    }
  },true);
  try{ window.addEventListener('pagehide',function(){ window._slWeg=1; }); }catch(e){}
  window.addEventListener('unhandledrejection',function(e){
    var r=e&&e.reason; report('promise',(r&&r.message)||String(r),'',null,null,r&&r.stack);
  });
})();

// Detecteer herkomst (UTM param > referrer > direct)
function _getSrc(){
  try{const p=new URLSearchParams(location.search);const utm=p.get('utm_source');if(utm)return utm.toLowerCase();}catch(e){}
  try{
    const ref=document.referrer;
    if(!ref)return 'direct';
    const host=new URL(ref).hostname.replace(/^www\./,'');
    const MAP={
      'chatgpt.com':'ChatGPT','chat.openai.com':'ChatGPT',
      'claude.ai':'Claude AI','gemini.google.com':'Gemini',
      'copilot.microsoft.com':'Copilot','perplexity.ai':'Perplexity',
      'instagram.com':'Instagram','l.instagram.com':'Instagram',
      'facebook.com':'Facebook','fb.com':'Facebook','m.facebook.com':'Facebook',
      'twitter.com':'Twitter/X','x.com':'Twitter/X','t.co':'Twitter/X',
      'tiktok.com':'TikTok','youtube.com':'YouTube','youtu.be':'YouTube',
      'reddit.com':'Reddit','linkedin.com':'LinkedIn',
      'google.com':'Google','google.nl':'Google',
      'bing.com':'Bing','duckduckgo.com':'DuckDuckGo',
      'whatsapp.com':'WhatsApp','wa.me':'WhatsApp',
      'snapchat.com':'Snapchat'
    };
    return MAP[host]||host;
  }catch(e){return 'direct';}
}
// Track app open once per browser session
if(!sessionStorage.getItem('_slagio_ao')){sessionStorage.setItem('_slagio_ao','1');setTimeout(()=>trackEvent('app_open',Object.assign({src:_getSrc()},(typeof currentUser!=='undefined'&&currentUser&&currentUser.created_at)?{acc:currentUser.created_at}:{})),2000);}

// ── INGANG-TRECHTER + BOT-FILTER ───────────────────────────────────────────
// Eén event-type 'funnel' met een step, één keer per sessie per step. Zo zie je
// in het admin-dashboard exact waar bezoekers afhaken: welcome → interact
// (eerste échte interactie, filtert bots/link-previews) → level → home → action.
function _funnel(step){
  try{
    var k='_slagio_fn_'+step;
    if(sessionStorage.getItem(k))return;
    sessionStorage.setItem(k,'1');
    if(typeof trackEvent==='function')trackEvent('funnel',{step:step});
  }catch(e){}
}
// Bot-filter: pas bij een echte interactie telt de sessie als een mens.
(function(){
  var EVS=['pointerdown','keydown','touchstart','wheel','click'];
  function onInteract(){ _funnel('interact'); EVS.forEach(function(ev){try{window.removeEventListener(ev,onInteract,true);}catch(e){}}); }
  try{ EVS.forEach(function(ev){ window.addEventListener(ev,onInteract,{capture:true,passive:true}); }); }catch(e){}
})();

// ── MASTERY TRACKING (localStorage + compacte Supabase upsert) ─────────────
// Structuur: {[vakId]: {[domeinId]: {c: correct, t: totaal}}}
// Supabase: 1 rij per device per vak - groeit NIET onbeperkt (upsert)
let _qBatch=[];
function logQuestion(vakId,domeinId,mode,vraagNr,isCorrect,responsMs){
  if(!vakId||!domeinId)return;
  try{ _qBatch.push({vakId,domeinId,isCorrect}); }catch(e){}
}
// ── Afleider-telemetrie (slice 3): welke fóute optie kiest de leerling? ──
// De enabler voor de misconcept-radar (docent) en de "waarom is dit fout"-uitleg
// (AI). De uitleg per afleider staat al in de content (q.uo[idx]); we hoeven dus
// alleen te tellen wélke afleider bij een fout gekozen is, per vraag per leerdoel.
function _qHash(s){s=String(s||'');let h=0;for(let i=0;i<s.length;i++)h=((h<<5)-h+s.charCodeAt(i))|0;return (h>>>0).toString(36);}
function logAfleider(vakId,ldId,q,optIdx){
  if(!vakId||!ldId||!q||optIdx==null)return;
  try{
    const A=JSON.parse(localStorage.getItem('slagio_afleiders')||'{}');
    if(!A[vakId])A[vakId]={};
    if(!A[vakId][ldId])A[vakId][ldId]={};
    const m=A[vakId][ldId];
    const key=_qHash(q.v);
    if(!m[key])m[key]={v:String(q.v||'').slice(0,90),n:0,p:{}};
    m[key].n++;
    m[key].p[optIdx]=(m[key].p[optIdx]||0)+1;
    const keys=Object.keys(m);           // bound: max 80 vragen per leerdoel
    if(keys.length>80){let lo=keys[0];keys.forEach(k=>{if(m[k].n<m[lo].n)lo=k;});delete m[lo];}
    localStorage.setItem('slagio_afleiders',JSON.stringify(A));
  }catch(e){}
}
function _flushQBatch(){
  if(!_qBatch.length)return;
  const batch=[..._qBatch]; _qBatch=[];
  try{
    // Update cumulatieve mastery in localStorage
    const m=JSON.parse(localStorage.getItem('slagio_mastery')||'{}');
    const vaksTouched=new Set();
    batch.forEach(({vakId,domeinId,isCorrect})=>{
      if(!m[vakId])m[vakId]={};
      if(!m[vakId][domeinId])m[vakId][domeinId]={c:0,t:0};
      m[vakId][domeinId].t++;
      if(isCorrect)m[vakId][domeinId].c++;
      vaksTouched.add(vakId);
    });
    localStorage.setItem('slagio_mastery',JSON.stringify(m));
    // Sync naar Supabase: upsert 1 rij per vak (overschrijft, geen nieuwe rijen)
    const niv=typeof APP_LEVEL!=='undefined'?APP_LEVEL:'havo';
    vaksTouched.forEach(vakId=>{
      SB.from('mastery').upsert(
        {did:_DID,user_id:currentUser?.id||null,niveau:niv,vak_id:vakId,
         data:m[vakId],updated_at:new Date().toISOString()},
        {onConflict:'did,vak_id'}
      ).then(()=>{}).catch(()=>{});
    });
  }catch(e){}
}

// ── CE-CIJFER COLLECTIE ──────────────────────────────────────────────────
function _checkCeScorePrompts(){
  try{
    const mijn=getMijnVakken();
    if(!mijn.length)return;
    const today=new Date();today.setHours(0,0,0,0);
    const shown=JSON.parse(localStorage.getItem('slagio_ce_prompted')||'[]');
    EXAM_SCHEDULE
      .filter(e=>e.vakId&&mijn.includes(e.vakId)&&(!e.niveau||e.niveau===APP_LEVEL))
      .forEach(e=>{
        const examD=new Date(e.datum);examD.setHours(0,0,0,0);
        const daysSince=Math.floor((today-examD)/864e5);
        // Toon prompt 1-14 dagen na examen, één keer per vak
        if(daysSince>=1&&daysSince<=14&&!shown.includes(e.vakId)){
          shown.push(e.vakId);
          localStorage.setItem('slagio_ce_prompted',JSON.stringify(shown));
          setTimeout(()=>_showCeScoreModal(e.vak,e.vakId),1500);
        }
      });
  }catch(err){}
}
function _showCeScoreModal(vakNaam,vakId){
  if(document.getElementById('ce-score-modal'))return;
  const el=document.createElement('div');
  el.id='ce-score-modal';
  el.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:9999;display:flex;align-items:flex-end;justify-content:center;backdrop-filter:blur(4px)';
  el.innerHTML=`<div style="background:var(--s);border-radius:24px 24px 0 0;padding:28px 24px 40px;width:100%;max-width:480px;box-shadow:0 -20px 60px rgba(0,0,0,.3)">
    <div style="width:36px;height:4px;background:var(--bo);border-radius:2px;margin:0 auto 20px"></div>
    <div style="font-size:28px;text-align:center;margin-bottom:8px">🎓</div>
    <h3 style="font-family:var(--font-head);font-size:20px;font-weight:900;color:var(--dk);text-align:center;margin-bottom:6px">Je examen ${vakNaam} is geweest!</h3>
    <p style="font-size:13px;color:var(--mu);text-align:center;margin-bottom:22px;line-height:1.5">Wat was je eindcijfer? Jouw score helpt ons aantonen dat Slagio werkt - voor jou en toekomstige leerlingen.</p>
    <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-bottom:20px">
      ${[1,2,3,4,5,6,7,8,9,10].map(c=>`<button onclick="_submitCeScore('${vakId}','${vakNaam}',${c})" style="width:48px;height:48px;border-radius:12px;border:2px solid var(--bo);background:var(--s);font-family:var(--font-head);font-size:17px;font-weight:800;cursor:pointer;color:${c>=6?'#22c55e':c>=5?'var(--or)':'#ef4444'};transition:all .15s" onmouseenter="this.style.transform='scale(1.12)'" onmouseleave="this.style.transform=''">${c}</button>`).join('')}
    </div>
    <button onclick="document.getElementById('ce-score-modal').remove()" style="width:100%;padding:12px;background:none;border:none;color:var(--mu);font-size:13px;cursor:pointer">Overslaan</button>
  </div>`;
  document.body.appendChild(el);
}
function _submitCeScore(vakId,vakNaam,cijfer){
  try{
    const p=getProgress();
    const sessions=Object.entries(p).filter(([k])=>k.startsWith(vakId+'_')).reduce((s,[,v])=>s+(v.attempts||0),0);
    trackEvent('ce_cijfer',{vak_id:vakId,vak_naam:vakNaam,cijfer,sessions_voor_examen:sessions});
  }catch(e){}
  const modal=document.getElementById('ce-score-modal');
  if(modal){
    modal.innerHTML=`<div style="background:var(--s);border-radius:24px 24px 0 0;padding:40px 24px;width:100%;max-width:480px;text-align:center">
      <div style="font-size:40px;margin-bottom:12px">${cijfer>=6?'🎉':'💪'}</div>
      <h3 style="font-family:var(--font-head);font-size:22px;font-weight:900;color:var(--dk);margin-bottom:8px">${cijfer>=6?'Gefeliciteerd!':'Volgende keer beter!'}</h3>
      <p style="color:var(--mu);font-size:14px;margin-bottom:24px">Bedankt voor je cijfer - dit helpt ons enorm!</p>
      <button onclick="document.getElementById('ce-score-modal').remove()" style="padding:13px 32px;background:var(--or);color:#fff;border:none;border-radius:13px;font-family:var(--font-head);font-size:15px;font-weight:800;cursor:pointer">Sluiten</button>
    </div>`;
    setTimeout(()=>modal.remove(),4000);
  }
}
// Check CE score prompts elke keer dat de app opent (na examens)
setTimeout(()=>{try{if(typeof EXAM_SCHEDULE!=='undefined'&&typeof getMijnVakken==='function')_checkCeScorePrompts();}catch(e){}},5000);

// ── FEEDBACK POPUP (1-5 sterren na event) ──────────────────────────────
const _FB_LABELS={snel:'Snelle Quiz',flashcard:'Flashcards',simulatietoets:'Simulatietoets',bot_race:'Bot Race'};
function showFeedbackPopup(feature){
  // Eén keer per browser-sessie per feature tonen
  const sk='_slagio_fb_'+feature;
  if(sessionStorage.getItem(sk))return;
  // Hooguit eens per 14 dagen (alle functies samen) en niet in de eerste quizzen.
  try{
    const last=parseInt(localStorage.getItem('slagio_fb_last')||'0',10)||0;
    if(Date.now()-last<14*864e5)return;
    if(typeof getStreak==='function'&&((getStreak()||{}).totalQuizzes||0)<3)return;
    localStorage.setItem('slagio_fb_last',String(Date.now()));
  }catch(e){}
  sessionStorage.setItem(sk,'1');
  _fbRemove();
  const label=_FB_LABELS[feature]||feature;
  const el=document.createElement('div');
  el.id='fb-popup';
  el.className='fb-popup';
  el.innerHTML=`
    <div class="fb-title">Hoe nuttig vond je de ${label}?</div>
    <div class="fb-sub">Jouw mening helpt ons verbeteren</div>
    <div class="fb-stars" id="fb-stars-row">
      ${[1,2,3,4,5].map(i=>`<button class="fb-star" data-v="${i}"
        onmouseenter="_fbHov(${i})" onmouseleave="_fbHovOut()"
        onclick="_fbRate(${i},'${feature}')" aria-label="${i} ster">★</button>`).join('')}
    </div>
    <button class="fb-skip" onclick="_fbRemove()">Overslaan</button>`;
  document.body.appendChild(el);
}
function _fbHov(n){
  document.querySelectorAll('#fb-stars-row .fb-star').forEach((s,i)=>{
    s.classList.toggle('lit',i<n);
    s.style.transform=i===n-1?'scale(1.22)':'scale(1)';
  });
}
function _fbHovOut(){
  document.querySelectorAll('#fb-stars-row .fb-star').forEach(s=>{
    s.classList.remove('lit');s.style.transform='';
  });
}
function _fbRemove(){
  const el=document.getElementById('fb-popup');
  if(!el)return;
  el.classList.add('fb-out');
  setTimeout(()=>el?.remove(),220);
}
async function _fbRate(rating,feature){
  const el=document.getElementById('fb-popup');
  if(el){
    el.innerHTML=`<div class="fb-thanks-wrap"><div class="fb-thanks-ico">${rating>=4?'🌟':'⭐'}</div><div class="fb-thanks-txt">Bedankt voor je feedback!</div></div>`;
    setTimeout(_fbRemove,1400);
  }
  try{
    const domein=(typeof ST!=='undefined'&&ST?.domein?.naam)||null;
    await trackEvent('feedback',{rating,feature,domein});
  }catch(e){}
}
let currentUser=null;
let _authReady=false;    // true zodra onAuthStateChange heeft gefired
let _hasLocalSession=false; // true als er een opgeslagen sessie in localStorage staat
let _authReadyCbs=[];
// Roep cb(currentUser) aan zodra auth-staat bekend is (direct als al klaar)
function _onAuthReady(cb){if(_authReady){cb(currentUser);}else{_authReadyCbs.push(cb);}}
// Synchrone pre-check: lees Supabase-sessie direct uit localStorage
(function _preloadSession(){
  try{
    const k=Object.keys(localStorage).find(x=>x.startsWith('sb-')&&x.endsWith('-auth-token'));
    if(!k)return;
    const s=JSON.parse(localStorage.getItem(k)||'null');
    const user=s?.user||s?.data?.user||null;
    const exp=s?.expires_at||(s?.data?.session?.expires_at)||0;
    if(user){
      _hasLocalSession=true;
      if(exp===0||exp*1000>Date.now()){
        currentUser=user;
        localStorage.setItem('slagio_li','1'); // bootstrap - token is nog geldig
      } else {
        // Token verlopen - slagio_li wissen zodat UI niet vals "ingelogd" toont
        try{localStorage.removeItem('slagio_li');}catch(e){}
      }
    }
  }catch(e){}
})();
// Async check - alleen syncen, NIET currentUser op null zetten als er een lokale sessie is
// (getSession kan null geven bij verlopen token terwijl onAuthStateChange die nog refresht)
SB.auth.getSession().then(({data:{session}})=>{
  if(session?.user){
    currentUser=session.user;
    _authReady=true;
    const cbs=[..._authReadyCbs];_authReadyCbs=[];cbs.forEach(cb=>cb(currentUser));
    // De sessie kan klaar zijn voordat profile.js/features.js geladen zijn.
    const roep=n=>{try{if(typeof window[n]==='function')window[n]();}catch(e){}};
    roep('updateProfileNav');roep('updateCloudStatusBar');roep('syncFromCloud');roep('syncMyAvatarToCloud');
  }
  // Als session null: wacht op onAuthStateChange (token-refresh) - geen actie
});
// Listen for auth changes (login/logout/token refresh)
SB.auth.onAuthStateChange((_event,session)=>{
  currentUser=session?.user||null;
  _authReady=true;
  const cbs=[..._authReadyCbs];_authReadyCbs=[];cbs.forEach(cb=>cb(currentUser));
  if(currentUser){try{localStorage.setItem('slagio_li','1');}catch(e){}}
  else if(_event==='SIGNED_OUT'){try{localStorage.removeItem('slagio_li');}catch(e){}_hasLocalSession=false;}
  // Deze callback kan synchroon vuren tijdens Supabase-init, vóór profile.js/
  // features.js geladen zijn → guard zodat er geen ReferenceError ontstaat.
  if(typeof updateProfileNav==='function')updateProfileNav();
  if(typeof updateCloudStatusBar==='function')updateCloudStatusBar();
  if(currentUser){
    try{syncFromCloud();syncMyAvatarToCloud();}catch(e){}
  } else if(_event==='SIGNED_OUT'){
    // Meteen alle account-UI resetten zodat je nergens meer ingelogd lijkt
    try{renderXPHome();renderStreak();renderFavHome();renderHomeStats();buildGrid();}catch(e){}
  }
  // Detecteer wachtwoord-reset link (type=recovery in URL hash)
  if(_event==='PASSWORD_RECOVERY'){show('sc-reset-pass');}
});

async function cloudSet(col,data){
  localStorage.setItem('examenapp_'+col,JSON.stringify(data));
  if(!currentUser)return;
  try{
    await SB.from('user_data').upsert(
      {user_id:currentUser.id,[col]:data,updated_at:new Date().toISOString()},
      {onConflict:'user_id'}
    );
  }catch(e){console.warn('cloudSet error:',e);}
}
function _safeLocalGet(col,def){
  try{const raw=localStorage.getItem('examenapp_'+col);return raw?JSON.parse(raw):def;}
  catch(e){return def;}
}
async function cloudGet(col,def){
  if(!currentUser)return _safeLocalGet(col,def);
  try{
    const {data,error}=await SB.from('user_data').select(col).eq('user_id',currentUser.id).single();
    if(error||!data)return _safeLocalGet(col,def);
    return data[col]??def;
  }catch(e){return _safeLocalGet(col,def);}
}
// ── Cross-device sync bundle (packed into profiel.sync) ──────────────────
// Alle data die NIET via aparte Supabase-kolommen gesynchroon gaat, wordt
// hier ingepakt in het bestaande profiel-veld (100% betrouwbaar aanwezig).
let _syncBundleTimer=null;
function _ls(key,def){try{return JSON.parse(localStorage.getItem(key)||'null')??def;}catch(e){return def;}}
function buildSyncBundle(){
  return {
    v:2,
    ach:getAchieved(),
    decay:getDecay(),
    sp_done:spGetDone(),
    sp_prefs:_ls('slagio_sp_prefs_v1',{}),
    sp_plan:_ls('slagio_sp_plan_v1',null),
    counters:{
      fc:parseInt(localStorage.getItem('slagio_fc_sessions')||'0'),
      race:parseInt(localStorage.getItem('slagio_race_wins')||'0'),
      perfect:parseInt(localStorage.getItem('slagio_perfect_count')||'0'),
      plan:parseInt(localStorage.getItem('slagio_plan_tasks')||'0')
    },
    cij_h:_ls('examenapp_cijfers_havo',{}),
    cij_v:_ls('examenapp_cijfers_vwo',{}),
    mijn_h:_ls('examenapp_mijnvakken_havo',[]),
    mijn_v:_ls('examenapp_mijnvakken_vwo',[]),
    // Slagio Plus: gemaakte proefexamens/quizzen + doelen + oefentijd, zodat het
    // examentrainer-dashboard op elk apparaat met hetzelfde account gevuld is.
    plus_h:_ls('slagio_plus_res_havo',[]),
    plus_v:_ls('slagio_plus_res_vwo',[]),
    plus_doel:_plusDoelBundle(),
    plus_tijd:(function(){try{return localStorage.getItem('slagio_plus_tijd')||null;}catch(e){return null;}})(),
    // Mijn stof gaat hier alleen mee zolang de kolom user_data.mijnstof nog niet bestaat.
    ms:(typeof msCloudBundel==='function')?msCloudBundel():undefined,
    // Winkel: gekochte skins/outfits/thema's en wat je draagt, op elk apparaat hetzelfde.
    winkel:(typeof winkelBundel==='function')?winkelBundel():undefined
  };
}
// Verzamel alle per-vak Plus-doelen (slagio_plus_doel_<vak>).
function _plusDoelBundle(){ const o={}; try{ for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(k&&k.indexOf('slagio_plus_doel_')===0) o[k]=localStorage.getItem(k); } }catch(e){} return o; }
// Voeg twee lijsten proefexamen-resultaten samen (uniek op ts, nieuwste 60).
function _plusMergeRes(a,b){ const m={}; [].concat(a||[],b||[]).forEach(r=>{ if(r&&r.ts) m[r.ts]=r; }); return Object.keys(m).map(k=>m[k]).sort((x,y)=>(x.ts||0)-(y.ts||0)).slice(-60); }
function restoreSyncBundle(bundle){
  if(!bundle||typeof bundle!=='object')return;
  // Achievements: union - badge ooit verdiend = altijd behouden
  if(bundle.ach){localStorage.setItem(ACH_KEY,JSON.stringify({...getAchieved(),...bundle.ach}));}
  // Decay: meest recente timestamp per domein
  if(bundle.decay){
    const m={...getDecay()};
    Object.keys(bundle.decay).forEach(k=>{if(!m[k]||bundle.decay[k]>m[k])m[k]=bundle.decay[k];});
    localStorage.setItem(DECAY_KEY,JSON.stringify(m));
  }
  // Studieplan done: union
  if(bundle.sp_done){localStorage.setItem(SP_DONE_KEY,JSON.stringify({...spGetDone(),...bundle.sp_done}));}
  // Studieplan prefs: remote wint (bewuste keuze gebruiker)
  if(bundle.sp_prefs&&Object.keys(bundle.sp_prefs).length)
    localStorage.setItem(SP_PREF_KEY,JSON.stringify(bundle.sp_prefs));
  // Studieplan zelf: meest recente plan wint; geen lokaal plan → gebruik remote
  if(bundle.sp_plan){
    const local=_ls('slagio_sp_plan_v1',null);
    if(!local||(bundle.sp_plan.generated&&(!local.generated||bundle.sp_plan.generated>=local.generated))){
      localStorage.setItem(SP_PLAN_KEY,JSON.stringify(bundle.sp_plan));
      localStorage.setItem('slagio_plan_generated','1');
    }
  }
  // Tellers: neem het hoogste getal
  if(bundle.counters){
    [['fc','slagio_fc_sessions'],['race','slagio_race_wins'],
     ['perfect','slagio_perfect_count'],['plan','slagio_plan_tasks']].forEach(([k,lk])=>{
      const v=bundle.counters[k]||0;
      if(v>0)localStorage.setItem(lk,String(Math.max(v,parseInt(localStorage.getItem(lk)||'0'))));
    });
  }
  // Cijfers: remote vult lokale leegte aan; lokale waarde wint bij conflict
  if(bundle.cij_h&&Object.keys(bundle.cij_h).length){
    localStorage.setItem('examenapp_cijfers_havo',
      JSON.stringify({...bundle.cij_h,..._ls('examenapp_cijfers_havo',{})}));
  }
  if(bundle.cij_v&&Object.keys(bundle.cij_v).length){
    localStorage.setItem('examenapp_cijfers_vwo',
      JSON.stringify({...bundle.cij_v,..._ls('examenapp_cijfers_vwo',{})}));
  }
  // Mijn vakken: remote wint als het niet leeg is
  if(Array.isArray(bundle.mijn_h)&&bundle.mijn_h.length)
    localStorage.setItem('examenapp_mijnvakken_havo',JSON.stringify(bundle.mijn_h));
  if(Array.isArray(bundle.mijn_v)&&bundle.mijn_v.length)
    localStorage.setItem('examenapp_mijnvakken_vwo',JSON.stringify(bundle.mijn_v));
  // Slagio Plus: proefexamen-/quizresultaten samenvoegen (union op ts) zodat het
  // dashboard op elk apparaat dezelfde, complete data toont.
  try{
    if(Array.isArray(bundle.plus_h)) localStorage.setItem('slagio_plus_res_havo',JSON.stringify(_plusMergeRes(_ls('slagio_plus_res_havo',[]),bundle.plus_h)));
    if(Array.isArray(bundle.plus_v)) localStorage.setItem('slagio_plus_res_vwo',JSON.stringify(_plusMergeRes(_ls('slagio_plus_res_vwo',[]),bundle.plus_v)));
    if(bundle.plus_doel) Object.keys(bundle.plus_doel).forEach(k=>{ if(localStorage.getItem(k)==null) localStorage.setItem(k,bundle.plus_doel[k]); });
    if(bundle.plus_tijd && localStorage.getItem('slagio_plus_tijd')==null) localStorage.setItem('slagio_plus_tijd',bundle.plus_tijd);
  }catch(e){}
  try{ if(bundle.ms && typeof msCloudSamenvoegen==='function') msCloudSamenvoegen(bundle.ms,'bundel'); }catch(e){}
  try{ if(bundle.winkel && typeof winkelSamenvoegen==='function') winkelSamenvoegen(bundle.winkel); }catch(e){}
}
async function pushSyncBundle(){
  if(!currentUser)return;
  clearTimeout(_syncBundleTimer);
  _syncBundleTimer=setTimeout(async()=>{
    try{
      const prof=_ls(PROF_KEY,{});
      prof.sync=buildSyncBundle();
      localStorage.setItem(PROF_KEY,JSON.stringify(prof));
      await SB.from('user_data').upsert(
        {user_id:currentUser.id,profiel:prof,updated_at:new Date().toISOString()},
        {onConflict:'user_id'}
      );
    }catch(e){console.warn('pushSyncBundle error:',e);}
  },4000);
}
// ─────────────────────────────────────────────────────────────────────────

function mergeProgress(cloudProg,localProg){
  const merged=Object.assign({},localProg);
  if(cloudProg&&typeof cloudProg==='object'){
    Object.keys(cloudProg).forEach(key=>{
      const c=cloudProg[key],l=merged[key];
      if(!l){merged[key]=c;}
      else{
        merged[key]={
          best:Math.max(c.best||0,l.best||0),
          total:Math.max(c.total||0,l.total||0),
          attempts:Math.max(c.attempts||0,l.attempts||0)
        };
      }
    });
  }
  return merged;
}

async function syncFromCloud(){
  try{
    const {data,error}=await SB.from('user_data').select('*').eq('user_id',currentUser.id).single();
    if(error||!data){
      updateProfileNav();renderStreak();renderFavHome();renderXPHome();renderDailyChallenge();buildGrid();renderHomeStats();
      return;
    }
    // Profiel & XP + sync-bundle
    if(data.profiel){
      localStorage.setItem(PROF_KEY,JSON.stringify(data.profiel));
      if(data.profiel.xp)localStorage.setItem(XP_KEY,JSON.stringify({xp:data.profiel.xp}));
      if(data.profiel.sync)restoreSyncBundle(data.profiel.sync);
    }
    // ── PROGRESS: NOOIT wissen - altijd mergen met lokale data ────────────
    // Zo gaat er nooit voortgang verloren, ook niet bij netwerkproblemen
    ['havo','vwo'].forEach(lvl=>{
      const localProg=_safeLocalGet('progress_'+lvl,{});
      const cloudProg=data['progress_'+lvl];
      const merged=mergeProgress(cloudProg,localProg);
      localStorage.setItem('examenapp_progress_'+lvl,JSON.stringify(merged));
      // Upload merged terug naar cloud als er lokale data bijgekomen is
      if(Object.keys(merged).length>0){
        const cloudKeys=Object.keys(cloudProg||{});
        const hasNew=Object.keys(merged).some(k=>!cloudKeys.includes(k)||merged[k].best>(cloudProg[k]?.best||0));
        if(hasNew) SB.from('user_data').upsert(
          {user_id:currentUser.id,['progress_'+lvl]:merged,updated_at:new Date().toISOString()},
          {onConflict:'user_id'}
        ).catch(()=>{});
      }
    });
    // ─────────────────────────────────────────────────────────────────────
    if(data.streak)localStorage.setItem('examenapp_streak',JSON.stringify(data.streak));
    const cij=data[lvlCol('cijfers')];if(cij)localStorage.setItem('examenapp_'+lvlCol('cijfers'),JSON.stringify(cij));
    const favs=data[lvlCol('favs')];if(favs)localStorage.setItem('examenapp_'+lvlCol('favs'),JSON.stringify(favs.list||[]));
    const mijn=data[lvlCol('mijnvakken')];if(mijn)localStorage.setItem('examenapp_'+lvlCol('mijnvakken'),JSON.stringify(mijn.list||[]));
    // Mijn stof: eigen kolom als die bestaat (anders ging het via de sync-bundle hierboven)
    try{ if(typeof msCloudVanServer==='function') msCloudVanServer(data); }catch(e){}
    updateProfileNav();renderStreak();renderFavHome();renderXPHome();renderDailyChallenge();buildGrid();renderHomeStats();
    try{renderDecayAlert();}catch(e){}
    try{renderVandaagWidget();}catch(e){}
    try{if(document.getElementById('sc-cijfers')?.classList.contains('on'))buildCijferGrid();}catch(e){}
    try{if(document.getElementById('sc-studieplan')?.classList.contains('on'))renderStudieplan();}catch(e){}
    try{if(typeof renderPlusDashboard==='function' && document.getElementById('sc-plus')?.classList.contains('on'))renderPlusDashboard();}catch(e){}
    // Upload lokale data die de cloud nog niet kent (bijv. cijfers vóór sync-update)
    try{pushSyncBundle();}catch(e){}
  }catch(e){
    console.warn('syncFromCloud error:',e);
  }
}

// ── Cross-tab sync: als tab A progress opslaat, update tab B meteen ──────
window.addEventListener('storage',e=>{
  if(e.key&&e.key.includes('progress')&&e.newValue){
    // Herrender voortgangsindicatoren in de actieve tab zonder pagina-reload
    try{
      if(typeof buildGrid==='function')buildGrid();
      if(typeof renderHomeStats==='function')renderHomeStats();
      // Als detail-scherm open is, update de domain progress bars
      if(ST&&ST.vak&&document.getElementById('sc-detail')?.classList.contains('on')){
        updateLpEntryCard();
      }
    }catch(err){}
  }
});

// ── Hersync bij terugkeren naar tab (visibilitychange) ───────────────────
document.addEventListener('visibilitychange',()=>{
  if(document.visibilityState==='visible'&&currentUser){
    syncFromCloud();
  }
});

function authErrMsg(msg){
  if(!msg)return'Er is iets misgegaan. Probeer het opnieuw.';
  const m=msg.toLowerCase();
  if(m.includes('invalid login')||m.includes('invalid credentials'))return'Onjuist e-mailadres of wachtwoord.';
  if(m.includes('email not confirmed'))return'Bevestig eerst je e-mailadres via de mail die je hebt ontvangen.';
  if(m.includes('already registered')||m.includes('user already exists'))return'Dit e-mailadres is al in gebruik.';
  if(m.includes('signup')&&(m.includes('disabled')||m.includes('not allowed')))return'Registreren staat tijdelijk uit. Probeer het later opnieuw of mail ons via slagiocompany@gmail.com.';
  if(m.includes('email')&&m.includes('invalid'))return'Dit e-mailadres wordt niet geaccepteerd. Probeer een ander adres.';
  if(m.includes('captcha'))return'Verificatie mislukt. Ververs de pagina en probeer het opnieuw.';
  if(m.includes('password'))return'Wachtwoord moet minimaal 8 tekens zijn.';
  if(m.includes('rate limit')||m.includes('too many'))return'Te veel pogingen. Probeer het later opnieuw.';
  if(m.includes('network')||m.includes('fetch')||m.includes('failed to'))return'Geen verbinding met de server. Controleer je internet en probeer opnieuw.';
  // Onbekende fout: toon de echte melding (ingekort) i.p.v. hem te verbergen -
  // anders is een serverprobleem niet te onderscheiden van een invoerfout.
  return'Er ging iets mis: '+String(msg).slice(0,120);
}

function switchAuthTab(tab){
  document.getElementById('auth-tab-login').classList.toggle('active',tab==='login');
  document.getElementById('auth-tab-register').classList.toggle('active',tab==='register');
  document.getElementById('auth-panel-login').classList.toggle('active',tab==='login');
  document.getElementById('auth-panel-register').classList.toggle('active',tab==='register');
  document.getElementById('auth-err-login').style.display='none';
  document.getElementById('auth-err-register').style.display='none';
  try{auKop(tab);}catch(e){}
}

async function doLogin(){
  const email=document.getElementById('login-email').value.trim();
  const pass=document.getElementById('login-pass').value;
  const errEl=document.getElementById('auth-err-login');
  const okEl=document.getElementById('auth-ok-login');
  const btn=document.getElementById('login-btn');
  errEl.style.display='none';okEl.style.display='none';
  if(!_rlCheck(errEl))return;
  if(!email||!pass){errEl.textContent='Vul je e-mail en wachtwoord in.';errEl.style.display='block';return;}
  if(!isValidEmail(email)){errEl.textContent='Voer een geldig e-mailadres in.';errEl.style.display='block';return;}
  btn.disabled=true;btn.textContent='Bezig...';btn.classList.add('loading');
  try{
    const {error}=await SB.auth.signInWithPassword({email,password:pass});
    if(error)throw error;
    _rlReset();
    show('sc-home');
  }catch(e){
    _rlFail();
    errEl.textContent=authErrMsg(e.message);errEl.style.display='block';
  }finally{btn.disabled=false;btn.textContent='Inloggen';btn.classList.remove('loading');}
}

async function doRegister(){
  const naam=document.getElementById('reg-naam').value.trim();
  const email=document.getElementById('reg-email').value.trim();
  const pass=document.getElementById('reg-pass').value;
  const _pc=document.getElementById('reg-pass-confirm');const passConfirm=_pc?_pc.value:pass;
  const errEl=document.getElementById('auth-err-register');
  const btn=document.getElementById('register-btn');
  errEl.style.display='none';
  if(!naam){errEl.textContent='Vul je naam in.';errEl.style.display='block';return;}
  if(naam.length>50){errEl.textContent='Naam mag maximaal 50 tekens zijn.';errEl.style.display='block';return;}
  if(!email){errEl.textContent='Vul je e-mailadres in.';errEl.style.display='block';return;}
  if(!isValidEmail(email)){errEl.textContent='Voer een geldig e-mailadres in.';errEl.style.display='block';return;}
  if(!pass){errEl.textContent='Vul een wachtwoord in.';errEl.style.display='block';return;}
  if(pass.length<8){errEl.textContent='Wachtwoord moet minimaal 8 tekens zijn.';errEl.style.display='block';return;}
  if(passwordScore(pass)<2){errEl.textContent='Wachtwoord is te zwak. Voeg een hoofdletter, cijfer of speciaal teken toe.';errEl.style.display='block';return;}
  if(pass!==passConfirm){errEl.textContent='Wachtwoorden komen niet overeen.';errEl.style.display='block';return;}
  // Het maatje kies je na je eerste quiz (onb.js); neem het huidige maatje mee, anders de vos.
  if(!selectedAnimalId){try{selectedAnimalId=(JSON.parse(localStorage.getItem(PROF_KEY)||'{}').animalId)||(typeof MAATJE_STD!=='undefined'?MAATJE_STD:'vos');}catch(e){selectedAnimalId='vos';}}
  btn.disabled=true;btn.textContent='Bezig...';btn.classList.add('loading');
  try{
    const {data,error}=await SB.auth.signUp({email,password:pass,options:{emailRedirectTo:'https://slagio.nl'}});
    if(error)throw error;
    const initAvatar=selectedAnimalId?getAnimalEmoji(selectedAnimalId,0):'🐾';
    const prof={naam,avatar:initAvatar,animalId:selectedAnimalId,school:'',klas:'',profiel:''};
    // Lokale voortgang BLIJFT: wie anoniem oefende en nu een account maakt, neemt
    // zijn XP, voortgang en streak mee (dat beloofde de uitnodiging ook). Na
    // uitloggen is dit apparaat al leeg, dus er lekt geen data van een ander.
    try{ const _xp=(typeof getTotalXP==='function')?getTotalXP():0; if(_xp>0) prof.xp=_xp; }catch(e){}
    localStorage.setItem(PROF_KEY,JSON.stringify(prof));
    if(data.user){currentUser=data.user;await cloudSet('profiel',prof);try{trackEvent('account_aangemaakt',{acc:data.user.created_at||new Date().toISOString()});}catch(e){}}
    // Supabase may require email confirmation
    const needsConfirm=!data.session;
    if(needsConfirm){
      const okEl=document.getElementById('auth-ok-login');
      switchAuthTab('login');
      document.getElementById('auth-ok-login').textContent='Je account is gemaakt. Bevestig je e-mailadres via de link in je inbox en log daarna hier in.';
      document.getElementById('auth-ok-login').style.display='block';
    }else{
      show('sc-home');updateProfileNav();
    }
    try{ if(typeof grantRegGift==='function') grantRegGift(); }catch(e){}
    try{ if(typeof pushSyncBundle==='function') setTimeout(()=>{try{pushSyncBundle();}catch(e){}},1500); }catch(e){}
  }catch(e){
    errEl.textContent=authErrMsg(e.message);errEl.style.display='block';
  }finally{btn.disabled=false;btn.textContent='Account maken';btn.classList.remove('loading');}
}

async function doForgotPassword(){
  const email=document.getElementById('login-email').value.trim();
  const errEl=document.getElementById('auth-err-login');
  const okEl=document.getElementById('auth-ok-login');
  errEl.style.display='none';okEl.style.display='none';
  if(!email){errEl.textContent='Vul eerst je e-mailadres in.';errEl.style.display='block';return;}
  try{
    const {error}=await SB.auth.resetPasswordForEmail(email,{redirectTo:'https://slagio.nl'});
    if(error)throw error;
    okEl.textContent='We hebben je een mail gestuurd. Klik op de link om een nieuw wachtwoord te kiezen.';okEl.style.display='block';
  }catch(e){errEl.textContent=authErrMsg(e.message);errEl.style.display='block';}
}

async function doResetPassword(){
  const pass=document.getElementById('reset-pass-input').value;
  const confirm=document.getElementById('reset-pass-confirm').value;
  const errEl=document.getElementById('reset-err');
  const okEl=document.getElementById('reset-ok');
  const btn=document.getElementById('reset-pass-btn');
  errEl.style.display='none';okEl.style.display='none';
  if(pass.length<8){errEl.textContent='Wachtwoord moet minimaal 8 tekens zijn.';errEl.style.display='block';return;}
  if(pass!==confirm){errEl.textContent='Wachtwoorden komen niet overeen.';errEl.style.display='block';return;}
  btn.disabled=true;btn.textContent='Opslaan…';
  try{
    const {error}=await SB.auth.updateUser({password:pass});
    if(error)throw error;
    okEl.textContent='✓ Wachtwoord opgeslagen! Je wordt doorgestuurd…';okEl.style.display='block';
    setTimeout(()=>{window.location.hash='';show('sc-home');},2000);
  }catch(e){
    errEl.textContent=authErrMsg(e.message);errEl.style.display='block';
  }finally{btn.disabled=false;btn.textContent='Wachtwoord opslaan';}
}

function doLogout(){
  showConfirm('👋','Uitloggen?','Je wordt uitgelogd. Je voortgang blijft bewaard in de cloud.','Uitloggen',async()=>{
    // Wacht totdat Supabase de sessie-tokens écht gewist heeft
    try{await SB.auth.signOut({scope:'local'});}catch(e){}
    currentUser=null;
    // Verwijder alle app-data én eventuele overgebleven Supabase-sessietokens
    const toClear=[
      'slagio_li',
      'examenapp_profiel',
      'slagio_xp',
      'examenapp_streak',
      'slagio_daily_goal',
      'slagio_daily_challenge_havo',
      'slagio_daily_challenge_vwo',
      'slagio_fc_sessions','slagio_race_wins','slagio_plan_tasks','slagio_perfect_count',
      'slagio_sr_v1',
      'examenapp_cijfers_havo','examenapp_cijfers_vwo',
      'examenapp_progress_havo','examenapp_progress_vwo',
      'examenapp_favs_havo','examenapp_favs_vwo',
      'examenapp_mijnvakken_havo','examenapp_mijnvakken_vwo',
      'slagio_aqp_v1',
    ];
    toClear.forEach(k=>localStorage.removeItem(k));
    // Ruim ook alle Supabase auth-sleutels op zodat de sessie na reload echt weg is
    Object.keys(localStorage).filter(k=>k.startsWith('sb-')).forEach(k=>localStorage.removeItem(k));
    location.reload();
  });
}

// ── Account-prompt (herbruikbaar voor alle account-gated features) ──
// In de stijl van het menu: nachtblauwe kop met Vonk, drie voordelen met de
// tekeningen uit _MS_ART en dikke knoppen. Kleuren via tokens, dus leesbaar
// in licht en donker. Telefoon: blad van onderen; laptop: kaart in het midden.
function _showAccountPrompt(title, desc, onRegister){
  if(document.getElementById('acct-prompt-sheet'))return;
  const art=n=>(typeof _msArt==='function')?_msArt(n):'';
  const vonk=(typeof mascotSVG==='function')?mascotSVG('blij',96):'';
  const el=document.createElement('div');
  el.id='acct-prompt-sheet';el.className='ap-ov';
  el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-labelledby','ap-titel');
  el.innerHTML=`<div class="ap-kaart">
    <div class="ap-kop">
      <div class="ap-grip" aria-hidden="true"></div>
      <div class="ap-vonk" aria-hidden="true">${vonk}</div>
      <div class="ap-chip">Gratis account</div>
      <h2 id="ap-titel">${escapeHtml(title)}</h2>
      <p>${escapeHtml(desc)}</p>
    </div>
    <ul class="ap-voordelen">
      <li class="ms-g-leer"><span class="ap-art">${art('voortgang')}</span><span><b>Al je voortgang bewaard</b><small>Streak, XP, cijfers en Mijn stof op elk apparaat.</small></span></li>
      <li class="ms-g-spel"><span class="ap-art">${art('wedstrijd')}</span><span><b>Meedoen in de wedstrijd</b><small>Topscores, je divisie en een groep met je klas.</small></span></li>
      <li class="ms-g-plan"><span class="ap-art">${art('plan')}</span><span><b>Een plan dat meegroeit</b><small>Studieplan en herhalen op basis van wat jij doet.</small></span></li>
    </ul>
    <div class="ap-knoppen">
      <button id="acct-prompt-reg" class="ap-knop">Maak een account<span aria-hidden="true">→</span></button>
      <button id="acct-prompt-login" class="ap-knop licht">Ik heb al een account</button>
      <button id="acct-prompt-skip" class="ap-niet">Niet nu</button>
    </div>
  </div>`;
  const close=()=>{el.classList.remove('open');setTimeout(()=>el.remove(),260);document.removeEventListener('keydown',esc);};
  const esc=e=>{if(e.key==='Escape')close();};
  el.addEventListener('click',e=>{if(e.target===el)close();});
  document.addEventListener('keydown',esc);
  el.querySelector('#acct-prompt-reg').onclick=()=>{close();if(typeof onRegister==='function')onRegister();else{switchAuthTab&&switchAuthTab('register');show('sc-auth');}};
  el.querySelector('#acct-prompt-login').onclick=()=>{close();switchAuthTab&&switchAuthTab('login');show('sc-auth');};
  el.querySelector('#acct-prompt-skip').onclick=close;
  document.body.appendChild(el);
  requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('open')));
  try{trackEvent('account_prompt',{titel:String(title).slice(0,40)});}catch(e){}
}

function updateCloudStatusBar(){
  const bar=document.getElementById('cloud-status-bar');
  const sub=document.getElementById('prof-sub-text');
  if(!bar)return;
  if(currentUser){
    bar.innerHTML=`<div class="cloud-status">
      <div class="cs-icon">☁️</div>
      <div class="cs-info"><div class="cs-email">${escapeHtml(currentUser.email)}</div><div class="cs-sub">Gesynchroniseerd via Supabase ☁️</div></div>
      <button class="cs-logout" onclick="doLogout()">Uitloggen</button>
    </div>`;
    if(sub)sub.textContent='Wordt gesynchroniseerd met je account ☁️';
  }else{
    bar.innerHTML=`<div class="cloud-status" style="cursor:pointer" onclick="show('sc-auth')">
      <div class="cs-icon">🔑</div>
      <div class="cs-info"><div class="cs-email">Niet ingelogd</div><div class="cs-sub">Log in om je data te synchroniseren</div></div>
      <button class="cs-logout" style="border-color:var(--or);color:var(--or)" onclick="show('sc-auth')">Inloggen</button>
    </div>`;
    if(sub)sub.textContent='Wordt lokaal opgeslagen op dit apparaat';
  }
}

