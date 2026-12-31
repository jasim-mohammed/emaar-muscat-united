/* Owner editor injected into /admin after sign-in: edit every property field,
   price and scheduled discount/offer; save to Supabase property_overrides
   (when URL+anon key are set below) and localStorage for instant reflection.
   Also owner account settings (email, password, phone, recovery email) via
   Supabase Auth REST using the signed-in session token when available. */
(function(){'use strict';
if(!/admin/.test(location.pathname))return;
var F=[['titleAr','العنوان عربي','text'],['titleEn','Title EN','text'],['statusAr','الحالة عربي','text'],['statusEn','Status EN','text'],['typeAr','النوع عربي','text'],['typeEn','Type EN','text'],['areaAr','المنطقة عربي','text'],['areaEn','Area EN','text'],['m2','المساحة m²','number'],['rooms','الغرف','number'],['baths','الحمامات','number'],['floorAr','الطابق عربي','text'],['floorEn','Floor EN','text'],['parking','المواقف','number'],['price','السعر (ر.ع)','number'],['perAr','نوع السعر عربي','text'],['perEn','Price type EN','text'],['featAr','المميزات عربي','text'],['featEn','Features EN','text'],['descAr','الوصف عربي','text'],['descEn','Description EN','text'],['discountType','نوع الخصم percent/amount','text'],['discountValue','قيمة الخصم','number'],['offerStart','بداية العرض','datetime-local'],['offerEnd','نهاية العرض','datetime-local']];
function loggedIn(){return !!localStorage.getItem('emu-tok');var t=document.body?document.body.innerText:'';return /تسجيل الخروج|خروج|Logout|Sign out|لوحة التحكم|Dashboard/.test(t)&&!/مرحبًا بعودتك/.test(t)||Object.keys(localStorage).some(function(k){return /supabase.*auth|sb-.*-auth-token/.test(k)})}
function session(){var t0=localStorage.getItem('emu-tok');if(t0)return t0;for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(/sb-.*-auth-token/.test(k)){try{var v=JSON.parse(localStorage.getItem(k));return v.access_token||(v.currentSession&&v.currentSession.access_token)}catch(e){}}}return null}
function sb(){return{url:(localStorage.getItem('emu_supabase_url')||'').replace(/\/$/,''),key:localStorage.getItem('emu_supabase_anon')||''}}
function build(){
 if(document.getElementById('emuEditor')||!window.EMU_PROPERTIES||!loggedIn())return;
 var wrap=document.createElement('section');wrap.id='emuEditor';
 wrap.style.cssText='max-width:1100px;margin:24px auto;padding:22px;background:#0d2a3f;color:#f7f1de;border:1px solid #c2a05a;border-radius:20px;font-family:inherit';
 var props=window.EMU_PROPERTIES.all();
 wrap.innerHTML='<h2>تعديل العقارات والأسعار والعروض · Edit properties, prices & offers</h2>'
 +'<label>العقار <select id="emuSel">'+props.map(function(p){return '<option value="'+p.id+'">'+p.id+' — '+p.titleAr+' / '+p.titleEn+'</option>'}).join('')+'</select></label>'
 +'<div id="emuFields" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin:16px 0"></div>'
 +'<label style="display:block;margin:8px 0"><input type="checkbox" id="emuOfferActive"> تفعيل العرض · Offer active</label>'
 +'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;margin:12px 0"><label>Supabase URL<input id="emuSbUrl" style="width:100%" placeholder="https://xxxx.supabase.co"></label><label>Supabase anon key<input id="emuSbKey" style="width:100%"></label></div>'
 +'<button id="emuSave" style="background:#c2a05a;border:0;padding:13px 28px;border-radius:999px;font-weight:800;cursor:pointer">حفظ ونشر · Save & publish</button> '
 +'<button id="emuReset" style="padding:13px 22px;border-radius:999px;cursor:pointer">إعادة القيم التوضيحية · Reset</button>'
 +'<p id="emuMsg" role="status"></p><hr style="border-color:rgba(255,255,255,.2)">'
 +'<h3>إعدادات حساب المالك · Owner account settings</h3>'
 +'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px">'
 +'<label>بريد جديد (يُرسل رابط توثيق) · New email (verification sent)<input id="emuNewEmail" type="email" style="width:100%"></label>'
 +'<label>كلمة مرور جديدة · New password<input id="emuNewPass" type="password" style="width:100%"></label>'
 +'<label>رقم الهاتف · Phone<input id="emuPhone" type="tel" style="width:100%" placeholder="+968..."> </label>'
 +'<label>بريد الاسترداد · Recovery email<input id="emuRecovery" type="email" style="width:100%"></label></div>'
 +'<button id="emuAccount" style="background:#c2a05a;border:0;padding:13px 28px;border-radius:999px;font-weight:800;cursor:pointer;margin-top:12px">حفظ إعدادات الحساب · Save account settings</button>'
 +'<p id="emuAccMsg" role="status"></p>';
 document.body.appendChild(wrap);
 var sel=wrap.querySelector('#emuSel'),fields=wrap.querySelector('#emuFields');
 wrap.querySelector('#emuSbUrl').value=localStorage.getItem('emu_supabase_url')||'';
 wrap.querySelector('#emuSbKey').value=localStorage.getItem('emu_supabase_anon')||'';
 wrap.querySelector('#emuRecovery').value=localStorage.getItem('emu_recovery_email')||'';
 wrap.querySelector('#emuPhone').value=localStorage.getItem('emu_owner_phone')||'';
 function load(){var p=window.EMU_PROPERTIES.all()[+sel.value-1];
  fields.innerHTML=F.map(function(f){var v=p[f[0]]||'';if(f[2]==='datetime-local'&&v)v=String(v).slice(0,16);
   return '<label>'+f[1]+'<input data-k="'+f[0]+'" type="'+f[2]+'" value="'+String(v).replace(/"/g,'&quot;')+'" style="width:100%"></label>'}).join('');
  wrap.querySelector('#emuOfferActive').checked=!!p.offerActive;}
 sel.addEventListener('change',load);load();
 wrap.querySelector('#emuSave').addEventListener('click',function(){
  var o={};try{o=JSON.parse(localStorage.getItem(window.EMU_PROPERTIES.key)||'{}')}catch(e){}
  var data={};fields.querySelectorAll('input').forEach(function(i){data[i.dataset.k]=i.type==='number'?+i.value:i.value});
  data.offerActive=wrap.querySelector('#emuOfferActive').checked;
  if(data.offerStart)data.offerStart=new Date(data.offerStart).toISOString();
  if(data.offerEnd)data.offerEnd=new Date(data.offerEnd).toISOString();
  o[sel.value]=data;localStorage.setItem(window.EMU_PROPERTIES.key,JSON.stringify(o));
  var url=wrap.querySelector('#emuSbUrl').value.trim(),key=wrap.querySelector('#emuSbKey').value.trim();
  localStorage.setItem('emu_supabase_url',url);localStorage.setItem('emu_supabase_anon',key);
  var msg=wrap.querySelector('#emuMsg');msg.textContent='حُفظ وانعكس فورًا في الموقع على هذا الجهاز. Saved & reflected instantly on this device.';
  if(url&&key){fetch(url.replace(/\/$/,'')+'/rest/v1/property_overrides',{method:'POST',headers:{apikey:key,Authorization:'Bearer '+(session()||key),'Content-Type':'application/json',Prefer:'resolution=merge-duplicates'},body:JSON.stringify({id:+sel.value,data:data,updated_at:new Date().toISOString()})})
   .then(function(r){msg.textContent+=r.ok?' · نُشر عبر Supabase لكل الزوار. Published via Supabase for all visitors.':' · Supabase: '+r.status+' (تحقق من الجدول والصلاحيات في property-overrides.sql)';})
   .catch(function(e){msg.textContent+=' · Supabase error: '+e.message});}
 });
 wrap.querySelector('#emuReset').addEventListener('click',function(){localStorage.removeItem(window.EMU_PROPERTIES.key);load();wrap.querySelector('#emuMsg').textContent='أُعيدت القيم التوضيحية. Illustrative values restored.';});
 wrap.querySelector('#emuAccount').addEventListener('click',function(){
  var msg=wrap.querySelector('#emuAccMsg'),s=sb(),tok=session();
  localStorage.setItem('emu_recovery_email',wrap.querySelector('#emuRecovery').value.trim());
  localStorage.setItem('emu_owner_phone',wrap.querySelector('#emuPhone').value.trim());
  var body={data:{recovery_email:wrap.querySelector('#emuRecovery').value.trim(),phone:wrap.querySelector('#emuPhone').value.trim()}};
  var em=wrap.querySelector('#emuNewEmail').value.trim(),pw=wrap.querySelector('#emuNewPass').value;
  if(em)body.email=em;if(pw)body.password=pw;if(body.data.phone)body.phone=body.data.phone;
  if(!s.url||!s.key||!tok){msg.textContent='حُفظ الهاتف وبريد الاسترداد محليًا. لتغيير البريد/كلمة المرور وتوثيقهما عبر Supabase أدخل Supabase URL وanon key أعلاه وكن مسجلًا الدخول. Phone & recovery email saved locally; add Supabase URL + anon key above while signed in to change/verify email & password.';return;}
  fetch(s.url+'/auth/v1/user',{method:'PUT',headers:{apikey:s.key,Authorization:'Bearer '+tok,'Content-Type':'application/json'},body:JSON.stringify(body)})
  .then(function(r){return r.text().then(function(t){msg.textContent=r.ok?'حُفظت الإعدادات؛ إن غيّرت البريد فافتح رابط التوثيق المرسل إليه. Saved; if email changed, open the verification link sent to it.':'Supabase Auth: '+r.status+' '+t.slice(0,180)})})
  .catch(function(e){msg.textContent='Error: '+e.message});
 });
}
setInterval(build,1500);build();
})();
;(function(){'use strict';if(!/admin/.test(location.pathname))return;
var SB='https://klumiektwcgwrlkaebsx.supabase.co';
localStorage.setItem('emu_supabase_url',SB);
fetch('/connect.js').then(function(r){return r.text()}).then(function(t){var m=/sb_publishable_[A-Za-z0-9_-]+/.exec(t);if(m)localStorage.setItem('emu_supabase_anon',m[0]);}).catch(function(){});
function box(){return;/* single login only: no create-account form */if(document.getElementById('emuSignup')||localStorage.getItem('emu-tok'))return;
 if(!/مرحبًا بعودتك|Welcome back/.test(document.body.innerText))return;
 var d=document.createElement('section');d.id='emuSignup';
 d.style.cssText='max-width:520px;margin:20px auto;padding:20px;background:#0d2a3f;color:#f7f1de;border:1px solid #c2a05a;border-radius:18px;text-align:center';
 d.innerHTML='<h3>إنشاء حساب المالك للمعاينة · Create owner preview account</h3><p>بريد قصير سهل التذكر، وكلمة المرور تختارها بنفسك هنا ولا تُكتب في المحادثة.<br>Short memorable email; choose your password here — never in chat.</p>'
 +'<label style="display:block;margin:10px">البريد · Email<input id="emuSuEmail" type="email" value="emu@black4me.com" style="width:100%;padding:12px;border-radius:10px"></label>'
 +'<label style="display:block;margin:10px">كلمة المرور · Password<input id="emuSuPass" type="password" autocomplete="new-password" style="width:100%;padding:12px;border-radius:10px"></label>'
 +'<button id="emuSuBtn" style="background:#c2a05a;border:0;padding:13px 28px;border-radius:999px;font-weight:800;cursor:pointer">إنشاء الحساب · Create account</button><p id="emuSuMsg" role="status"></p>';
 document.body.appendChild(d);
 d.querySelector('#emuSuBtn').addEventListener('click',function(){
  var email=d.querySelector('#emuSuEmail').value.trim(),pass=d.querySelector('#emuSuPass').value,msg=d.querySelector('#emuSuMsg');
  var key=localStorage.getItem('emu_supabase_anon')||'';
  if(!key){msg.textContent='جارٍ تجهيز الاتصال، حاول بعد ثوانٍ. Preparing connection, retry in a few seconds.';return;}
  msg.textContent='جارٍ إنشاء الحساب… Creating account…';
  fetch(SB+'/auth/v1/signup',{method:'POST',headers:{apikey:key,'Content-Type':'application/json'},body:JSON.stringify({email:email,password:pass,data:{role:'owner',name:'Owner'}})})
  .then(function(r){return r.text().then(function(t){var j={};try{j=JSON.parse(t)}catch(e){}
   if(!r.ok){msg.textContent='Supabase: '+r.status+' '+t.slice(0,220);return;}
   var tok=j.access_token,user=j.user||j;
   if(tok){localStorage.setItem('emu-tok',tok);
    fetch(SB+'/rest/v1/staff_profiles',{method:'POST',headers:{apikey:key,Authorization:'Bearer '+tok,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({user_id:user.id,email:email,name:'Owner',role:'owner'})}).catch(function(){});
    msg.textContent='أُنشئ الحساب وسُجّل دخولك. حدّث الصفحة لفتح اللوحة. Account created and signed in — refresh to open the dashboard.';
   }else{msg.textContent='أُنشئ الحساب. إن طلب Supabase توثيق البريد، فعّل إيقاف تأكيد البريد في إعدادات Auth أو وثّق من لوحة Supabase، ثم سجّل الدخول. Account created; if email confirmation is required, disable it in Supabase Auth settings or confirm there, then sign in.';}
  })}).catch(function(e){msg.textContent='Error: '+e.message});
 });}
setInterval(box,1500);box();})();
/* Robust sign-in: premium.js rebuilds the login form, so the original #go
   handler can be lost. Capture Sign in / دخول clicks, show clear errors. */
;(function(){'use strict';if(!/admin/.test(location.pathname))return;
var SB='https://klumiektwcgwrlkaebsx.supabase.co';
function msgEl(btn){var m=document.getElementById('emuLoginMsg');
 if(!m){m=document.createElement('p');m.id='emuLoginMsg';m.setAttribute('role','alert');
 m.style.cssText='margin:12px 0;padding:12px;border-radius:12px;background:#fff3cd;color:#5b4300;font-weight:700;line-height:1.7';
 btn.parentNode.insertBefore(m,btn.nextSibling);}return m;}
function key(){var k=localStorage.getItem('emu_supabase_anon');if(k)return Promise.resolve(k);
 return fetch('/connect.js').then(function(r){return r.text()}).then(function(t){
  var m=/sb_publishable_[A-Za-z0-9_-]+/.exec(t);if(m)localStorage.setItem('emu_supabase_anon',m[0]);return m?m[0]:'';});}
document.addEventListener('click',function(e){
 var btn=e.target.closest?e.target.closest('button'):null;if(!btn)return;
 var txt=(btn.textContent||'').trim();
 if(!/^(Sign in|دخول|تسجيل الدخول)$/.test(txt))return;
 e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
 var emails=document.querySelectorAll('input[type=email]'),passes=document.querySelectorAll('input[type=password]');
 var email=emails[0]?emails[0].value.trim():'',pass=passes[0]?passes[0].value:'';
 var m=msgEl(btn);
 if(!email||!pass){m.textContent='أدخل البريد وكلمة المرور. Enter email and password.';return;}
 btn.disabled=true;var old=btn.textContent;btn.textContent='جارٍ الدخول… Signing in…';
 m.textContent='جارٍ التحقق… Checking…';
 key().then(function(k){
  if(!k)throw new Error('Supabase key could not be loaded / تعذر تحميل مفتاح Supabase');
  return fetch(SB+'/auth/v1/token?grant_type=password',{method:'POST',
   headers:{apikey:k,'Content-Type':'application/json'},
   body:JSON.stringify({email:email,password:pass})});
 }).then(function(r){return r.text().then(function(t){var j={};try{j=JSON.parse(t)}catch(x){}
  if(!r.ok||!j.access_token)throw new Error((j.msg||j.message||j.error_description||t||('HTTP '+r.status)));
  localStorage.setItem('emu-tok',j.access_token);
  m.textContent='تم الدخول بنجاح، جارٍ فتح اللوحة… Signed in, opening dashboard…';
  setTimeout(function(){location.reload()},600);
 });}).catch(function(err){
  btn.disabled=false;btn.textContent=old;
  m.textContent='تعذر الدخول: '+err.message+' — تحقق من كلمة المرور أو وثّق البريد. Sign-in failed: '+err.message;
 });
},true);
document.addEventListener('keydown',function(e){
 if(e.key!=='Enter')return;var t=e.target;
 if(t&&t.type==='password'&&!document.getElementById('emuSignup')||t&&t.type==='password'){
  var btns=[].slice.call(document.querySelectorAll('button')).filter(function(b){return /^(Sign in|دخول|تسجيل الدخول)$/.test((b.textContent||'').trim())});
  if(btns[0]&&t===document.querySelector('input[type=password]')){e.preventDefault();btns[0].click();}
 }
},true);
})();
