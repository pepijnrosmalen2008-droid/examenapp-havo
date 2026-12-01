// ═══════ BOT LEADERBOARD SEED ═══════
// Vaste dier-avatars per bot (animalId + stageIdx uit ANIMAL_EVOLUTIONS)
// Eenmalige cleanup: verwijder alle bot-entries uit localStorage
(function _purgeBots(){
  const done='slagio_bots_purged_v1';
  if(localStorage.getItem(done))return;
  ['havo','vwo'].forEach(n=>{
    const key='examenapp_leaderboard_'+n;
    try{
      const entries=JSON.parse(localStorage.getItem(key)||'[]').filter(e=>!e.isBot);
      localStorage.setItem(key,JSON.stringify(entries));
    }catch(e){}
  });
  // Wis alle oude seed-vlaggen
  ['v3','v7','v8','v9','v11','v12'].forEach(v=>localStorage.removeItem('slagio_bots_seeded_'+v));
  localStorage.setItem(done,'1');
})();

// ═══════ OFFLINE INDICATOR ═══════
// Eén niet-blokkerende status-toast (pointer-events:none). Offline blijft staan;
// "weer online" verschijnt kort en verdwijnt vanzelf. Nooit een heel scherm.
(function initOfflineBanner(){
  const banner=document.getElementById('offline-banner');
  if(!banner)return;
  const txt=document.getElementById('offline-banner-text')||banner;
  let hideT=0;
  function toast(msg,online){
    var ico=online?(typeof ICO_CHECK!=='undefined'?ICO_CHECK:''):(typeof ICO_SIGNALOFF!=='undefined'?ICO_SIGNALOFF:'');
    txt.innerHTML=ico+' '+msg;
    banner.classList.toggle('online',!!online);
    banner.classList.add('show');
    if(hideT){clearTimeout(hideT);hideT=0;}
    if(online){hideT=setTimeout(()=>banner.classList.remove('show'),3000);}
  }
  function hide(){banner.classList.remove('show');if(hideT){clearTimeout(hideT);hideT=0;}}
  const dismiss=document.getElementById('offline-dismiss');
  if(dismiss)dismiss.addEventListener('click',hide);
  window.addEventListener('offline',()=>toast('Geen internet - je voortgang wordt lokaal opgeslagen',false));
  window.addEventListener('online',()=>toast('Je bent weer online',true));
  if(!navigator.onLine)toast('Geen internet - je voortgang wordt lokaal opgeslagen',false);
})();

// ═══════ LEADERBOARD ═══════
function getLbKey(){return 'examenapp_leaderboard_'+APP_LEVEL;}
function getLbEntries(){try{return JSON.parse(localStorage.getItem(getLbKey())||'[]');}catch(e){return[];}}
// Client-side sanity-check: houdt onmogelijke scores uit de gedeelde ranglijst.
// (Geen vervanging voor Supabase RLS - wél een rem op corruptie door bugs.)
function _lbEntryValid(e){
  var s=+e.score, g=+e.goed, t=+e.tot;
  if(!isFinite(s)||s<0||s>1000)return false;      // max haalbare score is 1000
  if(!isFinite(t)||t<1||t>60)return false;         // realistisch aantal vragen
  if(!isFinite(g)||g<0||g>t)return false;          // goed kan niet > totaal
  return true;
}
async function saveLeaderboardEntry(entry){
  entry.niveau=APP_LEVEL;
  if(currentUser)entry.uid=currentUser.id;
  // Save to local cache
  let all=getLbEntries();
  all.push(entry);
  all.sort((a,b)=>b.score-a.score);
  if(all.length>200)all=all.slice(0,200);
  localStorage.setItem(getLbKey(),JSON.stringify(all));
  // Save to Supabase global leaderboard (cross-user) - alleen valide scores
  if(currentUser && _lbEntryValid(entry)){
    const base={
      user_id:currentUser.id,
      naam:entry.naam,avatar:entry.avatar,
      animal_id:entry.animalId||null,stage_idx:entry.stageIdx??null,
      featured_badge_id:entry.featuredBadgeId||null,
      vak:entry.vak,vak_naam:entry.vakNaam,
      domein_id:entry.domeinId||null,domein_naam:entry.domeinNaam||null,
      score:entry.score,correct:entry.goed,total:entry.tot,
      avg_tijd:entry.avgTijd||null,
      niveau:APP_LEVEL
    };
    // Try with badge_ids (requires badge_ids text[] column); fall back without if column missing
    try{
      await SB.from('leaderboard').insert({...base,badge_ids:entry.badgeIds||[]});
    }catch(e){
      if(String(e?.message||e).includes('badge_ids')){
        try{await SB.from('leaderboard').insert(base);}catch(e2){console.warn('leaderboard save error:',e2);}
      }else{console.warn('leaderboard save error:',e);}
    }
  }
  // Klas-ranglijst: tel deze score mee als de leerling in een klas zit.
  try{ if(typeof klasScoreSave==='function') klasScoreSave(entry); }catch(e){}
}
// ═══════ LEADERBOARD-BOTS (opvulling) ═══════
// Twee smaken: accounts die duidelijk bots zijn (robot-namen + robot-avatar,
// vaak strakke ronde scores) en accounts die op echte leerlingen lijken
// (gewone naam + dier-avatar). Puur voor opvulling; ze worden lokaal
// samengevoegd met de echte Supabase-scores en ranken gewoon mee.
const _BOT_VAKNAAM={nl:'Nederlands',wa:'Wiskunde A',wb:'Wiskunde B',bi:'Biologie',sk:'Scheikunde',na:'Natuurkunde',en:'Engels',ec:'Economie',be:'Bedrijfseconomie',gs:'Geschiedenis',ak:'Aardrijkskunde',mw:'Maatschappijwetenschappen',du:'Duits',fr:'Frans',gr:'Grieks',la:'Latijn',in:'Informatica'};
// Evolutie-stage die plausibel bij de score past (zoals bij echte leerlingen
// de stage met XP meegroeit). Max 5 - de allerhoogste stage blijft voor echte
// toppers.
function _botStage(score){return score>=900?5:score>=750?4:score>=600?3:score>=450?2:1;}
// Geloofwaardige badge-collectie die met de score meegroeit (echte badge-id's).
function _botBadges(score){
  const ids=['streak1','quiz1','streak3'];
  if(score>=450)ids.push('quiz10','combo3','streak7');
  if(score>=600)ids.push('vakken3','quiz50','dom_1');
  if(score>=700)ids.push('streak14','combo5');
  if(score>=800)ids.push('perfect','dom_5','combo10');
  if(score>=900)ids.push('quiz100','streak30','perfect_3');
  const feat=score>=900?'streak30':score>=800?'combo10':score>=700?'streak14':score>=600?'quiz50':score>=500?'combo5':score>=450?'streak7':'quiz10';
  return{featuredBadgeId:feat,badgeIds:ids};
}
// Namenpool + dieren voor de vulbots. Alle bots zijn mens-achtig (gewone naam +
// dier-avatar + badges). Bij >pool-grootte maken achternaam-initialen ze uniek.
const _BOT_VN=['Noa','Sanne','Emma','Julia','Tess','Anna','Sophie','Lisa','Fenna','Isa','Sara','Eva','Lotte','Roos','Zoë','Nora','Mila','Liv','Yara','Lente','Evi','Lieke','Fleur','Amber','Bente','Nina','Femke','Britt','Iris','Maud','Sofie','Vera','Loïs','Puck','Merel','Fay','Jasmijn','Elin','Guusje','Suus','Hanne','Noor','Milou','Kiki','Saar','Lina','Nour','Amina','Yasmin','Zeynep','Elif','Aya','Maya','Isra','Daan','Sem','Lucas','Milan','Levi','Finn','Luuk','Bram','Thijs','Jesse','Noah','Liam','Lars','Tim','Ruben','Gijs','Sven','Teun','Cas','Tobias','Mees','Stijn','Jens','Thomas','Max','Boaz','Julian','Hugo','Mats','Jort','Tygo','Ties','Siem','Job','Kai','Pim','Bas','Joris','Niek','Koen','Rick','Wout','Floris','Tijn','Sepp','Olivier','Vince','Melle','Dex','Benjamin','Willem','Roan','Aron','Nout','Owen','Senna','Fedde','Dani','Chris','Ivan','Mohammed','Yusuf','Sami','Amir','Adam','Bilal','Youssef','Ayoub','Rayan','Emir','Kaan','Deniz'];
const _BOT_LI=['V.','B.','K.','M.','D.','S.','J.','H.','W.','R.','T.','L.','P.','G.','vD.','vdB.','dJ.','Z.','N.','C.'];
const _BOT_DIER=['vos','wolf','uil','haai','vlinder','tijger','eenhoorn','olifant','leeuw','adelaar','draak','octopus'];
const _BOT_VAK={havo:['nl','wa','wb','bi','sk','na','en','ec','be','gs','ak','mw','du','fr'],
                vwo:['nl','wa','wb','bi','sk','na','en','ec','be','gs','ak','mw','du','fr','gr','la','in']};
