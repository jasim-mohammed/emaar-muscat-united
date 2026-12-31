/* CRM in /admin after sign-in: serious vs hesitant lead classification
   (auto readiness score + manual override), detailed need, next step/date,
   scheduled branded email follow-up queue with pause/resume/unsubscribe.
   Actual sending needs an email provider connected by the owner; queue items
   are prepared templates matching real listings only. */
(function(){'use strict';if(!/admin/.test(location.pathname))return;
var KEY='emu_crm_leads_v1',QKEY='emu_crm_queue_v1';
function load(k){try{return JSON.parse(localStorage.getItem(k)||'[]')}catch(e){return[]}}
function save(k,v){localStorage.setItem(k,JSON.stringify(v))}
function score(l){var s=0;if(l.budget)s+=25;if(l.area)s+=20;if(l.type)s+=15;
 if(/now|month|قريب|شهر|فور/.test(l.timing||''))s+=25;else if(l.timing)s+=10;
 if(/cash|approved|جاهز|نقد|موافقة/.test(l.financing||''))s+=15;else if(l.financing)s+=5;
 return Math.min(100,s)}
function cls(l){return l.manualClass||(score(l)>=60?'serious':'hesitant')}
function matches(l){if(!window.EMU_PROPERTIES)return[];return window.EMU_PROPERTIES.all().filter(function(p){
 return (!l.area||p.areaAr.indexOf(l.area)>-1||p.areaEn.toLowerCase().indexOf(String(l.area).toLowerCase())>-1)
 &&(!l.budget||p.price<=+l.budget*1.2)}).slice(0,3)}
function template(l){var m=matches(l),serious=cls(l)==='serious';
 return '<div style="font-family:Thmanyah,Arial,sans-serif;background:#0d2a3f;color:#f7f1de;padding:24px;border-radius:16px">'
 +'<h2 style="color:#c2a05a">إعمار مسقط المتحدة</h2><p>مرحبًا '+l.name+'،</p>'
 +(serious?'<p>بناءً على احتياجك ('+(l.type||'')+' في '+(l.area||'')+' بميزانية '+(l.budget||'')+')، هذه أفضل الخيارات المطابقة المتاحة:</p>'
 :'<p>نفهم أنك ما زلت تستكشف. إليك دليلًا مبسطًا وخيارات قريبة من اهتمامك لتكوين صورة أوضح دون أي التزام:</p>')
 +(m.length?'<ul>'+m.map(function(p){return '<li>'+p.titleAr+' — '+p.areaAr+' — '+Number(p.price).toLocaleString()+' ر.ع ('+p.perAr+')</li>'}).join('')+'</ul>'
 :'<p>لا توجد مطابقة دقيقة حاليًا في قائمتنا، وسنعلمك عند توفر ما يناسبك.</p>')
 +'<p>الخطوة التالية: '+(l.nextStep||'مكالمة قصيرة لفهم احتياجك بدقة')+'</p>'
 +'<p style="font-size:12px;opacity:.8">لإلغاء الاشتراك رد بكلمة «إلغاء». Unsubscribe by replying STOP.</p></div>'}
function build(){
 if(document.getElementById('emuCrm')||!localStorage.getItem('emu-tok'))return;
 var w=document.createElement('section');w.id='emuCrm';
 w.style.cssText='max-width:1100px;margin:24px auto;padding:22px;background:#102a3f;color:#f7f1de;border:1px solid #c2a05a;border-radius:20px';
 w.innerHTML='<h2>CRM · تصنيف ومتابعة العملاء</h2><p>مشترٍ جاد = lead حقيقي جاهز، ومتردد = يحتاج توعية ومتابعة. درجة الجاهزية تلقائية ويمكن تعديل التصنيف يدويًا.</p>'
 +'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px">'
 +['name|الاسم','email|البريد','phone|الهاتف','type|نوع العقار','area|المنطقة','budget|الميزانية','timing|التوقيت','financing|التمويل','questions|أسئلته','nextStep|الخطوة التالية'].map(function(f){var p=f.split('|');return '<label>'+p[1]+'<input data-k="'+p[0]+'" style="width:100%"></label>'}).join('')
 +'<label>موعد المتابعة<input data-k="followDate" type="datetime-local" style="width:100%"></label></div>'
 +'<p><button id="crmAdd">إضافة وتصنيف</button> <button id="crmTest">إضافة عميلين تجريبيين (جاد + متردد)</button> <button id="crmClearTest">حذف التجريبيين</button></p>'
 +'<div id="crmList"></div><h3>قائمة الرسائل المجدولة</h3><div id="crmQueue"></div>'
 +'<h3>إضافة شهادة عميل حقيقية</h3><label>الاسم<input id="tName" style="width:100%"></label><label>نص الشهادة<input id="tText" style="width:100%"></label><button id="tAdd">نشر الشهادة</button>';
 document.body.appendChild(w);
 function render(){var leads=load(KEY),q=load(QKEY);
  w.querySelector('#crmList').innerHTML=leads.length?leads.map(function(l,i){
   return '<div style="border:1px solid rgba(255,255,255,.25);border-radius:14px;padding:14px;margin:10px 0"><b>'+l.name+'</b> · '+(cls(l)==='serious'?'🔥 مشترٍ جاد':'🌱 متردد يحتاج توعية')+' · جاهزية '+score(l)+'%' 
   +'<br>'+(l.type||'')+' · '+(l.area||'')+' · ميزانية '+(l.budget||'-')+' · '+(l.timing||'')+' · '+(l.financing||'')
   +'<br>الخطوة التالية: '+(l.nextStep||'-')+' · متابعة: '+(l.followDate||'-')
   +'<br><button data-act="toggle" data-i="'+i+'">تبديل التصنيف يدويًا</button> <button data-act="schedule" data-i="'+i+'">جدولة رسالة متابعة</button> <button data-act="del" data-i="'+i+'">حذف</button>'
   +'<details><summary>معاينة قالب الرسالة</summary>'+template(l)+'</details></div>'}).join(''):'<p>لا عملاء بعد.</p>';
  w.querySelector('#crmQueue').innerHTML=q.length?q.map(function(x,i){return '<div>'+x.to+' · '+x.when+' · '+x.kind+' · '+(x.paused?'موقوفة':'مجدولة')+' <button data-q="pause" data-i="'+i+'">إيقاف/استئناف</button> <button data-q="unsub" data-i="'+i+'">إلغاء اشتراك</button></div>'}).join(''):'<p>لا رسائل مجدولة. الإرسال الفعلي يتطلب ربط مزود بريد من المالك.</p>';
  w.querySelectorAll('[data-act]').forEach(function(b){b.onclick=function(){var leads=load(KEY),l=leads[+b.dataset.i];
   if(b.dataset.act==='del')leads.splice(+b.dataset.i,1);
   if(b.dataset.act==='toggle')l.manualClass=cls(l)==='serious'?'hesitant':'serious';
   if(b.dataset.act==='schedule'){var q=load(QKEY);q.push({to:l.email||l.name,when:l.followDate||new Date(Date.now()+864e5).toISOString(),kind:cls(l),paused:false,html:template(l)});save(QKEY,q);}
   save(KEY,leads);render();}});
  w.querySelectorAll('[data-q]').forEach(function(b){b.onclick=function(){var q=load(QKEY);
   if(b.dataset.q==='pause')q[+b.dataset.i].paused=!q[+b.dataset.i].paused;else q.splice(+b.dataset.i,1);
   save(QKEY,q);render();}});}
 w.querySelector('#crmAdd').onclick=function(){var l={};w.querySelectorAll('[data-k]').forEach(function(i){l[i.dataset.k]=i.value});
  var leads=load(KEY);leads.push(l);save(KEY,leads);render();};
 w.querySelector('#crmTest').onclick=function(){var leads=load(KEY);
  leads.push({name:'تجريبي جاد',email:'serious@test.local',type:'فيلا',area:'القرم',budget:300000,timing:'now',financing:'cash',nextStep:'معاينة غدًا',test:true});
  leads.push({name:'تجريبي متردد',email:'hesitant@test.local',type:'شقة',area:'',budget:'',timing:'later',financing:'',nextStep:'رسالة توعية',test:true});
  save(KEY,leads);render();};
 w.querySelector('#crmClearTest').onclick=function(){save(KEY,load(KEY).filter(function(l){return !l.test}));render();};
 w.querySelector('#tAdd').onclick=function(){var t=[];try{t=JSON.parse(localStorage.getItem('emu_testimonials')||'[]')}catch(e){}
  t.push({name:w.querySelector('#tName').value,text:w.querySelector('#tText').value});localStorage.setItem('emu_testimonials',JSON.stringify(t));alert('نُشرت الشهادة');};
 render();
}
setInterval(build,1500);build();
})();
