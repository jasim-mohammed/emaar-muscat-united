/* Full property data + pricing/offers. Defaults are clearly-labelled illustrative
   values; the owner edits them in the dashboard (property-editor.js), saved to
   Supabase table property_overrides when configured, with localStorage fallback
   so changes reflect instantly on this device. Offers auto-expire at offerEnd. */
(function(){'use strict';
var D=[
{id:1,titleAr:'فيلا فاخرة بمسبح',titleEn:'Luxury villa with pool',statusAr:'للبيع',statusEn:'For sale',typeAr:'فيلا',typeEn:'Villa',areaAr:'القرم',areaEn:'Qurum',m2:450,rooms:5,baths:6,floorAr:'طابقان',floorEn:'Two floors',parking:3,price:285000,perAr:'سعر البيع',perEn:'Sale price',featAr:'مسبح خاص، حديقة، مجلس، غرفة خادمة، مطبخ مجهز',featEn:'Private pool, garden, majlis, maid room, fitted kitchen',descAr:'فيلا واسعة بإطلالة جبلية وتشطيبات راقية قرب الخدمات.',descEn:'Spacious villa with mountain views and premium finishes near services.'},
{id:2,titleAr:'شقة عصرية واسعة',titleEn:'Spacious modern apartment',statusAr:'للإيجار',statusEn:'For rent',typeAr:'شقة',typeEn:'Apartment',areaAr:'الخوير',areaEn:'Al Khuwair',m2:145,rooms:3,baths:3,floorAr:'الطابق 4',floorEn:'Floor 4',parking:1,price:450,perAr:'الإيجار الشهري',perEn:'Monthly rent',featAr:'مطبخ مفتوح، شرفة، مصعد، أمن 24 ساعة',featEn:'Open kitchen, balcony, lift, 24h security',descAr:'شقة مضيئة في قلب الخوير قرب المدارس والخدمات.',descEn:'Bright apartment in the heart of Al Khuwair near schools and services.'},
{id:3,titleAr:'مشروع سكني حديث',titleEn:'Modern residential project',statusAr:'مشروع',statusEn:'Project',typeAr:'شقق',typeEn:'Apartments',areaAr:'الموالح',areaEn:'Al Mawaleh',m2:120,rooms:3,baths:2,floorAr:'طوابق متعددة',floorEn:'Multiple floors',parking:1,price:62000,perAr:'يبدأ من',perEn:'Starting from',featAr:'نادي صحي، مسبح مشترك، مواقف مظللة',featEn:'Health club, shared pool, shaded parking',descAr:'وحدات عصرية في مشروع متكامل الخدمات.',descEn:'Modern units in a fully serviced development.'},
{id:4,titleAr:'فيلا حديثة بتصميم معاصر',titleEn:'Contemporary modern villa',statusAr:'للبيع',statusEn:'For sale',typeAr:'فيلا',typeEn:'Villa',areaAr:'بوشر',areaEn:'Bousher',m2:380,rooms:4,baths:5,floorAr:'طابقان',floorEn:'Two floors',parking:2,price:210000,perAr:'سعر البيع',perEn:'Sale price',featAr:'مسبح، تراس، نظام منزل ذكي',featEn:'Pool, terrace, smart-home system',descAr:'تصميم معاصر ومساحات معيشة مفتوحة عند الغروب.',descEn:'Contemporary design with open living spaces.'},
{id:5,titleAr:'شقة بإطلالة بحرية',titleEn:'Sea-view apartment',statusAr:'للإيجار',statusEn:'For rent',typeAr:'شقة',typeEn:'Apartment',areaAr:'العذيبة',areaEn:'Al Azaiba',m2:110,rooms:2,baths:2,floorAr:'الطابق 7',floorEn:'Floor 7',parking:1,price:380,perAr:'الإيجار الشهري',perEn:'Monthly rent',featAr:'شرفة بحرية، مفروشة جزئيًا، مصعد',featEn:'Sea balcony, part-furnished, lift',descAr:'إطلالة بحرية هادئة قرب الشاطئ والخدمات.',descEn:'Calm sea views near the beach and services.'},
{id:6,titleAr:'أبراج سكنية فاخرة',titleEn:'Luxury residential towers',statusAr:'مشروع',statusEn:'Project',typeAr:'شقق',typeEn:'Apartments',areaAr:'الغبرة',areaEn:'Al Ghubra',m2:165,rooms:3,baths:4,floorAr:'طوابق عليا',floorEn:'Upper floors',parking:2,price:98000,perAr:'يبدأ من',perEn:'Starting from',featAr:'كونسيرج، صالة رياضية، إطلالة مدينة',featEn:'Concierge, gym, city views',descAr:'أبراج فاخرة بمرافق متكاملة وموقع حيوي.',descEn:'Luxury towers with full amenities in a lively location.'}];
D.forEach(function(p){p.discountType='percent';p.discountValue=0;p.offerStart='';p.offerEnd='';p.offerActive=false;});
var KEY='emu_property_overrides_v1';
function overrides(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return{}}}
function all(){var o=overrides();return D.map(function(p){return Object.assign({},p,o[p.id]||{})})}
function lang(){return (document.documentElement.lang||'').toLowerCase().indexOf('en')===0?'en':'ar'}
function money(n){return Number(n||0).toLocaleString('en-US')}
function offer(p){var now=Date.now();if(!p.offerActive||!+p.discountValue)return null;
 if(p.offerStart&&now<new Date(p.offerStart).getTime())return null;
 if(p.offerEnd&&now>new Date(p.offerEnd).getTime())return null;
 var cut=p.discountType==='amount'?+p.discountValue:+p.price*+p.discountValue/100;
 return{cut:cut,final:Math.max(0,+p.price-cut),pct:p.price?Math.round(cut/p.price*100):0,end:p.offerEnd};}
window.EMU_PROPERTIES={defaults:D,all:all,offer:offer,key:KEY};
var css='#emuData{background:linear-gradient(160deg,#0d2a3f,#0a1f30);color:#f7f1de;border:1px solid rgba(194,160,90,.45);border-radius:20px;padding:22px;margin:18px 0;box-shadow:0 18px 40px rgba(0,0,0,.25)}'
+'#emuData h3{color:#f7f1de;margin:0 0 6px;font-size:24px}#emuData .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:12px;margin:16px 0}'
+'#emuData .cell{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:12px}#emuData .cell b{display:block;color:#c2a05a;font-size:13px;margin-bottom:4px}'
+'#emuData .price{font-size:30px;font-weight:800;color:#e9c979}#emuData .old{text-decoration:line-through;opacity:.65;font-size:19px;margin-inline-end:10px}'
+'#emuData .badge{background:#b3261e;color:#fff;border-radius:999px;padding:4px 12px;font-weight:800;font-size:14px}#emuData .chip{display:inline-block;background:rgba(194,160,90,.18);border:1px solid rgba(194,160,90,.5);border-radius:999px;padding:5px 12px;margin:3px}'
+'#emuData .note{opacity:.85;font-size:13px;line-height:1.8}html{scroll-behavior:smooth}img{max-width:100%}'
+'#services article h3,.detail-card h3,#contact label,#contact h3{color:#f7f1de!important}'
+'header,footer{transition:box-shadow .25s ease}a,button{transition:transform .18s ease,background .18s ease,opacity .18s ease}'
+'@media(max-width:640px){#emuData{padding:16px}#emuData .price{font-size:25px}}';
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function render(){
 if(!document.getElementById('emuCss')){var s=document.createElement('style');s.id='emuCss';s.textContent=css;document.head.appendChild(s);}
 document.querySelectorAll('img:not([loading])').forEach(function(i){i.loading='lazy';i.decoding='async'});
 var m=/property-(\d+)/.exec(location.hash||'');
 var host=document.getElementById('propertyDetail');
 if(m&&host){var p=all()[+m[1]-1];if(p){var L=lang(),o=offer(p),ar=L==='ar';
  var el=document.getElementById('emuData');if(!el){el=document.createElement('section');el.id='emuData';host.appendChild(el);}
  var cells=[[ar?'الحالة':'Status',ar?p.statusAr:p.statusEn],[ar?'النوع':'Type',ar?p.typeAr:p.typeEn],[ar?'المنطقة':'Area',ar?p.areaAr:p.areaEn],[ar?'المساحة':'Size',p.m2+' m²'],[ar?'الغرف':'Rooms',p.rooms],[ar?'الحمامات':'Bathrooms',p.baths],[ar?'الطابق':'Floor',ar?p.floorAr:p.floorEn],[ar?'المواقف':'Parking',p.parking]];
  el.innerHTML='<h3>'+esc(ar?p.titleAr:p.titleEn)+'</h3><div>'+(o?'<span class="old">'+money(p.price)+'</span>':'')+'<span class="price">'+money(o?o.final:p.price)+' '+(ar?'ريال عُماني':'OMR')+'</span> '+(o?'<span class="badge">'+(ar?'عرض خصم ':'Offer −')+o.pct+'%</span>':'')+'<div class="note">'+esc(ar?p.perAr:p.perEn)+(o&&o.end?' · '+(ar?'ينتهي العرض: ':'Offer ends: ')+new Date(o.end).toLocaleString(ar?'ar-OM':'en-GB')+' <span id="emuCount"></span>':'')+'</div></div>'
  +'<div class="grid">'+cells.map(function(c){return '<div class="cell"><b>'+esc(c[0])+'</b>'+esc(c[1])+'</div>'}).join('')+'</div>'
  +'<p>'+esc(ar?p.descAr:p.descEn)+'</p><div>'+String(ar?p.featAr:p.featEn).split(/[,،]/).map(function(f){return '<span class="chip">'+esc(f.trim())+'</span>'}).join('')+'</div>'
  +'<p class="note">'+(ar?'بيانات وسعر توضيحيان قابلان للتعديل من لوحة تحكم المالك، ويُعتمد السعر النهائي عند التواصل.':'Illustrative details and price, editable by the owner in the dashboard; final price confirmed on contact.')+'</p>';
  if(o&&o.end){var cd=document.getElementById('emuCount');var tick=function(){var ms=new Date(o.end)-Date.now();if(ms<=0){render();return}var h=Math.floor(ms/36e5),mi=Math.floor(ms%36e5/6e4);if(cd)cd.textContent='('+(ar?'متبقٍ ':'')+h+'h '+mi+'m'+(ar?'':' left')+')'};tick();setInterval(tick,60000);}
 }}
 /* About section + nav link */
 if(!document.getElementById('about')&&document.getElementById('why')){var L2=lang(),a=document.createElement('section');a.id='about';a.style.cssText='max-width:1100px;margin:40px auto;padding:28px 20px;text-align:center';
  a.innerHTML='<h2>'+(L2==='ar'?'من نحن':'About us')+'</h2><p style="line-height:2;max-width:760px;margin:auto">'+(L2==='ar'?'إعمار مسقط المتحدة شركة عقارية في الخوير، مسقط — نبيع ونشتري ونؤجّر وندير العقارات في أحياء مسقط، بتقييم 4.9 من 172 مراجعة على Google، ونرافقك من أول استفسار حتى استلام المفتاح.':'Emaar Muscat United is a real-estate company in Al Khuwair, Muscat — we sell, buy, rent and manage property across Muscat, rated 4.9 from 172 Google reviews, with you from first enquiry to handover.')+'</p><p><a href="#contact" style="background:#c2a05a;color:#10202e;padding:12px 26px;border-radius:999px;font-weight:800;text-decoration:none">'+(L2==='ar'?'تواصل معنا':'Contact us')+'</a></p>';
  var why=document.getElementById('why');why.parentNode.insertBefore(a,why.nextSibling);}
}
function syncRemote(){var url=localStorage.getItem('emu_supabase_url'),key=localStorage.getItem('emu_supabase_anon');
 if(!url||!key)return;fetch(url.replace(/\/$/,'')+'/rest/v1/property_overrides?select=id,data',{headers:{apikey:key,Authorization:'Bearer '+key}})
 .then(function(r){return r.ok?r.json():[]}).then(function(rows){if(!rows.length)return;var o=overrides();rows.forEach(function(r){o[r.id]=r.data});localStorage.setItem(KEY,JSON.stringify(o));render();}).catch(function(){});}
window.addEventListener('hashchange',function(){setTimeout(render,80)});
new MutationObserver(function(){render()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){render();syncRemote()});else{render();syncRemote()}
setTimeout(render,600);setTimeout(render,1800);setInterval(render,30000);
})();