function _genBots(niveau,count){
  const vaks=_BOT_VAK[niveau];const used=new Set();const out=[];
  for(let i=0;i<count;i++){
    const score=Math.round(985-(i/(count-1))*(985-110));
    let base=_BOT_VN[i%_BOT_VN.length],naam=base,k=0;
    while(used.has(naam)){naam=base+' '+(k<_BOT_LI.length?_BOT_LI[k]:'#'+(k+1));k++;}
    used.add(naam);
    const bdg=_botBadges(score);
    out.push({uid:'bot_'+niveau+'_'+i,naam,avatar:null,
      animalId:_BOT_DIER[i%_BOT_DIER.length],stageIdx:_botStage(score),
      featuredBadgeId:bdg.featuredBadgeId,badgeIds:bdg.badgeIds,
      vak:vaks[i%vaks.length],vakNaam:_BOT_VAKNAAM[vaks[i%vaks.length]]||vaks[i%vaks.length],
      domeinId:null,domeinNaam:null,score,goed:Math.max(4,Math.min(10,Math.round(score/100))),
      tot:10,avgTijd:Math.round((3+(1000-score)/90)*10)/10,niveau,
      date:'2027-05-'+String(9+(i%19)).padStart(2,'0'),_bot:true});
  }
  return out;
}
// 200 mens-achtige vulbots per niveau (unieke namen, score-spreiding, badges).
const LB_BOTS={
  havo:_genBots('havo',200),
  vwo:_genBots('vwo',200),
};
async function loadLeaderboardFromSupabase(){
  let remote=[];
  try{
    const {data,error}=await SB.from('leaderboard').select('*').eq('niveau',APP_LEVEL).order('score',{ascending:false}).limit(200);
    if(!error&&data){
      remote=data.map(d=>({
        naam:d.naam,avatar:d.avatar,
        animalId:d.animal_id||null,stageIdx:d.stage_idx??null,
        featuredBadgeId:d.featured_badge_id||null,
        badgeIds:d.badge_ids||[],
        vak:d.vak,vakNaam:d.vak_naam,
        domeinId:d.domein_id||null,domeinNaam:d.domein_naam||null,
        score:d.score,goed:d.correct,tot:d.total,uid:d.user_id,
        avgTijd:d.avg_tijd||null,niveau:d.niveau,date:d.created_at?.slice(0,10)
      }));
    }
  }catch(e){console.warn('leaderboard load error:',e);}
  // Voeg bots toe als opvulling (altijd, ook als Supabase leeg/onbereikbaar is).
  const bots=(LB_BOTS[APP_LEVEL]||[]);
  const merged=[...remote,...bots].filter(e=>e.score<=1000&&(e.tot||0)>5).sort((a,b)=>b.score-a.score).slice(0,200);
  localStorage.setItem(getLbKey(),JSON.stringify(merged));
}
// ═══════ LB PROFILE ═══════
function getTierLabel(score){
  if(score>=850)return'🏆 Elite';
  if(score>=650)return'⚡ Expert';
  if(score>=400)return'📚 Gevorderd';
  if(score>=150)return'✏️ Leerling';
  return'🌱 Beginner';
}
function getTierClass(score){
  if(score>=850)return'lb-tier-elite';
  if(score>=650)return'lb-tier-expert';
  if(score>=400)return'lb-tier-gevorderd';
  if(score>=150)return'lb-tier-leerling';
  return'lb-tier-beginner';
}
function openLbProfile(naam){
  const allEntries=getLbEntries().filter(e=>e.naam===naam);
  if(!allEntries.length)return;
  const avatarHtml=getLbAvatarHtml(allEntries[0],50);
  const niveau=allEntries[0]?.niveau?.toUpperCase()||'';
  // Aggregate stats
  const bestScore=Math.max(...allEntries.map(e=>e.score));
  const totalGoed=allEntries.reduce((s,e)=>s+(e.goed||0),0);
  const totalTot=allEntries.reduce((s,e)=>s+(e.tot||0),0);
  const accuracy=totalTot>0?Math.round(totalGoed/totalTot*100):0;
  const avgSpeed=allEntries.length?+(allEntries.reduce((s,e)=>s+(e.avgTijd||0),0)/allEntries.length).toFixed(1):0;
  const totalQuizzes=allEntries.length;
  const favVakMap={};
  allEntries.forEach(e=>{favVakMap[e.vakNaam]=(favVakMap[e.vakNaam]||0)+1;});
  const favVak=Object.entries(favVakMap).sort((a,b)=>b[1]-a[1])[0]?.[0]||'-';
  const dates=allEntries.map(e=>e.date).filter(Boolean).sort();
  const actief=dates[0]||'-';
  const recent=[...allEntries].sort((a,b)=>b.score-a.score).slice(0,3);
  const tierLabel=getTierLabel(bestScore);
  const tierCls=getTierClass(bestScore);
  const recentHtml=recent.map(e=>`
    <div class="lbp-recent-row">
      <span class="lbp-recent-vak">${e.vakNaam}${e.domeinId?` · D${e.domeinId}`:''}</span>
      <span style="display:flex;align-items:center;gap:8px;flex-shrink:0">
        <span style="font-size:11px;color:var(--mu)">${e.goed||0}/${e.tot||0} goed</span>
        <span class="lbp-recent-score">${e.score} pts</span>
      </span>
    </div>
  `).join('');
  // ── Badge sectie ──────────────────────────────────
  const prof2=JSON.parse(localStorage.getItem(PROF_KEY)||'{}');
  const myNaamLbp=prof2.naam||'';
  const isMe=(myNaamLbp&&naam===myNaamLbp)||(typeof currentUser!=='undefined'&&currentUser&&(currentUser.user_metadata?.naam===naam||currentUser.email?.split('@')[0]===naam));
  let badgeSectionHtml='';
  if(isMe){
    const achieved=getAchieved();
    const earned=ALL_BADGES.filter(b=>achieved[b.id]);
    if(earned.length){
      const items=earned.map(b=>`<div class="lbp-badge-item rarity-${b.rarity}" title="${b.label} - ${b.tip}"><span class="lbp-badge-emoji no-ico">${b.emoji}</span><span class="lbp-badge-lbl">${b.label}</span></div>`).join('');
      badgeSectionHtml=`<p class="lbp-section-title">Jouw badges (${earned.length}/${ALL_BADGES.length})</p><div class="lbp-badges-grid">${items}</div>`;
    }
  } else {
    // Show all earned badges - from stored badgeIds (real players & bots), else fall back to featured only
    const allBadgeIds=[...new Set(allEntries.flatMap(e=>e.badgeIds||[]))];
    if(allBadgeIds.length){
      const earnedBadges=allBadgeIds.map(id=>ALL_BADGES.find(b=>b.id===id)).filter(Boolean);
      if(earnedBadges.length){
        const items=earnedBadges.map(b=>`<div class="lbp-badge-item rarity-${b.rarity}" title="${b.label} - ${b.tip}"><span class="lbp-badge-emoji no-ico">${b.emoji}</span><span class="lbp-badge-lbl">${b.label}</span></div>`).join('');
        badgeSectionHtml=`<p class="lbp-section-title">Badges (${earnedBadges.length})</p><div class="lbp-badges-grid">${items}</div>`;
      }
    } else {
      const featId=allEntries[0]?.featuredBadgeId;
      const featB=featId?ALL_BADGES.find(b=>b.id===featId):null;
      if(featB){
        badgeSectionHtml=`<p class="lbp-section-title">Uitgelichte badge</p>
          <div class="lbp-featured-badge rarity-${featB.rarity}">
            <span class="no-ico" style="font-size:30px;line-height:1">${featB.emoji}</span>
            <div><div style="font-size:13px;font-weight:700;color:var(--dk)">${featB.label}</div><div style="font-size:11px;color:var(--mu);margin-top:2px">${featB.tip} · <em>${RARITY_LABEL[featB.rarity]||''}</em></div></div>
          </div>`;
      }
    }
  }
  const el=document.getElementById('lbp-overlay');
  el.innerHTML=`<div class="lbp-card" onclick="event.stopPropagation()">
    <div class="lbp-drag"></div>
    <button class="lbp-close" onclick="closeLbProfile()">✕</button>
    <div class="lbp-header">
      <div class="lbp-av-wrap"><div class="lbp-av">${avatarHtml}</div>${getLbBadgeOverlay(allEntries[0]?.featuredBadgeId)}</div>
      <div class="lbp-headinfo">
        <div class="lbp-naam">${escapeHtml(naam)}</div>
        <div class="lbp-chips">
          ${niveau?`<span class="lb-niveau-chip">${niveau}</span>`:''}
          <span class="lb-tier ${tierCls}">${tierLabel}</span>
        </div>
      </div>
    </div>
    <div class="lbp-stats">
      <div class="lbp-stat">
        <div class="lbp-stat-val">${bestScore}</div>
        <div class="lbp-stat-lbl">⚡ Beste score</div>
        <div class="lbp-bar-wrap" style="margin-top:7px"><div class="lbp-bar-fill" style="width:${bestScore/10}%"></div></div>
      </div>
      <div class="lbp-stat">
        <div class="lbp-stat-val">${accuracy}%</div>
        <div class="lbp-stat-lbl">🎯 Nauwkeurigheid</div>
        <div class="lbp-bar-wrap" style="margin-top:7px"><div class="lbp-bar-fill" style="width:${accuracy}%"></div></div>
      </div>
      <div class="lbp-stat">
        <div class="lbp-stat-val">${avgSpeed}s</div>
        <div class="lbp-stat-lbl">⏱ Gem. reactietijd</div>
      </div>
      <div class="lbp-stat">
        <div class="lbp-stat-val">${totalQuizzes}</div>
        <div class="lbp-stat-lbl">📋 Quizzes</div>
      </div>
    </div>
    <p class="lbp-section-title">Statistieken</p>
    <div class="lbp-detail-row"><span class="lbp-detail-key">❤️ Favoriete vak</span><span class="lbp-detail-val">${favVak}</span></div>
    <div class="lbp-detail-row"><span class="lbp-detail-key">📅 Actief sinds</span><span class="lbp-detail-val">${actief}</span></div>
    <div class="lbp-detail-row"><span class="lbp-detail-key">✅ Totaal goed</span><span class="lbp-detail-val">${totalGoed} / ${totalTot} vragen</span></div>
    ${recentHtml?`<p class="lbp-section-title" style="margin-top:16px">Beste quizzes</p><div style="display:flex;flex-direction:column;gap:6px">${recentHtml}</div>`:''}
    ${badgeSectionHtml}
  </div>`;
  el.classList.add('open');
  setTimeout(()=>{el.querySelector('.lbp-bar-fill')&&el.querySelectorAll('.lbp-bar-fill').forEach(b=>{const w=b.style.width;b.style.width='0';setTimeout(()=>b.style.width=w,50);});},50);
}
function closeLbProfile(){
  document.getElementById('lbp-overlay').classList.remove('open');
}

/* ── PDF VIEWER ──────────────────────────────────────── */
let _pdfCurrentUrl='';
function openPdfViewer(url,title){
  trackEvent('oud_examen_pdf',{title:title||null,pdf:url?.split('/').pop()||null});
  _pdfCurrentUrl=url;
  const modal=document.getElementById('pdf-viewer-modal');
  const iframe=document.getElementById('pdf-viewer-iframe');
  const loading=document.getElementById('pdf-modal-loading');
  const error=document.getElementById('pdf-modal-error');
  const newtab=document.getElementById('pdf-modal-newtab');
  const errOpen=document.getElementById('pdf-error-open');
  document.getElementById('pdf-modal-title').textContent=title||'PDF';
  newtab.href=url;
  errOpen.href=url;
  // Reset state
  loading.classList.remove('hidden');
  error.classList.remove('show');
  iframe.src='about:blank';
  modal.classList.add('open');
  document.body.style.overflow='hidden';
  // Small delay so modal renders first, then load PDF
  setTimeout(()=>{
    iframe.onload=function(){
      // If the src is still about:blank (reset), ignore
      if(iframe.src==='about:blank')return;
      loading.classList.add('hidden');
    };
    iframe.onerror=function(){
      loading.classList.add('hidden');
      error.classList.add('show');
    };
    // Telefoons (Android/iOS) tonen een pdf niet (of alleen de eerste pagina) in een iframe.
    // Daar laden we hem via een pdf-weergave, zodat de leerling in de app blijft.
    const _mob=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&/Macintosh/.test(navigator.userAgent));
    iframe.src=_mob?'https://docs.google.com/viewer?embedded=true&url='+encodeURIComponent(url):url;
    // Timeout fallback - if PDF doesn't load in 12s, show error
    setTimeout(()=>{
      if(!loading.classList.contains('hidden')){
        loading.classList.add('hidden');
        error.classList.add('show');
      }
    },12000);
  },80);
}
function closePdfViewer(){
  const modal=document.getElementById('pdf-viewer-modal');
  const iframe=document.getElementById('pdf-viewer-iframe');
  modal.classList.remove('open');
  document.body.style.overflow='';
  // Unload iframe to stop download / prevent memory leak
  setTimeout(()=>{iframe.src='about:blank';},200);
}
// Close PDF viewer on Escape key
document.addEventListener('keydown',function(e){
  if(e.key==='Escape'&&document.getElementById('pdf-viewer-modal').classList.contains('open')){
    closePdfViewer();
  }
});

