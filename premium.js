/* Emaar Muscat United - premium layer: small language button, reveal, video previews. No content or data changes. */
(function(){
'use strict';
function tagLang(){
 document.querySelectorAll('button,a').forEach(function(el){
  var t=(el.textContent||'').trim();
  if(/^(EN|AR|العربية|English)$/.test(t)&&getComputedStyle(el).position==='fixed')el.classList.add('emu-lang');
  if(t.indexOf('دخول المالك')>-1&&getComputedStyle(el).position==='fixed')el.classList.add('owner-float');
 });
}
function videos(){
 document.querySelectorAll('video').forEach(function(v){
  v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('playsinline','');
  if(!v.hasAttribute('controls'))v.preload='metadata';
 });
}
function reveal(){
 var els=document.querySelectorAll('.prop,.area,.why-card,.step,.sec-head,details');
 if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
 els.forEach(function(el){el.classList.add('reveal');io.observe(el);});
 var vio=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){v.play&&v.play().catch(function(){});}else{v.pause&&v.pause();}});},{threshold:.45});
 document.querySelectorAll('video').forEach(function(v){if(!v.hasAttribute('controls'))vio.observe(v);});
}
function init(){tagLang();videos();reveal();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
/* connect.js / i18n.js inject buttons and cards after load */
var n=0,t=setInterval(function(){tagLang();videos();if(++n>12)clearInterval(t);},700);
new MutationObserver(function(){tagLang();videos();}).observe(document.documentElement,{childList:true,subtree:true});
})();
