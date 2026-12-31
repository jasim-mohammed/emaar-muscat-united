/* Consent-based client journey tracking (webhook-ready): events for sections,
   properties/buildings by name, viewed prices, choices, search/filter, video,
   WhatsApp, form, language. Stored locally and POSTed to Supabase
   client_events when configured. Non-blocking email offers tab for guests.
   In /admin it renders client journeys for the CRM. */
(function(){'use strict';
var EK='emu_events_v1',CK='emu_tracking_consent',IK='emu_client_identity';
function lang(){return (document.documentElement.lang||'').toLowerCase().indexOf('en')===0?'en':'ar'}
function load(k,d){try{return JSON.parse(localStorage.getItem(k)||d)}catch(e){return JSON.parse(d)}}
function identity(){return load(IK,'{}')}
function track(type,detail){
 if(localStorage.getItem(CK)!=='yes')return;
 var ev={at:new Date().toISOString(),type:type,detail:detail||{},hash:location.hash,lang:lang(),
  client:identity(),ua:navigator.userAgent.slice(0,120),w:innerWidth};
 var list=load(EK,'[]');list.push(ev);if(list.length>500)list=list.slice(-500);
 localStorage.setItem(EK,JSON.stringify(list));
 var url=localStorage.getItem('emu_supabase_url'),key=localStorage.getItem('emu_supabase_anon');
 var hook=localStorage.getItem('emu_webhook_url');
 if(hook)fetch(hook,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(ev)}).catch(function(){});
 if(url&&key)fetch(url.replace(/\/$/,'')+'/rest/v1/client_events',{method:'POST',headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({event_type:type,detail:ev})}).catch(function(){});
}
window.EMU_TRACK=track;
function propertyDetail(){
 var m=/property-(\d+)/.exec(location.hash||'');
 if(m&&window.EMU_PROPERTIES){var p=window.EMU_PROPERTIES.all()[+m[1]-1];
  if(p)track('property_view',{id:p.id,name:p.titleAr+' / '+p.titleEn,building:p.titleAr,area:p.areaAr,price:p.price,type:p.typeAr});}
 else track('section_view',{section:(location.hash||'#home').slice(1)});
}
function consentBanner(){
 if(localStorage.getItem(CK)||/admin/.test(location.pathname))return;
 var ar=lang()==='ar',d=document.createElement('div');d.id='emuConsent';
 d.style.cssText='position:fixed;bottom:14px;inset-inline:14px;max-width:640px;margin:auto;background:#0d2a3f;color:#f7f1de;border:1px solid #c2a05a;border-radius:16px;padding:16px;z-index:9999;box-shadow:0 18px 40px rgba(0,0,0,.4)';
 d.innerHTML='<b>'+(ar?'خصوصيتك أولًا':'Your privacy first')+'</b><p style="margin:8px 0;line-height:1.8">'
 +(ar?'هل تسمح بتتبع زيارتك واختياراتك (الأقسام والعقارات والأسعار) لنعرض لك ما يناسبك؟ يمكنك الرفض ومتابعة التصفح كاملًا.':'May we track your visit and choices (sections, properties, prices) to show what fits you? You can decline and browse fully.')+'</p>'
 +'<button id="emuYes" style="background:#c2a05a;border:0;padding:10px 22px;border-radius:999px;font-weight:800;cursor:pointer">'+(ar?'أوافق':'Accept')+'</button> '
 +'<button id="emuNo" style="padding:10px 22px;border-radius:999px;cursor:pointer">'+(ar?'أرفض':'Decline')+'</button>';
 document.body.appendChild(d);
 d.querySelector('#emuYes').onclick=function(){localStorage.setItem(CK,'yes');d.remove();propertyDetail();offersTab();};
 d.querySelector('#emuNo').onclick=function(){localStorage.setItem(CK,'no');d.remove();offersTab();};
}
function offersTab(){
 if(/admin/.test(location.pathname)||identity().email||document.getElementById('emuOffers'))return;
 var ar=lang()==='ar',b=document.createElement('button');b.id='emuOffers';
 b.textContent=ar?'✉ أفضل العروض بالبريد':'✉ Best offers by email';
 b.style.cssText='position:fixed;bottom:92px;inset-inline-end:14px;z-index:9998;background:#c2a05a;color:#10202e;border:0;padding:12px 18px;border-radius:999px;font-weight:800;cursor:pointer;box-shadow:0 10px 26px rgba(0,0,0,.35)';
 document.body.appendChild(b);
 b.onclick=function(){
  var ar2=lang()==='ar',d=document.createElement('div');
  d.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:10000;display:flex;align-items:center;justify-content:center;padding:16px';
  d.innerHTML='<div style="background:#0d2a3f;color:#f7f1de;border:1px solid #c2a05a;border-radius:20px;padding:24px;max-width:440px;width:100%">'
  +'<h3>'+(ar2?'سجّل بريدك لأفضل العروض':'Register your email for the best offers')+'</h3>'
  +'<p style="line-height:1.9">'+(ar2?'سنرسل لك العروض والأسعار المناسبة لاهتمامك فقط، دون إلزام ودون حجب أي محتوى.':'We will email offers and prices matching your interest only — no obligation, nothing is hidden.')+'</p>'
  +'<label>'+(ar2?'الاسم':'Name')+'<input id="ofName" style="width:100%;padding:12px;border-radius:10px"></label>'
  +'<label>'+(ar2?'البريد الإلكتروني':'Email')+'<input id="ofEmail" type="email" style="width:100%;padding:12px;border-radius:10px"></label>'
  +'<label>'+(ar2?'رقم الهاتف (اختياري)':'Phone (optional)')+'<input id="ofPhone" type="tel" style="width:100%;padding:12px;border-radius:10px"></label>'
  +'<p><button id="ofSave" style="background:#c2a05a;border:0;padding:12px 24px;border-radius:999px;font-weight:800;cursor:pointer">'+(ar2?'تسجيل':'Register')+'</button> '
  +'<button id="ofClose" style="padding:12px 20px;border-radius:999px;cursor:pointer">'+(ar2?'إغلاق':'Close')+'</button></p><p id="ofMsg"></p></div>';
  document.body.appendChild(d);
  d.querySelector('#ofClose').onclick=function(){d.remove()};
  d.querySelector('#ofSave').onclick=function(){
   var id={name:d.querySelector('#ofName').value,email:d.querySelector('#ofEmail').value,phone:d.querySelector('#ofPhone').value,lang:lang()};
   if(!/@/.test(id.email)){d.querySelector('#ofMsg').textContent=ar2?'أدخل بريدًا صحيحًا':'Enter a valid email';return;}
   localStorage.setItem(IK,JSON.stringify(id));
   var leads=[];try{leads=JSON.parse(localStorage.getItem('emu_crm_leads_v1')||'[]')}catch(e){}
   leads.push({name:id.name,email:id.email,phone:id.phone,nextStep:ar2?'إرسال أفضل العروض':'Send best offers'});
   localStorage.setItem('emu_crm_leads_v1',JSON.stringify(leads));
   track('email_register',{email:id.email});
   d.querySelector('#ofMsg').textContent=ar2?'تم التسجيل، شكرًا لك.':'Registered, thank you.';
   setTimeout(function(){d.remove();b.remove()},1200);};
 };
}
function adminJourneys(){
 if(!/admin/.test(location.pathname)||!localStorage.getItem('emu-tok')||document.getElementById('emuJourneys'))return;
 var list=load(EK,'[]'),w=document.createElement('section');w.id='emuJourneys';
 w.style.cssText='max-width:1100px;margin:24px auto;padding:22px;background:#0d2a3f;color:#f7f1de;border:1px solid #c2a05a;border-radius:20px';
 var byPrice=list.filter(function(e){return e.detail&&e.detail.price}).map(function(e){return e.detail.price});
 w.innerHTML='<h2>رحلات العملاء · Client journeys</h2>'
 +'<p>أحداث مسجلة بموافقة الزائر: '+list.length+' · أسعار شاهدها: '+(byPrice.join('، ')||'-')+'</p>'
 +(list.length?'<ol>'+list.slice(-60).reverse().map(function(e){return '<li>'+e.at+' · <b>'+e.type+'</b> · '+JSON.stringify(e.detail)+' · '+(e.client&&e.client.email?e.client.name+' '+e.client.email+' '+(e.client.phone||''):'زائر غير مسجل')+' · '+e.lang+'</li>'}).join('')+'</ol>'
 :'<p>لا أحداث بعد على هذا الجهاز. الأحداث تُرسل أيضًا إلى جدول client_events / الويب هوك عند ضبطهما.</p>')
 +'<button id="emuClearEvents">حذف أثر الأحداث التجريبية</button>';
 document.body.appendChild(w);
 w.querySelector('#emuClearEvents').onclick=function(){localStorage.removeItem(EK);w.remove();adminJourneys();};
}
document.addEventListener('click',function(e){
 var t=e.target.closest?e.target.closest('a,button'):null;if(!t)return;
 var txt=(t.textContent||'').trim().slice(0,80),href=t.getAttribute&&t.getAttribute('href')||'';
 if(/wa\.me|whatsapp/i.test(href))track('whatsapp_click',{text:txt});
 else if(t.classList&&t.classList.contains('tour-overlay'))track('video_play',{hash:location.hash});
 else track('click',{text:txt,href:href});
},true);
document.addEventListener('change',function(e){var t=e.target;
 if(t&&t.type!=='password'&&t.type!=='email'&&t.type!=='tel'&&!/pass|pwd|secret|token/i.test(t.name||t.id||'')&&(t.tagName==='SELECT'||t.type==='search'))track('choice',{name:t.name||t.id||'',value:String(t.value||'').slice(0,80)});},true);
window.addEventListener('hashchange',function(){setTimeout(propertyDetail,120)});
function init(){consentBanner();offersTab();propertyDetail();adminJourneys();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
setInterval(adminJourneys,2000);
})();