let lbVakFilter='all';
function renderLeaderboard(){
  loadLeaderboardFromSupabase().then(()=>_renderLbWithData());
}
function _renderLbWithData(){
  // Clean up any stored entries with score > 1000
  try{const key=getLbKey();const stored=getLbEntries();const cleaned=stored.filter(e=>e.score<=1000);if(cleaned.length!==stored.length)localStorage.setItem(key,JSON.stringify(cleaned));}catch(e){}
  const all=getLbEntries();
  const prof=JSON.parse(localStorage.getItem(PROF_KEY)||'{}');
  const myUid=currentUser?currentUser.id:null;
  const myNaam=prof.naam||null;

  // Build filter buttons (alleen vakken van huidig niveau)
  const vakSet=new Set(all.map(e=>e.vak));
  const filterEl=document.getElementById('lb-filter');
  filterEl.innerHTML='';
  const allBtn=document.createElement('button');
  allBtn.className='lb-filter-btn'+(lbVakFilter==='all'?' active':'');
  allBtn.textContent='Alle vakken';
  allBtn.onclick=()=>{lbVakFilter='all';renderLeaderboard();};
  filterEl.appendChild(allBtn);
  const VAKKEN_MAP={};getVK().forEach(v=>{VAKKEN_MAP[v.id]=v;});
  [...vakSet].forEach(vid=>{
    const vak=VAKKEN_MAP[vid];if(!vak)return;
    const btn=document.createElement('button');
    btn.className='lb-filter-btn'+(lbVakFilter===vid?' active':'');
    btn.textContent=vak.code;
    btn.onclick=()=>{lbVakFilter=vid;renderLeaderboard();};
    filterEl.appendChild(btn);
  });

  // Niveau badge + dynamic subtitle
  const badge=document.getElementById('lb-niveau-badge');
  const VAKKEN_LABEL=lbVakFilter==='all'?'Alle vakken':(VAKKEN_MAP[lbVakFilter]?VAKKEN_MAP[lbVakFilter].naam:lbVakFilter);
  if(badge)badge.textContent=APP_LEVEL.toUpperCase()+' 2027 · '+VAKKEN_LABEL;
  const subtitleEl=document.getElementById('lb-subtitle');
  const playerCount=[...new Set(all.map(e=>e.uid||e.naam))].length;
  if(subtitleEl){
    if(playerCount===0)subtitleEl.textContent='Nog geen spelers - wees de eerste!';
    else if(lbVakFilter==='all')subtitleEl.textContent=`Snelle quiz · beste score per speler · ${playerCount} deelnemer${playerCount===1?'':'s'}`;
    else subtitleEl.textContent=`Snelle quiz · beste ${VAKKEN_LABEL}-score per speler`;
  }

  // Filter entries (remove invalid scores above 1000)
  const valid=all.filter(e=>e.score<=1000);
  const filtered=lbVakFilter==='all'?valid:valid.filter(e=>e.vak===lbVakFilter);

  // Stap 1: beste score per naam+vak+domein (verwijder duplicaten per quiz)
  const entryMap={};
  filtered.forEach(e=>{
    const k=`${e.naam}|${e.vak}|${e.domeinId}`;
    if(!entryMap[k]||e.score>entryMap[k].score)entryMap[k]=e;
  });
  // Stap 2: deduplicate per gebruiker - toon elke speler maar één keer (beste score ooit)
  const userMap={};
  Object.values(entryMap).forEach(e=>{
    const uk=e.uid||e.naam;
    if(!userMap[uk]||e.score>userMap[uk].score)userMap[uk]=e;
  });
  const deduped=Object.values(userMap).sort((a,b)=>b.score-a.score);
  const top=deduped.slice(0,25);

  // My best score in current filter (match on uid if available, else name)
  const myEntries=filtered.filter(e=>myUid?(e.uid===myUid):(myNaam&&e.naam===myNaam));
  const myBest=myEntries.sort((a,b)=>b.score-a.score)[0]||null;
  const myRank=myBest?deduped.findIndex(e=>(myUid?e.uid===myUid:e.naam===myBest.naam))+1:null;
  const myBox=document.getElementById('lb-myscore-box');
  const myLiveAvatar32=(typeof getMyCurrentAvatarHtml==='function')?getMyCurrentAvatarHtml(32):'';
  const myLiveAvatar28=(typeof getMyCurrentAvatarHtml==='function')?getMyCurrentAvatarHtml(28):'';
  const myBestBadgeId=getBestBadgeId(getAchieved());
  if(myBest&&prof.naam){
    myBox.innerHTML=`<div class="lb-my-score">
      <div class="lb-my-av" style="position:relative">${myLiveAvatar32}${getLbBadgeOverlay(myBestBadgeId,'var(--or)')}</div>
      <div class="lb-my-info">
        <div class="lb-my-title">Jouw beste score</div>
        <div class="lb-my-name">${escapeHtml(prof.naam)}</div>
        <div class="lb-my-det">${myBest.vakNaam}${myBest.domeinId?` · D${myBest.domeinId}: ${myBest.domeinNaam}`:''}${myBest.avgTijd?` · gem. ${myBest.avgTijd}s`:''} · ${myBest.goed}/${myBest.tot} goed</div>
      </div>
      <div class="lb-my-score-box"><div class="lb-my-score-n">${myBest.score}</div><div class="lb-my-score-l">rank #${myRank||'?'}</div></div>
    </div>`;
  } else {
    myBox.innerHTML='';
  }

  // Helper: safe percentage
  const safePct=(goed,tot)=>tot>0?Math.round(goed/tot*100):0;
  const lbMeta=(e)=>`${e.vakNaam}${e.domeinId?` · D${e.domeinId}`:''}${e.avgTijd?` · gem. ${e.avgTijd}s`:''} · ${safePct(e.goed,e.tot)}% goed`;
  const lbMeSpan=(isMe)=>isMe?' <span style="font-size:10px;color:var(--or)">(jij)</span>':'';
  // Helper: tier badge from score
  function tierBadge(score){
    if(score>=850)return`<span class="lb-tier lb-tier-elite">🏆 Elite</span>`;
    if(score>=650)return`<span class="lb-tier lb-tier-expert">⚡ Expert</span>`;
    if(score>=400)return`<span class="lb-tier lb-tier-gevorderd">📚 Gevorderd</span>`;
    if(score>=150)return`<span class="lb-tier lb-tier-leerling">✏️ Leerling</span>`;
    return`<span class="lb-tier lb-tier-beginner">🌱 Beginner</span>`;
  }
  // Helper: niveau chip
  const niveauChip=(e)=>e.niveau?`<span class="lb-niveau-chip">${e.niveau.toUpperCase()}</span>`:'';
  // Helper: rank colour class
  const rankCls=(r)=>r===1?'top1':r===2?'top2':r===3?'top3':'';
  // Helper: premium stage chip - Goud (voorlaatste) en Ultiem (hoogste)
  const stageBadge=(e)=>{
    const idx=e.stageIdx!=null?e.stageIdx:0;
    const _u=ANIM_THRESHOLDS.length-1;
    if(idx>=_u)return`<span class="lb-stage-chip lb-sc-goud">👑 ${ANIM_STAGE_NAMES[_u]||'Ultiem'}</span>`;
    if(idx===_u-1)return`<span class="lb-stage-chip lb-sc-goud">🏅 ${ANIM_STAGE_NAMES[_u-1]||'Goud'}</span>`;
    return'';
  };

  // Podium (top 3)
  const podEl=document.getElementById('lb-podium');
  if(top.length>=3){
    const medals=['🥇','🥈','🥉'];
    const classes=['gold','silver','bronze'];
    const order=[1,0,2];
    const heights=[60,80,50];
    let podHtml='';
    order.forEach((ri,pi)=>{
      const e=top[ri];if(!e)return;
      const isMe=myNaam&&e.naam===myNaam;
      podHtml+=`<div class="lb-pod lb-clickable" data-lbname="${escapeHtml(e.naam)}" style="cursor:pointer">
        <div class="lb-pod-medal">${medals[ri]}</div>
        <div style="position:relative;display:inline-block">
          <div class="lb-pod-avatar ${classes[ri]}" style="${isMe?'border-color:var(--or)':''}">${isMe?myLiveAvatar32:getLbAvatarHtml(e,32)}</div>
          <div style="position:absolute;bottom:-3px;right:-3px;width:18px;height:18px;border-radius:50%;background:${['#F59E0B','#9CA3AF','#CD7C3F'][ri]};color:#fff;font-size:9px;font-weight:900;display:flex;align-items:center;justify-content:center;border:2px solid var(--bg)">${ri+1}</div>
          ${getLbBadgeOverlay(isMe?myBestBadgeId:e.featuredBadgeId)}
        </div>
        <div class="lb-pod-bar ${classes[ri]}" style="height:${heights[pi]}px">${e.score}</div>
        <div class="lb-pod-name">${escapeHtml(e.naam)}</div>
        <div class="lb-pod-score">${e.goed}/${e.tot} · ${safePct(e.goed,e.tot)}%</div>
        <div style="margin-top:5px;display:flex;gap:4px;justify-content:center;flex-wrap:wrap">${niveauChip(e)}${tierBadge(e.score)}${stageBadge(e)}</div>
      </div>`;
    });
    podEl.innerHTML=podHtml;
  } else {
    podEl.innerHTML='';
  }

  // List
  const listEl=document.getElementById('lb-list');
  _showLbResetPopup();
  if(top.length===0){
    listEl.innerHTML=`<div class="lb-empty">
      <div class="lb-empty-orb">🏆</div>
      <div class="lb-empty-title">Wees de eerste!</div>
      <div class="lb-empty-sub">Het bord is leeg - jij kunt de #1 positie pakken. Maak een snelle quiz en zet je score neer.</div>
      <div class="lb-empty-tiers">
        <div class="lb-empty-tier"><div class="lb-empty-tier-icon">🌱</div><div class="lb-empty-tier-name">Beginner</div><div class="lb-empty-tier-pts">&lt;150</div></div>
        <div class="lb-empty-tier"><div class="lb-empty-tier-icon">✏️</div><div class="lb-empty-tier-name">Leerling</div><div class="lb-empty-tier-pts">150+</div></div>
        <div class="lb-empty-tier"><div class="lb-empty-tier-icon">📚</div><div class="lb-empty-tier-name">Gevorderd</div><div class="lb-empty-tier-pts">400+</div></div>
        <div class="lb-empty-tier"><div class="lb-empty-tier-icon">⚡</div><div class="lb-empty-tier-name">Expert</div><div class="lb-empty-tier-pts">650+</div></div>
        <div class="lb-empty-tier"><div class="lb-empty-tier-icon">🏆</div><div class="lb-empty-tier-name">Elite</div><div class="lb-empty-tier-pts">850+</div></div>
      </div>
      <button class="lb-empty-cta" onclick="show('sc-home')">🎯 Start een quiz</button>
    </div>`;
    return;
  }
  const showPodium=top.length>=3;
  let listHtml='';
  top.forEach((e,i)=>{
    const rank=i+1;
    const isMe=myNaam&&e.naam===myNaam;
    if(showPodium&&rank<=3)return;
    listHtml+=`<div class="lb-row${isMe?' me':''} lb-clickable" data-lbname="${escapeHtml(e.naam)}">
      <div class="lb-rank-col ${rankCls(rank)}">${rank===1?'🥇':rank===2?'🥈':rank===3?'🥉':'#'+rank}</div>
      <div class="lb-av-wrap">
        <div class="lb-av">${isMe?myLiveAvatar28:getLbAvatarHtml(e,28)}</div>
        ${getLbBadgeOverlay(isMe?myBestBadgeId:e.featuredBadgeId)}
      </div>
      <div class="lb-info">
        <div class="lb-name">${escapeHtml(e.naam)}${lbMeSpan(isMe)}${niveauChip(e)}${tierBadge(e.score)}${stageBadge(e)}</div>
        <div class="lb-meta">${lbMeta(e)}</div>
      </div>
      <div class="lb-score"><div class="lb-score-num">${e.score}</div><div class="lb-score-sub">pts</div><div style="font-size:9px;color:var(--mu);margin-top:2px">Bekijk →</div></div>
    </div>`;
  });
  listEl.innerHTML=listHtml||'';

  // Attach click handlers via delegation (avoids inline-onclick quote issues)
  document.querySelectorAll('.lb-clickable').forEach(el=>{
    el.addEventListener('click',()=>openLbProfile(el.dataset.lbname));
  });
}

