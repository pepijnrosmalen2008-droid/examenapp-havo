// ═══════ XP & LEVELS ═══════
// Strakke inline SVG-iconen (Lucide-stijl, 2px stroke, currentColor) ter
// vervanging van emoji op het dashboard - professioneler & platform-consistent.
const _svg=(d,extra='')=>`<svg class="ico" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
const ICO_TARGET=_svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/>');
const ICO_CLOCK=_svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>');
const ICO_CHECK=_svg('<circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/>');
const ICO_FLAME=_svg('<path d="M12 3c0 3-3.5 4.5-3.5 8a3.5 3.5 0 0 0 7 0c0-1.6-.8-2.6-1.4-3.4 2.3.6 3.4 2.6 3.4 4.6a5.5 5.5 0 1 1-11 0C5.5 8.5 9.5 6.5 12 3z"/>');
const ICO_SPARK=_svg('<path d="M13 3l2.1 5.6L21 11l-5.9 2.4L13 19l-2.1-5.6L5 11l5.9-2.4z"/>');
const ICO_STAR=_svg('<path d="M12 3.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 17l-5.3 2.8 1-5.8L3.5 9.7l5.9-.9z"/>');
const ICO_PLAY=_svg('<polygon points="6 4 20 12 6 20 6 4" fill="currentColor" stroke="none"/>');
const ICO_CHEVRON=_svg('<polyline points="6 9 12 15 18 9"/>');
const ICO_DOC=_svg('<path d="M14 3v5h5"/><path d="M14 3H6v18h12V8z"/><path d="M9 13h6M9 17h6"/>');
const ICO_BOOK=_svg('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M19 17H6a2 2 0 0 0-2 2"/>');
const ICO_ZAP=_svg('<polygon points="13 2 4 14 11 14 11 22 20 10 13 10 13 2" fill="currentColor" stroke="none"/>');
const ICO_VIDEO=_svg('<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3z"/>');
const ICO_LOCK=_svg('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>');
const ICO_REPEAT=_svg('<path d="M17 2.5 21 6l-4 3.5"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 21.5 3 18l4-3.5"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>');
// ── uitgebreide universele iconenset (vervangt OS-emoji's; zelfde lijnstijl) ──
const ICO_TROPHY=_svg('<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v1a3 3 0 0 0 3 3"/><path d="M17 6h3v1a3 3 0 0 1-3 3"/><path d="M12 14v3"/><path d="M8.5 21h7"/><path d="M9.5 21a2.5 2.5 0 0 1 5 0"/>');
const ICO_MEDAL=_svg('<path d="M8.2 3h7.6l-2.3 6.2"/><path d="M8.2 3l2.3 6.2"/><circle cx="12" cy="15" r="5"/><path d="M12 13.2l.9 1.8 2 .3-1.4 1.4.3 2-1.8-1-1.8 1 .3-2L9.1 15.3l2-.3z"/>');
const ICO_FLAG=_svg('<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>');
const ICO_USERS=_svg('<path d="M16 19v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1"/><circle cx="9.5" cy="8" r="3.3"/><path d="M21 19v-1a4 4 0 0 0-3-3.9"/><path d="M15.5 4.6a3.3 3.3 0 0 1 0 6.4"/>');
const ICO_USER=_svg('<circle cx="12" cy="8" r="3.6"/><path d="M5 20v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1"/>');
const ICO_CHART=_svg('<path d="M4 21V4"/><path d="M4 21h16"/><rect x="7" y="12" width="3" height="6"/><rect x="12" y="8" width="3" height="10"/><rect x="17" y="14" width="3" height="4"/>');
const ICO_TREND=_svg('<path d="M3 17l6-6 4 4 8-8"/><path d="M16 7h5v5"/>');
const ICO_CALENDAR=_svg('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9.5h18"/><path d="M8 3v4"/><path d="M16 3v4"/>');
const ICO_BELL=_svg('<path d="M18 8a6 6 0 0 0-12 0c0 6-2.5 7.5-3 8h18c-.5-.5-3-2-3-8"/><path d="M10 20a2 2 0 0 0 4 0"/>');
const ICO_BELLOFF=_svg('<path d="M8.5 4.5A6 6 0 0 1 18 8c0 3 .8 4.9 1.6 6.1"/><path d="M6 8c0 6-2.5 7.5-3 8h13"/><path d="M10 20a2 2 0 0 0 4 0"/><path d="M3 3l18 18"/>');
const ICO_ALERT=_svg('<path d="M10.3 4 2 18a2 2 0 0 0 1.7 3h16.6A2 2 0 0 0 22 18L13.7 4a2 2 0 0 0-3.4 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/>');
const ICO_ROCKET=_svg('<path d="M12 15l-3-3a11 11 0 0 1 8-8c1.5 0 3 .3 3 .3s.3 1.5.3 3a11 11 0 0 1-8 8z"/><path d="M9 12H5s.4-2.5 2-4 4-1 4-1"/><path d="M12 15v4s2.5-.4 4-2 1-4 1-4"/><path d="M5 18c-1 1-1.3 3.5-1.3 3.5S6 21.2 7 20"/>');
const ICO_SEARCH=_svg('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.2-4.2"/>');
const ICO_GRAD=_svg('<path d="M22 9 12 5 2 9l10 4 10-4z"/><path d="M6 11v5c0 1.4 2.7 2.6 6 2.6s6-1.2 6-2.6v-5"/><path d="M22 9v5"/>');
const ICO_CARDS=_svg('<rect x="3" y="7" width="13" height="13" rx="2"/><path d="M8 7V6a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-1"/>');
const ICO_EDIT=_svg('<path d="M11 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-6"/><path d="M17.5 3.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4z"/>');
const ICO_PHONE=_svg('<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M10.5 18h3"/>');
const ICO_HOME=_svg('<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h5v-6h4v6h5V9.5"/>');
const ICO_THUMB=_svg('<path d="M7 11v9"/><path d="M7 11l4-7a2 2 0 0 1 3 1.7L13 10h5.5a2 2 0 0 1 2 2.3l-1.1 6A2 2 0 0 1 17.4 20H7"/><rect x="3" y="11" width="4" height="9" rx="1"/>');
const ICO_BOX=_svg('<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5 12 12l8-4.5"/><path d="M12 12v9"/>');
const ICO_PIN=_svg('<path d="M9 3h6l-1 7 3 2.5V15H8v-2.5L11 10z"/><path d="M12 15v6"/>');
const ICO_KEY=_svg('<circle cx="8" cy="15" r="4"/><path d="m10.8 12.2 8-8"/><path d="m16 7 2 2"/><path d="m19 4 2 2"/>');
const ICO_HELP=_svg('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 4.6 1.3c0 1.7-2.4 2.2-2.4 3.7"/><path d="M12 17h.01"/>');
const ICO_SIGNAL=_svg('<path d="M4.5 12.5a10 10 0 0 1 15 0"/><path d="M7.5 15.5a6 6 0 0 1 9 0"/><path d="M12 19h.01"/>');
const ICO_SIGNALOFF=_svg('<path d="M4.5 12.5a10 10 0 0 1 6-2.9"/><path d="M16.5 11a10 10 0 0 1 3 1.5"/><path d="M9 16a6 6 0 0 1 6.5-.8"/><path d="M12 19h.01"/><path d="M3 3l18 18"/>');
const ICO_SHIELD=_svg('<path d="M12 3 5 6v5c0 4.5 3 7.6 7 9 4-1.4 7-4.5 7-9V6z"/>');
const ICO_IDEA=_svg('<path d="M9.5 18h5"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.8 10.7c.5.5.8 1.1.8 1.8v.5h6v-.5c0-.7.3-1.3.8-1.8A6 6 0 0 0 12 3z"/>');
const ICO_CHATBUBBLE=_svg('<path d="M4 5h16v11H10l-4 4V16H4z"/>');
const ICO_SAVE=_svg('<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v5h7V4"/><rect x="8" y="13" width="8" height="6"/>');
const ICO_UPLOAD=_svg('<path d="M12 15V4"/><path d="m7.5 8.5 4.5-4.5 4.5 4.5"/><path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>');
const ICO_LINK=_svg('<path d="M9.5 14.5 14.5 9.5"/><path d="M11 6.5 12.2 5.3a4 4 0 0 1 5.6 5.6l-1.2 1.2"/><path d="M13 17.5 11.8 18.7a4 4 0 0 1-5.6-5.6l1.2-1.2"/>');
const ICO_ROBOT=_svg('<rect x="4" y="8" width="16" height="11" rx="2.5"/><path d="M12 8V4.5"/><circle cx="12" cy="3.5" r="1.2"/><circle cx="9" cy="13" r="1.1" fill="currentColor" stroke="none"/><circle cx="15" cy="13" r="1.1" fill="currentColor" stroke="none"/><path d="M9.5 16.5h5"/>');
const ICO_GLOBE=_svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.5 2.4 4 5.6 4 9s-1.5 6.6-4 9c-2.5-2.4-4-5.6-4-9s1.5-6.6 4-9z"/>');
const ICO_CALC=_svg('<rect x="5" y="3" width="14" height="18" rx="2"/><rect x="8" y="6" width="8" height="3" rx="0.5"/><path d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 17h.01M12 17h.01M15.5 17h.01"/>');
const ICO_MEGA=_svg('<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6l-5 4H4a1 1 0 0 0-1 1z"/><path d="M16 8.5a4 4 0 0 1 0 7"/><path d="M18.5 6a7 7 0 0 1 0 12"/>');
const ICO_BRAIN=_svg('<path d="M12 5a3 3 0 0 0-5.6-1.5A2.8 2.8 0 0 0 4 8a3 3 0 0 0 .5 5.5A3 3 0 0 0 8 18a3 3 0 0 0 4 1V5z"/><path d="M12 5a3 3 0 0 1 5.6-1.5A2.8 2.8 0 0 1 20 8a3 3 0 0 1-.5 5.5A3 3 0 0 1 16 18a3 3 0 0 1-4 1"/>');
const XP_KEY='slagio_xp';
const XP_LEVELS=[0,100,500,2000,7500,30000,75000,200000];
const LEVEL_NAMES=['','Baby','Jong','Tiener','Volwassen','Prime','Goud','Ultiem'];
// ═══════ RIPPLE EFFECT ═══════
(function initRipple(){
  document.addEventListener('click',function(e){
    const target=e.target.closest('button,.opt,.card,.wlc-card,.hm-ql-btn,.lb-filter-btn');
    if(!target)return;
    const r=target.getBoundingClientRect();
    const size=Math.max(r.width,r.height)*1.6;
    const x=e.clientX-r.left-size/2;
    const y=e.clientY-r.top-size/2;
    const wave=document.createElement('span');
    wave.className='ripple-wave';
    const isDark=target.classList.contains('opt')||target.classList.contains('wlc-card');
    wave.style.cssText='width:'+size+'px;height:'+size+'px;left:'+x+'px;top:'+y+'px;background:'+(isDark?'rgba(255,255,255,.22)':'rgba(0,0,0,.08)');
    // Ensure target is positioned
    const pos=getComputedStyle(target).position;
    if(pos==='static')target.style.position='relative';
    target.style.overflow='hidden';
    target.appendChild(wave);
    setTimeout(()=>wave.remove(),700);
  });
})();

// ═══════ 3D CARD TILT ═══════
function addTiltToCards(){
  document.querySelectorAll('#vakgrid .card').forEach(card=>{
    card.addEventListener('mousemove',function(e){
      const r=this.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width-.5;
      const y=(e.clientY-r.top)/r.height-.5;
      this.style.transform='perspective(700px) rotateY('+x*9+'deg) rotateX('+-y*9+'deg) translateY(-6px) scale(1.02)';
      this.style.transition='box-shadow .2s';
    });
    card.addEventListener('mouseleave',function(){
      this.style.transform='';
      this.style.transition='transform .55s cubic-bezier(.22,1,.36,1),box-shadow .35s';
    });
  });
}

// ═══════ LIVE STUDENT COUNTER ═══════
function getLiveCount(){
  const h=new Date().getHours();
  const day=new Date().getDay();
  const weekday=day>=1&&day<=5;
  let base;
  if(h>=16&&h<=22)base=weekday?54:38;
  else if(h>=9&&h<=16)base=weekday?33:20;
  else if(h>=7&&h<=9)base=weekday?24:14;
  else base=weekday?9:6;
  return base+Math.floor(Math.random()*11);
}
function animateNum(el,target){
  const start=parseInt(el.textContent)||0;
  const diff=target-start;
  const dur=600;
  const t0=performance.now();
  (function step(now){
    const p=Math.min(1,(now-t0)/dur);
    const ease=1-Math.pow(1-p,3);
    el.textContent=Math.round(start+diff*ease);
    if(p<1)requestAnimationFrame(step);
  })(performance.now());
}
function renderLiveCount(){
  const box=document.getElementById('live-count-home');
  if(!box)return;
  const n=getLiveCount();
  if(!box.innerHTML){
    box.innerHTML='<div class="live-count-wrap"><span class="live-dot"></span><span class="live-num" id="live-num">'+n+'</span><span class="live-sep">·</span><span>leerlingen oefenen nu</span><span class="live-sub">🟢 Live</span></div>';
  } else {
    const el=document.getElementById('live-num');
    if(el){el.style.opacity='0';setTimeout(()=>{el.style.opacity='1';animateNum(el,n);},220);}
  }
}
setInterval(renderLiveCount,32000);

// ═══════ CONFETTI ═══════
function launchConfetti(type){
  // Confetti is een doorlopende canvas-animatie met 90-130 stukjes — te zwaar
  // voor de soepele modus. Alleen in de normale modus laten spatten.
  try{ if(window.slagioLite&&window.slagioLite())return; }catch(e){}
  type=type||'normal';
  const canvas=document.createElement('canvas');
  canvas.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9990';
  document.body.appendChild(canvas);
  const ctx=canvas.getContext('2d');
  canvas.width=innerWidth;canvas.height=innerHeight;
  const colors=type==='gold'?['#f59e0b','#fbbf24','#fcd34d','#fff','#E85C0D']:['#E85C0D','#6366f1','#22c55e','#ec4899','#f59e0b','#60a5fa','#a78bfa'];
  const count=type==='gold'?130:90;
  const pieces=[];
  for(let i=0;i<count;i++){
    pieces.push({x:Math.random()*innerWidth,y:type==='gold'?Math.random()*innerHeight*.3:Math.random()*-innerHeight*.4,
      w:Math.random()*10+4,h:Math.random()*6+3,r:Math.random()*Math.PI*2,rd:(Math.random()-.5)*.3,
      vx:Math.random()*6-3,vy:Math.random()*4+1.5,color:colors[Math.floor(Math.random()*colors.length)],alpha:1});
  }
  let fr;
  (function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    let alive=false;
    pieces.forEach(p=>{
      p.x+=p.vx;p.y+=p.vy;p.r+=p.rd;p.vy+=.07;p.alpha-=.006;
      if(p.alpha>0&&p.y<canvas.height+20){alive=true;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.globalAlpha=Math.max(0,p.alpha);ctx.fillStyle=p.color;ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);ctx.restore();}
    });
    if(alive)fr=requestAnimationFrame(draw);else canvas.remove();
  })();
  setTimeout(()=>{cancelAnimationFrame(fr);canvas.remove();},6000);
}

// ═══════ FLOATING XP ═══════
function floatXP(amount,refEl){
  const el=refEl||document.getElementById('qfb');
  if(!el)return;
  const r=el.getBoundingClientRect();
  const div=document.createElement('div');
  div.className='xp-float';
  div.textContent='+'+amount+' XP';
  div.style.left=(r.left+r.width/2)+'px';
  div.style.top=(r.top+10)+'px';
  document.body.appendChild(div);
  setTimeout(()=>div.remove(),900);
}

// ═══════ TOAST ═══════
function getMyCurrentAvatar(){
  try{
    const p=JSON.parse(localStorage.getItem(PROF_KEY)||'{}');
    if(p.animalId)return getAnimalEmoji(p.animalId,getTotalXP());
    return p.avatar||'🐾';
  }catch(e){return '🐾';}
}
function getMyCurrentAvatarHtml(size){
  size=size||28;
  try{
    const p=JSON.parse(localStorage.getItem(PROF_KEY)||'{}');
    if(p.animalId)return getAnimalDisplay(p.animalId,getAnimalStageIdx(getTotalXP()),size);
    return`<span style="font-size:${size}px;line-height:1">${escapeHtml(p.avatar||'🐾')}</span>`;
  }catch(e){return`<span style="font-size:${size}px">🐾</span>`;}
}
function getLbAvatarHtml(e,size){
  size=size||28;
  if(e&&e.animalId){return getAnimalDisplay(e.animalId,e.stageIdx!=null?e.stageIdx:0,size);}
  return`<span style="font-size:${size}px;line-height:1">${escapeHtml(e&&e.avatar?e.avatar:'🐻')}</span>`;
}
// Prioriteitsvolgorde voor "beste badge" display
const BADGE_PRIORITY=['streak100','streak30','streak14','streak7','quiz500','quiz100','combo10','perfect','streak3','quiz50','combo5','vakken10','quiz10','combo3','vakken3','examen_done','quiz1','streak1'];
function getBestBadgeId(achievedObj){
  // Gebruik handmatig geselecteerde badge als die is verdiend
  const sel=getSelectedFeaturedBadgeId();
  if(sel&&achievedObj&&achievedObj[sel])return sel;
  // Anders automatisch hoogste badge
  if(!achievedObj)return null;
  for(const id of BADGE_PRIORITY){if(achievedObj[id])return id;}
  return null;
}
function getLbBadgeOverlay(badgeId,borderColor){
  if(!badgeId)return'';
  const b=ALL_BADGES.find(x=>x.id===badgeId);
  if(!b)return'';
  const rarity=b.rarity||'common';
  return`<div class="lb-av-badge no-ico rarity-${rarity}" style="${borderColor?'border-color:'+borderColor:''}" title="${b.label} · ${RARITY_LABEL[rarity]||''}">${b.emoji}</div>`;
}
// ── EVOLUTION REVEAL ─────────────────────────────────────────────
function showEvoReveal(newStage,animalId){
  const a=getAnimalById(animalId);
  const modal=document.getElementById('evo-reveal-modal');
  if(!modal)return;
  try{if(typeof v4AvatarReact==='function')setTimeout(()=>v4AvatarReact('levelup'),350);}catch(e){}
  try{if(typeof playSound==='function')playSound('evolve');}catch(e){}
  const stageName=ANIM_STAGE_NAMES[newStage]||'Nieuw stadium';
  // Alleen de laatste rang (Ultiem) krijgt de premium-styling (hergebruikt de
  // mooiste bestaande klassen); lagere stadia = standaard.
  const _ultiemIdx=ANIM_THRESHOLDS.length-1;
  const _goudIdx=_ultiemIdx-1;
  const cfg=newStage>=_ultiemIdx
    ? {badge:'evo-rb-goud',btn:'evo-btn-goud',glow:'evo-reveal-glow-goud',div:'evo-divider-goud',crown:'👑',em:'👑'}
    : newStage===_goudIdx
    ? {badge:'evo-rb-goud',btn:'evo-btn-goud',glow:'evo-reveal-glow-goud',div:'evo-divider-goud',crown:'🏅',em:'🏅'}
    : {badge:'evo-rb-default',btn:'evo-btn-default',glow:'',div:'evo-divider-default',crown:'⭐',em:'⭐'};
  // Reset card animation so it replays
  const card=modal.querySelector('.evo-reveal-card');
  if(card){card.style.animation='none';card.style.opacity='0';requestAnimationFrame(()=>requestAnimationFrame(()=>{card.style.animation='';}));}
  const glowEl=document.getElementById('evo-reveal-glow');
  const crownEl=document.getElementById('evo-reveal-crown');
  const badgeEl=document.getElementById('evo-reveal-badge');
  const avEl=document.getElementById('evo-reveal-av');
  const divEl=document.getElementById('evo-reveal-divider');
  const titleEl=document.getElementById('evo-reveal-title');
  const subEl=document.getElementById('evo-reveal-sub');
  const btnEl=document.getElementById('evo-reveal-btn');
  if(glowEl)glowEl.className='evo-reveal-glow '+(cfg.glow);
  if(crownEl){crownEl.style.animation='none';crownEl.textContent=cfg.crown;requestAnimationFrame(()=>requestAnimationFrame(()=>{crownEl.style.animation='';}));}
  if(badgeEl){badgeEl.className='evo-reveal-badge '+cfg.badge;badgeEl.textContent=cfg.em+' '+stageName;}
  if(avEl){avEl.style.animation='none';avEl.innerHTML=getAnimalDisplay(animalId,newStage,80);requestAnimationFrame(()=>requestAnimationFrame(()=>{avEl.style.animation='';}));}
  if(divEl)divEl.className='evo-reveal-divider '+cfg.div;
  const animalLabel=(a&&a.lbl&&a.lbl[Math.min(newStage,a.lbl.length-1)])||(a?stageName+' '+a.n:stageName);
  const msgs={};
  msgs[_goudIdx]='Goud! Je mascotte glanst als puur goud. Bijna op de top.';
  msgs[_ultiemIdx]='De ultieme vorm. Het allerhoogste niveau dat er is.';
  if(titleEl)titleEl.textContent=animalLabel;
  if(subEl)subEl.textContent=msgs[newStage]||'Gefeliciteerd! Je dier evolueert naar '+stageName+'!';
  if(btnEl){btnEl.className='evo-reveal-btn '+cfg.btn;btnEl.textContent='Geweldig!';}
  modal.classList.add('open');
  haptic([80,40,80,40,200]);
}
function closeEvoReveal(){
  const modal=document.getElementById('evo-reveal-modal');
  if(modal)modal.classList.remove('open');
  try{pqNotifyClose();}catch(e){}
}
function syncAvatarToProfile(){
  try{
    const p=JSON.parse(localStorage.getItem(PROF_KEY)||'{}');
    if(!p.animalId)return;
    p.avatar=getAnimalEmoji(p.animalId,getTotalXP());
    localStorage.setItem(PROF_KEY,JSON.stringify(p));
    if(p.naam)_updateMyLbAvatar(p.avatar,p.naam);
  }catch(e){}
}
// Sync eigen avatar-velden naar alle Supabase leaderboard-entries (1x per sessie)
const _avatarCloudSyncedKey='slagio_av_synced_'+new Date().toISOString().slice(0,10);
async function syncMyAvatarToCloud(){
  if(!currentUser)return;
  if(sessionStorage.getItem(_avatarCloudSyncedKey))return;
  try{
    const p=JSON.parse(localStorage.getItem(PROF_KEY)||'{}');
    if(!p.animalId)return;
    const stageIdx=getAnimalStageIdx(getTotalXP());
    const featuredBadgeId=getBestBadgeId(getAchieved())||null;
    await SB.from('leaderboard').update({
      animal_id:p.animalId,
      stage_idx:stageIdx,
      featured_badge_id:featuredBadgeId,
      avatar:getAnimalEmoji(p.animalId,getTotalXP())
    }).eq('user_id',currentUser.id);
    sessionStorage.setItem(_avatarCloudSyncedKey,'1');
  }catch(e){console.warn('syncMyAvatarToCloud error:',e);}
}
// Patch avatar in all own leaderboard entries (called after evolution)
function _updateMyLbAvatar(newAvatar,naam){
  try{
    const p=JSON.parse(localStorage.getItem(PROF_KEY)||'{}');
    const animalId=p.animalId||null;
    const stageIdx=animalId?getAnimalStageIdx(getTotalXP()):0;
    ['havo','vwo'].forEach(niveau=>{
      const key='examenapp_leaderboard_'+niveau;
      const entries=JSON.parse(localStorage.getItem(key)||'[]');
      let changed=false;
      const featuredBadgeId=getBestBadgeId(getAchieved())||null;
      entries.forEach(e=>{
        if(!e.isBot&&e.naam===naam){
          e.avatar=newAvatar;
          if(animalId){e.animalId=animalId;e.stageIdx=stageIdx;}
          if(featuredBadgeId)e.featuredBadgeId=featuredBadgeId;
          changed=true;
        }
      });
      if(changed)localStorage.setItem(key,JSON.stringify(entries));
    });
  }catch(e){}
}

function showToast(msg,color,dur){
  color=color||'#22c55e';dur=dur||2800;
  document.querySelectorAll('.app-toast').forEach(e=>e.remove());
  const el=document.createElement('div');
  el.className='app-toast';
  el.style.background=color;
  el.innerHTML=msg;
  document.body.appendChild(el);
  setTimeout(()=>el.remove(),dur);
}

// ═══════ DAILY GOAL ═══════
const DG_KEY='slagio_daily_goal';
const DG_TARGET=3; // standaard; kan overschreven worden via het onboarding-commitment
// Instelbaar dagdoel: leest de keuze uit slagio_commit (2/3/5), valt terug op 3.
function getDGTarget(){
  try{const c=JSON.parse(localStorage.getItem('slagio_commit')||'{}');
    const g=parseInt(c.goal);return (g>=1&&g<=10)?g:DG_TARGET;}catch(e){return DG_TARGET;}
}
function getDailyGoal(){
  const today=new Date().toISOString().slice(0,10);
  try{const d=JSON.parse(localStorage.getItem(DG_KEY)||'{}');if(d.date===today)return d;}catch(e){}
  const d={date:today,done:0,rewarded:false};
  localStorage.setItem(DG_KEY,JSON.stringify(d));
  return d;
}
// Registreert een afgeronde quiz voor het dagdoel. Geeft true terug als het doel
// zojuist bereikt is (dan levert dat een KISTJE op - Duolingo-stijl doelbeloning;
// de kist zelf wordt via de finish-wachtrij getoond, niet hier).
function recordDailyGoal(){
  const T=getDGTarget();
  const d=getDailyGoal();
  d.done=(d.done||0)+1;
  let justDone=false;
  if(d.done>=T&&!d.rewarded){
    d.rewarded=true;
    localStorage.setItem(DG_KEY,JSON.stringify(d));
    addXP(75);
    renderXPHome();
    try{earnAch('daily_goal');}catch(e){}
    justDone=true;
  } else {
    localStorage.setItem(DG_KEY,JSON.stringify(d));
  }
  renderDailyGoal();
  return justDone;
}
function _dgCountdownStr(){
  const now=new Date(),mn=new Date(now);mn.setHours(23,59,59,999);
  const ms=mn-now,h=Math.floor(ms/3600000),m=Math.floor((ms%3600000)/60000),s=Math.floor((ms%60000)/1000);
  return String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');
}
function renderDailyGoal(){
  const box=document.getElementById('daily-goal-home');
  if(!box)return;
  if(window._dgTimer){clearInterval(window._dgTimer);window._dgTimer=null;}
  const T=getDGTarget();
  const d=getDailyGoal();
  const done=Math.min(d.done||0,T);
  if(d.rewarded||done>=T){
    box.innerHTML='<div class="dg-done">'+ICO_CHECK+' Dagdoel bereikt! <span>'+T+' / '+T+' quizzen</span></div>';
    return;
  }
  const dots=Array.from({length:T},function(_,i){return '<div class="dg-dot'+(i<done?' dg-dot-done':'')+'"></div>';}).join('');
  box.innerHTML='<div class="dg-card"><div class="dg-top"><span class="dg-ico">'+ICO_TARGET+'</span><span class="dg-lbl">Dagdoel <span class="dg-cnt">'+done+'/'+T+'</span></span><span class="dg-timer">'+ICO_CLOCK+'<span id="dg-card-timer">'+_dgCountdownStr()+'</span></span><span class="dg-bonus">+75 XP</span></div><div class="dg-dots">'+dots+'</div><div class="dg-bar-wrap"><div class="dg-bar" style="width:'+Math.round(done/T*100)+'%"></div></div></div>';
  // Live aftellen tot middernacht - urgentie-element op de dagdoel-kaart.
  window._dgTimer=setInterval(function(){
    const el=document.getElementById('dg-card-timer');
    if(!el){clearInterval(window._dgTimer);window._dgTimer=null;return;}
    el.textContent=_dgCountdownStr();
  },1000);
}
// ═══════ FASE 4: ONBOARDING-COMMITMENT (reden + dagdoel + eerste winst) ═══════
// Kort commitment-moment na de mascotte-keuze: waarom oefen je, en hoeveel per
// dag? Zelfgekozen doelen worden vaker gehaald; de reden komt terug in de
// notificatie-motor. Sluit af met de eerste oefening (de eerste winst).
const COMMIT_REASONS=[
  {id:'examen',ic:'🎓',t:'Mijn examen halen'},
  {id:'cijfer',ic:'📈',t:'Een hoger cijfer'},
  {id:'stress',ic:'😌',t:'Minder stress'},
  {id:'bij',ic:'📚',t:'Bijblijven'},
];
const COMMIT_GOALS=[
  {n:2,t:'Rustig',s:'2 quizzen per dag'},
  {n:3,t:'Normaal',s:'3 quizzen per dag',rec:true},
  {n:5,t:'Serieus',s:'5 quizzen per dag'},
];
var _commitReason=null,_commitGoal=3,_commitStep=0,_commitDone=null;
function committed(){try{return !!JSON.parse(localStorage.getItem('slagio_commit')||'{}').done;}catch(e){return false;}}
function showCommit(onDone){
  _commitDone=onDone||function(){try{startStreakQuiz();}catch(e){}};
  _commitReason=null;_commitGoal=3;_commitStep=0;
  let el=document.getElementById('commit-overlay');
  if(!el){el=document.createElement('div');el.id='commit-overlay';el.className='commit-overlay';document.body.appendChild(el);}
  _commitRender();
  requestAnimationFrame(()=>el.classList.add('show'));
}
function _commitRender(){
  const el=document.getElementById('commit-overlay');if(!el)return;
  const vonk=(typeof mascotSVG==='function')?mascotSVG(_commitStep===0?'blij':'trots',86):'';
  let body;
  if(_commitStep===0){
    const chips=COMMIT_REASONS.map(r=>`<button class="commit-chip${_commitReason===r.id?' sel':''}" onclick="_commitPickReason('${r.id}')"><span class="commit-chip-ic">${r.ic}</span>${r.t}</button>`).join('');
    body=`<div class="commit-kicker">Even dit</div>
      <div class="commit-title">Waarom ga jij oefenen?</div>
      <div class="commit-sub">Vonk houdt je hieraan - en herinnert je er af en toe aan.</div>
      <div class="commit-chips">${chips}</div>
      <button class="commit-cta" id="commit-next" ${_commitReason?'':'disabled'} onclick="_commitStep=1;_commitRender()">Verder</button>`;
  }else{
    const chips=COMMIT_GOALS.map(g=>`<button class="commit-goal${_commitGoal===g.n?' sel':''}" onclick="_commitPickGoal(${g.n})"><div class="commit-goal-t">${g.t}${g.rec?' <span class="commit-rec">aanbevolen</span>':''}</div><div class="commit-goal-s">${g.s}</div></button>`).join('');
    body=`<div class="commit-kicker">Je dagdoel</div>
      <div class="commit-title">Hoeveel per dag?</div>
      <div class="commit-sub">Zelfgekozen doelen haal je vaker. Je kunt dit later aanpassen.</div>
      <div class="commit-goals">${chips}</div>
      <button class="commit-cta" onclick="_commitFinish()">Start mijn eerste oefening</button>`;
  }
  el.innerHTML=`<div class="commit-card"><div class="commit-vonk">${vonk}</div>${body}</div>`;
}
function _commitPickReason(id){_commitReason=id;_commitRender();}
function _commitPickGoal(n){_commitGoal=n;_commitRender();}
function _commitFinish(){
  try{localStorage.setItem('slagio_commit',JSON.stringify({reason:_commitReason,goal:_commitGoal,done:true,ts:Date.now()}));}catch(e){}
  const el=document.getElementById('commit-overlay');
  if(el){el.classList.remove('show');setTimeout(()=>el.remove(),260);}
  try{renderDailyGoal();}catch(e){}
  const fn=_commitDone;_commitDone=null;
  setTimeout(()=>{try{if(fn)fn();}catch(e){}},280);
}

// ═══════ DAGMISSIE ═══════
// Eén gepersonaliseerde opdracht per dag: due fouten > zwakste domein > streak
// bewaren > eerste oefening. Roteert per dag; Vonk kondigt 'm aan.
const DAGMISSIE_DONE_KEY='slagio_dagmissie_done';
function _dmToday(){return new Date().toISOString().slice(0,10);}
function _dmDayIndex(){const d=new Date();return Math.floor((d-new Date(d.getFullYear(),0,0))/864e5);}
function _dmWeakDomains(){
  const out=[];
  try{(getVK()||[]).forEach(function(vak){(vak.domeinen||[]).forEach(function(dom){
    const r=(typeof getDomeinBestPct==='function')?getDomeinBestPct(vak.id,dom.id):{hasData:false};
    if(r.hasData&&r.pct<0.8)out.push({vakId:vak.id,vakNaam:vak.naam,domId:dom.id,domNaam:dom.naam,pct:r.pct});
  });});}catch(e){}
  out.sort(function(a,b){return a.pct-b.pct;});
  return out;
}
function dagmissiePick(){
  const due=(typeof fbDueCount==='function')?fbDueCount():0;
  if(due>0)return{type:'foutenboek',ico:'📕',mood:'kijk',
    title:'Herhaal '+due+' '+(due===1?'fout':'fouten'),
    sub:'uit je Foutenboek · ~'+Math.max(3,Math.round(due*0.7))+' min',
    btn:'Herhaal nu',act:'fbOefen()',
    vonk:'Je hebt '+due+' '+(due===1?'fout':'fouten')+' klaarstaan om te herhalen. Zullen we die even wegwerken?'};
  const weak=_dmWeakDomains();
  if(weak.length){
    const p=weak[_dmDayIndex()%Math.min(weak.length,4)];
    return{type:'zwak',ico:'🎯',mood:'goed',
      title:'Oefen '+p.domNaam,
      sub:p.vakNaam+' · nu '+Math.round(p.pct*100)+'%',
      btn:'Start quiz',act:"goToDomein('"+p.vakId+"','"+p.domId+"','snel')",
      vonk:p.domNaam+' ('+p.vakNaam+') kan nog wat oefening gebruiken. Eén snelle quiz helpt al.'};
  }
  try{
    const cur=(typeof calcStreak==='function')?(calcStreak().current||0):0;
    const s=(typeof getStreak==='function')?getStreak():{days:[]};
    const practiced=s.days&&s.days.indexOf(_dmToday())>=0;
    if(cur>0&&!practiced)return{type:'streak',ico:'🔥',mood:'trots',
      title:'Bewaar je streak',
      sub:'doe vandaag 1 snelle quiz · streak '+cur,
      btn:'Oefen nu',act:'quickOefen()',
      vonk:'Je streak staat op '+cur+' dagen! Doe even één quiz zodat hij niet breekt.'};
  }catch(e){}
  return{type:'start',ico:'✨',mood:'blij',
    title:'Doe je eerste oefening',
    sub:'kies een vak en start een quiz',
    btn:'Begin',act:'quickOefen()',
    vonk:'Klaar om te beginnen? Kies een vak en doe je eerste quiz, dan laat ik je zien hoe je ervoor staat.'};
}
function dagmissieDone(){try{return localStorage.getItem(DAGMISSIE_DONE_KEY)===_dmToday();}catch(e){return false;}}
function markDagmissieDone(silent){
  try{
    if(localStorage.getItem(DAGMISSIE_DONE_KEY)===_dmToday())return null; // al beloond vandaag
    localStorage.setItem(DAGMISSIE_DONE_KEY,_dmToday());
    return dagmissieReward(silent)||null;
  }catch(e){}
  return null;
}
// ── Vonk-boost: 2× XP tot middernacht ──
function xpBoostActive(){try{const b=JSON.parse(localStorage.getItem('slagio_boost')||'{}');return b.d===_dmToday()&&Date.now()<(b.until||0);}catch(e){return false;}}
function _boostEnd(){const e=new Date();e.setHours(23,59,59,999);return e.getTime();}
function activateXpBoost(){try{localStorage.setItem('slagio_boost',JSON.stringify({d:_dmToday(),until:_boostEnd()}));}catch(e){}}
// ── Streak-redder: repareert precies één gemiste dag als je terugkomt ──
function maybeReviveStreak(){
  try{
    const s=getStreak(); if(!s.days)s.days=[];
    const t=new Date();t.setHours(0,0,0,0);
    const ds=function(n){const d=new Date(t);d.setDate(d.getDate()-n);return d.toISOString().slice(0,10);};
    const today=ds(0),yest=ds(1),d2=ds(2);
    if(!s.days.includes(today))s.days.push(today);
    if(!s.days.includes(yest)&&s.days.includes(d2)){   // alleen gisteren gemist, eergisteren wél
      s.days.push(yest); s.days.sort();
      localStorage.setItem('examenapp_streak',JSON.stringify(s));
      try{if(typeof cloudSet==='function')cloudSet('streak',s);}catch(e){}
      return calcStreak().current;
    }
  }catch(e){}
  return 0;
}
function dagmissieReward(silent){
  activateXpBoost();
  const revived=maybeReviveStreak();
  try{if(typeof renderDagmissie==='function')renderDagmissie();}catch(e){}
  try{if(typeof renderStreak==='function')renderStreak();}catch(e){}
  let cap='<b>Missie volbracht!</b><br>De hele dag <b>dubbele XP</b> ⚡';
  if(revived>0)cap+='<br>Streak van <b>'+revived+' dagen</b> gered! 🔥';
  // In de finish-context (silent) niet meteen zelf vieren: de aanroeper speelt
  // deze viering ná het resultaat af via de pop-up-wachtrij (geen overlap).
  if(!silent){try{
    if(typeof vonkCelebrate==='function')setTimeout(function(){vonkCelebrate(cap);},900);
    else if(typeof vonkSay==='function')setTimeout(function(){vonkSay(cap.replace(/<br>/g,' '),{mood:'trots',side:'left',duration:0});},1300);
  }catch(e){}}
  try{trackEvent('dagmissie_voltooid',{boost:1,streak_gered:revived>0});}catch(e){}
  return cap;
}
function renderDagmissie(){
  const box=document.getElementById('dagmissie-home');if(!box)return;
  if(dagmissieDone()){
    const boost=xpBoostActive()?'<span class="dm-boost">⚡ 2× XP tot middernacht</span>':'';
    box.innerHTML='<div class="dm-card dm-done"><span class="dm-check">✅</span><div class="dm-body"><div class="dm-title">Dagmissie voltooid!</div><div class="dm-sub">Top bezig. Kom morgen terug voor een nieuwe missie.</div>'+boost+'</div></div>';
    return;
  }
  const m=dagmissiePick();
  const svg=(typeof mascotSVG==='function')?mascotSVG(m.mood,46):('<span class="dm-check">'+m.ico+'</span>');
  box.innerHTML='<div class="dm-card"><div class="dm-vonk">'+svg+'</div><div class="dm-body"><div class="dm-kicker">🎯 Dagmissie van Vonk</div><div class="dm-title">'+m.title+'</div><div class="dm-sub">'+m.sub+'</div></div><button class="dm-btn" onclick="'+m.act+'">'+m.btn+' →</button></div>';
}
// Vonk kondigt de dagmissie 1× per dag aan (niet voor kersverse gebruikers: die krijgen eerst de intro).
function vonkDagmissie(){
  if(dagmissieDone())return;
  try{if(localStorage.getItem('slagio_vonk_dagmissie')===_dmToday())return;localStorage.setItem('slagio_vonk_dagmissie',_dmToday());}catch(e){}
  const m=dagmissiePick();
  if(typeof vonkSay!=='function')return;
  vonkSay('<b>Dagmissie:</b> '+m.vonk,{mood:m.mood,side:'left',duration:0,action:{label:m.btn+' →',onclick:m.act}});
}

function getXPData(){
  try{
    const fromKey=(JSON.parse(localStorage.getItem(XP_KEY)||'{"xp":0}').xp)||0;
    const prof=JSON.parse(localStorage.getItem(PROF_KEY)||'{}');
    const fromProf=typeof prof.xp==='number'?prof.xp:null;
    // Neem de hoogste waarde zodat XP nooit terugvalt bij een desync
    const xp=fromProf!==null?Math.max(fromProf,fromKey):fromKey;
    return{xp};
  }catch(e){return{xp:0};}
}
function getTotalXP(){return getXPData().xp||0;}
function getLevelForXP(xp){let l=1;for(let i=0;i<XP_LEVELS.length;i++){if(xp>=XP_LEVELS[i])l=i+1;}return Math.min(l,XP_LEVELS.length);}
function getXPForLevel(l){return XP_LEVELS[Math.min(l-1,XP_LEVELS.length-1)]||0;}
function getXPPct(xp){
  const l=getLevelForXP(xp);
  const cur=getXPForLevel(l);
  const nxt=getXPForLevel(l+1)||cur+1000;
  return Math.min(Math.round((xp-cur)/(nxt-cur)*100),100);
}
function addXP(amount){
  // Vonk-boost: dubbele XP tot middernacht na het voltooien van de dagmissie.
  try{if(typeof xpBoostActive==='function'&&xpBoostActive())amount=Math.round(amount*2);}catch(e){}
  try{const t=new Date().toISOString().slice(0,10);const k='slagio_xp_today';const s=JSON.parse(localStorage.getItem(k)||'{}');if(s.d!==t){s.d=t;s.x=0;}s.x=(s.x||0)+amount;localStorage.setItem(k,JSON.stringify(s));}catch(e){}
  const d=getXPData();
  const oldLvl=getLevelForXP(d.xp);
  d.xp=(d.xp||0)+amount;
  localStorage.setItem(XP_KEY,JSON.stringify(d));
  // Sla XP op in profiel-kolom (betrouwbare Supabase-kolom)
  if(currentUser){
    try{
      const prof=JSON.parse(localStorage.getItem(PROF_KEY)||'{}');
      prof.xp=d.xp;
      localStorage.setItem(PROF_KEY,JSON.stringify(prof));
      cloudSet('profiel',prof);
    }catch(e){}
  }
  // Weekwedstrijd: tel deze XP mee in je divisie-stand.
  try{if(typeof leagueAddXP==='function')leagueAddXP(amount);}catch(e){}
  const newLvl=getLevelForXP(d.xp);
  const oldStage=getAnimalStageIdx(d.xp-(amount));
  const newStage=getAnimalStageIdx(d.xp);
  return{added:amount,oldLvl,newLvl,leveled:newLvl>oldLvl,totalXP:d.xp,evolved:newStage>oldStage,newStage};
}
/* ═══ Signature: "De vlag uit" ═══════════════════════════════════════
   Het Nederlandse slaag-ritueel - de vlag met de schooltas gaat omhoog.
   Speelt op level-up, perfecte score en een geslaagde simulatietoets.
   Eén bold moment; de rest van de UI blijft stil. Reduced-motion: statisch. */
// ═══════ GEORKESTREERD LEVEL-UP-MOMENT (Duolingo-stijl succesbeleving) ═══════
// Timing-choreografie: scherm dimt → Vonk springt → confetti + geluid + haptic →
// levelnummer groeit → XP telt op → pas daarná de "Verder"-knop. Voelt als winst.
// Level omhoog is een eigen scherm met de animatie uit momenten.js en een knop Verder.
// Laadt de animatie niet (geen verbinding), dan valt hij terug op het oude venster.
function showLevelUp(lvl, lvlName, xpAdded){
  if(document.getElementById('levelup-overlay')||document.getElementById('mm-ov'))return;
  momentToon('level',{level:lvl},{titel:'Level omhoog',regel:xpAdded?('<b>+'+xpAdded+' XP</b> in deze ronde'):'',
    klaar:function(){try{pqNotifyClose();}catch(e){}},anders:function(){_showLevelUpOud(lvl,lvlName,xpAdded);}});
}
function _showLevelUpOud(lvl, lvlName, xpAdded){
  if(document.getElementById('levelup-overlay'))return;
  const vonk=(typeof vonkHolder==='function')?vonkHolder('feest',132,'levelup'):((typeof mascotSVG==='function')?mascotSVG('feest',132):'');
  const el=document.createElement('div');
  el.id='levelup-overlay';el.className='lvlup-overlay';
  el.innerHTML='<div class="lvlup-inner">'
    +'<div class="lvlup-rays" aria-hidden="true"></div>'
    +'<div class="lvlup-vonk">'+vonk+'</div>'
    +'<div class="lvlup-kicker">Level up!</div>'
    +'<div class="lvlup-num">'+lvl+'</div>'
    +'<div class="lvlup-name">'+(lvlName||('Level '+lvl))+'</div>'
    +'<div class="lvlup-xp">+<span class="lvlup-xp-n" data-n="'+(xpAdded||0)+'">0</span> XP</div>'
    +'<button class="lvlup-btn" onclick="_lvlupClose()">Verder</button>'
    +'</div>';
  document.body.appendChild(el);
  requestAnimationFrame(function(){el.classList.add('show');});
  try{if(typeof vonkPlay==='function')vonkEvent('level_up',{el:el.querySelector('.lvlup-vonk'),silent:true});}catch(e){}
  // Beats: geluid + zwaardere haptic direct, confetti kort erna, tweede burst later.
  try{if(typeof playSound==='function')playSound('levelup');}catch(e){}
  try{if(typeof haptic==='function')haptic([40,40,90,40,160]);}catch(e){}
  setTimeout(function(){try{if(typeof launchConfetti==='function')launchConfetti('gold');}catch(e){}},200);
  setTimeout(function(){try{if(typeof launchConfetti==='function')launchConfetti();}catch(e){}},560);
  // XP telt op, ná de nummer-pop.
  setTimeout(function(){
    const sp=el.querySelector('.lvlup-xp-n');if(!sp)return;
    const target=+sp.getAttribute('data-n')||0,t0=performance.now(),dur=750;
    const tick=function(now){const p=Math.max(0,Math.min(1,(now-t0)/dur));sp.textContent=Math.round(target*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(tick);else sp.textContent=target;};
    requestAnimationFrame(tick);
  },820);
}
// ═══════ MOMENTEN (level, promotie, streak als eigen scherm) ═══════
// De animaties staan in /momenten.js, het geluid in /social/geluid.js. Beide worden pas
// geladen als er een moment komt. ui: {regel, knop, titel, klaar, anders}. klaar() loopt
// na Verder; anders() als het laden mislukt (dan toont de aanroeper zijn oude venster).
function momentToon(soort,opts,ui){
  ui=ui||{};
  const start=function(){try{Momenten.toon(soort,opts,ui);try{if(!ui.test&&typeof trackEvent==='function')trackEvent('moment',{soort:soort});}catch(e){}}catch(e){try{console.warn('moment',e&&e.stack||e);}catch(_){}mis();}};
  const mis=function(){try{(ui.anders||ui.klaar||function(){})();}catch(e){}};
  if(window.Momenten){start();return;}
  if(window._mmWacht){window._mmWacht.push([start,mis]);return;}
  window._mmWacht=[[start,mis]];
  let af=false;
  const rond=function(ok){if(af)return;af=true;const w=window._mmWacht||[];window._mmWacht=null;w.forEach(function(x){(ok&&window.Momenten?x[0]:x[1])();});};
  const laad=function(src,na){const el=document.createElement('script');el.src=src;el.onload=function(){na(false);};el.onerror=function(){na(true);};document.head.appendChild(el);};
  // Geluid eerst (mag mislukken: dan speelt het moment stil), daarna de animatie zelf.
  laad('/social/geluid.js',function(){laad('/momenten.js',function(fout){rond(!fout);});});
  setTimeout(function(){rond(false);},5000);
}
// Streak-moment: op dag 2, 3, 5 en 7, daarna elke volle week en op de mijlpalen.
// Zo is het een beloning en geen dagelijks scherm.
const STREAK_MOMENT=[2,3,5,30,50,100,150,200,250,300,365];
function streakMomentDag(n){return n>=2&&(STREAK_MOMENT.indexOf(n)>=0||n%7===0);}
function showStreakMoment(dagen){
  let regel='';
  try{const nx=(typeof getNextStreakMilestone==='function')?getNextStreakMilestone(dagen):null;
    if(nx&&nx-dagen>0)regel='Nog <b>'+(nx-dagen)+' '+(nx-dagen===1?'dag':'dagen')+'</b> tot '+nx+' dagen op rij';}catch(e){}
  momentToon('streak',{dagen:dagen},{titel:dagen+' dagen op rij',regel:regel,klaar:function(){try{pqNotifyClose();}catch(e){}}});
}
function _lvlupClose(){const el=document.getElementById('levelup-overlay');if(el){el.classList.remove('show');setTimeout(function(){el.remove();},300);}try{pqNotifyClose();}catch(e){}}

function slagioVlagUit(kind){
  try{if(typeof playSound==='function')playSound('fanfare');}catch(e){}
  // Vonk juicht mee bij het grote moment (kort, in de hoek, niet-blokkerend).
  try{if(typeof vonkReact==='function'){
    const _vl=kind==='perfect'?'Foutloos! 🌟':(kind==='sim'?'Geslaagd! 🎓':'Level omhoog! 🚀');
    setTimeout(function(){try{vonkReact('feest',_vl,{duration:2400});}catch(e){}},450);
  }}catch(e){}
  try{
    const old=document.getElementById('vlag-uit'); if(old)old.remove();
    const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const bagCol=kind==='perfect'?'#e8580c':(kind==='sim'?'#16a34a':'#2b6cb0');
    const label=kind==='perfect'?'Foutloos!':(kind==='sim'?'Geslaagd!':'De vlag mag uit');
    const ov=document.createElement('div');
    ov.id='vlag-uit'; ov.className='vlag-uit'+(reduce?' vlag-reduce':''); ov.setAttribute('aria-hidden','true');
    ov.innerHTML=
      '<div class="vlag-stage">'+
        '<svg class="vlag-svg" viewBox="0 0 200 240" width="200" height="240" aria-hidden="true">'+
          '<ellipse cx="100" cy="232" rx="66" ry="7" fill="rgba(0,0,0,.13)"/>'+
          '<rect x="40" y="12" width="8" height="214" rx="4" fill="#c98f5f"/>'+
          '<rect x="40.6" y="15" width="3.2" height="206" rx="1.6" fill="#e8c096" opacity=".65"/>'+
          '<circle cx="44" cy="12" r="7.5" fill="#f5b301"/>'+
          '<circle cx="41.6" cy="9.6" r="2.4" fill="#ffdb7a"/>'+
          '<path class="vlag-rope" d="M44 16 q16 44 -3 104 q-9 36 1 92" stroke="#ecd3ab" stroke-width="2.4" fill="none" stroke-linecap="round"/>'+
          '<g class="vlag-raise">'+
            '<g class="vlag-cloth">'+
              '<clipPath id="vlagClip"><rect x="48" y="26" width="98" height="58" rx="8"/></clipPath>'+
              '<g clip-path="url(#vlagClip)">'+
                '<rect x="48" y="26" width="98" height="19.5" fill="#AE1C28"/>'+
                '<rect x="48" y="45.5" width="98" height="19" fill="#ffffff"/>'+
                '<rect x="48" y="64.5" width="98" height="19.5" fill="#21468B"/>'+
              '</g>'+
              '<rect x="48" y="26" width="98" height="58" rx="8" fill="none" stroke="rgba(0,0,0,.06)" stroke-width="1"/>'+
            '</g>'+
            '<g class="vlag-bag" transform="translate(26,120)">'+
              '<path d="M18 -2 q6 2 6 10" stroke="#39404e" stroke-width="3.5" fill="none"/>'+
              '<rect x="0" y="6" width="42" height="46" rx="14" fill="'+bagCol+'"/>'+
              '<rect x="0" y="26" width="42" height="16" rx="8" fill="rgba(0,0,0,.14)"/>'+
              '<rect x="13" y="14" width="16" height="13" rx="5" fill="rgba(255,255,255,.92)"/>'+
              '<path d="M11 6 q10 -7 20 0" stroke="rgba(0,0,0,.16)" stroke-width="2.6" fill="none"/>'+
            '</g>'+
          '</g>'+
        '</svg>'+
        '<div class="vlag-vonk">'+((typeof vonkHolder==='function')?vonkHolder('feest',98,'celebrate'):((typeof mascotSVG==='function')?mascotSVG('feest',98):''))+'</div>'+
        '<div class="vlag-label">'+label+'</div>'+
      '</div>';
    document.body.appendChild(ov);
    try{if(typeof vonkPlay==='function')vonkEvent('level_up',{el:ov.querySelector('.vlag-vonk'),silent:true});}catch(e){}
    try{if(typeof haptic==='function')haptic([40,40,90]);}catch(e){}
    setTimeout(function(){ov.classList.add('vlag-out');setTimeout(function(){if(ov.parentNode)ov.remove();},560);}, reduce?1500:2500);
  }catch(e){}
}
function getComboMult(combo){if(combo>=5)return 2;if(combo>=3)return 1.5;return 1;}
function getStreakBonus(){const s=calcStreak();return Math.min((s.current||0)*0.1,0.5);}
function showCombo(combo){
  document.querySelectorAll('.combo-badge').forEach(e=>e.remove());
  if(combo<2)return;
  const mult=getComboMult(combo);
  const el=document.createElement('div');
  el.className='combo-badge'+(combo>=5?' combo-big':'');
  const labels={2:'Goed zo!',3:'Super!',4:'Onstoppbaar!',5:'GOD MODE!'};
  const lbl=labels[Math.min(combo,5)]||'Onstoppbaar!';
  el.innerHTML=`🔥 <strong>${combo}×</strong> - ${lbl} <span style="opacity:.7;font-size:.75em">×${mult} XP</span>`;
  document.body.appendChild(el);
  haptic(combo>=5?[50,30,50,30,100]:combo>=3?[40,20,60]:[25]);
  playSound(combo>=3?'combo':'correct');
  checkComboAch(combo);
  setTimeout(()=>el.remove(),2000);
}
function showXPToast(xp){
  document.querySelectorAll('.xp-toast').forEach(e=>e.remove());
  const el=document.createElement('div');
  el.className='xp-toast';
  el.textContent=`+${xp} XP`;
  document.body.appendChild(el);
  setTimeout(()=>el.remove(),1500);
}
function floatXP(amount){
  const anchor=document.getElementById('res-xp-card')||document.getElementById('sc-res');
  const el=document.createElement('div');
  el.className='xp-float';
  el.textContent='+'+amount+' XP';
  const top=anchor?anchor.getBoundingClientRect().top+window.scrollY-40:innerHeight*0.4;
  const left=anchor?anchor.getBoundingClientRect().left+anchor.offsetWidth/2:innerWidth/2;
  el.style.cssText='top:'+top+'px;left:'+left+'px;transform:translateX(-50%);opacity:1';
  document.body.appendChild(el);
  requestAnimationFrame(()=>{
    el.style.transition='transform 1.3s cubic-bezier(.2,.8,.4,1),opacity 1.3s ease-out';
    el.style.transform='translateX(-50%) translateY(-90px)';
    el.style.opacity='0';
  });
  setTimeout(()=>el.remove(),1500);
}
// Munten-beloning met "juice": een chip die inbounct + count-up, met een korte
// muntenregen die eruit spat. Vervangt de kale toast op het resultaatscherm.
function floatCoins(amount,refEl){
  amount=Math.max(0,Math.round(amount||0));
  if(!amount)return;
  const anchor=refEl||document.getElementById('res-xp-card')||document.getElementById('sc-res');
  const r=anchor?anchor.getBoundingClientRect():{top:innerHeight*0.34,left:innerWidth/2-70,width:140};
  const cx=r.left+r.width/2, cy=r.top+window.scrollY-6;
  const coinIco=(typeof _ico==='function')?_ico('coin',20):'🪙';
  // De chip
  const chip=document.createElement('div');
  chip.className='coin-reward';
  chip.style.cssText='top:'+cy+'px;left:'+cx+'px';
  chip.innerHTML='<span class="coin-reward-ic">'+coinIco+'</span><span class="coin-reward-n" data-n="'+amount+'">0</span>';
  document.body.appendChild(chip);
  requestAnimationFrame(()=>chip.classList.add('in'));
  // Muntenregen: kleine sprites die uit de chip spatten
  const burst=Math.min(9,Math.max(4,Math.round(amount/2)));
  for(let i=0;i<burst;i++){
    const s=document.createElement('div');
    s.className='coin-spark';
    s.innerHTML=coinIco;
    const ang=(-90+(Math.random()*140-70))*Math.PI/180;
    const dist=44+Math.random()*60;
    s.style.cssText='top:'+cy+'px;left:'+cx+'px;--dx:'+Math.round(Math.cos(ang)*dist)+'px;--dy:'+Math.round(Math.sin(ang)*dist)+'px;--rot:'+Math.round(Math.random()*360-180)+'deg;animation-delay:'+(i*28)+'ms';
    document.body.appendChild(s);
    setTimeout(()=>s.remove(),1100+i*28);
  }
  try{if(typeof playSound==='function')playSound('coin');}catch(e){}
  try{if(typeof haptic==='function')haptic(18);}catch(e){}
  // Count-up in de chip
  setTimeout(()=>{
    const sp=chip.querySelector('.coin-reward-n');if(!sp)return;
    const target=+sp.getAttribute('data-n')||0,t0=performance.now(),dur=620;
    const tick=now=>{const p=Math.max(0,Math.min(1,(now-t0)/dur));sp.textContent=Math.round(target*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(tick);else sp.textContent=target;};
    requestAnimationFrame(tick);
  },260);
  setTimeout(()=>{chip.classList.add('out');},1500);
  setTimeout(()=>chip.remove(),1900);
}

// Muntenknop in de quiz- en resultaat-topbar bijwerken (icoon + huidig aantal).
function renderCoinBtns(){
  const ic=(typeof _ico==='function')?_ico('coin',18):'🪙';
  const c=(typeof getCoins==='function')?getCoins():0;
  ['quiz','res'].forEach(pfx=>{
    const iEl=document.getElementById(pfx+'-coin-ic'); if(iEl)iEl.innerHTML=ic;
    const nEl=document.getElementById(pfx+'-coin-n'); if(nEl)nEl.textContent=c;
  });
}

// Munten vliegen naar de topbar-muntenknop en de teller loopt op (Duolingo-stijl).
function coinFlyToBar(amount,targetEl){
  amount=Math.max(0,Math.round(amount||0));
  const target=targetEl||document.getElementById('res-coinbtn');
  if(!amount||!target){ try{renderCoinBtns();}catch(e){} return; }
  const tr=target.getBoundingClientRect();
  const tx=tr.left+tr.width/2, ty=tr.top+tr.height/2;
  const anchor=document.getElementById('sc-res')||document.body;
  const ar=anchor.getBoundingClientRect();
  const sx=ar.left+ar.width/2, sy=ar.top+Math.min(ar.height*0.34,240);
  const total=(typeof getCoins==='function')?getCoins():amount; // nieuw totaal (al toegekend)
  const start=Math.max(0,total-amount);
  const nEl=document.getElementById('res-coin-n'); if(nEl)nEl.textContent=start;
  const ic=(typeof _ico==='function')?_ico('coin',22):'🪙';
  const N=Math.min(14,Math.max(6,Math.round(amount/2)));
  let arrived=0;
  for(let i=0;i<N;i++){
    const s=document.createElement('div'); s.className='coin-fly'; s.innerHTML=ic;
    const jx=sx+(Math.random()*70-35), jy=sy+(Math.random()*34-17);
    s.style.cssText='left:'+jx+'px;top:'+jy+'px';
    document.body.appendChild(s);
    const delay=i*65;
    setTimeout(()=>{ s.style.transition='transform .55s cubic-bezier(.5,0,.55,1),opacity .55s'; s.style.transform='translate('+(tx-jx)+'px,'+(ty-jy)+'px) scale(.45)'; s.style.opacity='.35'; },delay+20);
    setTimeout(()=>{
      s.remove(); arrived++;
      const shown=(arrived===N)?total:Math.min(total,Math.round(start+(amount*arrived/N)));
      if(nEl)nEl.textContent=shown;
      target.classList.remove('coin-bump'); void target.offsetWidth; target.classList.add('coin-bump');
      try{if(typeof playSound==='function')playSound('coin');}catch(e){}
      try{if(typeof haptic==='function')haptic(7);}catch(e){}
    },delay+560);
  }
}

// ═══════ RUST OP DE HOME ═══════
// Bij het openen van de app hooguit één ding dat ongevraagd over het scherm komt
// (weekafsluiting, streak-waarschuwing, welkom van Vonk of installeerbalk). Wie
// het eerst komt, mag; de rest wacht tot een volgend bezoek.
window._homeMoment=null;
function homeMoment(naam){
  if(window._homeMoment&&window._homeMoment!==naam)return false;
  window._homeMoment=naam;return true;
}

// ═══════ POP-UP WACHTRIJ (één pop-up tegelijk, Duolingo-stijl reeks) ═══════
// Grote, blokkerende viermomenten (level up, evolutie, divisie, kistje, prestatie,
// account) mogen elkaar niet overlappen. Ze worden hier in de wachtrij gezet en
// één voor één afgespeeld: de volgende start pas als de vorige klaar/gesloten is.
window.PQ={q:[],busy:false};
function pqAdd(opener){ if(typeof opener!=='function')return; PQ.q.push(opener); pqPump(); }
function pqPump(){
  if(PQ.busy||!PQ.q.length)return;
  PQ.busy=true;
  const opener=PQ.q.shift();
  let fired=false;
  const finish=()=>{ if(fired)return; fired=true; if(window._pqActiveClose===finish)window._pqActiveClose=null; PQ.busy=false; setTimeout(pqPump,300); };
  // Vangnet: mocht een pop-up nooit netjes sluiten (bv. ontbrekend element),
  // na 25s alsnog doorgaan zodat de wachtrij niet vastloopt.
  setTimeout(()=>{ if(!fired)finish(); },25000);
  try{ opener(finish); }catch(e){ finish(); }
}
// Aangeroepen door de sluit-functies van knop-gesloten pop-ups (levelup/evo/kistje/...).
function pqNotifyClose(){ if(window._pqActiveClose){ const f=window._pqActiveClose; window._pqActiveClose=null; f(); } }
// Helper voor knop-gesloten pop-ups: registreer 'finish' als actieve sluiter en open.
function pqButton(finish,openFn){ window._pqActiveClose=finish; try{openFn();}catch(e){pqNotifyClose();} }
// Helper voor zelf-verdwijnende pop-ups: open en ga na 'dur' ms door.
function pqAuto(finish,dur,openFn){ try{openFn();}catch(e){} setTimeout(finish,dur||2600); }

// ═══════ KISTJE (Duolingo-stijl doelbeloning: 3x tikken, common munten /
//         rare kledingstuk; bij rare wordt de kist een GOUDEN variant) ═══════
// Bepaal de beloning: ~16% rare (nog niet-bezeten kledingstuk), anders common (munten).
function _chestRoll(){
  const rare=Math.random()<0.16;
  if(rare){
    try{
      const all=(typeof COSMETICS_VONK!=='undefined'?COSMETICS_VONK:[]).concat(typeof COSMETICS_AV!=='undefined'?COSMETICS_AV:[]);
      const owned=(typeof getOwnedCosmetics==='function')?getOwnedCosmetics():[];
      const locked=all.filter(c=>owned.indexOf(c.id)===-1);
      if(locked.length){ const pick=locked[Math.floor(Math.random()*locked.length)]; return {rare:true,item:pick}; }
    }catch(e){}
  }
  // Common (of rare zonder resterend kledingstuk): een frisse portie munten.
  return {rare:false,coins:15+Math.floor(Math.random()*36)}; // 15–50
}
// De kist-SVG (los zodat de gouden variant dezelfde vorm hergebruikt).
// Shading-overlays (zwart/wit-alpha) geven 3D-diepte zonder de kleur-override
// van de gouden variant in de weg te zitten.
function _chestSVG(){
  return `<svg class="chest-svg" viewBox="0 0 140 124" width="176" height="156" aria-hidden="true">
    <defs>
      <radialGradient id="chestInGlow" cx="50%" cy="42%" r="62%">
        <stop offset="0%" stop-color="#fff7db"/><stop offset="42%" stop-color="#ffd76c"/><stop offset="100%" stop-color="#ffd76c" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="chestShade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".16"/>
        <stop offset=".42" stop-color="#000000" stop-opacity="0"/>
        <stop offset="1" stop-color="#000000" stop-opacity=".30"/>
      </linearGradient>
      <linearGradient id="chestLidShade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".28"/>
        <stop offset="1" stop-color="#000000" stop-opacity=".22"/>
      </linearGradient>
      <radialGradient id="chestRays" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#fff2b0" stop-opacity=".9"/><stop offset="100%" stop-color="#fff2b0" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <ellipse class="chest-shadow" cx="70" cy="114" rx="52" ry="8"/>
    <g class="chest-inside">
      <ellipse class="chest-rays" cx="70" cy="52" rx="54" ry="30" fill="url(#chestRays)"/>
      <path d="M27 57 h86 v7 a43 9 0 0 1 -86 0 z" fill="#241407"/>
      <ellipse cx="70" cy="57" rx="43" ry="9" fill="#3a2413"/>
      <ellipse class="chest-inglow" cx="70" cy="55" rx="39" ry="13" fill="url(#chestInGlow)"/>
      <g class="chest-coins">
        <circle cx="52" cy="56" r="7"/><circle cx="88" cy="56" r="7"/><circle cx="63" cy="52" r="7.5"/><circle cx="78" cy="52" r="7.5"/><circle cx="70" cy="48" r="8"/>
      </g>
    </g>
    <g class="chest-front">
      <rect class="chest-face" x="24" y="59" width="92" height="49" rx="8"/>
      <rect class="chest-band" x="40" y="59" width="8" height="49"/>
      <rect class="chest-band" x="92" y="59" width="8" height="49"/>
      <rect class="chest-band" x="24" y="67" width="92" height="9"/>
      <rect x="24" y="59" width="92" height="49" rx="8" fill="url(#chestShade)"/>
      <rect class="chest-lock" x="62" y="72" width="16" height="22" rx="3"/>
      <circle class="chest-lockhole" cx="70" cy="83" r="3.2"/>
    </g>
    <g class="chest-lid">
      <path class="chest-lid-face" d="M22 60 Q70 22 118 60 L118 62 L22 62 Z"/>
      <rect class="chest-band" x="40" y="46" width="8" height="16"/>
      <rect class="chest-band" x="92" y="46" width="8" height="16"/>
      <path d="M22 60 Q70 22 118 60 L118 62 L22 62 Z" fill="url(#chestLidShade)"/>
      <path class="chest-lid-shine" d="M30 57 Q70 30 110 57" fill="none"/>
    </g>
    <g class="chest-sparkles" aria-hidden="true">
      <path class="cs cs1" d="M28 40 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z"/>
      <path class="cs cs2" d="M112 34 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6z"/>
      <path class="cs cs3" d="M118 74 l1.3 3.3 3.3 1.3 -3.3 1.3 -1.3 3.3 -1.3 -3.3 -3.3 -1.3 3.3 -1.3z"/>
    </g>
  </svg>`;
}
// Munten die uit de kist "spatten" bij het openen (DOM-sprites, boven de kist).
function _chestCoinBurst(box,rare){
  try{
    const r=box.getBoundingClientRect();
    const cx=r.left+r.width/2, cy=r.top+r.height*0.42;
    const ic=(typeof _ico==='function')?_ico('coin',20):'🪙';
    const N=rare?20:15;
    for(let i=0;i<N;i++){
      const s=document.createElement('div');s.className='chest-pop-coin';s.innerHTML=ic;
      s.style.left=cx+'px';s.style.top=cy+'px';
      document.body.appendChild(s);
      const ang=-Math.PI/2+(Math.random()-0.5)*1.7, dist=60+Math.random()*95;
      const dx=Math.cos(ang)*dist, dy=Math.sin(ang)*dist;
      const delay=i*22;
      setTimeout(()=>{ s.style.transform='translate('+dx.toFixed(0)+'px,'+dy.toFixed(0)+'px) rotate('+Math.floor(Math.random()*360)+'deg)'; s.style.opacity='0'; },delay+20);
      setTimeout(()=>s.remove(),delay+720);
    }
  }catch(e){}
}
// Gouden sterren die vanuit de kist naar boven regenen (extra feestgevoel).
function _chestSparkleRain(ov,premium){
  try{
    const stage=ov.querySelector('#chest-stage')||ov;
    const r=stage.getBoundingClientRect();
    const cx=r.left+r.width/2, cy=r.top+r.height*0.5;
    const N=premium?18:12;
    const glyphs=premium?['✦','✧','★','⭐','💛']:['✦','✧','★','⭐'];
    for(let i=0;i<N;i++){
      const s=document.createElement('div');s.className='chest-sparkle-bit';
      s.textContent=glyphs[Math.floor(Math.random()*glyphs.length)];
      s.style.left=(cx+(Math.random()-0.5)*70)+'px';s.style.top=(cy+(Math.random()-0.5)*30)+'px';
      s.style.fontSize=(12+Math.random()*16)+'px';
      document.body.appendChild(s);
      const dx=(Math.random()-0.5)*220, dy=-90-Math.random()*180, rot=(Math.random()-0.5)*220;
      const delay=i*20;
      setTimeout(()=>{s.style.transform='translate('+dx.toFixed(0)+'px,'+dy.toFixed(0)+'px) rotate('+rot.toFixed(0)+'deg)';s.style.opacity='0';},delay+20);
      setTimeout(()=>{try{s.remove();}catch(e){}},delay+950);
    }
  }catch(e){}
}
// Kistje tonen; 'finish' wordt aangeroepen als de gebruiker het sluit (voor de wachtrij).
function showChest(finish,ctx){
  finish=(typeof finish==='function')?finish:function(){};
  ctx=ctx||{};
  if(document.getElementById('chest-overlay')){finish();return;}
  const reward=ctx.reward?ctx.reward:_chestRoll();   // ctx.reward = vooraf bepaalde beloning (bv. league-kist)
  let taps=0;const NEED=3;
  const kicker=ctx.kicker||(ctx.goal?'Dagdoel bereikt! 🎯':'Je hebt een kistje verdiend!');
  const ov=document.createElement('div');
  ov.id='chest-overlay';ov.className='chest-overlay'+(ctx.variant?(' '+ctx.variant):'');
  ov.innerHTML=`
    <div class="chest-inner">
      <div class="chest-kicker">${kicker}</div>
      <div class="chest-stage" id="chest-stage">
        <div class="chest-glow" aria-hidden="true"></div>
        <div class="chest-box" id="chest-box" role="button" tabindex="0" aria-label="Tik om het kistje te openen">${_chestSVG()}</div>
      </div>
      <div class="chest-hint" id="chest-hint">Tik <b>3×</b> om te openen</div>
      <div class="chest-dots" id="chest-dots"><span></span><span></span><span></span></div>
      <div class="chest-reveal" id="chest-reveal"></div>
      <button class="chest-cta" id="chest-cta" style="display:none">Verder</button>
    </div>`;
  document.body.appendChild(ov);
  requestAnimationFrame(()=>ov.classList.add('show'));
  try{playSound('open');}catch(e){}
  const box=ov.querySelector('#chest-box');
  const dots=ov.querySelectorAll('#chest-dots span');
  const hint=ov.querySelector('#chest-hint');
  const close=()=>{
    ov.classList.remove('show'); setTimeout(()=>{if(ov.parentNode)ov.remove();},280);
    // Munten uit de kist naar de muntenbalk laten vliegen (net als na de quiz).
    const coinBtn=document.getElementById('res-coinbtn')||document.getElementById('econ-coin-btn');
    if(reward&&reward.coins>0&&typeof coinFlyToBar==='function'&&coinBtn){
      setTimeout(()=>{try{coinFlyToBar(reward.coins,coinBtn);}catch(e){}},240);
      setTimeout(finish,1250);            // wachten tot de munten geland zijn
    }else{ finish(); }
  };
  const tap=()=>{
    if(taps>=NEED)return;
    taps++;
    if(dots[taps-1])dots[taps-1].classList.add('on');
    box.classList.remove('chest-wobble');void box.offsetWidth;box.classList.add('chest-wobble');
    try{playSound('tap');}catch(e){}
    try{haptic(taps>=NEED?[30,25,70,25,120]:[16,10,22]);}catch(e){}   // opbouwende haptiek
    if(taps>=NEED)_chestBurst(ov,reward,close,hint,box);
  };
  box.addEventListener('click',tap);
  box.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tap();}});
  setTimeout(()=>{try{box.focus();}catch(e){}},300);
}
// Onthulling van een league-kist (munten + zeldzaam item óf power-up). De items
// zelf zijn al toegekend in _lgOpenRewardChest; dit is puur de reveal.
function _leagueReveal(reward){
  const cico=(typeof _ico==='function')?_ico('coin',22):'🪙';
  const isLegend=reward.tier==='legend';
  let head='';
  if(reward.item){
    const isVonk=(typeof COSMETICS_VONK!=='undefined')&&COSMETICS_VONK.some(c=>c.id===reward.item.id);
    const icon=isVonk?(_VK_ICON[reward.item.id]?`<svg viewBox="0 0 60 60" width="60" height="60">${_VK_ICON[reward.item.id]}</svg>`:reward.item.emoji)
                     :(_AV_SKIN_SVG[reward.item.id]?`<svg viewBox="0 0 100 100" width="64" height="64">${_AV_SKIN_SVG[reward.item.id]}</svg>`:reward.item.emoji);
    const tag=isLegend?'<div class="chest-rare-tag chest-tag-legend">👑 LEGENDE-BELONING 👑</div>':'<div class="chest-rare-tag">✦ ZELDZAAM ITEM ✦</div>';
    const icCls=isLegend?'chest-item-ic-legend':'chest-item-ic-gold';
    head=`${tag}<div class="chest-item-ic ${icCls}">${icon}</div><div class="chest-item-nm">${reward.item.naam}</div><div class="chest-item-sub">Nu van jou. Draag het in de winkel.</div>`;
  }else if(reward.power){
    const pic=(typeof _ico==='function')?_ico(reward.power.icon,50):'⚡';
    head=`<div class="chest-rare-tag chest-tag-blue">POWER-UP</div><div class="chest-item-ic chest-item-ic-blue">${pic}</div><div class="chest-item-nm">${reward.power.naam}</div><div class="chest-item-sub">Toegevoegd aan je voorraad.</div>`;
  }
  // Legende-kist geeft item én power-up: toon de power-up als bonusregel.
  let bonus='';
  if(reward.item&&reward.power){
    const pic2=(typeof _ico==='function')?_ico(reward.power.icon,18):'⚡';
    bonus=`<div class="chest-league-bonus">${pic2} + ${reward.power.naam}</div>`;
  }
  return head+bonus+`<div class="chest-league-coins">${cico} +${reward.coins||0} munten</div>`;
}
function _chestBurst(ov,reward,close,hint,box){
  // Bij een zeldzaam item: korte gouden-beat vóór de deksel opengaat.
  const _rareItem=(reward.rare&&reward.item)||(reward.league&&reward.item);
  if(reward.rare&&reward.item){ov.classList.add('chest-gold');try{haptic([30,40,30]);}catch(e){}}
  else if(_rareItem){try{haptic([30,40,30]);}catch(e){}}
  setTimeout(()=>{
    ov.classList.add('chest-opened');
    if(hint)hint.style.display='none';
    const dots=ov.querySelector('#chest-dots');if(dots)dots.style.display='none';
    // Een gouden/legende league-kist krijgt dezelfde premium-beat als een rare kist.
    const _premium=reward.rare||(reward.league&&(reward.tier==='gold'||reward.tier==='legend'));
    try{playSound(_premium?'evolve':'levelup');}catch(e){}
    // Krachtige openings-haptiek (langere, opbouwende buzz).
    try{haptic(_premium?[60,30,80,30,120,30,220]:[50,30,90,30,170]);}catch(e){}
    // ── Dopamine-burst: witte flits + uitdijende schokgolf + lichtstralen + korte shake ──
    try{
      const stage=ov.querySelector('#chest-stage')||ov;
      const flash=document.createElement('div');flash.className='chest-flash';stage.appendChild(flash);
      const shock=document.createElement('div');shock.className='chest-shock';stage.appendChild(shock);
      const rays=document.createElement('div');rays.className='chest-burstrays';stage.appendChild(rays);
      setTimeout(()=>{[flash,shock,rays].forEach(el=>{try{el.remove();}catch(e){}});},1100);
      const bx=ov.querySelector('#chest-box');
      if(bx){bx.classList.remove('chest-pop');void bx.offsetWidth;bx.classList.add('chest-pop');}
      ov.classList.remove('chest-shake');void ov.offsetWidth;ov.classList.add('chest-shake');
    }catch(e){}
    try{const bx=ov.querySelector('#chest-box');if(bx)_chestCoinBurst(bx,_premium);}catch(e){}
    try{_chestSparkleRain(ov,_premium);}catch(e){}
    try{if(typeof launchConfetti==='function'){launchConfetti(_premium?'gold':undefined);setTimeout(()=>{try{launchConfetti(_premium?'gold':undefined);}catch(e){}},260);}}catch(e){}
    let revealHtml='';
    if(reward.league){
      revealHtml=_leagueReveal(reward);   // munten + item/power (al toegekend)
      try{if(typeof renderEconHome==='function')renderEconHome();}catch(e){}
    }else if(reward.rare&&reward.item){
      try{ const owned=getOwnedCosmetics(); if(owned.indexOf(reward.item.id)===-1){owned.push(reward.item.id);localStorage.setItem('slagio_cosmetics',JSON.stringify(owned));_winkelGewijzigd();} }catch(e){}
      const isVonk=(typeof COSMETICS_VONK!=='undefined')&&COSMETICS_VONK.some(c=>c.id===reward.item.id);
      const icon=isVonk?(_VK_ICON[reward.item.id]?`<svg viewBox="0 0 60 60" width="66" height="66">${_VK_ICON[reward.item.id]}</svg>`:reward.item.emoji)
                       :(_AV_SKIN_SVG[reward.item.id]?`<svg viewBox="0 0 100 100" width="70" height="70">${_AV_SKIN_SVG[reward.item.id]}</svg>`:reward.item.emoji);
      revealHtml=`<div class="chest-rare-tag">✦ ZELDZAAM ✦</div>
        <div class="chest-item-ic chest-item-ic-gold">${icon}</div>
        <div class="chest-item-nm">${reward.item.naam}</div>
        <div class="chest-item-sub">Nieuw kledingstuk. Trek het aan in de winkel.</div>`;
    }else{
      try{if(typeof addCoins==='function')addCoins(reward.coins);}catch(e){}
      const cico=(typeof _ico==='function')?_ico('coin',30):'🪙';
      revealHtml=`<div class="chest-common-ic">${cico}</div>
        <div class="chest-item-nm">+${reward.coins} munten</div>
        <div class="chest-item-sub">Bijgeschreven op je saldo.</div>`;
      try{if(typeof renderEconHome==='function')renderEconHome();}catch(e){}
    }
    const rev=ov.querySelector('#chest-reveal');
    if(rev){rev.innerHTML=revealHtml;requestAnimationFrame(()=>rev.classList.add('show'));}
    const cta=ov.querySelector('#chest-cta');
    if(cta){cta.style.display='';cta.onclick=close;setTimeout(()=>{try{cta.focus();}catch(e){}},260);}
  }, _rareItem?480:0);   // korte gouden-transformatie-beat bij een zeldzaam item
}

function renderGreeting(){
  const el=document.getElementById('hm-greeting');
  if(!el)return;
  const h=new Date().getHours();
  const gdag=h<12?'Goedemorgen':h<18?'Goedemiddag':'Goedenavond';
  const naam=localStorage.getItem('slagio_naam')||(typeof currentUser!=='undefined'&&currentUser&&currentUser.user_metadata&&currentUser.user_metadata.naam)||'';
  const {current:streak,days}=calcStreak();
  const todayStr=new Date().toISOString().slice(0,10);
  const practicedToday=days&&days.includes(todayStr);
  el.className='hm-greeting';
  if(!practicedToday&&streak>0){
    el.className='hm-greeting hm-greeting-warn';
    el.textContent='⚠️ Je '+streak+'-daagse streak staat op het spel!';
  }else if(practicedToday&&streak>=7){
    el.textContent='💎 '+streak+' dagen op rij - ongelooflijk!';
  }else if(practicedToday&&streak>=3){
    el.textContent='🔥 '+streak+' dagen op rij - ga zo door!';
  }else if(practicedToday){
    el.textContent='✅ Vandaag al geoefend - top!';
  }else{
    const moti=[
      'Elke vraag telt.',
      '10 vragen en je dag is gewonnen.',
      'Kleine stappen, groot resultaat.',
      'Je toekomstige ik bedankt je alvast.',
      'Vandaag iets beter dan gisteren.',
      'Klaar voor je examen?'
    ];
    const pick=moti[Math.floor(Date.now()/864e5)%moti.length];
    el.textContent=gdag+(naam?' '+naam:'')+'. '+pick;
  }
}

// Compacte statusbalk: streak · munten · level · divisie. Vervangt de vier
// grote gamification-kaarten; elke pill tikt door naar zijn detailscherm.
function renderStatBar(){
  const box=document.getElementById('hm-statbar');
  if(!box)return;
  let streak=0,munten=0,lvl=1;
  try{streak=calcStreak().current||0;}catch(e){}
  try{munten=getCoins();}catch(e){}
  try{lvl=getLevelForXP(getTotalXP());}catch(e){}
  let divIc='🏆',divName='Divisie',divCol='var(--or)';
  try{const L=ensureLeague();const d=LEAGUE_DIVISIONS[L.division];if(d){divIc=d.ic;divName=d.naam;divCol=d.kleur;}}catch(e){}
  const flame=(typeof ICO_FLAME!=='undefined')?ICO_FLAME:'🔥';
  const star=(typeof ICO_STAR!=='undefined')?ICO_STAR:'⭐';
  const coin=(typeof _ico==='function')?_ico('coin',20):'🪙';
  const pill=(cls,go,ic,val,lbl,style)=>'<button class="sbar-pill '+cls+'" onclick="'+go+'"'+(style||'')+' aria-label="'+lbl+' '+val+'">'
    +'<span class="sbar-top"><span class="sbar-ic">'+ic+'</span><span class="sbar-val">'+val+'</span></span>'
    +'<span class="sbar-lbl">'+lbl+'</span></button>';
  // Je maatje met een ring voor de voortgang naar het volgende level (helemaal links).
  let xp=0,pct=0,maatje='';
  try{xp=getTotalXP();const a=getXPForLevel(lvl),b=getXPForLevel(lvl+1);pct=b>a?Math.max(0,Math.min(1,(xp-a)/(b-a))):1;}catch(e){}
  try{const id=(JSON.parse(localStorage.getItem('examenapp_profiel')||'{}').animalId)||'vos';maatje=getAnimalDisplay(id,getAnimalStageIdx(xp),46,'',(typeof maatjeStemming==='function')?maatjeStemming():'blij');}catch(e){maatje=star;}
  const R=24,C=2*Math.PI*R;
  const ring='<span class="sbar-ring"><svg class="sbar-ring-svg" viewBox="0 0 54 54" aria-hidden="true"><circle class="sbar-ring-bg" cx="27" cy="27" r="'+R+'"/><circle class="sbar-ring-fg" cx="27" cy="27" r="'+R+'" stroke-dasharray="'+C.toFixed(1)+'" stroke-dashoffset="'+(C*(1-pct)).toFixed(1)+'"/></svg>'+maatje+'<span class="sbar-ring-lvl">'+lvl+'</span></span>';
  box.innerHTML='<div class="statbar">'
    +'<button class="sbar-pill sbar-maatje" onclick="statPillGo(\'level\')" aria-label="Level '+lvl+', '+Math.round(pct*100)+'% naar level '+(lvl+1)+'">'+ring+'<span class="sbar-lbl">'+Math.round(pct*100)+'% naar '+(lvl+1)+'</span></button>'
    +pill('sbar-streak',"statPillGo('streak')",flame,streak,'streak')
    +pill('sbar-coin',"statPillGo('munten')",coin,munten,'munten')
    +pill('sbar-div',"statPillGo('divisie')",'<span class="sbar-div-ic no-ico">'+divIc+'</span>','',divName,' style="--sb-col:'+divCol+'"')
    +'</div>';
}
// Tik op een statuspill: ga écht naar de juiste plek (en scroll naar de sectie).
function statPillGo(what){
  try{
    if(what==='munten'){openShop();return;}
    if(what==='divisie'){openLeague();return;}
    // streak / level -> profiel, dan scrollen naar de relevante sectie
    const anchor=(what==='streak')?'#streak-home':'#anim-evo-section';
    openProfiel();
    setTimeout(function(){try{const el=document.querySelector(anchor);if(el)el.scrollIntoView({behavior:'smooth',block:'center'});}catch(e){}},420);
  }catch(e){}
}
function renderHomeStats(){
  try{renderStatBar();}catch(e){}
  const box=document.getElementById('home-bento');
  if(!box)return;
  try{if(typeof fbUpdateBadge==='function')setTimeout(fbUpdateBadge,0);}catch(e){}
  try{if(typeof renderDagmissie==='function')renderDagmissie();}catch(e){}
  try{if(typeof renderSlimHome==='function')renderSlimHome();}catch(e){}
  try{if(typeof renderHerhaalHomeCard==='function')renderHerhaalHomeCard();}catch(e){}
  // ── Data ──────────────────────────────────────────
  const {current:streak}=calcStreak();
  const xp=getTotalXP();
  const lvl=getLevelForXP(xp);
  const cijfers=getSavedCijfers();
  const vals=Object.values(cijfers).filter(v=>typeof v==='number'&&v>0);
  const avg=vals.length?vals.reduce((a,b)=>a+b,0)/vals.length:null;
  // Navigatietegels staan nu in het home-menu (.hm-menu) - niet meer dubbel in de bento.
  const actCells='';
  // SE-gemiddelde op de Cijfers-tegel van het home-menu tonen.
  try{const cs=document.getElementById('hm-cijfer-sub');if(cs)cs.textContent=avg!==null?('gem. '+avg.toFixed(1).replace('.',',')):'';}catch(e){}
  // Dagdoel zit niet meer in de bento - één widget via renderDailyGoal().
  // ── Clear standalone containers (altijd) ──────────
  // daily-goal-home wordt door renderDailyGoal() beheerd (één dagdoel-widget,
  // niet meer dubbel in de bento). Hier niet wissen.
  const _smBox=document.getElementById('streak-milestone-banner-home');if(_smBox)_smBox.innerHTML='';
  // ── No data → empty state + actions + dagdoel ─────
  if(!xp&&!streak&&avg===null){
    box.innerHTML=`<div class="bento">
      <div class="bento-cell bento-empty" onclick="document.getElementById('vakgrid')?.scrollIntoView({behavior:'smooth'})">
        <span class="bento-empty-icon">${ICO_SPARK}</span>
        <span class="bento-empty-text">Maak je eerste quiz om je streak, XP en gemiddelde te zien</span>
        <span class="bento-empty-cta">Begin →</span>
      </div>
      ${actCells}
    </div>`;
    return;
  }
  // ── Streak cell ───────────────────────────────────
  const todayStr=new Date().toISOString().slice(0,10);
  const s=getStreak();
  const practicedToday=s.days&&s.days.includes(todayStr);
  const atRisk=!practicedToday&&streak>0;
  const milestones=[3,7,14,30,100,200,300,365];
  const nextMile=milestones.find(m=>m>streak);
  let streakSub=atRisk?'⚠ Oefen voor middernacht!':streak>0?'Dagen op rij':'Begin je streak!';
  const mileLabel={3:'🔥3-daags',7:'⚡7-daags',14:'💎14-daags',30:'🔮30-daags',100:'👑100-daags',200:'🌌200-daags',300:'⚜️300-daags',365:'🪐365-daags'};
  if(!atRisk&&nextMile&&(nextMile-streak)<=2)streakSub=`Nog ${nextMile-streak}d voor ${mileLabel[nextMile]||nextMile+'d'} badge!`;
  const streakCell=`<div class="bento-cell bento-streak${atRisk?' bento-at-risk':''}" onclick="show('sc-home');setTimeout(()=>{const el=document.getElementById('streak-home');if(el)el.scrollIntoView({behavior:'smooth',block:'start'})},120)" role="button" tabindex="0">
    <div class="bento-stat"><div class="bento-si" style="color:#f97316"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg></div><div class="bento-sv">${streak} dag${streak!==1?'en':''}</div><div class="bento-sl">${streakSub}</div></div>
  </div>`;
  // ── Level / XP cell ───────────────────────────────
  const nxtXP=getXPForLevel(lvl+1)||(getXPForLevel(lvl)+1000);
  const xpToNext=nxtXP-xp;
  const xpIsUrgent=xpToNext<=100&&xpToNext>0;
  const xpSub=xp>0?(xpIsUrgent?`⚡ Nog ${xpToNext} XP!`:`Nog ${xpToNext} XP`):'';
  const lvlCell=xp>0?`<div class="bento-cell bento-xp${xpIsUrgent?' bento-xp-urgent':''}" onclick="show('sc-home');setTimeout(()=>{const el=document.getElementById('xp-home-bar');if(el)el.scrollIntoView({behavior:'smooth',block:'start'})},120)" role="button" tabindex="0">
    <div class="bento-stat"><div class="bento-si" style="color:#f5b301"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></div><div class="bento-sv">Level ${lvl}</div><div class="bento-sl">${xpSub}</div></div>
  </div>`:'';
  // ── Badges cell ───────────────────────────────────
  const earnedCount=ALL_BADGES.filter(b=>getAchieved()[b.id]).length;
  const badgeCell=earnedCount>0?`<div class="bento-cell bento-badges" onclick="openProfiel();setTimeout(()=>{const el=document.getElementById('prof-badges-content');if(el)el.scrollIntoView({behavior:'smooth',block:'start'})},250)" role="button" tabindex="0">
    <div class="bento-stat"><div class="bento-si" style="color:#a78bfa"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/></svg></div><div class="bento-sv">${earnedCount}/${ALL_BADGES.length}</div><div class="bento-sl">Badges</div></div>
  </div>`:'';
  // ── Avg cell (altijd zichtbaar; leeg = uitnodiging om cijfers in te voeren) ──
  const avgCell=avg!==null
    ?`<div class="bento-cell ${avg<6?'bento-avg-warn':'bento-avg-ok'}" onclick="show('sc-calc');setTimeout(prefillCalcFromSaved,50)" role="button" tabindex="0">
        <div class="bento-stat"><div class="bento-si" style="color:#22c55e"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg></div><div class="bento-sv">${avg.toFixed(1).replace('.',',')}</div><div class="bento-sl">Gem. SE</div></div>
      </div>`
    :`<div class="bento-cell bento-avg-empty" onclick="show('sc-calc');setTimeout(prefillCalcFromSaved,50)" role="button" tabindex="0">
        <div class="bento-stat"><div class="bento-si" style="color:var(--mu)"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg></div><div class="bento-sv" style="font-size:13px;font-weight:700;color:var(--mu)">Cijfers</div><div class="bento-sl" style="font-size:10px">Voer in →</div></div>
      </div>`;
  const groepCell='';
  // De weekbadge-teller staat als losse banner (#streak-milestone-banner-home,
  // via renderStreakMilestoneBanner) - niet nog eens in de bento, anders staat
  // hij dubbel op de homepagina.
  box.innerHTML=`<div class="bento">${streakCell}${lvlCell}${badgeCell}${avgCell}${groepCell}${actCells}</div>`;
}

function renderXPHome(){
  const box=document.getElementById('xp-home-bar');
  if(!box)return;
  const xp=getTotalXP();
  // Avatar evolution progress
  const p=JSON.parse(localStorage.getItem(PROF_KEY)||'{}');
  const animalId=p.animalId||null;
  const animal=animalId?getAnimalById(animalId):null;
  if(xp===0&&!animal){box.innerHTML='';return;}
  const stageIdx=getAnimalStageIdx(xp);
  const isMaxStage=stageIdx===ANIM_THRESHOLDS.length-1;
  const curThresh=ANIM_THRESHOLDS[stageIdx];
  const nxtThresh=isMaxStage?curThresh+1:ANIM_THRESHOLDS[stageIdx+1];
  const stagePct=isMaxStage?100:Math.round(Math.min(100,(xp-curThresh)/(nxtThresh-curThresh)*100));
  const currentEmoji=animal?animal.s[stageIdx]:'⭐';
  let _acc='';try{_acc=animal?avatarSkinHTML(animal.id,stageIdx):'';}catch(e){}
  let currentDisplay=animal?getAnimalDisplay(animal.id,stageIdx,50,_acc):`<span style="font-size:30px">⭐</span>`;
  const animalName=animal?animal.n:'Avatar';
  const stageName=ANIM_STAGE_NAMES[stageIdx];
  const nextStageName=isMaxStage?null:ANIM_STAGE_NAMES[stageIdx+1];
  const toNext=nxtThresh-xp;
  // Build journey steps (all 5 stages)
  let journeyHtml='';
  for(let i=0;i<ANIM_THRESHOLDS.length;i++){
    const isDone=i<stageIdx;
    const isCur=i===stageIdx;
    const emoji=animal?animal.s[i]:'⭐';
    const cls='xp-evo-step'+(isDone?' done':isCur?' current':'');
    const stepLbl=animal&&animal.lbl?animal.lbl[i]:ANIM_STAGE_NAMES[i];
    const stepDisplay=isDone||isCur
      ?(animal?getAnimalDisplay(animal.id,i,isCur?26:22):emoji)
      :'<span style="font-size:20px;opacity:.3;filter:grayscale(1)">❓</span>';
    journeyHtml+=`<div class="${cls}"><span class="xp-evo-step-emoji">${stepDisplay}</span><span class="xp-evo-step-name">${isDone||isCur?stepLbl:'???'}</span></div>`;
    if(i<ANIM_THRESHOLDS.length-1){
      journeyHtml+=`<div class="xp-evo-connector${isDone?' done':''}"></div>`;
    }
  }
  const footLeft=isMaxStage?`🏆 Maximaal stadium bereikt!`:`${(xp-curThresh).toLocaleString('nl')} / ${(nxtThresh-curThresh).toLocaleString('nl')} XP`;
  const footRight=isMaxStage?`${xp.toLocaleString('nl')} XP totaal`:(stagePct>=80?`${ICO_FLAME} Nog ${toNext} XP!`:`→ ${nextStageName}`);
  box.innerHTML=`<div class="xp-home-bar">
    <div class="xp-hb-inner">
      <div class="xp-home-lvl" style="--evo-pct:${stagePct}">${currentDisplay}</div>
      <div class="xp-home-info">
        <div class="xp-home-head">
          <div class="xp-home-title">${animalName} <span class="xp-evo-chip">${stageName}</span></div>
          <div class="xp-home-pct">${stagePct}%</div>
        </div>
        <div class="xp-evo-journey">${journeyHtml}</div>
        <div class="xp-bar-wrap"><div class="xp-bar" id="xp-bar-fill" style="width:0%"></div></div>
        <div class="xp-evo-foot"><span class="xp-evo-foot-from">${footLeft}</span><span class="xp-evo-foot-to">${footRight}</span></div>
      </div>
    </div>
  </div>`;
  setTimeout(()=>{const b=document.getElementById('xp-bar-fill');if(b)b.style.width=stagePct+'%';},50);
}

// ═══════ DAILY CHALLENGE ═══════
const DC_KEY='slagio_daily_challenge';
let _dcCache=null; // cached per render so startDailyChallenge doesn't re-validate
function _dcLevelKey(){return DC_KEY+'_'+APP_LEVEL;}
function getDailyChallenge(){
  const today=new Date().toISOString().slice(0,10);
  const key=_dcLevelKey();
  try{
    const d=JSON.parse(localStorage.getItem(key)||'{}');
    if(d.date===today){
      const vak=getVK().find(v=>v.id===d.vakId);
      const dom=vak&&vak.domeinen.find(x=>x.id===d.domeinId);
      if(vak&&dom&&domCount(dom,'sv')>=3)return d;
    }
  }catch(e){}
  // Pick a fresh challenge from all valid HAVO/VWO domains (counts uit meta - geen hydratatie nodig)
  const all=[];
  getVK().forEach(v=>v.domeinen.forEach(d=>{if(domCount(d,'sv')>=3)all.push({vak:v,domein:d});}));
  if(!all.length)return null;
  const pick=all[Math.floor(Math.random()*all.length)];
  const dc={date:today,vakId:pick.vak.id,vakNaam:pick.vak.naam,domeinId:pick.domein.id,domeinNaam:pick.domein.naam,done:false};
  try{localStorage.setItem(key,JSON.stringify(dc));}catch(e){}
  return dc;
}
function renderDailyChallenge(){
  // Inline card verwijderd - uitdaging verschijnt nu als popup
  const box=document.getElementById('daily-challenge-home');
  if(box)box.innerHTML='';
  _dcCache=getDailyChallenge();
}
let _dcTrapRelease=null;
function showDailyChallengePopup(){
  const dc=getDailyChallenge();
  if(!dc||dc.done)return;
  if(sessionStorage.getItem('dc_dismissed'))return;
  const popup=document.getElementById('dc-popup');
  if(!popup)return;
  const titleEl=document.getElementById('dc-popup-title');
  const subEl=document.getElementById('dc-popup-sub');
  if(titleEl)titleEl.textContent=dc.domeinNaam;
  if(subEl)subEl.textContent=dc.vakNaam+' · Snelle Quiz · 20 sec per vraag';
  _dcCache=dc;
  setTimeout(()=>{
    popup.classList.add('show');
    _dcTrapRelease=trapFocus(popup,()=>closeDcPopup(false));
  },500);
}
function closeDcPopup(start){
  const popup=document.getElementById('dc-popup');
  if(popup)popup.classList.remove('show');
  if(_dcTrapRelease){_dcTrapRelease();_dcTrapRelease=null;}
  sessionStorage.setItem('dc_dismissed','1');
  if(start)setTimeout(startDailyChallenge,300);
}
function startDailyChallenge(){
  try{
    const dc=_dcCache||getDailyChallenge();
    if(!dc||dc.done)return;
    const vak=getVK().find(v=>v.id===dc.vakId);
    if(!vak){_dcCache=null;localStorage.removeItem(_dcLevelKey());renderDailyChallenge();showToast('Uitdaging vernieuwd - probeer opnieuw!','#f97316');return;}
    const _go=function(){
      const domein=vak.domeinen.find(d=>d.id===dc.domeinId);
      if(!domein||!domCount(domein,'sv')){_dcCache=null;localStorage.removeItem(_dcLevelKey());renderDailyChallenge();showToast('Uitdaging vernieuwd - probeer opnieuw!','#f97316');return;}
      ST.vak=vak;ST.domein=domein;ST.isDailyChallenge=true;
      startQ('snel');
    };
    if(typeof ensureVakData==='function'&&typeof vakHydrated==='function'&&!vakHydrated(APP_LEVEL,vak.id)){ensureVakData(APP_LEVEL,vak.id,_go);}else{_go();}
  }catch(err){
    console.error('[DC]',err);
    showToast('Kon quiz niet starten: '+err.message,'#ef4444');
  }
}

// ═══════ STREAK & BADGES ═══════
function getStreak(){
  try{return JSON.parse(localStorage.getItem('examenapp_streak')||'{}');}
  catch(e){return {};}
}
function recordPractice(){
  const s=getStreak();
  const today=new Date().toISOString().slice(0,10);
  if(!s.days)s.days=[];
  if(!s.days.includes(today))s.days.push(today);
  // Keep only last 60 days
  const cutoff=new Date();cutoff.setDate(cutoff.getDate()-60);
  s.days=s.days.filter(d=>new Date(d)>=cutoff);
  if(!s.totalQuizzes)s.totalQuizzes=0;
  s.totalQuizzes++;
  cloudSet('streak',s);
  // Quiz count badges
  try{checkQuizCountAch(s.totalQuizzes);}catch(e){}
  // Vak badges
  try{checkVakkenAch();}catch(e){}
}
function calcStreak(){
  const s=getStreak();
  // Bevroren dagen (via streak-freeze) tellen mee als geoefend voor de streak.
  const frozen=s.frozen||[];
  const allDays=[...(s.days||[]),...frozen];
  if(!allDays.length)return {current:0,longest:0,total:s.totalQuizzes||0,days:[],frozen:frozen};
  const sorted=allDays;                       // Set-lookup hieronder, volgorde irrelevant
  const practiced=new Set(allDays);
  let current=0;
  const today=new Date();today.setHours(0,0,0,0);
  const check=new Date(today);
  // Check if practiced today or yesterday to start streak
  const todayStr=today.toISOString().slice(0,10);
  const yesterday=new Date(today);yesterday.setDate(yesterday.getDate()-1);
  const yestStr=yesterday.toISOString().slice(0,10);
  if(!practiced.has(todayStr)&&!practiced.has(yestStr))return {current:0,longest:0,total:s.totalQuizzes||0,days:s.days||[],frozen:frozen};
  if(!practiced.has(todayStr))check.setDate(check.getDate()-1);
  for(let i=0;i<60;i++){
    const d=new Date(check);d.setDate(d.getDate()-i);
    if(practiced.has(d.toISOString().slice(0,10)))current++;
    else break;
  }
  return {current,total:s.totalQuizzes||0,days:s.days||[],frozen:frozen};
}

// ═══════ ECONOMIE: munten, streak-freeze & winkeltje ═══════
// Munten (source of truth = localStorage 'slagio_coins'); gespiegeld naar
// prof.coins zodat ze via Supabase mee-syncen (zelfde patroon als XP).
const COINS_KEY='slagio_coins';
const FREEZE_MAX=2;
const PRICE_FREEZE=200, PRICE_XPBOOST=150;
function getCoins(){try{return Math.max(0,parseInt(localStorage.getItem(COINS_KEY)||'0',10)||0);}catch(e){return 0;}}
function _setCoins(n){
  n=Math.max(0,Math.round(n));
  try{localStorage.setItem(COINS_KEY,String(n));}catch(e){}
  try{if(typeof currentUser!=='undefined'&&currentUser){const p=JSON.parse(localStorage.getItem(PROF_KEY)||'{}');p.coins=n;localStorage.setItem(PROF_KEY,JSON.stringify(p));cloudSet('profiel',p);}}catch(e){}
  try{renderEconHome();}catch(e){}
  try{if(typeof renderShop==='function'&&document.getElementById('sc-shop')&&document.getElementById('sc-shop').classList.contains('on'))renderShop();}catch(e){}
  return n;
}
function addCoins(n){return _setCoins(getCoins()+(n||0));}
function spendCoins(n){const c=getCoins();if(c<n)return false;_setCoins(c-n);return true;}
// Reconciliatie na cloud-restore: neem de hoogste bekende stand over.
function reconcileCoins(){try{const p=JSON.parse(localStorage.getItem(PROF_KEY)||'{}');if(typeof p.coins==='number'&&p.coins>getCoins())_setCoins(p.coins);}catch(e){}}
// Munten toekennen na een quiz: basis + prestatie + perfect-bonus.
function awardQuizCoins(pct,isPerfect){
  const c=Math.round(5+Math.max(0,Math.min(1,pct||0))*10)+(isPerfect?10:0);
  addCoins(c);return c;
}

// Streak-freezes wonen in het streak-object (s.freezes) → syncen via cloudSet('streak').
function getFreezes(){try{return Math.max(0,Math.min(FREEZE_MAX,getStreak().freezes||0));}catch(e){return 0;}}
function setFreezes(n){const s=getStreak();s.freezes=Math.max(0,Math.min(FREEZE_MAX,Math.round(n)));cloudSet('streak',s);try{renderEconHome();}catch(e){}return s.freezes;}
// Eén keer per app-open: overbrug een gemiste dag met een freeze zodat de streak blijft staan.
function applyStreakFreezes(){
  try{
    const s=getStreak();
    s.frozen=s.frozen||[];
    if(!s.days||!s.days.length)return;
    const practiced=new Set([...s.days,...s.frozen]);
    const iso=d=>d.toISOString().slice(0,10);
    const today=new Date();today.setHours(0,0,0,0);
    const y=new Date(today);y.setDate(y.getDate()-1);
    const dby=new Date(today);dby.setDate(dby.getDate()-2);
    const todayStr=iso(today),yStr=iso(y),dbyStr=iso(dby);
    // Vandaag of gisteren al geoefend → streak veilig, niets te doen.
    if(practiced.has(todayStr)||practiced.has(yStr))return;
    // Was er een lopende streak t/m eergisteren én is er een freeze? Overbrug gisteren.
    if(practiced.has(dbyStr)&&(s.freezes||0)>0){
      s.frozen.push(yStr);
      s.freezes=Math.max(0,(s.freezes||0)-1);
      cloudSet('streak',s);
      try{if(typeof showToast==='function')showToast('Streak-freeze gebruikt - je streak is gered!','#38bdf8');}catch(e){}
      try{trackEvent('streak_freeze_used',{});}catch(e){}
    }
  }catch(e){}
}

// XP-boost token (dubbele XP voor de volgende snelle quiz).
function getXpBoosts(){try{return Math.max(0,parseInt(localStorage.getItem('slagio_xpboost')||'0',10)||0);}catch(e){return 0;}}
function _setXpBoosts(n){try{localStorage.setItem('slagio_xpboost',String(Math.max(0,n)));}catch(e){}}
function consumeXpBoost(){const n=getXpBoosts();if(n<=0)return false;_setXpBoosts(n-1);try{renderEconHome();}catch(e){}return true;}

// ── Winkel-acties ──
function buyFreeze(){
  if(getFreezes()>=FREEZE_MAX){showToast('Je hebt al het maximum aan streak-freezes ('+FREEZE_MAX+').','#f59e0b');return;}
  if(!spendCoins(PRICE_FREEZE)){showToast('Niet genoeg munten. Oefen om er meer te verdienen!','#ef4444');return;}
  setFreezes(getFreezes()+1);
  try{playSound&&playSound('coin');}catch(e){}
  showToast('Streak-freeze gekocht!','#38bdf8');
  try{trackEvent('shop_buy',{item:'freeze'});}catch(e){}
  renderShop();
}
function buyXpBoost(){
  if(!spendCoins(PRICE_XPBOOST)){showToast('Niet genoeg munten. Oefen om er meer te verdienen!','#ef4444');return;}
  _setXpBoosts(getXpBoosts()+1);
  showToast('Dubbele-XP-boost gekocht - telt bij je volgende snelle quiz!','#8b5cf6');
  try{trackEvent('shop_buy',{item:'xpboost'});}catch(e){}
  renderEconHome();renderShop();
}

const PRICE_BOOST_DAY=400, PRICE_MYSTERY=100;
// 24u dubbele XP
function xpBoostDayActive(){try{return Date.now()<(parseInt(localStorage.getItem('slagio_xpboost_day')||'0',10)||0);}catch(e){return false;}}
function buyXpBoostDay(){
  if(xpBoostDayActive()){showToast('Je 24-uurs boost is al actief.','#f59e0b');return;}
  if(!spendCoins(PRICE_BOOST_DAY)){showToast('Niet genoeg munten. Oefen om er meer te verdienen!','#ef4444');return;}
  try{localStorage.setItem('slagio_xpboost_day',String(Date.now()+24*3600000));}catch(e){}
  try{playSound&&playSound('coin');}catch(e){}
  showToast('24 uur lang dubbele XP geactiveerd!','#8b5cf6');
  try{trackEvent('shop_buy',{item:'xpboost_day'});}catch(e){}
  renderEconHome();renderShop();
}
// Mystery box: willekeurige beloning
function buyMysteryBox(){
  if(!spendCoins(PRICE_MYSTERY)){showToast('Niet genoeg munten. Oefen om er meer te verdienen!','#ef4444');return;}
  const r=Math.random();let msg;
  if(r<0.10&&getFreezes()<FREEZE_MAX){setFreezes(getFreezes()+1);msg='een streak-freeze!';}
  else if(r<0.26){_setXpBoosts(getXpBoosts()+1);msg='een dubbele-XP-boost!';}
  else if(r<0.34){addCoins(300);msg='jackpot - 300 munten!';}
  else if(r<0.70){const c=80+Math.floor(Math.random()*90);addCoins(c);msg=c+' munten!';}
  else{const c=20+Math.floor(Math.random()*50);addCoins(c);msg=c+' munten.';}
  try{playSound&&playSound('coin');}catch(e){}
  showToast('Mystery box: '+msg,'#f5b301');
  try{trackEvent('shop_buy',{item:'mystery'});}catch(e){}
  renderEconHome();renderShop();
}
// Thema's: accentkleur van de hele app. Standaard = "Volg je niveau": dan
// bepaalt de niveau-kleur (html.level-* in styles.css) het accent. Een gekozen
// thema zet --or inline en overschrijft dat bewust.
const THEMES=[
  {id:'niveau',naam:'Volg je niveau',hex:'var(--niv)',rgb:'',prijs:0},
  {id:'oranje',naam:'Klassiek oranje',hex:'#f2760c',rgb:'242,118,12',prijs:0},
  {id:'paars', naam:'Paars',         hex:'#8b5cf6',rgb:'139,92,246',prijs:300},
  {id:'blauw', naam:'Oceaanblauw',   hex:'#2f7ff2',rgb:'47,127,242', prijs:300},
  {id:'roze',  naam:'Roze',          hex:'#ec4899',rgb:'236,72,153', prijs:300},
  {id:'groen', naam:'Smaragd',       hex:'#10b981',rgb:'16,185,129', prijs:300},
  {id:'rood',  naam:'Vuurrood',      hex:'#ef4444',rgb:'239,68,68',  prijs:400},
  {id:'goud',  naam:'Goud',          hex:'#d4a017',rgb:'212,160,23', prijs:600},
];
function getOwnedThemes(){try{const a=JSON.parse(localStorage.getItem('slagio_themes')||'[]');return Array.isArray(a)?a:[];}catch(e){return [];}}
function themeOwned(id){return id==='niveau'||id==='oranje'||getOwnedThemes().includes(id);}
function getSelectedTheme(){try{return localStorage.getItem('slagio_theme_sel')||'niveau';}catch(e){return 'niveau';}}
// Eenmalige migratie: het oude standaardthema was 'oranje' (zette --or inline
// oranje en sloeg het niveau-accent plat). Wie nog op dat oude standaard staat
// (geen keuze opgeslagen, of expliciet 'oranje') verhuist één keer naar
// 'niveau' = "Volg je niveau". De flag zorgt dat een latere bewuste
// oranje-keuze niet opnieuw wordt omgezet.
function _migrateThemeToNiveau(){try{
  if(localStorage.getItem('slagio_theme_migrated_niv'))return;
  const sel=localStorage.getItem('slagio_theme_sel');
  if(!sel||sel==='oranje') localStorage.setItem('slagio_theme_sel','niveau');
  localStorage.setItem('slagio_theme_migrated_niv','1');
}catch(e){}}
function applyTheme(){try{
  _migrateThemeToNiveau();
  const root=document.documentElement.style;
  const sel=getSelectedTheme();
  const t=THEMES.find(x=>x.id===sel);
  // "Volg je niveau" (of onbekend/leeg): inline override weghalen zodat de
  // html.level-*-CSS de niveau-kleur bepaalt.
  if(!t||sel==='niveau'||!t.rgb){ root.removeProperty('--or'); root.removeProperty('--or-rgb'); return; }
  root.setProperty('--or',t.hex); root.setProperty('--or-rgb',t.rgb);
}catch(e){}}
function selectTheme(id){if(!themeOwned(id))return;try{localStorage.setItem('slagio_theme_sel',id);}catch(e){}_winkelGewijzigd();applyTheme();try{renderShop();}catch(e){}}
function buyTheme(id){
  const t=THEMES.find(x=>x.id===id);if(!t)return;
  if(themeOwned(id)){selectTheme(id);return;}
  if(!spendCoins(t.prijs)){showToast('Niet genoeg munten voor dit thema.','#ef4444');return;}
  const a=getOwnedThemes();a.push(id);try{localStorage.setItem('slagio_themes',JSON.stringify(a));}catch(e){}_winkelGewijzigd();
  try{playSound&&playSound('coin');}catch(e){}
  selectTheme(id);showToast('Thema ontgrendeld!','#22c55e');
  try{trackEvent('shop_buy',{item:'theme',id});}catch(e){}
}

// ── Skins: accessoires voor je avatar en voor Vonk ──
// Avatar-skins zijn hoofddeksels die op de kop van je dier gaan zitten (als SVG
// getekend, niet zwevend). De emoji dient alleen als winkel-icoon.
const COSMETICS_AV=[
  {id:'av_cap',    naam:'Petje',       emoji:'🧢', prijs:250},
  {id:'av_crown',  naam:'Kroontje',    emoji:'👑', prijs:500},
  {id:'av_party',  naam:'Feesthoed',   emoji:'🥳', prijs:250},
  {id:'av_bow',    naam:'Strik',       emoji:'🎀', prijs:250},
  {id:'av_flower', naam:'Bloem',       emoji:'🌸', prijs:200},
  {id:'av_beanie', naam:'Muts',        emoji:'🧶', prijs:300},
];
// Losse kleding voor Vonk komt uit VONK_KLEDING (vonk-kleding.js): één stuk per plek.
const VK_PLEKKEN=[['hoofd','Hoofd'],['oren','Oren'],['ogen','Ogen'],['nek','Nek'],['lijf','Lijf'],['voet','Voeten'],['rug','Rug']];
const COSMETICS_VONK=(function(){const K=(typeof VONK_KLEDING!=='undefined')?VONK_KLEDING:{};return Object.keys(K).filter(k=>K[k].soort==='acc').map(k=>({id:k,naam:K[k].naam,prijs:K[k].prijs||300,plek:K[k].plek}));})();
// Eigen SVG-iconen voor de winkel (viewBox 0 0 32 32) - vervangen de OS-emoji's.
const _ICO={
  coin:`<circle cx="16" cy="16" r="12.5" fill="#f6c026"/><circle cx="16" cy="16" r="12.5" fill="none" stroke="#e0a200" stroke-width="2"/><circle cx="16" cy="16" r="8.6" fill="none" stroke="#ffdd77" stroke-width="1.5"/><text x="16" y="20.6" font-size="12.5" font-weight="900" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif">S</text><ellipse cx="12" cy="10.6" rx="3.2" ry="1.8" fill="#fff" opacity=".4"/>`,
  freeze:`<g stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round" fill="none"><path d="M16 4V28M6.4 10.4 25.6 21.6M25.6 10.4 6.4 21.6"/><path d="M16 8.5 13 5.8M16 8.5 19 5.8M16 23.5 13 26.2M16 23.5 19 26.2M9 12.2 9.3 8.7M9 12.2 5.6 12.6M23 19.8 22.7 23.3M23 19.8 26.4 19.4M23 12.2 22.7 8.7M23 12.2 26.4 12.6M9 19.8 5.6 19.4M9 19.8 9.3 23.3"/></g><circle cx="16" cy="16" r="2.4" fill="#0ea5e9"/>`,
  bolt:`<path d="M18 3 8 17.5h5.4L11 29l11-15h-6l2-11z" fill="#f6c026" stroke="#e0a200" stroke-width="1.4" stroke-linejoin="round"/>`,
  rocket:`<path d="M16 3c4.2 3.6 5.7 9.2 4.5 14.8l-1.4 2.7h-6.2l-1.4-2.7C10.3 12.2 11.8 6.6 16 3z" fill="#8b5cf6"/><circle cx="16" cy="12" r="3" fill="#fff"/><circle cx="16" cy="12" r="1.5" fill="#8b5cf6"/><path d="M11.6 18.5 8 22l1 1 3.4-1.6zM20.4 18.5 24 22l-1 1-3.4-1.6z" fill="#7c3aed"/><path d="M13 21h6l-3 6.5z" fill="#fbbf24"/>`,
  gift:`<rect x="6" y="13" width="20" height="14.5" rx="2.5" fill="#ec4899"/><rect x="6" y="13" width="20" height="4.6" rx="2" fill="#db2777"/><rect x="13.4" y="9" width="5.2" height="18.5" fill="#f9a8d4"/><path d="M16 9C13.4 4.4 7.6 6.6 10.4 9zM16 9C18.6 4.4 24.4 6.6 21.6 9z" fill="#f472b6"/>`,
};
// Standalone winkel-icoontjes voor de Vonk-skins (viewBox 0 0 60 60).
const _VK_ICON={
  vk_glass:`<rect x="8" y="24" width="18" height="13" rx="6" fill="#20242e"/><rect x="34" y="24" width="18" height="13" rx="6" fill="#20242e"/><path d="M26 29 Q30 26 34 29" stroke="#20242e" stroke-width="2.6" fill="none"/><path d="M8 29 L3 26M52 29 L57 26" stroke="#20242e" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="14" cy="28" rx="3.4" ry="2.1" fill="#fff" opacity=".25"/><ellipse cx="40" cy="28" rx="3.4" ry="2.1" fill="#fff" opacity=".25"/>`,
  vk_crown:`<path d="M11 44 L17 22 L27 34 L30 15 L33 34 L43 22 L49 44 Z" fill="#f7ce46" stroke="#d99b12" stroke-width="1.9" stroke-linejoin="round"/><rect x="11" y="41" width="38" height="7" rx="3" fill="#edb21f" stroke="#d99b12" stroke-width="1.4"/><circle cx="30" cy="46" r="2.4" fill="#ef4444"/><circle cx="19" cy="46" r="1.9" fill="#3b82f6"/><circle cx="41" cy="46" r="1.9" fill="#22c55e"/>`,
  vk_party:`<path d="M30 10 L45 47 L15 47 Z" fill="#f472b6" stroke="#db2777" stroke-width="1.9" stroke-linejoin="round"/><path d="M26 25 L34 25 L36 34 L24 34 Z" fill="#facc15"/><circle cx="30" cy="10" r="3.6" fill="#facc15" stroke="#f59e0b" stroke-width="1"/>`,
  vk_scarf:`<path d="M12 24 Q30 39 48 24 L48 32 Q30 46 12 32 Z" fill="#e5484d"/><path d="M39 31 L49 51 L43 52 L35 33 Z" fill="#c93b3f"/>`,
};
// Hoofddeksels als SVG (viewBox 0 0 100 100), onder-in verankerd zodat ze op de
// kop rusten wanneer de overlay op de bovenkant van de avatar wordt geplaatst.
const _AV_SKIN_SVG={
  av_cap:`<path d="M14 63 Q16 29 50 29 Q84 29 86 63 Z" fill="#3b82f6"/><path d="M50 29 Q28 29 18 55 Q16 59 15 63 Q30 34 60 33 Q56 30 50 29Z" fill="#2b6fe0"/><path d="M12 62 Q50 55 88 62 Q90 71 84 72 Q50 64 16 72 Q10 71 12 62Z" fill="#1e5fd0"/><circle cx="50" cy="30" r="4" fill="#1e5fd0"/><ellipse cx="40" cy="42" rx="11" ry="6" fill="#fff" opacity=".18"/>`,
  av_crown:`<path d="M18 64 L26 39 L39 55 L50 33 L61 55 L74 39 L82 64 Z" fill="#f7ce46" stroke="#d99b12" stroke-width="2.6" stroke-linejoin="round"/><rect x="17" y="61" width="66" height="10" rx="4" fill="#edb21f" stroke="#d99b12" stroke-width="2"/><circle cx="26" cy="39" r="3.4" fill="#fff3c4"/><circle cx="50" cy="33" r="3.8" fill="#fff3c4"/><circle cx="74" cy="39" r="3.4" fill="#fff3c4"/><circle cx="50" cy="66" r="3.4" fill="#ef4444"/><circle cx="33" cy="66" r="2.7" fill="#3b82f6"/><circle cx="67" cy="66" r="2.7" fill="#22c55e"/>`,
  av_party:`<path d="M50 12 L71 68 L29 68 Z" fill="#f472b6" stroke="#db2777" stroke-width="2.2" stroke-linejoin="round"/><path d="M45 30 L55 30 L57 42 L43 42 Z" fill="#facc15"/><path d="M39 50 L61 50 L64 62 L36 62 Z" fill="#facc15" opacity=".95"/><circle cx="50" cy="12" r="5.4" fill="#facc15" stroke="#f59e0b" stroke-width="1.2"/>`,
  av_bow:`<path d="M50 61 Q30 44 23 47 Q16 55 21 67 Q30 75 50 61Z" fill="#fb5a7a"/><path d="M50 61 Q70 44 77 47 Q84 55 79 67 Q70 75 50 61Z" fill="#fb5a7a"/><path d="M50 61 Q32 51 24 50 Q29 57 29 61 Q29 66 24 71 Q40 66 50 61Z" fill="#e5344f" opacity=".4"/><rect x="43" y="53" width="14" height="17" rx="5" fill="#e5344f"/><ellipse cx="50" cy="59" rx="4" ry="2" fill="#fff" opacity=".3"/>`,
  av_flower:`<g><ellipse cx="50" cy="38" rx="10.5" ry="13" fill="#ff7aa8"/><ellipse cx="32" cy="52" rx="13" ry="10.5" fill="#ff7aa8"/><ellipse cx="68" cy="52" rx="13" ry="10.5" fill="#ff7aa8"/><ellipse cx="40" cy="71" rx="10.5" ry="13" fill="#ff6b9d"/><ellipse cx="60" cy="71" rx="10.5" ry="13" fill="#ff6b9d"/></g><circle cx="50" cy="55" r="9" fill="#ffd23f"/><circle cx="50" cy="55" r="9" fill="none" stroke="#f4b400" stroke-width="1.6"/><circle cx="47" cy="52" r="2.4" fill="#fff" opacity=".5"/>`,
  av_beanie:`<path d="M18 62 Q20 30 50 30 Q80 30 82 62 Z" fill="#7c3aed"/><path d="M50 30 Q28 30 20 56 Q19 59 18 62 Q30 34 60 34 Q56 31 50 30Z" fill="#6d28d9"/><path d="M26 46 Q50 40 74 46" stroke="#6d28d9" stroke-width="3" fill="none"/><rect x="16" y="59" width="68" height="12" rx="6" fill="#5b21b6"/><circle cx="50" cy="27" r="6.2" fill="#c4b5fd"/>`,
};
// Klein SVG-icoontje renderen (uit _ICO).
function _ico(name,size){size=size||18;const d=_ICO[name];if(!d)return '';return '<svg class="uico no-ico" viewBox="0 0 32 32" width="'+size+'" height="'+size+'" style="vertical-align:-.18em">'+d+'</svg>';}
function _coinPrice(n){return '<span class="price-tag">'+_ico('coin',15)+n+'</span>';}
// Per-dier ankerpunt van de KOP in de 60x60-tekenruimte van de avatar-SVG.
// {y}=hoogte waar de onderkant van het hoofddeksel rust, {w}=kopbreedte, cx=30.
// Zo zit een accessoire in exact dezelfde coördinaten als de art → pixel-perfect.
const _AV_ANCHOR_DEF={y:18,w:28};
const _AV_ANCHORS={
  adelaar:{y:20,w:27}, beer:{y:19,w:31}, cactus:{y:24,w:18}, draak:{y:16,w:26},
  eenhoorn:{y:15,w:25}, gorilla:{y:20,w:31}, haai:{y:18,w:26}, leeuw:{y:17,w:25},
  octopus:{y:22,w:31}, olifant:{y:18,w:31}, robot:{y:17,w:28}, slang:{y:19,w:21},
  slijm:{y:22,w:29}, tijger:{y:18,w:30}, uil:{y:17,w:31}, vlinder:{y:21,w:23},
  vos:{y:18,w:28}, wolf:{y:18,w:28}
};
// Outfits: een complete outfit over Vonk heen (vonk-kleding.js), eigen plek naast het accessoire.
function _vonkOutfits(){const K=(typeof VONK_KLEDING!=='undefined')?VONK_KLEDING:{};return Object.keys(K).filter(k=>K[k].soort==='outfit').map(k=>({id:k,naam:K[k].naam,prijs:K[k].prijs}));}
function getEquippedOutfit(){try{return localStorage.getItem('slagio_vonk_outfit')||'';}catch(e){return '';}}
// Klein Vonk-portret met kleding, als winkeltegel (viewBox uitsnede: kop of hele lijf).
function _vonkKledingIco(outfit,acc){try{_VONK_KLEDING_PREVIEW={outfit:outfit,acc:acc};const svg=mascotSVG('blij',60);_VONK_KLEDING_PREVIEW=null;
  const vb='-8 -16 136 136';return svg.replace(/viewBox="[^"]*"/,'viewBox="'+vb+'"').replace('class="m-svg','class="cos-ico no-ico m-svg-ico');}catch(e){_VONK_KLEDING_PREVIEW=null;return '';}}
function _cosmeticById(id){return COSMETICS_AV.concat(COSMETICS_VONK,_vonkOutfits()).find(c=>c.id===id)||null;}
function getOwnedCosmetics(){try{const a=JSON.parse(localStorage.getItem('slagio_cosmetics')||'[]');return Array.isArray(a)?a:[];}catch(e){return [];}}
function cosmeticOwned(id){return getOwnedCosmetics().includes(id);}
function getEquippedAv(){try{return localStorage.getItem('slagio_av_skin')||'';}catch(e){return '';}}
function getEquippedVonk(){try{if(typeof vonkKastLijst==='function')return vonkKastLijst()[0]||'';return localStorage.getItem('slagio_vonk_skin')||'';}catch(e){return '';}}
function vonkStukAan(id){try{const K=VONK_KLEDING[id];return !!K&&vonkKast()[K.plek]===id;}catch(e){return false;}}
// Gedragen accessoire voor de speler-avatar: getekend in de 60x60-ruimte van het
// dier, op het kop-anker, zodat het exact op elke avatar past en meeschaalt.
// Accessoire als SVG-<g>-fragment in de 60x60-ruimte van het dier. Wordt door
// getAnimalDisplay IN dezelfde <svg> geïnjecteerd → transformeert als één geheel.
function _avAccGroup(accId,animalId){
  const art=accId&&_AV_SKIN_SVG[accId];if(!art)return '';
  const A=_AV_ANCHORS[animalId]||_AV_ANCHOR_DEF;
  const w=A.w, sc=w/100, tx=(30-50*sc).toFixed(2), ty=(A.y-70*sc).toFixed(2);
  return '<g class="av-acc" transform="translate('+tx+' '+ty+') scale('+sc.toFixed(3)+')">'+art+'</g>';
}
function avatarSkinHTML(animalId,stageIdx){return _avAccGroup(getEquippedAv(),animalId);}
// Speler-avatar (huidige dier + fase). Voor previews in de winkel.
function _myAnimal(){try{const p=JSON.parse(localStorage.getItem(PROF_KEY)||'{}');const xp=(typeof getTotalXP==='function')?getTotalXP():0;return {id:p.animalId||'vos',stage:(typeof getAnimalStageIdx==='function')?getAnimalStageIdx(xp):3};}catch(e){return {id:'vos',stage:3};}}
function avatarPreviewHTML(accId,size){const a=_myAnimal();size=size||120;const ov=accId?_avAccGroup(accId,a.id):'';return (typeof getAnimalDisplay==='function')?getAnimalDisplay(a.id,a.stage,size,ov):'';}
function vonkPreviewHTML(accId,size){size=size||150;try{if(typeof _VONK_SKIN_PREVIEW!=='undefined')_VONK_SKIN_PREVIEW=accId||'';const svg=(typeof mascotSVG==='function')?mascotSVG('blij',size):'';if(typeof _VONK_SKIN_PREVIEW!=='undefined')_VONK_SKIN_PREVIEW='';return svg;}catch(e){try{_VONK_SKIN_PREVIEW='';}catch(_){}return '';}}
function equipCosmetic(id){
  const isVonk=id.indexOf('vk_')===0,isOutfit=id.indexOf('vo_')===0;
  const key=isOutfit?'slagio_vonk_outfit':isVonk?'slagio_vonk_skin':'slagio_av_skin';
  const cur=isOutfit?getEquippedOutfit():isVonk?getEquippedVonk():getEquippedAv();
  if(isVonk){const kast=vonkKast(),plek=(VONK_KLEDING[id]||{}).plek||'hoofd',aan=kast[plek]===id;if(aan)delete kast[plek];else kast[plek]=id;
    try{localStorage.setItem('slagio_vonk_kast',JSON.stringify(kast));localStorage.setItem('slagio_vonk_skin',getEquippedVonk());}catch(e){}}
  else try{localStorage.setItem(key,cur===id?'':id);}catch(e){}       // nogmaals tikken = afzetten
  _winkelGewijzigd();
  try{renderShop();}catch(e){}
  try{renderXPHome();}catch(e){}
  try{renderLeagueHome();}catch(e){}
  try{if(typeof renderProfileAvatar==='function')renderProfileAvatar();}catch(e){}
  if(isVonk||isOutfit){try{_vonkKledingVernieuw();}catch(e){}try{trackEvent('vonk_kleding',{id:id,aan:isVonk?vonkStukAan(id):cur!==id});}catch(e){}}
}
// Vonk die nu in beeld staat opnieuw tekenen met de nieuwe kleding.
function _vonkKledingVernieuw(){document.querySelectorAll('svg.m-svg:not(.m-pop)').forEach(function(svg){
  if(svg.closest('#shop-preview,.shop-tile'))return;const m=(String(svg.getAttribute('class')).match(/m-mood-([a-z]+)/)||[])[1]||'blij';
  const w=svg.getAttribute('width')||96,t=document.createElement('div');t.innerHTML=mascotSVG(svg.dataset.basis||m,+w);const n=t.firstElementChild;if(!n)return;
  n.setAttribute('height',svg.getAttribute('height')||w);if(svg.getAttribute('style'))n.setAttribute('style',svg.getAttribute('style'));svg.replaceWith(n);
  try{if(typeof vonkPhysics==='function'&&svg._body)vonkPhysics(n.parentNode);}catch(e){}});}
function buyCosmetic(id){
  const c=_cosmeticById(id);if(!c)return;
  if(cosmeticOwned(id)){equipCosmetic(id);return;}
  if(!spendCoins(c.prijs)){showToast('Niet genoeg munten voor deze skin.','#ef4444');return;}
  const a=getOwnedCosmetics();a.push(id);try{localStorage.setItem('slagio_cosmetics',JSON.stringify(a));}catch(e){}
  try{playSound&&playSound('coin');}catch(e){}
  equipCosmetic(id);showToast(id.indexOf('vo_')===0?'Outfit ontgrendeld. Vonk heeft hem meteen aan!':id.indexOf('vk_')===0?'Ontgrendeld. Vonk heeft het meteen aan!':'Skin ontgrendeld en uitgerust!','#22c55e');
  try{trackEvent('shop_buy',{item:'cosmetic',id});}catch(e){}
}

// ── Winkel synchroniseren met je account (via de sync-bundel in cloud.js) ──
// Gekocht = altijd samenvoegen (nooit iets kwijt). Wat je draagt: de laatste keuze wint (tijdstempel).
function _winkelTs(){try{return +localStorage.getItem('slagio_winkel_ts')||0;}catch(e){return 0;}}
function _winkelGewijzigd(){try{localStorage.setItem('slagio_winkel_ts',String(Date.now()));}catch(e){}try{if(typeof pushSyncBundle==='function')pushSyncBundle();}catch(e){}}
function winkelBundel(){const g=k=>{try{return localStorage.getItem(k)||'';}catch(e){return '';}};
  return {cos:getOwnedCosmetics(),thema:getOwnedThemes(),vk:g('slagio_vonk_skin'),kast:g('slagio_vonk_kast'),vo:g('slagio_vonk_outfit'),av:g('slagio_av_skin'),th:g('slagio_theme_sel'),ts:_winkelTs()};}
function winkelSamenvoegen(b){
  if(!b||typeof b!=='object')return;
  const uni=(a,c)=>Array.from(new Set([].concat(a||[],c||[])));
  try{localStorage.setItem('slagio_cosmetics',JSON.stringify(uni(getOwnedCosmetics(),b.cos)));}catch(e){}
  try{localStorage.setItem('slagio_themes',JSON.stringify(uni(getOwnedThemes(),b.thema)));}catch(e){}
  const lokaal=_winkelTs(),wint=(b.ts||0)>lokaal;
  const zet=(k,v)=>{try{if(wint||(!localStorage.getItem(k)&&v))localStorage.setItem(k,v||'');}catch(e){}};
  const oud=JSON.stringify(vonkKast())+'|'+getEquippedOutfit();
  zet('slagio_vonk_skin',b.vk);if(b.kast)zet('slagio_vonk_kast',b.kast);zet('slagio_vonk_outfit',b.vo);zet('slagio_av_skin',b.av);if(b.th)zet('slagio_theme_sel',b.th);
  if(wint)try{localStorage.setItem('slagio_winkel_ts',String(b.ts));}catch(e){}
  try{applyTheme();}catch(e){}
  if(oud!==JSON.stringify(vonkKast())+'|'+getEquippedOutfit()){try{_vonkKledingVernieuw();}catch(e){}}
  try{renderXPHome();}catch(e){}try{if(typeof renderProfileAvatar==='function')renderProfileAvatar();}catch(e){}
}
function openShop(){show('sc-shop');renderShop();}
function renderEconHome(){
  try{renderStatBar();}catch(e){}
  const box=document.getElementById('econ-home');
  if(!box)return;
  const coins=getCoins(), fr=getFreezes(), boosts=getXpBoosts(), dayOn=xpBoostDayActive();
  box.innerHTML=`<div class="econ-bar">
    <button class="econ-chip" onclick="openShop()" title="Open het winkeltje">
      ${_ico('coin',18)}<b>${coins}</b><span class="econ-lbl">munten</span></button>
    <button class="econ-chip" onclick="openShop()" title="Streak-freezes beschermen je streak">
      ${_ico('freeze',18)}<b>${fr}</b><span class="econ-lbl">freeze${fr===1?'':'s'}</span></button>
    ${(dayOn||boosts>0)?`<span class="econ-chip econ-chip-static" title="Dubbele XP actief">${_ico('bolt',18)}<b>${dayOn?'24u':('×'+boosts)}</b><span class="econ-lbl">×2 XP</span></span>`:''}
    <button class="econ-shop-btn" onclick="openShop()">Winkel →</button>
  </div>`;
}
// Metadata per winkel-item (power-ups, thema's, skins) → één bron voor tegels + preview.
function _shopMeta(id){
  const coins=getCoins();
  if(id==='freeze')return{cat:'power',naam:'Streak-freeze',prijs:PRICE_FREEZE,ico:_ico('freeze',38),bigIco:'freeze',desc:'Beschermt je streak als je een dag mist. Wordt automatisch ingezet.',full:getFreezes()>=FREEZE_MAX,have:getFreezes()+'/'+FREEZE_MAX,buy:'buyFreeze()',canBuy:getFreezes()<FREEZE_MAX&&coins>=PRICE_FREEZE};
  if(id==='xpboost')return{cat:'power',naam:'Dubbele XP',prijs:PRICE_XPBOOST,ico:_ico('bolt',38),bigIco:'bolt',desc:'Verdubbelt je XP bij je volgende snelle quiz.',have:getXpBoosts()>0?getXpBoosts()+' klaar':'',buy:'buyXpBoost()',canBuy:coins>=PRICE_XPBOOST};
  if(id==='boost24')return{cat:'power',naam:'24u dubbele XP',prijs:PRICE_BOOST_DAY,ico:_ico('rocket',38),bigIco:'rocket',desc:'Alle XP telt 24 uur lang dubbel. Ideaal op een oefendag.',active:xpBoostDayActive(),have:xpBoostDayActive()?'Actief':'',buy:'buyXpBoostDay()',canBuy:!xpBoostDayActive()&&coins>=PRICE_BOOST_DAY};
  if(id==='mystery')return{cat:'power',naam:'Mystery box',prijs:PRICE_MYSTERY,ico:_ico('gift',38),bigIco:'gift',desc:'Een verrassing: munten, een boost of zelfs een streak-freeze.',buy:'buyMysteryBox()',canBuy:coins>=PRICE_MYSTERY};
  const t=THEMES.find(x=>x.id===id);
  if(t){const desc=id==='niveau'?'Kleurt de app automatisch in de kleur van je niveau (havo blauw, vwo paars, vmbo teal).':'Kleurt de hele app in de kleur '+t.naam.toLowerCase()+'.';
    return{cat:'theme',naam:t.naam,prijs:t.prijs,hex:t.hex,ico:'<span class="sw-ico" style="background:'+t.hex+'"></span>',desc,owned:themeOwned(id),active:getSelectedTheme()===id,buy:"buyTheme('"+id+"')",canBuy:themeOwned(id)||coins>=t.prijs};}
  if(id.indexOf('vo_')===0){const o=_cosmeticById(id);if(!o)return null;
    return{cat:'vo',naam:o.naam,prijs:o.prijs,ico:_vonkKledingIco(id,''),desc:'Een complete outfit voor Vonk. Zit over hem heen en beweegt mee met alles wat hij doet.',owned:cosmeticOwned(id),active:getEquippedOutfit()===id,buy:"buyCosmetic('"+id+"')",canBuy:cosmeticOwned(id)||coins>=o.prijs};}
  const c=_cosmeticById(id);
  if(c){const isVk=id.indexOf('vk_')===0;
    const ico=isVk?(_vonkKledingIco('',id)||('<svg class="cos-ico no-ico" viewBox="2 8 56 44">'+_VK_ICON[id]+'</svg>')):('<svg class="cos-ico no-ico" viewBox="8 10 84 66">'+_AV_SKIN_SVG[id]+'</svg>');
    return{cat:isVk?'vk':'av',naam:c.naam,prijs:c.prijs,ico:ico,desc:isVk?'Los kledingstuk voor Vonk ('+((VK_PLEKKEN.find(x=>x[0]===c.plek)||[0,''])[1]).toLowerCase()+'). Combineer het met stukken op andere plekken; het beweegt mee met alles wat hij doet.':'Zet dit accessoire op je eigen avatar.',owned:cosmeticOwned(id),active:isVk?vonkStukAan(id):getEquippedAv()===id,buy:"buyCosmetic('"+id+"')",canBuy:cosmeticOwned(id)||coins>=c.prijs};}
  return null;
}
function _shopTile(id){
  const m=_shopMeta(id);if(!m)return '';
  let chip;
  if(m.active)chip='<span class="st-chip st-on">Op</span>';
  else if(m.full)chip='<span class="st-chip st-own">Vol</span>';
  else if(m.owned)chip='<span class="st-chip st-own">In bezit</span>';
  else chip=_coinPrice(m.prijs);
  return `<button class="shop-tile${m.active?' shop-tile-on':''}${m.cat==='vo'?' shop-tile-outfit':''}" onclick="openItemPreview('${id}')">
    <span class="st-ic">${m.ico}</span>
    <span class="st-name">${m.naam}</span>
    <span class="st-foot">${chip}</span></button>`;
}
function renderShop(){
  const box=document.getElementById('shop-body');
  if(!box)return;
  const tiles=ids=>ids.map(_shopTile).join('');
  box.innerHTML=`
    <div class="shop-balance">${_ico('coin',22)} <b>${getCoins()}</b> munten</div>
    <p class="shop-hint">Verdien munten door quizzen te maken. Hoe beter je scoort, hoe meer je krijgt. Tik op een item voor een preview.</p>
    <div class="shop-cat">Power-ups</div>
    <div class="shop-grid">${tiles(['freeze','xpboost','boost24','mystery'])}</div>
    <div class="shop-cat">Thema's <span class="shop-cat-sub">kleur de hele app</span></div>
    <div class="shop-grid">${tiles(THEMES.map(t=>t.id))}</div>
    <div class="shop-cat">Avatar-skins <span class="shop-cat-sub">accessoire voor je dier</span></div>
    <div class="shop-grid">${tiles(COSMETICS_AV.map(c=>c.id))}</div>
    <div class="shop-cat">Kleding voor Vonk <span class="shop-cat-sub">één stuk per plek, combineer zoals je wilt</span></div>
    ${VK_PLEKKEN.map(([pl,nm])=>{const ids=COSMETICS_VONK.filter(c=>c.plek===pl).map(c=>c.id);return ids.length?'<div class="shop-plek">'+nm+'</div><div class="shop-grid">'+tiles(ids)+'</div>':'';}).join('')}
    <div class="shop-cat shop-cat-outfit">Vonk-outfits <span class="shop-cat-sub">een complete outfit die meebeweegt</span></div>
    <div class="shop-grid shop-grid-outfit">${tiles(_vonkOutfits().map(c=>c.id))}</div>
    <p class="shop-foot">Meer volgt. Nieuwe skins en items voegen we geregeld toe.</p>`;
}
// Tik op item → preview (op je eigen avatar / Vonk) met koop- of draagknop.
function openItemPreview(id){
  const m=_shopMeta(id);if(!m)return;
  let preview;
  if(m.cat==='av')preview=avatarPreviewHTML(id,134);
  else if(m.cat==='vk'||m.cat==='vo')preview='<div class="pv-vonk" id="pv-vonk">'+_vonkKledingPreview(id,152)+'</div>';
  else if(m.cat==='theme')preview='<span class="pv-swatch" style="background:'+m.hex+'"></span>';
  else preview='<span class="pv-ico">'+_ico(m.bigIco,76)+'</span>';
  let btn;
  if(m.active&&m.cat==='theme')btn='<button class="pv-buy pv-owned" disabled>In gebruik</button>';
  else if(m.active)btn='<button class="pv-buy pv-owned" onclick="pvAction(\''+id+'\')">Afzetten</button>';
  else if(m.full)btn='<button class="pv-buy" disabled>Maximum bereikt</button>';
  else if(m.owned)btn='<button class="pv-buy" onclick="pvAction(\''+id+'\')">'+(m.cat==='theme'?'Gebruiken':'Dragen')+'</button>';
  else btn='<button class="pv-buy'+(m.canBuy?'':' disabled')+'" '+(m.canBuy?'':'disabled')+' onclick="pvAction(\''+id+'\')">Kopen · '+_coinPrice(m.prijs)+'</button>';
  let el=document.getElementById('shop-preview');
  if(!el){el=document.createElement('div');el.id='shop-preview';document.body.appendChild(el);}
  el.innerHTML=`<div class="pv-back" onclick="closePreview()"></div>
    <div class="pv-card" role="dialog">
      <button class="pv-x" onclick="closePreview()" aria-label="Sluiten">✕</button>
      <div class="pv-stage pv-stage-${m.cat}">${preview}</div>
      <div class="pv-name">${m.naam}</div>
      <div class="pv-desc">${m.desc}</div>
      <div class="pv-foot">${btn}</div>
    </div>`;
  requestAnimationFrame(()=>el.classList.add('on'));
  if(m.cat==='vk'||m.cat==='vo')setTimeout(()=>_vonkKledingShow(id),380);
}
// Preview: Vonk in de outfit (of met het accessoire) en laat hem een paar scènes spelen.
function _vonkKastMet(id){const kast=vonkKast(),K=VONK_KLEDING[id];if(K)kast[K.plek]=id;return vonkKastLijst(kast);}
function _vonkKledingLagenVoor(id){return id.indexOf('vo_')===0?vonkKledingLagen(id,vonkKastLijst()):vonkKledingLagen('',_vonkKastMet(id));}
function _vonkKledingPreview(id,size){try{const L=id.indexOf('vo_')===0?{outfit:id,acc:vonkKastLijst()}:{outfit:'',acc:_vonkKastMet(id)};_VONK_KLEDING_PREVIEW=L;const s=mascotSVG('blij',size);_VONK_KLEDING_PREVIEW=null;return s;}catch(e){_VONK_KLEDING_PREVIEW=null;return vonkPreviewHTML(id,size);}}
const _PV_SCENES=['hallo','hoera','trots','denken','vuur'];
function _vonkKledingShow(id,i){
  const box=document.getElementById('pv-vonk'),el=document.getElementById('shop-preview');
  if(!box||!el||!el.classList.contains('on')||typeof vonkAct!=='function')return;
  i=i||0;const naam=_PV_SCENES[i%_PV_SCENES.length];
  vonkAct(box,naam,{kleding:_vonkKledingLagenVoor(id),klaar:()=>setTimeout(()=>_vonkKledingShow(id,i+1),500)});
}
function closePreview(){const el=document.getElementById('shop-preview');if(el)el.classList.remove('on');}
function pvAction(id){
  const m=_shopMeta(id);if(!m)return;
  try{(new Function(m.buy))();}catch(e){}
  if(id==='mystery'){closePreview();return;}   // beloning verschijnt als melding
  openItemPreview(id);                          // ververs met nieuwe staat
}
function startStreakQuiz(){
  const mijn=JSON.parse(localStorage.getItem('examenapp_'+lvlCol('mijnvakken'))||'[]');
  if(mijn.length>0){
    // Zoek het domein met de laagste score (of nooit geprobeerd) - dat heeft de meeste impact
    const prog=JSON.parse(localStorage.getItem('examenapp_progress_'+APP_LEVEL)||'{}');
    const vakArr=APP_LEVEL==='vwo'?(typeof VAKKEN_VWO!=='undefined'?VAKKEN_VWO:[]):(typeof VAKKEN!=='undefined'?VAKKEN:[]);
    let bestVak=null,bestDom=null,lowestScore=Infinity;
    mijn.forEach(vakId=>{
      const vak=vakArr.find(v=>v.id===vakId);
      if(!vak)return;
      vak.domeinen?.filter(d=>domCount(d,'sv')>0).forEach(dom=>{
        const p=prog[vakId+'_'+dom.id+'_snel'];
        const sc=p?(p.best||0):-1;
        if(sc<lowestScore){lowestScore=sc;bestVak=vakId;bestDom=dom.id;}
      });
    });
    if(bestVak&&bestDom){
      try{sessionStorage.setItem('_slagio_open_domein',bestDom);}catch(e){}
      try{sessionStorage.setItem('_slagio_start_qmode','snel');}catch(e){}
      openVak(bestVak);return;
    }
    openVak(mijn[Math.floor(Math.random()*mijn.length)]);return;
  }
  // Geen vakken: toon quick-pick sheet
  _showQuickStartSheet();
}
function _showQuickStartSheet(){
  if(document.getElementById('qs-sheet'))return;
  const vakArr=APP_LEVEL==='vwo'?(typeof VAKKEN_VWO!=='undefined'?VAKKEN_VWO:[]):(typeof VAKKEN!=='undefined'?VAKKEN:[]);
  const topVakken=[...vakArr].sort((a,b)=>{
    const qa=a.domeinen?.reduce((s,d)=>s+domCount(d,'sv'),0)||0;
    const qb=b.domeinen?.reduce((s,d)=>s+domCount(d,'sv'),0)||0;
    return qb-qa;
  }).slice(0,8);
  const el=document.createElement('div');
  el.id='qs-sheet';
  el.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:9999;display:flex;align-items:flex-end;justify-content:center;backdrop-filter:blur(6px);animation:_qsFd .2s ease';
  el.innerHTML=`<style>
    @keyframes _qsFd{from{opacity:0}to{opacity:1}}
    @keyframes _qsSl{from{transform:translateY(50px);opacity:0}to{transform:translateY(0);opacity:1}}
    .qs-wrap{background:var(--s);border-radius:28px 28px 0 0;padding:12px 20px 40px;width:100%;max-width:500px;animation:_qsSl .28s cubic-bezier(.22,1,.36,1)}
    .qs-pill{width:40px;height:4px;background:var(--bo);border-radius:2px;margin:0 auto 18px}
    .qs-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}
    .qs-card{background:rgba(var(--or-rgb),.07);border:1px solid rgba(var(--or-rgb),.2);border-radius:14px;padding:12px 14px;cursor:pointer;transition:all .15s;text-align:left;width:100%}
    .qs-card:active{background:rgba(var(--or-rgb),.15);transform:scale(.97)}
    .qs-card-name{font-size:13px;font-weight:700;color:var(--dk);margin-bottom:2px}
    .qs-card-sub{font-size:11px;color:var(--mu)}
    .qs-skip{width:100%;padding:10px;background:none;border:none;color:var(--mu);font-size:13px;cursor:pointer;font-family:var(--font)}
  </style>
  <div class="qs-wrap">
    <div class="qs-pill"></div>
    <div style="font-family:var(--font-head,sans-serif);font-size:17px;font-weight:800;color:var(--dk);margin-bottom:4px">⚡ Wat wil je oefenen?</div>
    <div style="font-size:12px;color:var(--mu);margin-bottom:16px">Kies een vak - quiz start direct</div>
    <div class="qs-grid" id="qs-grid"></div>
    <button class="qs-skip" id="qs-skip">Liever zelf kiezen</button>
  </div>`;
  document.body.appendChild(el);
  const grid=document.getElementById('qs-grid');
  topVakken.forEach(vak=>{
    const firstDom=vak.domeinen?.find(d=>domCount(d,'sv')>0);
    const qCount=vak.domeinen?.reduce((s,d)=>s+domCount(d,'sv'),0)||0;
    const btn=document.createElement('button');
    btn.className='qs-card';
    btn.innerHTML=`<div class="qs-card-name">${vak.naam}</div><div class="qs-card-sub">${qCount} vragen · direct starten</div>`;
    btn.addEventListener('click',()=>{
      el.remove();
      if(firstDom){
        try{sessionStorage.setItem('_slagio_open_domein',firstDom.id);}catch(e){}
        try{sessionStorage.setItem('_slagio_start_qmode','snel');}catch(e){}
      }
      openVak(vak.id);
    });
    grid.appendChild(btn);
  });
  const close=()=>el.remove();
  document.getElementById('qs-skip').addEventListener('click',close);
  el.addEventListener('click',e=>{if(e.target===el)close();});
}
function quickOefen(){
  // If we know the user's current vak, jump straight to quiz mode
  if(ST.vak){
    const dom=ST.domein||ST.vak.domeinen[0];
    openQmode(dom?dom.id:'');
    return;
  }
  // If user has chosen vakken, open one of them
  const mijn=JSON.parse(localStorage.getItem('examenapp_'+lvlCol('mijnvakken'))||'[]');
  if(mijn.length>0){
    const id=mijn[Math.floor(Math.random()*mijn.length)];
    openVak(id);
    return;
  }
  // Fallback: go home and highlight the vakkengrid
  show('sc-home');
  setTimeout(()=>{
    const grid=document.getElementById('vakgrid');
    if(grid){
      grid.scrollIntoView({behavior:'smooth',block:'start'});
      grid.style.transition='box-shadow 0.35s';
      grid.style.boxShadow='0 0 0 3px var(--or),0 0 24px rgba(var(--or-rgb),.3)';
      setTimeout(()=>{grid.style.boxShadow='';},1600);
    }
  },120);
}
// ═══════ FASE 2: perfecte-week-kalender, streak-reparatie & avond-urgentie ═══════
const _FLAME_MINI='<svg class="pw-flame" viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M12 2c1.6 4 5 5.6 5 9.6a5 5 0 0 1-10 0c0-1.2.4-2 1-2.9.3 1.5 1 2 1.9 2.1-.8-2.4.4-4.7 1.1-5.8Z"/></svg>';
const PRICE_REPAIR=75; // per gemiste dag

// Ma-zo kalender van DEZE week met rijke states (done/frozen/today/future/missed).
// Lange-streak-beloning: Vonk warmt zich bij een kampvuur (cozy). Vanaf 14 dagen.
function _streakCampfireHTML(info){
  const vonk=(typeof mascotSVG==='function')?mascotSVG('goed',92):'';
  const fire=`<svg class="sc-fire" viewBox="0 0 64 74" width="64" height="74" aria-hidden="true">
    <ellipse cx="32" cy="58" rx="27" ry="9" fill="#f59e0b" opacity=".28"/>
    <rect x="11" y="54" width="42" height="7" rx="3.5" fill="#7c4a24" transform="rotate(-14 32 57)"/>
    <rect x="11" y="54" width="42" height="7" rx="3.5" fill="#8a5a2e" transform="rotate(14 32 57)"/>
    <path class="sc-flame sc-flame-o" d="M32 10 C41 24 45 31 45 42 a13 13 0 0 1-26 0 C19 31 23 24 32 10Z" fill="#fb8c3e"/>
    <path class="sc-flame sc-flame-m" d="M32 22 C38 31 40 35 40 43 a8 8 0 0 1-16 0 C24 35 26 31 32 22Z" fill="#facc15"/>
    <path class="sc-flame sc-flame-i" d="M32 33 C35 38 36 40 36 43 a4 4 0 0 1-8 0 C28 40 29 38 32 33Z" fill="#fff3c4"/>
  </svg>`;
  return `<div class="streak-campfire" role="img" aria-label="Vonk warmt zich bij het kampvuur, ${info.current} dagen streak">
    <div class="sc-glow"></div>
    <div class="sc-vonk">${vonk}</div>
    ${fire}
    <div class="sc-cap"><b>Lekker warm hier.</b><span>${info.current} dagen op rij - blijf zo doorgaan! 🔥</span></div>
  </div>`;
}
function _streakWeekHTML(info){
  const s=getStreak();
  const frozen=new Set(s.frozen||[]);
  const done=new Set(info.days||[]);
  const labels=['ma','di','wo','do','vr','za','zo'];
  const today=new Date();today.setHours(0,0,0,0);
  const todayStr=today.toISOString().slice(0,10);
  const monday=new Date(today);monday.setDate(monday.getDate()-((today.getDay()+6)%7));
  let cells='';let doneCount=0;
  for(let i=0;i<7;i++){
    const d=new Date(monday);d.setDate(d.getDate()+i);
    const ds=d.toISOString().slice(0,10);
    const isToday=ds===todayStr, isFuture=d>today;
    const isDone=done.has(ds), isFrozen=!isDone&&frozen.has(ds);
    if(isDone||isFrozen)doneCount++;
    const state=isDone?'done':isFrozen?'frozen':isToday?'today':isFuture?'future':'missed';
    const inner=isDone?_FLAME_MINI:(isFrozen?(typeof _ico==='function'?_ico('freeze',13):'❄'):'');
    cells+=`<div class="pw-cell pw-${state}" style="--i:${i}"><div class="pw-pip">${inner}</div><div class="pw-lbl">${labels[i]}</div></div>`;
  }
  const perfect=doneCount===7;
  const label=perfect?'Perfecte week · 7/7':('Deze week · '+doneCount+'/7');
  return {html:`<div class="pw-wrap${perfect?' pw-perfect':''}"><div class="pw-week">${cells}</div><div class="pw-label-row"><span class="pw-count">${label}</span></div></div>`, perfect, doneCount};
}

// Detecteer een recent verbroken streak die de moeite van herstellen waard is.
// Alleen als de streak nu 0 is, de laatste oefendag 2-3 dagen terug lag, en de
// vorige reeks >=3 was. Auto-freeze dekt al een enkele gemiste dag mét token.
function _streakBreakInfo(){
  let info;try{info=calcStreak();}catch(e){return null;}
  if((info.current||0)>0)return null;
  const s=getStreak();
  const set=new Set([...(s.days||[]),...(s.frozen||[])]);
  if(!set.size)return null;
  const today=new Date();today.setHours(0,0,0,0);
  let mostRecent=null,minDiff=1e9;
  set.forEach(ds=>{const diff=Math.round((today-new Date(ds+'T00:00:00'))/86400000);
    if(diff>=0&&diff<minDiff){minDiff=diff;mostRecent=ds;}});
  if(mostRecent==null||minDiff<2||minDiff>3)return null;
  if(s.repairSig===mostRecent)return null;            // al hersteld/afgewezen
  let runLen=0;const cur=new Date(mostRecent+'T00:00:00');
  while(set.has(cur.toISOString().slice(0,10))){runLen++;cur.setDate(cur.getDate()-1);}
  if(runLen<3)return null;
  return {runLen, missedDays:minDiff-1, mostRecent};
}
function _streakRepairHTML(b){
  const freeze=(typeof getFreezes==='function')&&getFreezes()>0;
  const cost=PRICE_REPAIR*b.missedDays;
  const sub=freeze?'Herstel ’m gratis met een streak-freeze en ga verder waar je was.'
    :`Herstel ’m voor ${cost} munten - één keer per breuk.`;
  const btn=freeze?'Gratis herstellen'
    :`Herstel voor ${cost} ${typeof _ico==='function'?_ico('coin',15):'🪙'}`;
  const _sadVonk=(typeof mascotSVG==='function')?mascotSVG('laag',56):_FLAME_MINI.replace('width="15" height="15"','width="26" height="26"');
  return `<div class="streak-repair" role="group" aria-label="Streak herstellen">
    <div class="streak-repair-ic streak-repair-vonk">${_sadVonk}<span class="streak-repair-flame">${_FLAME_MINI}<span class="streak-repair-crack"></span></span></div>
    <div class="streak-repair-body">
      <div class="streak-repair-t">Je streak van ${b.runLen} dagen is verbroken</div>
      <div class="streak-repair-s">${sub}</div>
      <div class="streak-repair-btns">
        <button class="streak-repair-yes" onclick="repairStreak()">${btn}</button>
        <button class="streak-repair-no" onclick="dismissRepair()">Nee, nieuwe start</button>
      </div>
    </div>
  </div>`;
}
function repairStreak(){
  const b=_streakBreakInfo();if(!b)return;
  const s=getStreak();
  const freeze=(typeof getFreezes==='function')&&getFreezes()>0;
  if(freeze){setFreezes(getFreezes()-1);}
  else{
    const cost=PRICE_REPAIR*b.missedDays;
    if(!spendCoins(cost)){showToast('Niet genoeg munten om te herstellen.','#ef4444');try{show('sc-shop');renderShop();}catch(e){}return;}
  }
  s.frozen=s.frozen||[];
  const today=new Date();today.setHours(0,0,0,0);
  for(let k=1;k<=b.missedDays;k++){const d=new Date(today);d.setDate(d.getDate()-k);s.frozen.push(d.toISOString().slice(0,10));}
  s.repairSig=b.mostRecent;
  cloudSet('streak',s);
  try{playSound('levelup');}catch(e){}
  try{if(typeof launchConfetti==='function')launchConfetti('gold');}catch(e){}
  try{if(typeof vonkReact==='function')vonkReact('feest','Streak hersteld!');}catch(e){}
  let restored=0;try{restored=calcStreak().current;}catch(e){}
  showToast('🔥 Streak hersteld - '+restored+' dagen!','#22c55e',3000);
  renderStreak();try{renderEconHome();}catch(e){}
}
function dismissRepair(){
  const b=_streakBreakInfo();if(b){const s=getStreak();s.repairSig=b.mostRecent;cloudSet('streak',s);}
  renderStreak();
}
// Tijd tot middernacht als "Xu Ym".
function _midnightLeftStr(){
  const now=new Date();const mid=new Date(now);mid.setHours(24,0,0,0);
  const ms=mid-now;const h=Math.floor(ms/3600000);const m=Math.floor((ms%3600000)/60000);
  return h>0?`${h}u ${m}m`:`${m}m`;
}

function renderStreak(){
  const box=document.getElementById('streak-home');
  const info=calcStreak();
  if(info.total===0){
    // Toon motiverende streak-start kaart voor nieuwe gebruikers
    const _td=new Date().getDay();
    box.innerHTML=`<div class="streak-card streak-card-empty">
      <div class="streak-top">
        <div class="streak-headline"><svg class="streak-flame-ic" viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg> Bouw je streak op!</div>
        <div class="streak-tagline">Oefen elke dag en verdien badges - begin vandaag.</div>
      </div>
      <div class="streak-week-empty">
        ${['zo','ma','di','wo','do','vr','za'].map((d,i)=>`<div class="swe-cell${i===_td?' swe-today':''}"><div class="swe-pip"></div><div class="swe-lbl">${d}</div></div>`).join('')}
      </div>
    </div>`;
    return;
  }
  // Perfecte-week-kalender (ma-zo van deze week)
  const _wk=_streakWeekHTML(info);
  // Streak milestone achievements (eenmalig)
  if(info.total>=1&&earnAch('streak1'))setTimeout(()=>showAch('🌱','Eerste dag geoefend!'),400);
  if(info.current>=3&&earnAch('streak3'))setTimeout(()=>showAch('🔥','3 dagen op rij - op dreef!'),400);
  if(info.current>=7&&earnAch('streak7'))setTimeout(()=>showAch('⚡','7 dagen op rij - geweldig!'),400);
  if(info.current>=14&&earnAch('streak14'))setTimeout(()=>showAch('💎','14 dagen streak - twee weken!'),400);
  if(info.current>=30&&earnAch('streak30'))setTimeout(()=>showAch('🔮','30 dagen streak - ongelooflijk!',175),600);
  if(info.current>=100&&earnAch('streak100'))setTimeout(()=>showAch('👑','100 dagen - Slagio Legende!',220),800);
  if(info.current>=200&&earnAch('streak200'))setTimeout(()=>showAch('🌌','200 dagen - Onsterfelijk!',265),1000);
  if(info.current>=300&&earnAch('streak300'))setTimeout(()=>showAch('⚜️','300 dagen - Grootmeester!',310),1200);
  if(info.current>=365&&earnAch('streak365'))setTimeout(()=>showAch('🪐','365 dagen - Een heel jaar op rij!',355),1400);
  // Badges (streak + quizzen categorieën)
  const ach=getAchieved();
  const badgeDefs=ALL_BADGES.filter(b=>b.cat==='Streak'||b.cat==='Quizzen');
  let badgeHtml='';
  badgeDefs.forEach(b=>{
    const isEarned=!!ach[b.id];
    badgeHtml+=`<div class="badge-tooltip badge no-ico ${isEarned?'earned':'unearned'}" data-tip="${b.tip}">${b.emoji}</div>`;
  });
  // Headline
  const todayStr=new Date().toISOString().slice(0,10);
  const practicedToday=info.days.includes(todayStr);
  const fireEmoji=info.current>=365?'🪐':info.current>=300?'⚜️':info.current>=200?'🌌':info.current>=100?'👑':info.current>=30?'🔮':info.current>=14?'💎':info.current>=7?'⚡':info.current>=3?'🔥':'📚';
  const headline=info.current>0
    ?`${info.current} dag${info.current>1?'en':''} op rij!`
    :'Start vandaag je streak!';
  const tagline=info.current>=365?'🪐 Een heel jaar! Jij bent een absolute legende.'
    :info.current>=300?'⚜️ 300 dagen - Grootmeester van Slagio!'
    :info.current>=200?'🌌 200 dagen - Onsterfelijk!'
    :info.current>=100?'👑 Legendarisch - jij bent een Slagio Legende!'
    :info.current>=30?'🔮 Ongelooflijk! 30 dagen op rij!'
    :info.current>=7?'Je bent op dreef, ga zo door! 💪'
    :info.current>=3?'Geweldig, blijf volhouden!'
    :info.current>0?'Kom morgen terug om je streak te verlengen.'
    :'Maak een quiz en bouw je streak op.';
  // Longest streak stat
  const s=getStreak();
  const longest=s.longestStreak||info.current;
  // Avond-urgentie: streak leeft, vandaag nog niet geoefend, na 18:00.
  const _hr=new Date().getHours();
  const eveningRisk=info.current>=1&&!practicedToday&&_hr>=18;
  // Reparatie-aanbod bij een recent verbroken streak.
  let repairHtml='';try{const _b=_streakBreakInfo();if(_b)repairHtml=_streakRepairHTML(_b);}catch(e){}
  box.innerHTML=repairHtml+`<div class="streak-card">
    <div class="streak-top">
      <div class="streak-flame-wrap">
        <div class="streak-flame-big">${fireEmoji}</div>
        <div class="streak-count-num">${info.current}</div>
        <div class="streak-count-lbl">dagen</div>
      </div>
      <div class="streak-meta">
        <div class="streak-headline">${headline}</div>
        <div class="streak-tagline">${tagline}</div>
        <div class="streak-stats">
          <div class="streak-stat">
            <div class="streak-stat-num">${info.total}</div>
            <div class="streak-stat-lbl">quizzen</div>
          </div>
          <div class="streak-stat">
            <div class="streak-stat-num">${longest}</div>
            <div class="streak-stat-lbl">record</div>
          </div>
        </div>
      </div>
    </div>
    ${(info.current||0)>=14?_streakCampfireHTML(info):''}
    ${_wk.html}
    <div class="streak-divider"></div>
    <div class="streak-badges-row">${badgeHtml}</div>
    ${eveningRisk?`<div class="streak-urgent">
        <div class="streak-urgent-flame">${_FLAME_MINI.replace('width="15" height="15"','width="22" height="22"')}</div>
        <div class="streak-urgent-txt">
          <div class="streak-urgent-t">Je streak van ${info.current} dag${info.current>1?'en':''} loopt af</div>
          <div class="streak-urgent-s">Nog <span id="streak-urgent-time">${_midnightLeftStr()}</span> tot middernacht</div>
        </div>
        <button class="streak-urgent-btn" onclick="startStreakQuiz()">Red ’m</button>
      </div>`
    :(!practicedToday?`<button class="streak-cta" onclick="startStreakQuiz()">🎯 Oefen vandaag - verleng je streak!</button>`:'')}
  </div>`;
  // Avond-urgentie: werk de resterende tijd elke minuut bij (één timer).
  if(eveningRisk&&!window._suTick){
    window._suTick=setInterval(()=>{const el=document.getElementById('streak-urgent-time');
      if(el)el.textContent=_midnightLeftStr();},60000);
  }
  // Update longest streak
  if(info.current>longest){s.longestStreak=info.current;cloudSet('streak',s);}
  // Feature 1: streak milestone banner (rendered separately above streak card)
  try{renderStreakMilestoneBanner(info.current);}catch(e){}
}

// ═══════ FEATURE 1: STREAK MILESTONE BANNER ═══════
function getNextStreakMilestone(currentStreak){
  const milestones=[7,14,30,100,200,300,365];
  for(const m of milestones){if(currentStreak<m)return m;}
  return null;
}
function renderStreakMilestoneBanner(currentStreak){
  const el=document.getElementById('streak-milestone-banner-home');
  if(!el)return;
  const nextMilestone=getNextStreakMilestone(currentStreak);
  if(!nextMilestone){el.innerHTML='';return;}
  const daysLeft=nextMilestone-currentStreak;
  if(daysLeft>7||daysLeft<=0){el.innerHTML='';return;}
  const badgeMap={7:{emoji:'⚡',naam:'Een week'},14:{emoji:'💎',naam:'Twee weken'},30:{emoji:'🔮',naam:'Een maand'},100:{emoji:'👑',naam:'Legende'},200:{emoji:'🌌',naam:'Onsterfelijk'},300:{emoji:'⚜️',naam:'Grootmeester'},365:{emoji:'🪐',naam:'Heel het jaar'}};
  const badge=badgeMap[nextMilestone]||{emoji:'🏅',naam:nextMilestone+' dagen'};
  const fillPct=Math.round(Math.min(99,currentStreak/nextMilestone*100));
  el.innerHTML=`<div class="streak-milestone-banner">
    <div class="smb-row">
      <div class="smb-icon">🔥</div>
      <div class="smb-text">Nog <strong>${daysLeft} dag${daysLeft>1?'en':''}</strong> tot je ${badge.emoji} <strong>${badge.naam}</strong> badge! Oefen vandaag voor dag ${currentStreak+1}.</div>
    </div>
    <div class="smb-bar-wrap"><div class="smb-bar-fill" style="width:${fillPct}%"></div></div>
    <div class="smb-bar-lbl">${currentStreak} / ${nextMilestone} dagen</div>
  </div>`;
}

// ═══════ FEATURE 2: PERSONAL BEST (PB) TRACKING ═══════
const PB_KEY='slagio_pb_v1';
function getPBs(){try{return JSON.parse(localStorage.getItem(PB_KEY)||'{}');}catch(e){return{};}}
function savePB(vakId,domeinId,score){
  const pbs=getPBs();
  const key=vakId+'_'+domeinId;
  const prev=pbs[key];
  if(!prev||score>prev.score){
    pbs[key]={score,date:new Date().toISOString().slice(0,10)};
    localStorage.setItem(PB_KEY,JSON.stringify(pbs));
    return {isNew:true,prev:prev||null};
  }
  return {isNew:false,prev:prev||null};
}
function getPB(vakId,domeinId){
  const pbs=getPBs();
  return pbs[vakId+'_'+domeinId]||null;
}

// ═══════ FEATURE 3: SMART NEXT ACTION ═══════
function getSmartNextAction(vakId,domeinId,score){
  if(score<0.5){
    return {type:'retry',label:'Nog een keer proberen',sub:'Je score is onder 50% - herhaling helpt!',icon:'🔄'};
  }
  const vak=getVK().find(v=>v.id===vakId);
  if(!vak)return null;
  let worstDom=null,worstPct=1;
  vak.domeinen.forEach(d=>{
    if(d.id===domeinId)return;
    const r=getDomeinBestPct(vakId,d.id);
    if(r.hasData&&r.pct<worstPct){worstPct=r.pct;worstDom=d;}
    if(!r.hasData&&!worstDom)worstDom=d;
  });
  if(worstDom){
    const wr=getDomeinBestPct(vakId,worstDom.id);
    if(!wr.hasData||worstPct<0.65){
      return {type:'domain',domeinId:worstDom.id,label:worstDom.naam,sub:wr.hasData?`Score: ${Math.round(worstPct*100)}% - kan beter!`:'Nog niet geoefend',icon:'⚡'};
    }
  }
  return {type:'simtoets',label:'Simulatietoets',sub:'Alle domeinen ≥65% - test jezelf met een volledig examen!',icon:'🎯'};
}

// ═══════ FEATURE 4: COMEBACK CARD (verwijderd) ═══════
// De "Welkom terug!" comeback-popup is bewust weggehaald. Deze stub zorgt dat
// de bestaande aanroepen (init.js, quiz.js, state.js) veilig blijven werken en
// dat de container leeg blijft.
// Terugkeer-kaart: gedelegeerd naar de slimme notificatie-motor (notif-engine.js).
function renderComebackCard(){
  try{if(typeof renderNotifReturnCard==='function')return renderNotifReturnCard();}catch(e){}
  const el=document.getElementById('comeback-card-home');
  if(el)el.innerHTML='';
}

const FEAT_DISC_KEY='slagio_feat_disc_v1';
const FEAT_HINTS=[
  {icon:'📅',title:'Persoonlijk studieplan',sub:'Slagio maakt automatisch een dagplanning tot je examendatum. Weet precies wat je wanneer moet oefenen.',act:'📅 Open studieplan',fn:()=>{show('sc-schedule');renderStudieplan();}},
  {icon:'🏁',title:'Bot Race',sub:'Race tegen AI-tegenstanders over 15 vragen. Kies je vak en een moeilijkheidsgraad - en ga!',act:'🏁 Probeer Bot Race',fn:()=>show('sc-race')},
  {icon:'📊',title:'Voortgangsrapport',sub:'Bekijk jouw score per vak en domein, aankomende examens en je zwakke punten in één overzicht.',act:'📊 Bekijk rapport',fn:()=>openRapport()},
];
function renderFeatDisc(){
  const el=document.getElementById('feat-disc-home');
  if(!el)return;
  const dismissed=localStorage.getItem(FEAT_DISC_KEY);
  if(dismissed)return;
  const sd=getStreak();
  if(!sd||!(sd.totalQuizzes>=1||sd.days?.length>=1))return;
  const seen=JSON.parse(sessionStorage.getItem('slagio_feat_disc_seen')||'[]');
  const hint=FEAT_HINTS.find(h=>!seen.includes(h.title))||null;
  if(!hint){el.innerHTML='';return;}
  seen.push(hint.title);
  sessionStorage.setItem('slagio_feat_disc_seen',JSON.stringify(seen));
  const card=document.createElement('div');
  card.className='feat-disc-card';
  const closeBtn=document.createElement('button');
  closeBtn.className='feat-disc-close';closeBtn.textContent='✕';
  closeBtn.addEventListener('click',()=>{localStorage.setItem(FEAT_DISC_KEY,'1');el.innerHTML='';});
  const actBtn=document.createElement('button');
  actBtn.className='feat-disc-btn';actBtn.textContent=hint.act;
  actBtn.addEventListener('click',()=>{localStorage.setItem(FEAT_DISC_KEY,'1');el.innerHTML='';try{hint.fn();}catch(e){}});
  card.innerHTML=`<div class="feat-disc-icon">${hint.icon}</div><div class="feat-disc-body"><div class="feat-disc-title">Wist je dit? ${hint.title}</div><div class="feat-disc-sub">${hint.sub}</div></div>`;
  card.appendChild(actBtn);
  card.appendChild(closeBtn);
  el.innerHTML='';
  el.appendChild(card);
}

// ═══════ REVIEW ═══════
function openReview(){
  document.getElementById('review-sub').textContent=`${ST.vak.naam} · Domein ${ST.domein.id}: ${ST.domein.naam} · ${ST.mode==='snel'?'Snelle Quiz':'Oud-examen'}`;
  // Bouw de volledige HTML in één keer (geen innerHTML+= per stap)
  let html='';
  ST.vragen.forEach((q,i)=>{
    const a=ST.antwrd[i];
    if(!a)return;
    let statusClass,statusText;
    if(a.pts===1){statusClass='rc-ok';statusText='✓ Goed';}
    else if(a.pts===0.5){statusClass='rc-half';statusText='~ Deels';}
    else{statusClass='rc-wrong';statusText='✗ Fout';}
    let answerHtml='';
    if(ST.mode==='snel'){
      const correctAns=q.o[q.c];
      // Toon jouw antwoord alleen als het fout was (niet nodig bij goed)
      if(a.pts!==1&&a.chosenText&&a.chosenText!=='⏱ Tijd was op'){
        answerHtml+=`<div class="rc-answer rc-answer-wrong"><span class="rc-answer-lbl">Jouw antwoord</span> ${a.chosenText}</div>`;
      }
      if(a.chosenText==='⏱ Tijd was op'){
        answerHtml+=`<div class="rc-answer" style="color:#F87171">⏱ Tijd was op</div>`;
      }
      answerHtml+=`<div class="rc-answer rc-answer-correct"><span class="rc-answer-lbl">Juist antwoord</span> ${correctAns}</div>`;
      // Uitleg (toelichting) alleen als aanwezig
      if(q.u)answerHtml+=`<div class="rc-explanation"><span class="rc-expl-icon">💡</span>${q.u}</div>`;
    } else {
      if(a.userText)answerHtml+=`<div class="rc-answer"><span class="rc-answer-lbl">Jouw antwoord</span> ${a.userText}</div>`;
      if(q.u)answerHtml+=`<div class="rc-explanation"><span class="rc-expl-icon">📋</span>${q.u}</div>`;
    }
    const ctxHtml=q.ctx?`<div class="rc-ctx">${q.ctx.substring(0,250)+(q.ctx.length>250?'…':'')}</div>`:'';
    html+=`<div class="review-card ${statusClass}-card">
      <div class="rc-head"><span class="rc-num">Vraag ${i+1}${ST.flagged&&ST.flagged.has(i)?'<span class="rc-flag">🚩 Herhalen</span>':''}</span><span class="rc-status ${statusClass}">${statusText}</span></div>
      <div class="rc-q">${q.v}</div>
      ${ctxHtml}
      ${answerHtml}
    </div>`;
  });
  document.getElementById('review-list').innerHTML=html;
  show('sc-review');
}

