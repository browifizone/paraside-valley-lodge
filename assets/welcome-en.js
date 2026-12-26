/* Splash de bienvenue + bannière d'offres — Paradise Valley Lodge
   Pour modifier les offres : changer uniquement la section CONFIG ci-dessous. */
(function(){
  /* ===== CONFIG ===== */
  var PROMOS=[
  {
    "k": "Nature stay",
    "t": "Full-board bungalows",
    "x": "Sleep between rainforest and Antongil Bay, in Ambanizana.",
    "b": "See the bungalows",
    "h": "/en/chambres.html"
  },
  {
    "k": "Getting here",
    "t": "Access & transfers",
    "x": "From Maroantsetra, we arrange your transfer to the lodge.",
    "b": "See access details",
    "h": "/en/acces.html"
  },
  {
    "k": "Stopover in Maroantsetra",
    "t": "Manga Beach Hotel",
    "x": "Your comfortable base before or after Masoala: rooms and restaurant.",
    "b": "Discover the hotel",
    "h": "https://mangabeach-madagascar.mg/en"
  },
  {
    "k": "Adventure at sea",
    "t": "Manga Beach Fishing Club",
    "x": "Complete your stay with a fishing trip in Antongil Bay.",
    "b": "Discover the fishing",
    "h": "https://mangabeachfishing-masoala.com/en"
  }
];
  var ROTATE=5500, HIDE_ON=["reservation.html", "contact.html"];
  /* ================== */
  var doc=document, ss=null;
  try{ss=window.sessionStorage}catch(e){}
  function get(k){try{return ss&&ss.getItem(k)}catch(e){return null}}
  function set(k){try{ss&&ss.setItem(k,'1')}catch(e){}}

  /* Écran de bienvenue */
  var sp=doc.querySelector('.wz-splash');
  if(sp){
    set('wz_splash');
    var close=function(){sp.classList.add('is-closing')};
    var b=sp.querySelector('.wz-skip-btn'); if(b) b.addEventListener('click',close);
    doc.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
  }

  /* Bannière d'offres */
  var page=(location.pathname.split('/').pop()||'index.html');
  var nav0=doc.querySelector('nav#navbar')||doc.querySelector('nav');var fx0=nav0&&getComputedStyle(nav0).position==='fixed';function ecoTop(){var e=doc.querySelector('.ecosystem-nav');return e?Math.max(0,Math.round(e.getBoundingClientRect().bottom))+'px':''}
  if(!PROMOS.length||HIDE_ON.indexOf(page)>-1||get('wz_promo_closed')){if(fx0){var f0=function(){nav0.style.top=ecoTop()};addEventListener('scroll',f0,{passive:true});addEventListener('resize',f0);f0();setTimeout(f0,300)}return}
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

  var bar=doc.createElement('div');
  bar.className='wz-banner'; bar.setAttribute('role','region'); bar.setAttribute('aria-label','Offers');
  var h='<div class="wz-b-slides">';
  PROMOS.forEach(function(p,i){
    h+='<a class="wz-b-slide'+(i?'':' is-on')+'" href="'+p.h+'"'+(i?' tabindex="-1"':'')+'><span class="wz-b-k">'+p.k+'</span><span class="wz-b-t">'+p.t+'</span><span class="wz-b-c">'+p.b+' &rarr;</span></a>';
  });
  h+='</div><button class="wz-b-close" type="button" aria-label="Close the banner">&times;</button>';
  bar.innerHTML=h;
  var eco=doc.querySelector('.ecosystem-nav');
  if(eco&&eco.parentNode) eco.parentNode.insertBefore(bar,eco.nextSibling); else doc.body.insertBefore(bar,doc.body.firstChild);
  if(getComputedStyle(bar).position!=='relative'){bar.remove();return}  /* CSS absent : ne rien afficher */

  /* Menu fixe (Manga Beach) : le décaler sous la bannière tant qu'elle est visible */
  var nav=doc.querySelector('nav#navbar')||doc.querySelector('nav');
  var fixedNav=nav&&getComputedStyle(nav).position==='fixed';
  function offsetNav(){
    if(!fixedNav) return;
    if(!bar.parentNode){nav.style.top=ecoTop();return}
    nav.style.top=Math.max(0,Math.round(bar.getBoundingClientRect().bottom))+'px';
  }
  if(fixedNav){addEventListener('scroll',offsetNav,{passive:true});addEventListener('resize',offsetNav);offsetNav();setTimeout(offsetNav,300)}

  var slides=bar.querySelectorAll('.wz-b-slide'), cur=0, timer=null;
  function go(n){slides[cur].classList.remove('is-on');slides[cur].tabIndex=-1;cur=(n+slides.length)%slides.length;slides[cur].classList.add('is-on');slides[cur].removeAttribute('tabindex')}
  function stop(){if(timer){clearInterval(timer);timer=null}}
  function start(){stop(); if(!reduce&&slides.length>1) timer=setInterval(function(){go(cur+1)},ROTATE)}
  bar.addEventListener('mouseenter',stop); bar.addEventListener('mouseleave',start);
  bar.addEventListener('focusin',stop); bar.addEventListener('focusout',start);
  bar.querySelector('.wz-b-close').addEventListener('click',function(){stop();set('wz_promo_closed');bar.remove();offsetNav()});
  start();
})();