// ═══════ LB RESET POPUP ═══════
function _showLbResetPopup(){
  const KEY='slagio_lb_reset_v2026';
  try{if(localStorage.getItem(KEY))return;}catch(e){return;}
  const el=document.createElement('div');
  el.id='lb-reset-popup';
  el.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:9999;display:flex;align-items:flex-end;justify-content:center;backdrop-filter:blur(6px);animation:_lbFdIn .2s ease';
  el.innerHTML=`
    <style>
      @keyframes _lbFdIn{from{opacity:0}to{opacity:1}}
      @keyframes _lbSlUp{from{transform:translateY(60px);opacity:0}to{transform:translateY(0);opacity:1}}
      .lb-reset-sheet{background:var(--s);border-radius:28px 28px 0 0;padding:10px 24px 44px;width:100%;max-width:500px;animation:_lbSlUp .28s cubic-bezier(.22,1,.36,1)}
      .lb-reset-pill{width:40px;height:4px;border-radius:2px;background:var(--bo);margin:0 auto 22px}
      .lb-reset-icon{font-size:44px;text-align:center;margin-bottom:12px;line-height:1}
      .lb-reset-title{font-family:var(--font-head,sans-serif);font-size:22px;font-weight:900;color:var(--dk,#fff);text-align:center;margin-bottom:8px}
      .lb-reset-body{font-size:13px;color:var(--mu,#8896a8);text-align:center;line-height:1.6;margin-bottom:24px}
      .lb-reset-body strong{color:var(--dk,#fff)}
      .lb-reset-cta{display:block;width:100%;padding:15px;background:var(--or,#f97316);color:#fff;border:none;border-radius:16px;font-family:var(--font-head,sans-serif);font-size:16px;font-weight:800;cursor:pointer;box-shadow:0 6px 24px rgba(249,115,22,.35);margin-bottom:10px;transition:opacity .15s}
      .lb-reset-cta:hover{opacity:.88}
      .lb-reset-skip{display:block;width:100%;padding:10px;background:none;border:none;color:var(--mu,#8896a8);font-size:13px;cursor:pointer}
    </style>
    <div class="lb-reset-sheet">
      <div class="lb-reset-pill"></div>
      <div class="lb-reset-icon">🏆</div>
      <div class="lb-reset-title">Nieuw schooljaar!</div>
      <div class="lb-reset-body">
        De scores zijn <strong>gereset op 1 juni 2026</strong> voor het nieuwe schooljaar 2026–2027.<br>
        Het bord is leeg - jij kunt als eerste de #1 pakken.
      </div>
      <button class="lb-reset-cta" id="lb-reset-btn">🎯 Claim de #1 plek</button>
      <button class="lb-reset-skip" id="lb-reset-skip">Sluiten</button>
    </div>`;
  document.body.appendChild(el);
  const close=()=>{
    try{localStorage.setItem(KEY,'1');}catch(e){}
    el.style.animation='_lbFdIn .18s ease reverse';
    setTimeout(()=>el.remove(),180);
  };
  document.getElementById('lb-reset-btn').onclick=close;
  document.getElementById('lb-reset-skip').onclick=close;
  el.addEventListener('click',e=>{if(e.target===el)close();});
}

// ═══════ COUNTDOWN ═══════
// Alle aankomende examens die de leerling zelf koos: 1e-tijdvak-vakken (mijn vakken),
// aangevinkte herkansingen (2e tijdvak) en eigen 3e-tijdvak-data. Niks gekozen = lege lijst.
function getUpcomingExams(){
  try{
    const now=new Date();
    const niveauVakIds=new Set(getVK().map(v=>v.id));
    const mijn=getMijnVakken();
    const herk=(typeof getHerkansing==='function')?getHerkansing():[];
    const tv3=(typeof getTV3==='function')?getTV3():[];
    const cands=[];
    EXAM_SCHEDULE.forEach(ex=>{
      if(ex.niveau&&ex.niveau!==APP_LEVEL)return;
      if(ex.vakId&&!niveauVakIds.has(ex.vakId))return;
      const key=ex.vakId||ex.vak;
      if(!ex.tijdvak){ if(mijn.includes(key)) cands.push({...ex,dt:new Date(ex.datum+'T'+ex.tijd.split('–')[0]+':00+02:00')}); }
      else if(ex.tijdvak===2){ if(herk.includes(key)) cands.push({...ex,dt:new Date(ex.datum+'T'+ex.tijd.split('–')[0]+':00+02:00')}); }
    });
    // 1e-tijdvak-examens 2027 meenemen zodat de teller na 2026 doorrolt.
    if(typeof EXAM_SCHEDULE_2027!=='undefined'){
      EXAM_SCHEDULE_2027.forEach(ex=>{
        if(ex.niveau&&ex.niveau!==APP_LEVEL)return;
        if(ex.vakId&&!niveauVakIds.has(ex.vakId))return;
        const key=ex.vakId||ex.vak;
        if(mijn.includes(key)) cands.push({...ex,dt:new Date(ex.datum+'T'+ex.tijd.split('–')[0]+':00+02:00')});
      });
    }
    tv3.forEach(e=>cands.push({vak:e.vak,vakId:e.vakId,datum:e.datum,tijd:e.tijd||'13:30',duur:'',tijdvak:3,dt:new Date(e.datum+'T'+(e.tijd||'13:30')+':00+02:00')}));
    return cands.filter(e=>e.dt>now).sort((a,b)=>a.dt-b.dt);
  }catch(e){return [];}
}
// Eerste kernvak (Nederlands/Engels/wiskunde) van 2027 voor het huidige niveau -
// de standaard-countdown zodat er nooit een lege "geslaagd-modus" verschijnt.
function _firstKernvak2027(){
  if(typeof EXAM_SCHEDULE_2027==='undefined')return null;
  const KERN=new Set(['nl','en','wa','wb']);
  const now=new Date();
  const c=EXAM_SCHEDULE_2027
    .filter(ex=>(!ex.niveau||ex.niveau===APP_LEVEL)&&ex.vakId&&KERN.has(ex.vakId))
    .map(ex=>({...ex,dt:new Date(ex.datum+'T'+ex.tijd.split('–')[0]+':00+02:00')}))
    .filter(e=>e.dt>now).sort((a,b)=>a.dt-b.dt);
  return c.length?c[0]:null;
}
// Eerstvolgende voor de countdown-timer: eigen aankomende examens, anders het
// eerste kernvak 2027 als standaard (geen geslaagd-modus meer).
function getCountdownTarget(){const u=getUpcomingExams();if(u.length)return u[0];return _firstKernvak2027();}
function updateCountdown(){
  const setEl=(id,val)=>{const el=document.getElementById(id);if(el)el.textContent=val;};
  // Apply level glow class
  const cdEl=document.getElementById('countdown');
  if(cdEl){cdEl.classList.remove('cd-havo','cd-vwo');cdEl.classList.add(APP_LEVEL==='vwo'?'cd-vwo':'cd-havo');}
  // Dynamic target
  const tgt=getCountdownTarget();
  const labelEl=document.getElementById('cd-label');
  const subEl=document.getElementById('cd-sub');
  if(!tgt){
    const now=new Date();
    // Niveau zonder examenrooster (bv. VMBO in opbouw): geen "geslaagd-modus" tonen.
    const heeftRooster=(typeof EXAM_SCHEDULE!=='undefined'&&EXAM_SCHEDULE.some(ex=>!ex.niveau||ex.niveau===APP_LEVEL))||(typeof EXAM_SCHEDULE_2027!=='undefined'&&EXAM_SCHEDULE_2027.some(ex=>!ex.niveau||ex.niveau===APP_LEVEL));
    if(!heeftRooster){
      setEl('cd-title','Examenrooster volgt');
      if(labelEl)labelEl.textContent='Aftellen';
      if(subEl)subEl.textContent='De exacte examendata worden binnenkort toegevoegd';
      ['cd-d','cd-h','cd-m','cd-s','cd-days-text'].forEach(id=>setEl(id,'–'));
      if(cdEl){cdEl.classList.remove('cd-panic');cdEl.classList.add('cd-empty');}
      const panicEl=document.getElementById('cd-panic-msg');if(panicEl)panicEl.style.display='none';
      return;
    }
    const nogExamens=EXAM_SCHEDULE.some(ex=>(!ex.niveau||ex.niveau===APP_LEVEL)&&new Date(ex.datum+'T'+ex.tijd.split('–')[0]+':00+02:00')>now);
    if(nogExamens){
      setEl('cd-title','Stel je volgende examen in');
      if(labelEl)labelEl.textContent='Aftellen';
      if(subEl)subEl.textContent='Kies je herkansing of 3e tijdvak voor een live aftelling';
    }else{
      setEl('cd-title','Alle examens klaar - goed bezig!');
      if(labelEl)labelEl.textContent='Geslaagd-modus';
      if(subEl)subEl.textContent='Je hebt alle examens gehad';
    }
    ['cd-d','cd-h','cd-m','cd-s','cd-days-text'].forEach(id=>setEl(id,'–'));
    if(cdEl){cdEl.classList.remove('cd-panic');cdEl.classList.add('cd-empty');}
    const panicEl=document.getElementById('cd-panic-msg');if(panicEl)panicEl.style.display='none';
    return;
  }
  if(cdEl)cdEl.classList.remove('cd-empty');
  // Update vak name + formatted date
  if(labelEl)labelEl.textContent=tgt.vak;
  if(subEl){
    const dn=['zo','ma','di','wo','do','vr','za'];
    const mn=['jan','feb','mrt','apr','mei','jun','jul','aug','sep','okt','nov','dec'];
    subEl.textContent=dn[tgt.dt.getDay()]+' '+tgt.dt.getDate()+' '+mn[tgt.dt.getMonth()]+' · '+tgt.tijd;
  }
  const now=new Date();
  const diff=tgt.dt-now;
  if(diff<=0){
    setEl('cd-title','Het examen is begonnen! 🎓');
    ['cd-d','cd-h','cd-m','cd-s','cd-days-text'].forEach(id=>setEl(id,'0'));
    return;
  }
  const d=Math.floor(diff/(1000*60*60*24));
  const h=Math.floor((diff%(1000*60*60*24))/(1000*60*60));
  const m=Math.floor((diff%(1000*60*60))/(1000*60));
  const s=Math.floor((diff%(1000*60))/1000);
  setEl('cd-d',d);setEl('cd-h',String(h).padStart(2,'0'));
  setEl('cd-m',String(m).padStart(2,'0'));setEl('cd-s',String(s).padStart(2,'0'));
  setEl('cd-days-text',d);
  // ── PANIEKMODUS: <1 dag ──
  const panicMsgs=['😱 MORGEN IS HET EXAMEN!','💀 Geen tijd meer voor Netflix.','📚 Nu studeren of nooit.','🚨 NOODTOESTAND ACTIEF','😰 Slapen is voor later.','🔥 Alles op het spel!','⏰ De klok tikt... SNEL!'];
  const panicEl=document.getElementById('cd-panic-msg');
  if(d<1){
    if(cdEl)cdEl.classList.add('cd-panic');
    if(panicEl){panicEl.style.display='';panicEl.textContent=panicMsgs[Math.floor(Date.now()/2500)%panicMsgs.length];}
  }else{
    if(cdEl)cdEl.classList.remove('cd-panic');
    if(panicEl)panicEl.style.display='none';
  }
}
// updateCountdown() is called after EXAM_SCHEDULE is defined (below)

