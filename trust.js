/* Trust: testimonials (no invented quotes — real Google rating + owner-added
   testimonials from localStorage emu_testimonials), FAQ, how-it-works steps. */
(function(){'use strict';
function lang(){return (document.documentElement.lang||'').toLowerCase().indexOf('en')===0?'en':'ar'}
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var FAQ=[
['كيف أطلب عقارًا؟','املأ نموذج «اطلب عقارك» أو راسلنا واتساب، وسنرسل لك الخيارات المطابقة لاحتياجك وميزانيتك.','How do I request a property?','Fill the Request form or WhatsApp us and we will send options matching your needs and budget.'],
['هل الأسعار المعروضة نهائية؟','بعض الأسعار توضيحية ويُعتمد السعر النهائي عند التواصل والمعاينة.','Are listed prices final?','Some prices are illustrative; the final price is confirmed on contact and viewing.'],
['هل تديرون عقاري؟','نعم، إدارة وتأجير وتحصيل ومتابعة صيانة باتفاق واضح.','Do you manage my property?','Yes — management, leasing, collection and maintenance follow-up under a clear agreement.'],
['كيف أزور عقارًا؟','اختر العقار ثم تواصل معنا لتحديد موعد معاينة يناسبك.','How do I view a property?','Pick a property and contact us to book a viewing time that suits you.'],
['أين موقعكم؟','الخوير، مسقط — ويمكنك الوصول إلينا بالهاتف أو واتساب.','Where are you located?','Al Khuwair, Muscat — reachable by phone or WhatsApp.'],
['هل تساعدون في التمويل؟','نوضح لك الخيارات ونربطك بالجهات المختصة دون وعود بموافقة.','Do you help with financing?','We explain options and connect you with specialists, without promising approval.']];
function render(){
 var anchor=document.getElementById('contact')||document.querySelector('footer');
 if(!anchor||document.getElementById('trust'))return;
 var ar=lang()==='ar';
 var list=[];try{list=JSON.parse(localStorage.getItem('emu_testimonials')||'[]')}catch(e){}
 var s=document.createElement('section');s.id='trust';
 s.style.cssText='max-width:1100px;margin:44px auto;padding:28px 20px';
 s.innerHTML='<h2 style="text-align:center">'+(ar?'شهادات العملاء والثقة':'Client testimonials & trust')+'</h2>'
 +'<div style="text-align:center;font-size:20px">⭐⭐⭐⭐⭐ <b>4.9</b> '+(ar?'من 172 مراجعة حقيقية على Google':'from 172 real Google reviews')+'</div>'
 +'<p style="text-align:center"><a href="/review.html" style="background:#c2a05a;color:#10202e;padding:11px 24px;border-radius:999px;font-weight:800;text-decoration:none">'+(ar?'قيّمنا على Google':'Review us on Google')+'</a></p>'
 +(list.length?'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px">'+list.map(function(t){return '<blockquote style="background:rgba(194,160,90,.12);border:1px solid rgba(194,160,90,.45);border-radius:16px;padding:18px;margin:0">“'+esc(ar?t.textAr||t.text:t.textEn||t.text)+'”<footer>— '+esc(t.name)+'</footer></blockquote>'}).join('')+'</div>'
 :'<p style="text-align:center;opacity:.85">'+(ar?'خانات شهادات العملاء جاهزة، وسيضيف المالك الشهادات الحقيقية من لوحة التحكم دون أي شهادات مخترعة.':'Testimonial slots are ready; the owner adds real testimonials from the dashboard — none are invented.')+'</p>')
 +'<h2 style="text-align:center;margin-top:36px">'+(ar?'كيف نعمل؟':'How we work')+'</h2>'
 +'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;text-align:center">'
 +[[ar?'١ · افهم احتياجك':'1 · Understand your need',ar?'نوع العقار والمنطقة والميزانية والتوقيت':'Property type, area, budget and timing'],[ar?'٢ · خيارات مطابقة':'2 · Matched options',ar?'نرشح ما يناسبك فعلًا من المتاح':'We shortlist what truly fits from available listings'],[ar?'٣ · معاينة وتفاوض':'3 · Viewing & negotiation',ar?'مواعيد مرنة وتفاوض لصالحك':'Flexible viewings and negotiation for you'],[ar?'٤ · إتمام ومتابعة':'4 · Completion & follow-up',ar?'حتى استلام المفتاح وبعده':'Through handover and beyond']].map(function(x){return '<div style="border:1px solid rgba(194,160,90,.4);border-radius:16px;padding:18px"><b>'+x[0]+'</b><p>'+x[1]+'</p></div>'}).join('')+'</div>'
 +'<h2 id="faq" style="text-align:center;margin-top:36px">'+(ar?'الأسئلة الشائعة':'Frequently asked questions')+'</h2>'
 +FAQ.map(function(f){return '<details style="border:1px solid rgba(194,160,90,.4);border-radius:14px;padding:14px 18px;margin:10px 0"><summary style="font-weight:800;cursor:pointer">'+esc(ar?f[0]:f[2])+'</summary><p>'+esc(ar?f[1]:f[3])+'</p></details>'}).join('');
 anchor.parentNode.insertBefore(s,anchor);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);else render();
setTimeout(render,800);setTimeout(render,2000);
new MutationObserver(function(){var t=document.getElementById('trust');if(t)t.remove();render();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
