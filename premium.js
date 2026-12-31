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
/* Clean saved-language load + photographic area tiles (Unsplash-licensed, illustrative). */
(function(){
if(window.__emuFix4)return;window.__emuFix4=1;
var FIX=[
['Search for on or property in Muscat','Search for an area or property in Muscat'],
['in Muscat — main','Emaar Muscat United — home'],['Muscat sea on','Muscat coastline'],
['in luxury with pool on','Luxury villa with pool'],['in modern with pool on','Modern villa with pool'],
['with view on','Apartment with sea view'],['Towers residential modern','Luxury residential towers'],
['modern on','Modern apartment'],['Browse on','Browse property'],['on for rent','For rent'],['on for sale','For sale'],
['from172reviews','from 172 reviews'],['172reviews','172 reviews'],['from172','from 172'],['4.9from','4.9 from'],
['Emaar Muscat United in Al Khuwair — we sell, buy, rent and manage properties across Muscat’s neighbourhoods, guiding you from your first enquiry','Emaar Muscat United in Al Khuwair — we sell, buy, rent and manage properties across Muscat’s neighbourhoods, guiding you from your first enquiry to handing over the keys.']];
function clean(s){if(!s)return s;var o=s;FIX.forEach(function(p){o=o.split(p[0]).join(p[1]);});
o=o.replace(/\bBrowse on\b/g,'Browse property').replace(/\bon for (rent|sale)\b/gi,function(m,g){return 'For '+g.toLowerCase();});
return o;}
function lang(){try{return localStorage.getItem('emu-lang')||document.documentElement.lang||'ar';}catch(e){return 'ar';}}
var busy=false;
function fix(){
 if(busy||!document.body)return;busy=true;
 var en=lang()==='en';
 document.documentElement.lang=en?'en':'ar';document.documentElement.dir=en?'ltr':'rtl';
 if(en){
  var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),nodes=[],n;
  while(n=w.nextNode())nodes.push(n);
  nodes.forEach(function(t){var c=clean(t.nodeValue);if(c!==t.nodeValue)t.nodeValue=c;});
  document.querySelectorAll('[placeholder],[aria-label],[alt],[title]').forEach(function(el){
   ['placeholder','aria-label','alt','title'].forEach(function(a){var v=el.getAttribute(a);if(v){var c=clean(v);if(c!==v)el.setAttribute(a,c);}});});
 }
 var cap=document.getElementById('emu-area-note');
 if(cap){var ct=en?'Area photos are illustrative.':'صور المناطق توضيحية.';if(cap.textContent!==ct)cap.textContent=ct;}
 busy=false;
}
var AREAS=['photo-1613490493576-7fde63acd811','photo-1545324418-cc1a3fa10c00','photo-1600596542815-ffad4c1539a9','photo-1507525428034-b723cf961d3e','photo-1512917774080-9991f1c4c750','photo-1600607687939-ce8a6c25118c','photo-1449824913935-59a10b8d2000','photo-1560448204-e02f11c3d0e2'];
function areas(){
 var tiles=document.querySelectorAll('.area');if(!tiles.length)return;
 tiles.forEach(function(t,i){
  if(t.querySelector('img.area-img'))return;
  var img=document.createElement('img');img.className='area-img';img.loading='lazy';img.alt='';img.setAttribute('aria-hidden','true');
  img.src='https://images.unsplash.com/'+AREAS[i%AREAS.length]+'?auto=format&fit=crop&w=900&q=70';
  t.insertBefore(img,t.firstChild);
 });
 if(!document.getElementById('emu-area-note')&&tiles[0].parentNode){
  var p=document.createElement('p');p.id='emu-area-note';p.className='emu-area-note';
  tiles[0].parentNode.insertAdjacentElement('afterend',p);
 }
}
function run(){areas();fix();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
[150,500,1200,2600,4500].forEach(function(ms){setTimeout(run,ms);});
var deb;new MutationObserver(function(){clearTimeout(deb);deb=setTimeout(run,250);}).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
document.addEventListener('click',function(){[60,350,900].forEach(function(ms){setTimeout(run,ms);});},true);
})();
/* v5: remaining garbled-string corrections on saved-English load. */
(function(){
if(window.__emuFix5)return;window.__emuFix5=1;
function en(){try{return localStorage.getItem('emu-lang')==='en';}catch(e){return false;}}
function clean(s){
 if(!s)return s;var o=s;
 if(o.indexOf('in Al Khuwair — we sell')>-1&&o.length<240)return 'Emaar Muscat United in Al Khuwair — we sell, buy, rent and manage properties across Muscat’s neighbourhoods, guiding you from your first enquiry to handing over the keys.';
 if(o.indexOf('Browse Photos on property')>-1)return 'Browse listings with photos, swipe a property photo to see more, and tap “Browse property” to open its details page.';
 if(o.indexOf('Call us or send the property request form')>-1)return 'Call us or send the property request form: the type, area and specifications you are looking for.';
 if(o.indexOf('List a from with photos')>-1||o.indexOf('from with photos and details, and accompany')>-1)return 'We show you suitable options with photos and details, and accompany you to in-person viewings.';
 o=o.split('العربيةية').join('العربية').split('From172reviews').join('From 172 reviews').split('4.9From').join('4.9 from').split('rated4.9').join('rated 4.9 ').split('From172Google').join('from 172 Google').split('172Google').join('172 Google').split('Muscat — main').join('Emaar Muscat United — home').split('Muscat - main').join('Emaar Muscat United — home').split('Management Properties').join('Property management').split('Selling Properties').join('Selling properties').split('Buying Properties').join('Buying properties');
 return o;
}
var busy=false;
function fix(){
 if(busy||!document.body||!en())return;busy=true;
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),nodes=[],n;
 while(n=w.nextNode())nodes.push(n);
 nodes.forEach(function(t){var c=clean(t.nodeValue);if(c!==t.nodeValue)t.nodeValue=c;});
 document.querySelectorAll('[placeholder],[aria-label],[alt],[title]').forEach(function(el){
  ['placeholder','aria-label','alt','title'].forEach(function(a){var v=el.getAttribute(a);if(!v)return;var c=(a==='aria-label'&&v.trim()==='in')?'Filter properties':clean(v);if(c!==v)el.setAttribute(a,c);});});
 busy=false;
}
[100,400,1000,2200,4000].forEach(function(ms){setTimeout(fix,ms);});
var deb;new MutationObserver(function(){clearTimeout(deb);deb=setTimeout(fix,300);}).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-label','placeholder','alt','title']});
document.addEventListener('click',function(){[80,400,1000].forEach(function(ms){setTimeout(fix,ms);});},true);
})();
/* v6: detect English from dir/lang/storage; final clean-up of all observed garbles. */
(function(){
if(window.__emuFix6)return;window.__emuFix6=1;
function en(){var d=document.documentElement;return d.dir==='ltr'||/^en/i.test(d.lang||'');}
function clean(s){
 if(!s)return s;var o=s;
 if(o.indexOf('Emaar Muscat United in Al Khuwair')>-1&&o.length<260)return 'Emaar Muscat United in Al Khuwair — we sell, buy, rent and manage properties across Muscat’s neighbourhoods, guiding you from your first enquiry to handing over the keys.';
 if(o.indexOf('Browse Photos on property')>-1||o.indexOf('Browse listings with photos, swipe a property photo to see more, and tap Browse property for its det')>-1)return 'Browse listings with photos, swipe a property photo to see more, and tap “Browse property” to open its details page.';
 if(o.indexOf('or form Request property')>-1||o.indexOf('Call us or send the property request form')>-1)return 'Call us or send the property request form: the type, area and specifications you are looking for.';
 if(o.indexOf('from Photos Details in on')>-1||o.indexOf('List a from with photos')>-1)return 'We show you suitable options with photos and details, and accompany you to in-person viewings.';
 if(o.indexOf('Tell us Search for Your request')>-1)return 'Tell us what you are looking for and your request reaches the company on WhatsApp.';
 var P=[['العربيةية','العربية'],['from172reviews','from 172 reviews'],['From172reviews','From 172 reviews'],['4.9from172reviews','4.9 from 172 reviews'],['4.9from','4.9 from'],['rated4.9from172Google','rated 4.9 from 172 Google reviews'],['rated4.9','rated 4.9 '],['172Google','172 Google'],['navigation main','Main navigation'],['Your area not listed?Contact Us','Your area not listed? Contact us'],['—EMAAR','— EMAAR'],['Muscat finest neighbourhoods','Muscat’s finest neighbourhoods'],['Search for on or property','Search for an area or property'],['Browse on','Browse property'],['on for rent','For rent'],['on for sale','For sale'],['Muscat sea on','Muscat coastline'],['in luxury with pool on','Luxury villa with pool'],['in modern with pool on','Modern villa with pool'],['with view on','Apartment with sea view'],['Towers residential modern','Luxury residential towers'],['modern on','Modern apartment']];
 P.forEach(function(p){o=o.split(p[0]).join(p[1]);});
 return o;
}
var busy=false;
function fix(){
 if(busy||!document.body||!en())return;busy=true;
 document.documentElement.lang='en';document.documentElement.dir='ltr';
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),nodes=[],n;
 while(n=w.nextNode())nodes.push(n);
 nodes.forEach(function(t){var c=clean(t.nodeValue);if(c!==t.nodeValue)t.nodeValue=c;});
 document.querySelectorAll('[placeholder],[aria-label],[alt],[title]').forEach(function(el){
  ['placeholder','aria-label','alt','title'].forEach(function(a){var v=el.getAttribute(a);if(!v)return;var c=(a==='aria-label'&&v.trim()==='in')?'Filter properties':clean(v);if(c!==v)el.setAttribute(a,c);});});
 busy=false;
}
[50,200,600,1400,2800,5000].forEach(function(ms){setTimeout(fix,ms);});
var deb;new MutationObserver(function(){clearTimeout(deb);deb=setTimeout(fix,300);}).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-label','placeholder','alt','title','dir','lang']});
document.addEventListener('click',function(){[80,400,1000,2000].forEach(function(ms){setTimeout(fix,ms);});},true);
})();
/* v7: settle-pass every second so late translator passes cannot leave garbles. */
(function(){
if(window.__emuFix7)return;window.__emuFix7=1;
function en(){var d=document.documentElement;return d.dir==='ltr'||/^en/i.test(d.lang||'');}
function clean(s){if(!s)return s;var o=s;
 if(o.indexOf('Emaar Muscat United in Al Khuwair')>-1&&o.length<340)return 'Emaar Muscat United in Al Khuwair — we sell, buy, rent and manage properties across Muscat’s neighbourhoods, guiding you from your first enquiry to handing over the keys.';
 if(o.indexOf('Browse listings with photos, swipe a property photo to see more')>-1)return 'Browse listings with photos, swipe a property photo to see more, and tap “Browse property” to open its details page.';
 var P=[['keys. to handing over the keys.','keys.'],['from172reviews','from 172 reviews'],['4.9from172reviews','4.9 from 172 reviews'],['4.9from','4.9 from'],['rated4.9from172Google','rated 4.9 from 172 Google reviews'],['rated4.9','rated 4.9 '],['172Google','172 Google'],['Your area not listed?Contact Us','Your area not listed? Contact us'],['—EMAAR','— EMAAR'],['العربيةية','العربية'],['Search for on or property','Search for an area or property']];
 P.forEach(function(p){o=o.split(p[0]).join(p[1]);});return o;}
function fix(){if(!document.body||!en())return;
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),nodes=[],n;while(n=w.nextNode())nodes.push(n);
 nodes.forEach(function(t){var c=clean(t.nodeValue);if(c!==t.nodeValue)t.nodeValue=c;});}
var k=0,iv=setInterval(function(){fix();if(++k>20)clearInterval(iv);},900);
document.addEventListener('click',function(){var j=0,iv2=setInterval(function(){fix();if(++j>8)clearInterval(iv2);},700);},true);
})();
/* v8: last concatenated-string fixes, element-level for split nodes. */
(function(){
if(window.__emuFix8)return;window.__emuFix8=1;
function en(){var d=document.documentElement;return d.dir==='ltr'||/^en/i.test(d.lang||'');}
var P=[['From172reviews','From 172 reviews'],['4.9From172reviews','4.9 from 172 reviews'],['from172reviews','from 172 reviews'],['rated4.9From172Google','rated 4.9 from 172 Google reviews'],['rated4.9from172Google','rated 4.9 from 172 Google reviews'],['Your area not listed?Contact Us','Your area not listed? Contact us'],['—EMAAR','— EMAAR'],['or form Request a property: Area Search for.','Call us or send the property request form: the type, area and specifications you are looking for.'],['From with photos and details guiding you in on.','We show you suitable options with photos and details, and accompany you to in-person viewings.'],['Tell us Search forand your request reaches the company on WhatsApp directly.','Tell us what you are looking for and your request reaches the company on WhatsApp.'],['Rate us / Rate us','Rate us']];
function fix(){if(!document.body||!en())return;
 document.querySelectorAll('p,span,div,li,small,strong,b,article,footer,section').forEach(function(el){
  if(el.children.length>3)return;var t=el.textContent;if(!t||t.length>220)return;var o=t;
  P.forEach(function(p){o=o.split(p[0]).join(p[1]);});
  if(o!==t&&el.children.length===0)el.textContent=o;
 });
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),nodes=[],n;while(n=w.nextNode())nodes.push(n);
 nodes.forEach(function(t){var o=t.nodeValue;P.forEach(function(p){o=o.split(p[0]).join(p[1]);});if(o!==t.nodeValue)t.nodeValue=o;});
}
var k=0,iv=setInterval(function(){fix();if(++k>25)clearInterval(iv);},900);
document.addEventListener('click',function(){var j=0,iv2=setInterval(function(){fix();if(++j>10)clearInterval(iv2);},700);},true);
})();
/* v9: premium owner/staff login with Muttrah Corniche landmark (Andrew Moore, CC BY-SA 2.0, Wikimedia Commons). */
(function(){
if(window.__emuLogin9)return;window.__emuLogin9=1;
var IMG='https://upload.wikimedia.org/wikipedia/commons/9/96/Desert_Dusk_I._Muttrah_Corniche.jpg';
function en(){var d=document.documentElement;return d.dir==='ltr'||/^en/i.test(d.lang||'');}
function T(){return en()?{landmark:'Muttrah Corniche',place:'Muscat, Oman',credit:'Photo: Andrew Moore · CC BY-SA 2.0 · Wikimedia Commons',welcome:'Welcome back',sub:'Sign in to manage properties, clients and bookings.',email:'Email address',pass:'Password',show:'Show password',hide:'Hide password',forgot:'Forgot your password?',forgotMsg:'To reset your password, please contact the platform administrator.',secure:'Secure owner / staff access',err:'Please enter a valid email and your password.'}:{landmark:'كورنيش مطرح',place:'مسقط، سلطنة عمان',credit:'الصورة: Andrew Moore · CC BY-SA 2.0 · ويكيميديا كومنز',welcome:'مرحبًا بعودتك',sub:'سجّل الدخول لإدارة العقارات والعملاء والحجوزات.',email:'البريد الإلكتروني',pass:'كلمة المرور',show:'إظهار كلمة المرور',hide:'إخفاء كلمة المرور',forgot:'نسيت كلمة المرور؟',forgotMsg:'لإعادة تعيين كلمة المرور، تواصل مع مسؤول المنصة.',secure:'دخول آمن للمالك / الموظف',err:'يرجى إدخال بريد إلكتروني صحيح وكلمة المرور.'};}
function build(){
 var pw=document.querySelector('input[type="password"]');if(!pw||document.querySelector('.login-shell'))return;
 var card=pw.closest('.card')||pw.parentElement;if(!card)return;
 var email=card.querySelector('input[type="email"],input:not([type="password"])');
 document.body.classList.add('emu-login');
 var shell=document.createElement('div');shell.className='login-shell';
 var fig=document.createElement('figure');fig.className='login-landmark';
 fig.innerHTML='<img alt="" src="'+IMG+'"><figcaption><span class="lm-eyebrow"></span><strong class="lm-name"></strong><span class="lm-place"></span><small class="lm-credit"></small></figcaption>';
 card.parentNode.insertBefore(shell,card);shell.appendChild(fig);shell.appendChild(card);
 card.classList.add('login-card2');
 var h=card.querySelector('h2,h1');
 var intro=document.createElement('div');intro.className='login-intro';
 intro.innerHTML='<span class="login-secure"></span><p class="login-welcome"></p><p class="login-sub"></p>';
 if(h)h.insertAdjacentElement('afterend',intro);else card.insertBefore(intro,card.firstChild);
 function field(input,icon,id){
  if(!input||input.closest('.field'))return;
  var wrap=document.createElement('div');wrap.className='field';
  var lab=document.createElement('label');lab.htmlFor=id;lab.className='field-label';lab.dataset.for=id;
  var box=document.createElement('div');box.className='field-box';
  var ic=document.createElement('span');ic.className='field-icon';ic.setAttribute('aria-hidden','true');ic.textContent=icon;
  input.id=id;input.setAttribute('aria-describedby','login-status');
  input.parentNode.insertBefore(wrap,input);wrap.appendChild(lab);wrap.appendChild(box);box.appendChild(ic);box.appendChild(input);
 }
 if(email){email.type='email';email.autocomplete='username';email.inputMode='email';email.required=true;field(email,'✉','emu-email');}
 pw.autocomplete='current-password';pw.required=true;field(pw,'🔒','emu-password');
 var box=pw.closest('.field-box');
 var eye=document.createElement('button');eye.type='button';eye.className='eye-btn';eye.textContent='👁';
 eye.addEventListener('click',function(){var show=pw.type==='password';pw.type=show?'text':'password';eye.textContent=show?'🙈':'👁';eye.setAttribute('aria-label',show?T().hide:T().show);eye.setAttribute('aria-pressed',show?'true':'false');pw.focus();});
 if(box)box.appendChild(eye);
 var btn=[].slice.call(card.querySelectorAll('button')).filter(function(b){return b!==eye;})[0];
 if(btn)btn.classList.add('login-btn');
 var row=document.createElement('div');row.className='login-row';
 var forgot=document.createElement('button');forgot.type='button';forgot.className='forgot-btn';
 var status=document.createElement('p');status.id='login-status';status.className='login-status';status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 forgot.addEventListener('click',function(){status.textContent=T().forgotMsg;status.className='login-status info';});
 row.appendChild(forgot);
 if(btn){btn.insertAdjacentElement('beforebegin',row);btn.insertAdjacentElement('afterend',status);}
 if(btn)btn.addEventListener('click',function(){
  var bad=!email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)||!pw.value;
  [email,pw].forEach(function(i){if(i)i.setAttribute('aria-invalid',bad?'true':'false');});
  if(bad){status.textContent=T().err;status.className='login-status error';card.classList.remove('shake');void card.offsetWidth;card.classList.add('shake');}
 });
 [email,pw].forEach(function(i){if(i)i.addEventListener('input',function(){i.setAttribute('aria-invalid','false');if(status.className.indexOf('error')>-1){status.textContent='';status.className='login-status';}});});
 window.__emuLoginPaint=function(){
  var t=T();
  fig.querySelector('.lm-eyebrow').textContent=t.secure;
  fig.querySelector('.lm-name').textContent=t.landmark;
  fig.querySelector('.lm-place').textContent=t.place;
  fig.querySelector('.lm-credit').textContent=t.credit;
  fig.querySelector('img').alt=t.landmark+' — '+t.place;
  intro.querySelector('.login-secure').textContent='◆ '+t.secure;
  intro.querySelector('.login-welcome').textContent=t.welcome;
  intro.querySelector('.login-sub').textContent=t.sub;
  var le=card.querySelector('label[data-for="emu-email"]');if(le)le.textContent=t.email;
  var lp=card.querySelector('label[data-for="emu-password"]');if(lp)lp.textContent=t.pass;
  if(email)email.placeholder='name@example.com';
  pw.placeholder='••••••••';
  eye.setAttribute('aria-label',pw.type==='password'?t.show:t.hide);
  forgot.textContent=t.forgot;
 };
 window.__emuLoginPaint();
}
function run(){build();if(window.__emuLoginPaint)window.__emuLoginPaint();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
[300,900,2000].forEach(function(ms){setTimeout(run,ms);});
document.addEventListener('click',function(){[80,400,1000].forEach(function(ms){setTimeout(run,ms);});},true);
new MutationObserver(function(){if(document.querySelector('input[type="password"]')&&!document.querySelector('.login-shell'))run();}).observe(document.documentElement,{childList:true,subtree:true});
})();
/* v11: logout button only after sign-in, translated خروج/Logout. */
(function(){
if(window.__emuOut11)return;window.__emuOut11=1;
function en(){var d=document.documentElement;return d.dir==='ltr'||/^en/i.test(d.lang||'');}
function signedIn(){
 var pw=document.querySelector('input[type="password"]');
 if(pw){var card=pw.closest('.card')||pw;var r=card.getBoundingClientRect();
  var login=document.getElementById('login');
  if(login&&getComputedStyle(login).display==='none')return true;
  if(r.width>0&&r.height>0&&getComputedStyle(card).display!=='none'&&getComputedStyle(card).visibility!=='hidden')return false;
 }
 try{return !!localStorage.getItem('emu-tok');}catch(e){return false;}
}
function paint(){
 var out=document.getElementById('out');if(!out)return;
 var label=en()?'Logout':'خروج';
 if(out.textContent.trim()!==label)out.textContent=label;
 if(out.getAttribute('aria-label')!==label)out.setAttribute('aria-label',label);
 var show=signedIn();
 var disp=show?'':'none';if(out.style.display!==disp)out.style.display=disp;
 var ah=show?'false':'true';if(out.getAttribute('aria-hidden')!==ah)out.setAttribute('aria-hidden',ah);
 if(show)out.removeAttribute('tabindex');else out.setAttribute('tabindex','-1');
}
function run(){paint();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
[150,500,1200,2600].forEach(function(ms){setTimeout(run,ms);});
setInterval(run,1200);
document.addEventListener('click',function(){[60,350,900,1800].forEach(function(ms){setTimeout(run,ms);});},true);
new MutationObserver(function(){run();}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['style','dir','lang','class']});
})();
/* v12: mobile declutter - lang label always visible, hide stacked fixed bars on phones. */
(function(){
if(window.__emuMob12)return;window.__emuMob12=1;
function en(){var d=document.documentElement;return d.dir==='ltr'||/^en/i.test(d.lang||'');}
function paint(){
 document.querySelectorAll('button,a').forEach(function(el){
  var t=(el.textContent||'').trim();
  var fixed=false;try{fixed=getComputedStyle(el).position==='fixed';}catch(e){}
  if(fixed&&/^(EN|AR|العربية|English)?$/.test(t)&&el.classList.contains('emu-lang')){
   var want=en()?'العربية':'EN';if(t!==want)el.textContent=want;
   el.setAttribute('aria-label',en()?'Switch to Arabic':'التبديل إلى الإنجليزية');
  }
 });
 document.querySelectorAll('body *').forEach(function(el){
  if(el.children.length>6)return;
  var cs;try{cs=getComputedStyle(el);}catch(e){return;}
  if(cs.position!=='fixed')return;
  var t=(el.textContent||'').trim();if(!t||t.length>120)return;
  if(/نموذج الطلب|رفع الإيصال|قيّمنا|قيمنا|Rate us|Request form|Upload receipt/i.test(t))el.classList.add('emu-hide-mobile');
  if(/دخول المالك|Owner login/i.test(t))el.classList.add('emu-hide-mobile');
  if(/اطلب عقارك|Request your property/i.test(t)&&el.tagName!=='A')el.classList.add('emu-hide-mobile');
 });
}
function run(){paint();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
[200,700,1600,3200].forEach(function(ms){setTimeout(run,ms);});
setInterval(run,2000);
document.addEventListener('click',function(){[80,450,1100].forEach(function(ms){setTimeout(run,ms);});},true);
})();
/* v13: stable language button - exactly one label, never split/duplicated. */
(function(){if(window.__emuLang13)return;window.__emuLang13=1;
function lang(){try{var s=localStorage.getItem('emu-lang')||localStorage.getItem('emu_lang');if(s==='en'||s==='ar')return s;}catch(e){}return /^en/i.test(document.documentElement.lang||'')?'en':'ar';}
function fix(){var want=lang()==='en'?'\u0627\u0644\u0639\u0631\u0628\u064a\u0629':'EN';document.querySelectorAll('#emu-lang-btn,.emu-lang').forEach(function(b){b.classList.add('emu-lang');b.setAttribute('translate','no');b.setAttribute('aria-label',want==='EN'?'Switch to English':'Switch to Arabic');if(b.textContent!==want)b.textContent=want;});}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#emu-lang-btn,.emu-lang');if(!b)return;var next=lang()==='en'?'ar':'en';try{localStorage.setItem('emu_lang',next);localStorage.setItem('emu-lang',next);}catch(err){}setTimeout(fix,0);setTimeout(fix,120);},true);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);fix();[50,300,900,2000].forEach(function(ms){setTimeout(fix,ms);});
new MutationObserver(function(){fix();}).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['lang','dir']});})();

try{var __l=localStorage.getItem('emu-lang');if(__l==='en'||__l==='ar')localStorage.setItem('emu_lang',__l);}catch(e){}