// ═══════ PROGRESS TRACKING ═══════
function getProgress(){
  try{return JSON.parse(localStorage.getItem('examenapp_'+lvlCol('progress'))||'{}');}
  catch(e){return {};}
}
function saveProgress(vakId,domeinId,mode,score,total){
  const p=getProgress();
  const key=`${vakId}_${domeinId}_${mode}`;
  const prevBest=p[key]?p[key].best:0;
  if(!p[key])p[key]={best:0,total:total,attempts:0};
  p[key].attempts++;
  const isNewRecord=score>prevBest&&score>0;
  if(score>p[key].best)p[key].best=score;
  p[key].total=total;
  cloudSet(lvlCol('progress'),p);
  // Sla oefentijdstip op voor knowledge decay indicator
  try{setDecayNow(vakId,domeinId);}catch(e){}
  // Studieplan: check of dit een geplande taak afrondt
  try{spCheckAfterQuiz(vakId,domeinId,mode,score,total);}catch(e){}
  // Auto-tick vandaag-taken als domein mastery-drempel (70%) gepasseerd wordt
  if(total>=5&&score>0){
    try{
      const newPct=score/total;const oldPct=prevBest/(total||1);
      if(newPct>=0.7&&oldPct<0.7){
        const todayStr=new Date().toISOString().slice(0,10);
        const plan=spGetPlan();
        if(plan)(plan.tasks||[]).filter(t=>t.dateStr===todayStr&&t.vakId===vakId&&t.domId===domeinId).forEach(t=>{
          const k=`${todayStr}_${t.vakId}_${t.domId}_${t.actKey}`;
          if(!spIsDone(k))spMarkDone(k);
        });
      }
    }catch(e){}
  }
  return{isNewRecord,prevBest,newBest:p[key].best,total};
}
// ═══════ KNOWLEDGE DECAY ═══════
const DECAY_KEY='slagio_decay_v1';
function getDecay(){try{return JSON.parse(localStorage.getItem(DECAY_KEY)||'{}');}catch(e){return{};}}
function setDecayNow(vakId,domeinId){
  const d=getDecay();
  d[`${vakId}_${domeinId}`]=Date.now();
  localStorage.setItem(DECAY_KEY,JSON.stringify(d));
  try{pushSyncBundle();}catch(e){}
}
function getDecayStatus(vakId,domeinId){
  const d=getDecay();
  const ts=d[`${vakId}_${domeinId}`];
  if(!ts)return null;
  const days=(Date.now()-ts)/(1000*60*60*24);
  if(days<1)return{color:'#22c55e',label:'Vandaag geoefend'};
  if(days<7)return{color:'#facc15',label:`${Math.floor(days)}d geleden`};
  if(days<21)return{color:'#f97316',label:`${Math.floor(days)}d geleden`};
  return{color:'#ef4444',label:`${Math.floor(days)} dagen geleden - herhalen!`};
}
function getVakProgress(vakId){
  const p=getProgress();
  const results={};
  Object.keys(p).forEach(key=>{
    if(key.startsWith(vakId+'_')){
      results[key]=p[key];
    }
  });
  return results;
}
function getDomeinBestPct(vakId,domeinId){
  const p=getProgress();
  let bestPct=0;
  let hasData=false;
  ['snel','oud'].forEach(mode=>{
    const key=`${vakId}_${domeinId}_${mode}`;
    if(p[key]&&p[key].total>0){
      hasData=true;
      const pct=p[key].best/p[key].total;
      if(pct>bestPct)bestPct=pct;
    }
  });
  return {pct:bestPct,hasData};
}
function getVakBestPct(vakId){
  const vak=getVK().find(v=>v.id===vakId);
  if(!vak)return {pct:0,hasData:false};
  let totalPct=0;let count=0;let hasAny=false;
  vak.domeinen.forEach(d=>{
    const r=getDomeinBestPct(vakId,d.id);
    if(r.hasData){hasAny=true;totalPct+=r.pct;count++;}
  });
  return {pct:count>0?totalPct/count:0,hasData:hasAny};
}
// Echte voortgang over het HELE vak: gemiddelde beheersing over alle domeinen
// (nog niet geoefende domeinen tellen als 0). Zo geeft de balk weer hoeveel van
// het vak je al beheerst - en loopt hij gelijk met de domeinbolletjes eronder.
// (getVakBestPct hierboven blijft 'gemiddelde over geoefende domeinen' voor de
// cijfer-/coach-schatting, die je niet wil straffen voor nog-niet-gedane stof.)
function getVakCoverage(vakId){
  const vak=getVK().find(v=>v.id===vakId);
  if(!vak||!vak.domeinen||!vak.domeinen.length)return {pct:0,hasData:false,done:0,started:0,total:0};
  let sum=0,done=0,started=0,any=false;
  vak.domeinen.forEach(d=>{
    const r=getDomeinBestPct(vakId,d.id);
    sum+=r.pct;
    if(r.hasData){any=true;if(r.pct>=0.7)done++;else started++;}
  });
  return {pct:sum/vak.domeinen.length,hasData:any,done,started,total:vak.domeinen.length};
}

// ═══════ LEERDOEL-MASTERY (gedeelde datalaag) ═══════
// De linchpin uit docs/SLAGIO-PRODUCT-VISION.md: één beheersings-model per
// LEERDOEL dat tegelijk de student-"vandaag", de docentenradar én de AI-context
// voedt. Pure functies bovenop de bestaande, cloud-gesyncte data (progress =
// beste score per leerdoel-id, decay = recency). Géén nieuwe opslag nodig.
//
// mastery-object: {hasData, raw (0-1 beste score), score (0-1 na recency-correctie),
//   band ('green'|'yellow'|'orange'|'red'|'none'), color, label, attempts, decayDays}
const _MB_BANDS=[
  {band:'green', min:0.80, color:'#22c55e', label:'Goed beheerst'},
  {band:'yellow',min:0.65, color:'#facc15', label:'Bijna op niveau'},
  {band:'orange',min:0.45, color:'#f97316', label:'Aandacht nodig'},
  {band:'red',   min:0,    color:'#ef4444', label:'Kritisch'}
];
function _masteryBand(score){for(const b of _MB_BANDS){if(score>=b.min)return b;}return _MB_BANDS[_MB_BANDS.length-1];}
// Recency-correctie: kennis die lang niet geoefend is, telt iets lager mee
// (retentie). Bewust mild zodat één oude topscore niet ineens 'kritisch' wordt.
function _recencyFactor(days){if(days==null)return 1;if(days<7)return 1;if(days<21)return .92;if(days<42)return .84;return .76;}
function _decayDays(vakId,ldId){try{const ts=getDecay()[`${vakId}_${ldId}`];return ts?((Date.now()-ts)/(1000*60*60*24)):null;}catch(e){return null;}}
// Beheersing van één leerdoel (of, als fallback, een domein zonder leerdoelen).
function ldMastery(vakId,ld){
  const id=(ld&&ld.id)||ld;
  const r=getDomeinBestPct(vakId,id);
  if(!r.hasData)return {hasData:false,raw:0,score:0,band:'none',color:'var(--mu)',label:'Nog niet geoefend',attempts:0,decayDays:null,vakId,ldId:id,naam:(ld&&ld.naam)||''};
  let attempts=0;try{const p=getProgress();['snel','oud'].forEach(m=>{const k=`${vakId}_${id}_${m}`;if(p[k])attempts+=(p[k].attempts||0);});}catch(e){}
  const decayDays=_decayDays(vakId,id);
  const score=Math.max(0,Math.min(1,r.pct*_recencyFactor(decayDays)));
  const b=_masteryBand(score);
  let label=b.label;
  if(decayDays!=null&&decayDays>=21&&r.pct>=0.65)label='Zakt weg - herhalen';
  return {hasData:true,raw:r.pct,score,band:b.band,color:b.color,label,attempts,decayDays,vakId,ldId:id,naam:(ld&&ld.naam)||''};
}
// Rollup over een domein: gemiddelde beheersing + tellingen per signaal + zwakste
// leerdoel. Domeinen zonder leerdoelen vallen terug op het domein zelf.
function domeinMastery(vakId,domein){
  const lds=(domein&&domein.leerdoelen&&domein.leerdoelen.length)?domein.leerdoelen:[{id:domein.id,naam:domein.naam}];
  const items=lds.map(ld=>ldMastery(vakId,ld));
  const done=items.filter(m=>m.hasData);
  const counts={green:0,yellow:0,orange:0,red:0,none:0};
  items.forEach(m=>{counts[m.band]=(counts[m.band]||0)+1;});
  const avg=done.length?done.reduce((s,m)=>s+m.score,0)/done.length:0;
  let weakest=null;done.forEach(m=>{if(!weakest||m.score<weakest.score)weakest=m;});
  return {hasData:done.length>0,score:avg,band:_masteryBand(avg).band,counts,items,weakest,
    attention:counts.orange+counts.red,critical:counts.red,total:items.length,started:done.length};
}
// Rollup over een heel vak (over de domeinen heen).
function vakMasteryRollup(vakId){
  const vak=getVK().find(v=>v.id===vakId);
  if(!vak)return {hasData:false,score:0,attention:0,critical:0,doms:[]};
  const doms=vak.domeinen.map(d=>Object.assign({domId:d.id,domNaam:d.naam},domeinMastery(vakId,d)));
  const started=doms.filter(d=>d.hasData);
  const avg=started.length?started.reduce((s,d)=>s+d.score,0)/started.length:0;
  const attention=doms.reduce((s,d)=>s+d.attention,0);
  const critical=doms.reduce((s,d)=>s+d.critical,0);
  return {hasData:started.length>0,score:avg,attention,critical,doms,vakId,vakNaam:vak.naam};
}
// De zwakste leerdoelen over (de opgegeven, of alle) vakken - voedt "Dit heb je
// nu nodig" (student) en straks de docenten-toewijzing. Default: alleen leerdoelen
// waar al mee geoefend is én die aandacht nodig hebben (oranje/rood), zwakste eerst.
function weakestLeerdoelen(opts){
  opts=opts||{};
  const vakIds=opts.vakIds||getVK().map(v=>v.id);
  const limit=opts.limit||5;
  const includeUnpracticed=!!opts.includeUnpracticed;
  const maxScore=(opts.maxScore!=null)?opts.maxScore:0.65; // t/m 'geel': ruimte om te groeien
  const out=[];
  vakIds.forEach(vid=>{
    const vak=getVK().find(v=>v.id===vid);if(!vak)return;
    vak.domeinen.forEach(dom=>{
      const lds=(dom.leerdoelen&&dom.leerdoelen.length)?dom.leerdoelen:[{id:dom.id,naam:dom.naam}];
      lds.forEach(ld=>{
        const m=ldMastery(vid,ld);
        if(!m.hasData){if(includeUnpracticed)out.push(Object.assign({},m,{vakNaam:vak.naam,domId:dom.id,domNaam:dom.naam,unpracticed:true}));return;}
        if(m.score>maxScore)return;
        out.push(Object.assign({},m,{vakNaam:vak.naam,domId:dom.id,domNaam:dom.naam}));
      });
    });
  });
  // Zwakste eerst; bij gelijke score: langer niet geoefend eerst.
  out.sort((a,b)=>(a.score-b.score)||((b.decayDays||0)-(a.decayDays||0)));
  return out.slice(0,limit);
}
// Convenience: het ene leerdoel dat de leerling nú het beste kan oppakken.
function nextBestLeerdoel(vakIds){return weakestLeerdoelen({vakIds,limit:1})[0]||null;}

// ── Afleider-/misconcept-aggregatie (slice 3) ──
// Per leerdoel: bij welke vragen ging het het vaakst mis en welke afleider koos
// de leerling dan. Voedt straks de klas-radar (docent) en de AI-context.
function afleiderStats(vakId,ldId){
  try{
    const A=JSON.parse(localStorage.getItem('slagio_afleiders')||'{}');
    const m=(A[vakId]||{})[ldId]||{};
    return Object.values(m).map(e=>{
      let topIdx=null,topN=0;
      Object.keys(e.p||{}).forEach(k=>{if(e.p[k]>topN){topN=e.p[k];topIdx=+k;}});
      return {v:e.v,n:e.n,topIdx,topN,picks:e.p};
    }).sort((a,b)=>b.n-a.n);
  }catch(e){return [];}
}
// De meest voorkomende eigen fout binnen een leerdoel, mét de afleider-uitleg
// (uo) uit de live content. null als er nog te weinig fouten zijn.
function ldTopMisconception(vakId,ld){
  const id=(ld&&ld.id)||ld;
  const stats=afleiderStats(vakId,id);
  if(!stats.length||stats[0].n<2)return null; // pas tonen vanaf 2 keer fout
  const top=stats[0];
  let why='';
  try{if(ld&&ld.sv&&top.topIdx!=null){const q=ld.sv.find(x=>x&&x.v&&x.v.slice(0,90)===top.v);if(q&&q.uo)why=q.uo[top.topIdx]||'';}}catch(e){}
  return {v:top.v,n:top.n,why};
}
// AI-/uitleg-primitief: waarom klopt het gekozen antwoord niet? Pure functie over
// de vraag; de bron van waarheid (uo/uh) staat al in de content.
function questionMisconception(q,idx){
  if(!q)return null;
  return {chosen:(q.o&&q.o[idx]!=null)?q.o[idx]:'',correct:(q.o&&typeof q.c==='number')?q.o[q.c]:'',
    why:(q.uo&&q.uo[idx])||'',onthoud:q.uh||''};
}
// Snapshot van de leerdoel-beheersing naar de docent (slice 4). Alleen als de
// leerling in een klas zit; gaat via de bestaande events-tabel (geen nieuwe RPC/
// tabel), zodat het docentendashboard (docent.html) het per klas kan aggregeren.
function emitMasterySnapshot(vakId){
  try{
    if(typeof getActiveKlas!=='function')return;
    const k=getActiveKlas();if(!k||!k.id||k.role==='docent')return;
    const roll=vakMasteryRollup(vakId);if(!roll||!roll.hasData)return;
    const vak=getVK().find(v=>v.id===vakId);
    const lds=[],mis=[];
    (roll.doms||[]).forEach(dm=>{(dm.items||[]).forEach(m=>{
      if(!m.hasData)return;
      lds.push({v:vakId,d:dm.domId,i:m.ldId,n:m.naam,s:Math.round(m.score*100),b:m.band});
      try{
        const dom=vak&&vak.domeinen.find(x=>x.id===dm.domId);
        const ld=dom&&dom.leerdoelen&&dom.leerdoelen.find(x=>x.id===m.ldId);
        const mc=ld?ldTopMisconception(vakId,ld):null;
        if(mc&&mc.why)mis.push({i:m.ldId,w:mc.why,n:mc.n});
      }catch(e){}
    });});
    if(!lds.length)return;
    if(typeof trackEvent==='function')trackEvent('mastery_snapshot',{klas_id:k.id,vak_id:vakId,niveau:(typeof APP_LEVEL!=='undefined'?APP_LEVEL:null),lds,mis});
  }catch(e){}
}

// Scope: favoriete vakken (de examenvakken van de leerling); anders alle.
function _focusVakIds(){
  try{const fav=[...new Set(getFavs().map(k=>k.split('_')[0]))];if(fav.length)return fav;}catch(e){}
  return getVK().map(v=>v.id);
}
// "Dit heb je nu nodig"-kaart op home: stuurt de leerling naar het zwakste
// leerdoel. Verschijnt alleen als er een leerdoel met data is dat ruimte heeft
// om te groeien (nieuwe/alles-groen gebruikers zien 'm niet; dagmissie dekt die).
// ═══════ VANDAAG-HUB — de dagelijkse ruggengraat van de app ═══════
// Eén vast anker bovenaan home: begroeting + je stand (streak, dagen tot examen)
// + wat je vandaag het beste kunt doen (zwakste leerdoelen uit de mastery-spine
// + wat wegzakt). Zo begint elke sessie bij hetzelfde punt: "wat doe ik nu?".
// ═══════ VOORTGANG PER WEEK ═══════
// Elke dag één momentopname van de beheersing per geoefend leerdoel. Zo kan het
// startscherm laten zien wat je deze week beter bent gaan beheersen: de
// noordster (Learning Progress) zichtbaar voor de leerling zelf.
function _vgKey(){return 'slagio_vg_'+((typeof APP_LEVEL!=='undefined'&&APP_LEVEL)||'havo');}
function vgMeting(){
  const m={};
  try{(getVK()||[]).forEach(vak=>(vak.domeinen||[]).forEach(dom=>{
    const lds=(dom.leerdoelen&&dom.leerdoelen.length)?dom.leerdoelen:[{id:dom.id,naam:dom.naam}];
    lds.forEach(ld=>{const r=ldMastery(vak.id,ld);if(r&&r.hasData)m[vak.id+'|'+r.ldId]=Math.round(r.score*100);});}));}catch(e){}
  return m;
}
function vgVoortgang(){
  let st={snaps:[]};try{st=JSON.parse(localStorage.getItem(_vgKey())||'{"snaps":[]}')||{snaps:[]};}catch(e){}
  if(!Array.isArray(st.snaps))st.snaps=[];
  const nu=vgMeting(),now=Date.now(),vandaag=new Date().toISOString().slice(0,10);
  // Vergelijk met de meting van ongeveer een week geleden (6-14 dagen), anders de oudste van minstens een dag oud.
  const oud=st.snaps.filter(x=>now-x.t>=6*864e5&&now-x.t<=14*864e5).sort((a,b)=>a.t-b.t)[0]||st.snaps.filter(x=>now-x.t>=864e5).sort((a,b)=>a.t-b.t)[0]||null;
  if(Object.keys(nu).length){st.snaps=st.snaps.filter(x=>new Date(x.t).toISOString().slice(0,10)!==vandaag&&now-x.t<30*864e5);st.snaps.push({t:now,m:nu});
    try{localStorage.setItem(_vgKey(),JSON.stringify(st));}catch(e){}}
  const keys=Object.keys(nu);let beter=0,nieuw=0;
  if(oud)keys.forEach(k=>{if(!(k in oud.m))nieuw++;else if(nu[k]>=oud.m[k]+5)beter++;});
  return {geoefend:keys.length,beheerst:keys.filter(k=>nu[k]>=70).length,beter,nieuw,heeftVorige:!!oud,dagen:oud?Math.round((now-oud.t)/864e5):0};
}
// Herhaalonderdelen die morgen klaarstaan (vandaag al due telt ook mee).
function herhaalMorgenCount(){
  let n=0;try{const decay=getDecay()||{},now=Date.now()+864e5;
    (getVK()||[]).forEach(vak=>(vak.domeinen||[]).forEach(dom=>{const ts=decay[vak.id+'_'+dom.id];if(!ts)return;const r=getDomeinBestPct(vak.id,dom.id);if(!r.hasData)return;
      const iv=(typeof _herInterval==='function')?_herInterval(r.pct):7;if((now-ts)/864e5>=iv)n++;}));}catch(e){}
  return n;
}
// ═══════ HERINNERING IN JE AGENDA ═══════
// Driekwart van de leerlingen zit op een computer, waar meldingen niet werken.
// Een terugkerende afspraak in de eigen agenda werkt overal (Google, Apple, Outlook).
function agendaKies(){
  const o=document.createElement('div');o.className='ag-sheet';o.setAttribute('role','dialog');o.setAttribute('aria-label','Dagelijkse herinnering');
  o.innerHTML=`<div class="ag-in"><button class="ag-x" aria-label="Sluiten">✕</button><b class="ag-h">Elke dag 10 minuten</b>
    <p class="ag-p">Kies een tijd. Je krijgt een herinnering in je eigen agenda, met een link naar Slagio. Werkt met Google, Apple en Outlook.</p>
    <div class="ag-tijden">${['16:00','17:30','19:00','20:30'].map(t=>`<button class="ag-t" data-t="${t}">${t}</button>`).join('')}</div></div>`;
  document.body.appendChild(o);requestAnimationFrame(()=>o.classList.add('on'));
  const weg=()=>{o.classList.remove('on');setTimeout(()=>o.remove(),200);};
  o.addEventListener('click',e=>{if(e.target===o||e.target.closest('.ag-x')){weg();return;}const b=e.target.closest('[data-t]');if(!b)return;agendaDownload(b.dataset.t);weg();});
}
function agendaDownload(tijd){
  const [u,m]=tijd.split(':').map(Number);const d=new Date();d.setDate(d.getDate()+(d.getHours()*60+d.getMinutes()>=u*60+m?1:0));
  const p=n=>String(n).padStart(2,'0');const dt=`${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}T${p(u)}${p(m)}00`;
  const st=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
  const niv=(typeof APP_LEVEL!=='undefined'&&APP_LEVEL)||'havo',url=`https://slagio.nl/${niv}`;
  const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Slagio//Herinnering//NL','CALSCALE:GREGORIAN','BEGIN:VEVENT',`UID:slagio-dagelijks-${Date.now()}@slagio.nl`,`DTSTAMP:${st}`,
    `DTSTART:${dt}`,'DURATION:PT10M','RRULE:FREQ=DAILY','SUMMARY:Slagio: 10 minuten oefenen',`DESCRIPTION:Herhaal wat wegzakt en oefen je zwakste leerdoel.\\n${url}`,`URL:${url}`,
    'BEGIN:VALARM','TRIGGER:PT0M','ACTION:DISPLAY','DESCRIPTION:Slagio: 10 minuten oefenen','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
  try{const blob=new Blob([ics],{type:'text/calendar;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='slagio-herinnering.ics';
    document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},1500);}catch(e){}
  try{localStorage.setItem('slagio_agenda',tijd);}catch(e){}
  try{trackEvent('herinnering_agenda',{tijd});}catch(e){}
  try{if(typeof showToast==='function')showToast('Open het bestand om de herinnering in je agenda te zetten.');}catch(e){}
  try{renderVandaagHub();}catch(e){}
}
function renderVandaagHub(){
  const box=document.getElementById('vandaag-hub'); if(!box) return;
  let naam=''; try{ naam=((JSON.parse(localStorage.getItem(PROF_KEY)||'{}').naam)||'').trim().split(/\s+/)[0]||''; }catch(e){}
  let streak=0; try{ streak=(calcStreak().current)||0; }catch(e){}
  let dagen=null, exVak=''; try{ const t=getCountdownTarget(); if(t&&t.datum){ const d=Math.ceil((new Date(t.datum)-new Date())/864e5); if(d>=0){ dagen=d; exVak=t.vak||''; } } }catch(e){}
  const herhaal=(typeof herhaalDueCount==='function')?herhaalDueCount():0;
  let leer=[]; try{ leer=weakestLeerdoelen({vakIds:_focusVakIds(),limit:3})||[]; }catch(e){}
  const h=new Date().getHours(); const groet=h<6?'Goedenavond':h<12?'Goedemorgen':h<18?'Goedemiddag':'Goedenavond';
  const _arrow=`<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>`;
  const _row=(o)=>`<button class="vh2-row" onclick="${o.onclick}">
      <span class="vh2-ic${o.emoji?' vh2-ic-emoji':''}" style="--rc:${o.rc}">${o.ic}</span>
      <span class="vh2-tx"><b>${o.title}</b><small>${o.sub}</small></span>
      <span class="vh2-go">${o.go||'Start'}${_arrow}</span></button>`;

  // ── Eén geprioriteerde lijst: eerst je concrete plantaken, dan slimme
  //    suggesties (zwakste leerdoelen), dan herhalen. Alles in dezelfde stijl. ──
  const items=[];
  let hasPlan=false, planAllDone=false;
  try{
    if(typeof spGetPlan==='function'){
      const plan=spGetPlan();
      if(plan){
        hasPlan=true;
        const today=new Date().toISOString().slice(0,10);
        const todayTasks=(plan.tasks||[]).filter(t=>t.dateStr===today);
        const done=(typeof spGetDone==='function')?spGetDone():{};
        const openTasks=todayTasks.filter(t=>!done[`${t.dateStr}_${t.vakId}_${t.domId}_${t.actKey}`]);
        planAllDone=todayTasks.length>0 && openTasks.length===0;
        const ACTS={leerstof:['📖','Leerstof'],quiz:['⚡','Snelle quiz'],flash:['🃏','Flashcards'],open:['📝','Open vragen'],herhaal:['🔄','Herhalen']};
        openTasks.forEach(t=>{ const key=`${t.dateStr}_${t.vakId}_${t.domId}_${t.actKey}`; const a=ACTS[t.actKey]||['📚','Oefenen']; const col=(typeof spActCls==='function')?spActCls(t.actKey):'#64748b';
          items.push({emoji:true, rc:col, ic:a[0], title:_esc(t.domNaam), sub:`${_esc(t.vakNaam)} · ${a[1]} · ${t.mins} min`, onclick:`if(typeof spMarkDone==='function')spMarkDone('${key}');goToDomein('${t.vakId}','${t.domId}','${t.mode}')`}); });
      }
    }
  }catch(e){}
  // Eigen toets binnen een week (mijnstof.js): die stof gaat voor.
  try{ if(typeof msVandaagItems==='function') msVandaagItems().forEach(o=>items.unshift(o)); }catch(e){}
  // Je geplande toets of examen (doelen.js): die stap gaat voor alles.
  try{ if(typeof doelHubItems==='function') doelHubItems().slice().reverse().forEach(o=>items.unshift(o)); }catch(e){}
  leer.forEach(t=>{ const pct=Math.round(t.score*100);
    items.push({emoji:false, rc:t.color, ic:`<b>${pct}%</b>`, title:_esc(t.naam), sub:`${_esc(t.vakNaam)} · ${pct}% beheerst`, onclick:`focusStartLeerdoel('${t.vakId}','${_esc(t.ldId)}')`}); });
  if(herhaal>0) items.push({emoji:true, rc:'#22c55e', ic:'🔄', title:`Fris ${herhaal} ${herhaal===1?'onderdeel':'onderdelen'} op`, sub:'Deze zakken weg uit je geheugen', onclick:'herhaalOefen()'});

  // Dagelijkse uitdaging: geen pop-up meer bij het openen, maar een regel hier.
  try{const dc=(typeof getDailyChallenge==='function')?getDailyChallenge():null;
    if(dc&&!dc.done) items.push({emoji:true, rc:'#f59e0b', ic:'⚡', title:'Uitdaging van de dag', sub:`${_esc(dc.domeinNaam)} · ${_esc(dc.vakNaam)} · dubbele XP`, onclick:'startDailyChallenge()'});}catch(e){}

  let shown=items.slice(0,4);
  // Nog geen toets gepland: één rustige rij om dat te doen (doelen.js).
  try{ const pr=(typeof doelPlanRij==='function')?doelPlanRij():null; if(pr) shown=items.slice(0,3).concat([pr]); }catch(e){}
  const n=shown.length;
  const vg=vgVoortgang(),morgen=herhaalMorgenCount();let agenda='';try{agenda=localStorage.getItem('slagio_agenda')||'';}catch(e){}
  // De grote knop bovenaan wordt je persoonlijke volgende stap.
  try{_vhHero(shown[0],vg);}catch(e){}

  // ── Kop-ondertitel: concreet en persoonlijk ──
  let sub;
  const _dsub=(typeof doelHubSub==='function')?doelHubSub():'';
  if(_dsub) sub=_dsub;
  else if(n>0) sub=`${n} ${n===1?'ding':'dingen'} om vandaag te doen`;
  else if(planAllDone) sub='Al je taken voor vandaag zijn af. Top bezig! 🎉';
  else sub='Je bent helemaal bij. Oefen vast wat extra.';

  // ── Body: lijst of vriendelijke lege staat ──
  let body;
  if(n>0){
    body=`<div class="vh2-list">${shown.map((o,i)=>i===0?_row(o).replace('class="vh2-row"','class="vh2-row vh2-eerst"').replace('<span class="vh2-tx">','<span class="vh2-tx"><em class="vh2-eyebrow">Je volgende stap</em>'):_row(o)).join('')}</div>`;
  } else {
    body=`<div class="vh2-empty"><button class="vh2-empty-btn" onclick="(typeof startStreakQuiz==='function')?startStreakQuiz():show('sc-home')">Start een snelle quiz${_arrow}</button></div>`;
  }

  // ── Voettekst: naar je studieplan ──
  const footTxt=hasPlan?'Bekijk je volledige studieplan':'Maak een studieplan op maat';
  const foot=`<button class="vh2-foot" onclick="show('sc-studieplan');try{renderStudieplan();}catch(e){}">
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18M8 2v4M16 2v4"/></svg>
      <span>${footTxt}</span>${_arrow}</button>`;

  const streakChip=streak>0?`<span class="vh2-streak">🔥 ${streak}</span>`:'';
  // Vooruitgang: wat beheers je nu beter dan een week geleden?
  let vgTxt='';
  if(vg.geoefend){
    const delen=[];if(vg.heeftVorige&&vg.beter)delen.push(`<b>${vg.beter}</b> ${vg.beter===1?'leerdoel':'leerdoelen'} beter dan ${vg.dagen>=6?'vorige week':vg.dagen+' dagen geleden'}`);
    if(vg.heeftVorige&&vg.nieuw)delen.push(`<b>${vg.nieuw}</b> nieuw geoefend`);
    delen.push(vg.beheerst?`<b>${vg.beheerst}</b> van ${vg.geoefend} geoefende ${vg.geoefend===1?'leerdoel':'leerdoelen'} beheerst`:`<b>${vg.geoefend}</b> ${vg.geoefend===1?'leerdoel':'leerdoelen'} geoefend`);
    vgTxt=`<div class="vh2-vg"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg><span>${delen.join(' · ')}</span></div>`;
  }
  // Een afspraak voor morgen: wat staat er klaar, en een herinnering in je eigen agenda.
  const morgenTxt=(vg.geoefend||n)?`<div class="vh2-morgen"><span>${morgen?`Morgen ${morgen===1?'staat':'staan'} er <b>${morgen}</b> ${morgen===1?'onderdeel':'onderdelen'} klaar om te herhalen.`:'Kom morgen terug om vast te houden wat je vandaag leerde.'}</span>
    <button class="vh2-agenda" onclick="agendaKies()">${agenda?`Herinnering om ${_esc(agenda)}`:'Zet een herinnering in je agenda'}</button></div>`:'';

  // Staat er een toets of examen gepland? Dan is dat genoeg: groet, de toetskaart en de
  // volgende stap van je plan. Geen extra rijen met percentages eronder.
  const _dKaart=(typeof doelHubKaart==='function')?doelHubKaart():'';
  if(_dKaart){
    let stap=[];try{stap=(typeof doelHubItems==='function')?doelHubItems().slice(0,1):[];}catch(e){}
    try{_vhHero(stap[0]||null,null);}catch(e){}
    box.innerHTML=`<div class="vandaag-hub vh2 vh2-kort">
      <div class="vh2-head"><div class="vh2-head-tx"><div class="vh2-greet">${groet}${naam?', '+_esc(naam):''}</div><div class="vh2-subtitle">${sub}</div></div>${streakChip}</div>
      ${_dKaart}
      ${stap.length?`<div class="vh2-list">${_row(stap[0]).replace('class="vh2-row"','class="vh2-row vh2-eerst"').replace('<span class="vh2-tx">','<span class="vh2-tx"><em class="vh2-eyebrow">Je volgende stap</em>')}</div>`:''}
    </div>`;
    return;
  }
  box.innerHTML=`<div class="vandaag-hub vh2">
    <div class="vh2-head">
      <div class="vh2-head-tx"><div class="vh2-greet">${groet}${naam?', '+_esc(naam):''}</div><div class="vh2-subtitle">${sub}</div></div>
      ${streakChip}
    </div>
    ${vgTxt}
    ${(typeof doelHubKaart==='function')?doelHubKaart():''}
    ${body}
    ${morgenTxt}
    ${foot}
  </div>`;
}
function _vhHero(top,vg){
  const btn=document.querySelector('#sc-home .hm-cta-primary');
  if(!btn)return;
  if(!btn.dataset.orig){btn.dataset.orig=btn.innerHTML;btn.dataset.origClick=btn.getAttribute('onclick')||'';}
  if(top&&vg&&vg.geoefend){
    const t=document.createElement('div');t.innerHTML=top.title;const titel=t.textContent;
    btn.innerHTML=`<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg><span class="hm-cta-stap"><small>Je volgende stap</small>${_esc(titel)}</span>`;
    btn.setAttribute('onclick',top.onclick);btn.setAttribute('aria-label','Je volgende stap: '+titel);btn.classList.add('hm-cta-persoonlijk');
  }else{btn.innerHTML=btn.dataset.orig;btn.setAttribute('onclick',btn.dataset.origClick);btn.classList.remove('hm-cta-persoonlijk');}
}
function renderFocusLeerdoel(){
  const box=document.getElementById('hm-focus-ld');
  if(!box)return;
  // De Vandaag-hub bovenaan toont dit nu; dit blok wijkt om dubbeling te voorkomen.
  try{ const hub=document.getElementById('vandaag-hub'); if(hub&&hub.innerHTML.trim()){ box.style.display='none'; box.innerHTML=''; return; } }catch(e){}
  // Rust op home: nooit twee grote blokken tegelijk. Staat de context-/fouten-kaart
  // er al (comeback of feature-discovery), dan wijkt "Dit heb je nu nodig".
  try{
    const big1=document.getElementById('comeback-card-home'), big2=document.getElementById('feat-disc-home');
    if((big1&&big1.innerHTML.trim())||(big2&&big2.innerHTML.trim())){ box.style.display='none'; box.innerHTML=''; return; }
  }catch(e){}
  let top=null;
  try{top=weakestLeerdoelen({vakIds:_focusVakIds(),limit:1})[0]||null;}catch(e){}
  if(!top){box.style.display='none';box.innerHTML='';return;}
  const pct=Math.round(top.score*100);
  const stale=(top.decayDays!=null&&top.decayDays>=14)?` · ${Math.floor(top.decayDays)}d niet geoefend`:'';
  box.style.display='block';
  box.innerHTML=`<div class="focus-card" style="--fc:${top.color}" role="button" tabindex="0" onclick="focusStartLeerdoel('${top.vakId}','${_esc(top.ldId)}')">
    <div class="focus-top"><span class="focus-kicker">🎯 Dit heb je nu nodig</span><span class="focus-band" style="background:${top.color}">${pct}%</span></div>
    <div class="focus-title">${_esc(top.vakNaam)} · ${_esc(top.naam)}</div>
    <div class="focus-sub">${_esc(top.label)}${stale}</div>
    <div class="focus-cta">Start oefenen →</div>
  </div>`;
}
// Open een vak en daarna direct het opgegeven leerdoel. openVak zet ST.vak pas
// ná hydratie, dus we pollen kort tot het vak klaar is voor we het leerdoel openen.
function focusStartLeerdoel(vakId,ldId){
  // Net als huiswerk: meteen de snelle quiz starten op dit leerdoel (hwStart
  // hydrateert het vak en start de quiz direct, i.p.v. de leerstofpagina te tonen).
  if(typeof hwStart==='function'){ hwStart(vakId,ldId); return; }
  try{if(typeof openVak==='function')openVak(vakId);}catch(e){}
  let tries=0;
  const go=()=>{
    tries++;
    const ready=(typeof ST!=='undefined')&&ST.vak&&ST.vak.id===vakId&&(typeof vakHydrated!=='function'||vakHydrated(APP_LEVEL,vakId));
    if(ready){try{openDomein(ldId);}catch(e){}}
    else if(tries<25)setTimeout(go,120);
  };
  setTimeout(go,140);
}

// ═══════ EXAMENCOACH ═══════
// Eerlijke, transparante indicatie op basis van je oefenscores per domein.
// cijfer = 1 + 9·(gem. beheersing) - géén N-term, dus bewust aan de voorzichtige kant.
// risico = zwakste domein · winst = domein dat het dichtst bij beheersing (85%) zit.
function examCoachData(vakId){
  const vak=getVK().find(v=>v.id===vakId);
  if(!vak||!vak.domeinen)return null;
  const doms=vak.domeinen.map(d=>{const r=getDomeinBestPct(vakId,d.id);return{id:d.id,naam:d.naam,pct:r.pct,hasData:r.hasData};}).filter(d=>d.hasData);
  if(doms.length<2)return {vak,enough:false,n:doms.length};
  const avg=doms.reduce((s,d)=>s+d.pct,0)/doms.length;
  const cijfer=Math.max(1,Math.min(10,1+9*avg));
  const sorted=[...doms].sort((a,b)=>a.pct-b.pct);
  const risico=sorted[0].pct<0.85?sorted[0]:null;
  const winstCand=doms.filter(d=>d.pct>=0.4&&d.pct<0.85&&(!risico||d.id!==risico.id)).sort((a,b)=>b.pct-a.pct);
  const winst=winstCand[0]||null;
  return {vak,enough:true,cijfer,avg,risico,winst,n:doms.length};
}
function renderExamCoach(vakId){
  const el=document.getElementById('res-coach'); if(!el)return;
  const c=vakId?examCoachData(vakId):null;
  if(!c){el.innerHTML='';return;}
  let mood,msg,rows='';
  if(!c.enough){
    mood='kijk';
    msg=`Oefen nog een paar domeinen van <b>${c.vak.naam}</b>, dan reken ik je kans uit. Ik hou je in de gaten! 👀`;
  }else{
    const isPlus=(typeof plusActive==='function')&&plusActive();
    const cij=c.cijfer.toFixed(1).replace('.',',');
    const cijColor=c.cijfer<5.45?'#ef4444':c.cijfer<7?'#f59e0b':'#22c55e';
    mood=c.cijfer>=7?'trots':c.cijfer>=5.45?'goed':'laag';
    if(isPlus){
      // Het verwachte examencijfer = examenvoorspeller → alleen in Plus.
      const opener=mood==='trots'?'Sterk gedaan! ':'';
      const tail=mood==='trots'?' 🎉':mood==='laag'?' We pakken dit samen, stap voor stap.':' Nog een klein zetje.';
      msg=`${opener}Als het CE morgen was, zat je op een <b style="color:${cijColor}">${cij}</b> voor <b>${c.vak.naam}</b>.${tail}`;
    }else{
      msg=`Ik hou je sterke én zwakke punten bij voor <b>${c.vak.naam}</b>. Blijf oefenen, dan groeit je niveau vanzelf. 💪`;
    }
    // Risico/winst-domein = basis zwakke-punt-hint: blijft gratis en actiegericht.
    if(c.risico)rows+=`<button class="coach-chip coach-chip-risk" onclick="goToDomein('${vakId}','${c.risico.id}','snel')">⚠️ Risico: ${c.risico.naam} · ${Math.round(c.risico.pct*100)}% <span class="coach-chip-go">oefen →</span></button>`;
    if(c.winst)rows+=`<button class="coach-chip coach-chip-win" onclick="goToDomein('${vakId}','${c.winst.id}','snel')">📈 Winst: ${c.winst.naam} · ${Math.round(c.winst.pct*100)}% <span class="coach-chip-go">oefen →</span></button>`;
    if(!c.risico&&!c.winst&&isPlus)msg+=` Alles wat je oefende staat op niveau. 💪`;
    // Niet-Plus: gouden teaser naar de examentrainer i.p.v. het kale cijfer.
    if(!isPlus)rows+=`<button class="coach-chip coach-chip-plus" onclick="openExamentrainer()">✦ Zie je verwachte examencijfer met Plus <span class="coach-chip-go">bekijk →</span></button>`;
  }
  const _cIsPlus=(typeof plusActive==='function')&&plusActive();
  const naam=(typeof MASCOT_NAME!=='undefined'?MASCOT_NAME:'Vonk')+' · je examencoach';
  const svg=(typeof mascotSVG==='function')?mascotSVG(mood,84):'';
  el.innerHTML=`<div class="coach-pop coach-dark coach-mood-${mood}">
    <button class="coach-x" onclick="this.closest('.coach-pop').classList.add('coach-hide')" aria-label="Sluiten">✕</button>
    <div class="coach-avatar">${svg}</div>
    <div class="coach-bubble">
      <div class="coach-name">${naam}</div>
      <div class="coach-msg">${msg}</div>
      ${rows?`<div class="coach-chips">${rows}</div>`:''}
      ${c.enough&&_cIsPlus?`<div class="coach-fine">Indicatie op je oefenscores (${c.n} domeinen). Richting, geen garantie.</div>`:''}
    </div>
  </div>`;
}
function trapFocus(el,onEscape){
  const sel='button:not([disabled]),a[href],input,select,textarea,[tabindex]:not([tabindex="-1"])';
  const nodes=[...el.querySelectorAll(sel)];
  if(!nodes.length)return()=>{};
  nodes[0].focus();
  function onKey(e){
    if(e.key==='Tab'){
      if(e.shiftKey){if(document.activeElement===nodes[0]){e.preventDefault();nodes[nodes.length-1].focus();}}
      else{if(document.activeElement===nodes[nodes.length-1]){e.preventDefault();nodes[0].focus();}}
    }
    if(e.key==='Escape'&&onEscape)onEscape();
  }
  el.addEventListener('keydown',onKey);
  return()=>el.removeEventListener('keydown',onKey);
}
function showConfirm(icon,title,msg,okLabel,onOk){
  const ov=document.getElementById('confirm-overlay');
  document.getElementById('confirm-icon').textContent=icon;
  document.getElementById('confirm-title-el').textContent=title;
  document.getElementById('confirm-msg').textContent=msg;
  const okBtn=document.getElementById('confirm-ok');
  const cancelBtn=document.getElementById('confirm-cancel');
  okBtn.textContent=okLabel||'Verwijderen';
  const prev=document.activeElement;
  ov.classList.add('show');
  let releaseTrap;
  const close=()=>{ov.classList.remove('show');if(releaseTrap)releaseTrap();prev?.focus();};
  releaseTrap=trapFocus(ov,close);
  okBtn.onclick=()=>{close();onOk();};
  cancelBtn.onclick=close;
  ov.onclick=(e)=>{if(e.target===ov)close();};
}
function resetVakProgress(){
  if(!ST.vak)return;
  showConfirm(
    '🗑️',
    'Voortgang wissen?',
    `Al je voortgang voor ${ST.vak.naam} wordt permanent verwijderd. Dit kan niet ongedaan worden gemaakt.`,
    'Wissen',
    ()=>{
      const p=getProgress();
      Object.keys(p).forEach(key=>{if(key.startsWith(ST.vak.id+'_'))delete p[key];});
      localStorage.setItem('examenapp_'+lvlCol('progress'),JSON.stringify(p));
      cloudSet(lvlCol('progress'),p);
      openVak(ST.vak.id);
      showToast('Voortgang gewist','#ef4444');
    }
  );
}

// ═══════ FAVORITES ═══════
function getFavs(){
  try{const d=JSON.parse(localStorage.getItem('examenapp_'+lvlCol('favs'))||'[]');return Array.isArray(d)?d:(d.list||[]);}
  catch(e){return [];}
}
function toggleFav(vakId,domeinId){
  let favs=getFavs();
  const key=`${vakId}_${domeinId}`;
  const idx=favs.indexOf(key);
  if(idx>=0)favs.splice(idx,1);else favs.push(key);
  cloudSet(lvlCol('favs'),{list:favs});
  renderFavHome();
  return favs.includes(key);
}
function isFav(vakId,domeinId){return getFavs().includes(`${vakId}_${domeinId}`);}
function renderFavHome(){
  const favs=getFavs();
  const box=document.getElementById('fav-home');
  const chips=document.getElementById('fav-chips');
  if(!favs.length){box.style.display='none';return;}
  box.style.display='block';
  chips.innerHTML='';
  favs.forEach(key=>{
    const [vakId,domId]=key.split('_');
    const vak=getVK().find(v=>v.id===vakId);
    if(!vak)return;
    const dom=vak.domeinen.find(d=>d.id===domId);
    if(!dom)return;
    const chip=document.createElement('div');
    chip.className='fav-chip';
    chip.innerHTML=`<span class="fav-chip-dot" style="background:${vak.kleur}"></span><span class="fav-chip-name">${vak.code} · ${dom.naam}</span>`;
    chip.onclick=()=>{openVak(vakId);};
    chips.appendChild(chip);
  });
}

