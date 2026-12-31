/* Dashboard repair: single-language labels, clean customer journeys, responsive layout. */
(function () {
  'use strict';
  var PAIRS = [
    ['لوحة تحكم إعمار مسقط المتحدة','Emaar Muscat United Dashboard'],
    ['تحرير العقارات','Edit Properties'],['إعدادات المالك','Owner Settings'],
    ['إدارة علاقات العملاء','Customer Relationship Management'],
    ['رحلات العملاء','Customer Journeys'],['أحدث الرحلات','Latest Journeys'],
    ['شهادات العملاء','Customer Testimonials'],['آراء العملاء','Customer Reviews'],
    ['اختر عقارًا','Choose a property'],['اختر عقاراً','Choose a property'],
    ['العنوان بالعربية','Title (Arabic)'],['العنوان بالإنجليزية','Title (English)'],
    ['الوصف بالعربية','Description (Arabic)'],['الوصف بالإنجليزية','Description (English)'],
    ['الموقع بالعربية','Location (Arabic)'],['الموقع بالإنجليزية','Location (English)'],
    ['العنوان عربي','Title (Arabic)'],['العنوان إنجليزي','Title (English)'],
    ['الوصف عربي','Description (Arabic)'],['الوصف إنجليزي','Description (English)'],
    ['الموقع عربي','Location (Arabic)'],['الموقع إنجليزي','Location (English)'],
    ['السعر','Price'],['المساحة','Area'],['عدد الغرف','Bedrooms'],['غرف النوم','Bedrooms'],
    ['الحمامات','Bathrooms'],['الصورة','Image'],['رابط الصورة','Image URL'],
    ['رابط واتساب','WhatsApp Link'],['رابط الخريطة','Map Link'],['التصنيف','Category'],
    ['الحالة','Status'],['مميز','Featured'],['منشور','Published'],
    ['اسم المالك','Owner Name'],['البريد الإلكتروني','Email'],['رقم الهاتف','Phone Number'],
    ['الهاتف','Phone'],['الواتساب','WhatsApp'],['العنوان','Address'],['المدينة','City'],
    ['ساعات العمل','Working Hours'],['حفظ','Save'],['حفظ التغييرات','Save Changes'],
    ['إضافة عقار','Add Property'],['حذف العقار','Delete Property'],['تحديث','Refresh'],
    ['اسم العميل','Customer Name'],['الاسم','Name'],['العقار المطلوب','Requested Property'],
    ['العقار','Property'],['الميزانية','Budget'],['ملاحظات','Notes'],['المصدر','Source'],
    ['إضافة عميل','Add Customer'],['حذف','Delete'],['تعديل','Edit'],['بحث','Search'],
    ['زائر غير مسجل','Guest Visitor'],['عميل مسجل','Registered Customer'],
    ['نقرة','Click'],['مشاهدة قسم','Section Viewed'],['الرئيسية','Home'],
    ['العقارات','Properties'],['من نحن','About Us'],['تواصل معنا','Contact Us'],
    ['الخدمات','Services'],['الأسئلة الشائعة','FAQ'],['العربية','Arabic'],['الإنجليزية','English'],
    ['حذف أحداث الاختبار','Delete Test Events'],['إجمالي الأحداث','Total Events'],
    ['آخر نشاط','Last Activity'],['الأقسام التي زارها','Sections Visited'],
    ['العقارات التي شاهدها','Properties Viewed'],['الأسعار التي شاهدها','Prices Seen'],
    ['اختياراته','Choices Made'],['اللغة','Language'],['العميل','Customer']
  ];
  var MAP = {};
  PAIRS.forEach(function (p) { MAP[p[0]] = p; MAP[p[1]] = p; });
  var SECTIONS = {home:['الرئيسية','Home'],properties:['العقارات','Properties'],about:['من نحن','About Us'],contact:['تواصل معنا','Contact Us'],services:['الخدمات','Services'],faq:['الأسئلة الشائعة','FAQ'],testimonials:['آراء العملاء','Reviews'],hero:['الرئيسية','Home']};
  function lang() {
    var l = '';
    try { l = localStorage.getItem('emu-lang') || ''; } catch (e) {}
    l = (l || document.documentElement.lang || 'ar').toLowerCase();
    return l.indexOf('en') === 0 ? 'en' : 'ar';
  }
  function t(ar, en) { return lang() === 'en' ? en : ar; }
  function isAr(s) { return /[\u0600-\u06FF]/.test(s); }
  function clean(s) { return s.replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, '').trim(); }
  function translatePart(s) {
    var c = clean(s);
    if (!c || c === '{}') return '';
    if (MAP[c]) return lang() === 'en' ? MAP[c][1] : MAP[c][0];
    if (c === 'click') return t('نقرة','Click');
    if (c === 'section_view') return t('مشاهدة قسم','Section Viewed');
    if (c === 'ar') return t('العربية','Arabic');
    if (c === 'en') return t('الإنجليزية','English');
    if (SECTIONS[c]) return lang() === 'en' ? SECTIONS[c][1] : SECTIONS[c][0];
    if (/^\{.*\}$/.test(c)) return '';
    return s.trim();
  }
  function translateText(raw) {
    var s = raw.trim();
    if (!s) return raw;
    var lead = raw.match(/^\s*/)[0], tail = raw.match(/\s*$/)[0];
    var c = clean(s);
    if (MAP[c]) return lead + (lang() === 'en' ? MAP[c][1] : MAP[c][0]) + tail;
    if (s.indexOf(' · ') > -1) {
      var parts = s.split(' · ').map(function (x) { return x.trim(); });
      if (parts.length === 2) {
        var a = clean(parts[0]), b = clean(parts[1]);
        var priceLike = /[0-9]/.test(a) || /[0-9]/.test(b);
        if (!priceLike && isAr(a) !== isAr(b)) {
          var arPart = isAr(a) ? a : b, enPart = isAr(a) ? b : a;
          return lead + (lang() === 'en' ? enPart : arPart) + tail;
        }
      }
      var mapped = parts.map(translatePart).filter(Boolean);
      if (mapped.join(' · ') !== s) return lead + mapped.join(' · ') + tail;
    }
    var single = translatePart(s);
    return single && single !== s ? lead + single + tail : raw;
  }
  function injectCss() {
    if (document.getElementById('df-style')) return;
    var st = document.createElement('style');
    st.id = 'df-style';
    st.textContent = [
      'html,body{overflow-x:hidden!important;max-width:100%!important}',
      '*{box-sizing:border-box}',
      '#app{width:auto!important;max-width:none!important;min-height:0!important;padding:20px!important}',
      '@media(min-width:1024px){#app{margin-inline-start:272px!important;padding:24px 28px!important}}',
      '@media(max-width:1023px){#app{margin-inline-start:0!important;padding:16px!important}}',
      '#app>section,#app>div,.card,section,article{height:auto!important;max-height:none!important;min-height:0!important;overflow:visible!important}',
      '#app>*{margin-top:0;margin-bottom:20px;max-width:100%}',
      'h1,h2,h3,h4,label,button{overflow-wrap:break-word;white-space:normal}',
      'img,canvas,video{max-width:100%!important;height:auto}',
      'canvas{max-height:340px}',
      '.grid{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))!important;gap:16px!important}',
      '#emuFields{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(230px,1fr))!important;gap:16px!important}',
      '#emuFields label,#emuEditor label,#emuCrm label{display:flex!important;flex-direction:column;gap:6px;font-size:14px;font-weight:600;min-width:0}',
      '#emuFields label:has(textarea),#emuFields label:has(input[type=url]){grid-column:1/-1}',
      'input,select,textarea{min-height:46px!important;width:100%!important;max-width:100%!important;font-size:16px!important;padding:10px 12px!important;border-radius:10px}',
      'textarea{min-height:110px!important;resize:vertical}',
      'button{min-height:44px;padding:10px 16px}',
      '#emuEditor,#emuCrm{width:100%!important;max-width:none!important;padding:20px!important}',
      '.df-controls{display:flex;flex-wrap:wrap;gap:12px;margin:16px 0}',
      '.df-controls input{flex:2 1 220px}.df-controls select{flex:1 1 180px}',
      '.df-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px}',
      '.df-card{border:1px solid rgba(212,175,55,.35);border-radius:16px;padding:18px;background:rgba(255,255,255,.04);min-width:0}',
      '.df-card h3{margin:0 0 6px;font-size:18px}.df-meta{opacity:.85;font-size:14px;margin-bottom:12px}',
      '.df-row{margin:10px 0}.df-row b{display:block;margin-bottom:6px;font-size:13px;opacity:.85}',
      '.df-chip{display:inline-block;margin:0 4px 6px 0;padding:5px 10px;border-radius:999px;background:rgba(212,175,55,.16);font-size:13px;max-width:100%;overflow-wrap:break-word}',
      '.df-pager{display:flex;align-items:center;gap:12px;justify-content:center;margin-top:18px;flex-wrap:wrap}',
      '@media(max-width:640px){#emuFields{grid-template-columns:1fr!important}.df-grid{grid-template-columns:1fr}#app{padding:12px!important}#emuEditor,#emuCrm{padding:14px!important}}',
      '@media(min-width:641px) and (max-width:1023px){#emuFields{grid-template-columns:repeat(2,1fr)!important}.df-grid{grid-template-columns:repeat(2,1fr)}}'
    ].join('\n');
    document.head.appendChild(st);
  }
  function hideSupabase() {
    ['emuSbUrl','emuSbKey'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) { var w = el.closest('label') || el.parentElement; if (w) w.style.display = 'none'; el.style.display = 'none'; }
    });
    document.querySelectorAll('label').forEach(function (l) {
      if (/supabase/i.test(l.textContent)) l.style.display = 'none';
    });
  }
  function translatePage() {
    document.title = t('لوحة تحكم إعمار مسقط المتحدة','Emaar Muscat United Dashboard');
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        if (!p || p.closest('script,style,textarea,.df-j')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (n) { var v = translateText(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; });
    document.querySelectorAll('input[placeholder],textarea[placeholder]').forEach(function (el) {
      el.placeholder = translateText(el.placeholder);
    });
    document.querySelectorAll('option').forEach(function (o) { o.textContent = translateText(o.textContent); });
  }
  var groups = null, page = 1, query = '', filter = 'all', lastLang = '';
  function parseEvents(items) {
    var evs = [];
    items.forEach(function (el) {
      var m = el.textContent.trim().match(/(\d{4}-\d{2}-\d{2}T[\d:.]+Z)\s*·\s*(\w+)\s*·\s*(\{[\s\S]*\})\s*·\s*([^·]+?)\s*·\s*([a-z]{2})\s*$/);
      if (!m) return;
      var data = {};
      try { data = JSON.parse(m[3]); } catch (e) {}
      evs.push({ time: new Date(m[1]), type: m[2], data: data, visitor: m[4].trim(), lang: m[5] });
    });
    evs.sort(function (a, b) { return a.time - b.time; });
    var out = [], cur = null;
    evs.forEach(function (ev) {
      if (!cur || cur.visitor !== ev.visitor || cur.lang !== ev.lang || ev.time - cur.last > 3600000) {
        cur = { visitor: ev.visitor, lang: ev.lang, first: ev.time, last: ev.time, events: [], sections: [], choices: [], properties: [], prices: [] };
        out.push(cur);
      }
      cur.last = ev.time; cur.events.push(ev);
      var d = ev.data || {};
      if (d.section) { var s = SECTIONS[d.section] ? (ev.lang === 'en' ? SECTIONS[d.section][1] : SECTIONS[d.section][0]) : d.section; if (cur.sections.indexOf(s) < 0) cur.sections.push(s); }
      if (d.text) { var c = clean(String(d.text)).slice(0, 70); if (c && cur.choices.indexOf(c) < 0) cur.choices.push(c); }
      var prop = d.property || d.propertyTitle || d.title || d.name || d.propertyId;
      if (prop && cur.properties.indexOf(String(prop)) < 0) cur.properties.push(String(prop));
      var price = d.price || (d.text && (String(d.text).match(/[\d,]+\s*(?:OMR|ر\.ع)/) || [])[0]);
      if (price && cur.prices.indexOf(String(price)) < 0) cur.prices.push(String(price));
    });
    out.forEach(function (g, i) { g.n = i + 1; });
    return out.reverse();
  }
  function esc(s) { return String(s).replace(/[&<>\"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function chips(list, empty) {
    if (!list.length) return '<span class="df-chip">' + esc(empty) + '</span>';
    var shown = list.slice(0, 8).map(function (x) { return '<span class="df-chip">' + esc(x) + '</span>'; }).join('');
    if (list.length > 8) shown += '<span class="df-chip">+' + (list.length - 8) + '</span>';
    return shown;
  }
  function renderJourneys(box) {
    var filtered = groups.filter(function (g) {
      if (filter === 'click' && !g.events.some(function (e) { return e.type === 'click'; })) return false;
      if (filter === 'section' && !g.events.some(function (e) { return e.type === 'section_view'; })) return false;
      if (filter === 'property' && !g.properties.length && !g.prices.length) return false;
      if (query) {
        var hay = (g.visitor + ' ' + g.sections.join(' ') + ' ' + g.choices.join(' ') + ' ' + g.properties.join(' ')).toLowerCase();
        if (hay.indexOf(query.toLowerCase()) < 0) return false;
      }
      return true;
    });
    var per = 6, pages = Math.max(1, Math.ceil(filtered.length / per));
    if (page > pages) page = pages;
    var slice = filtered.slice((page - 1) * per, page * per);
    var fmt = new Intl.DateTimeFormat(lang() === 'en' ? 'en-GB' : 'ar-OM', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Dubai' });
    var html = '<div class="df-controls">' +
      '<input type="search" id="df-q" placeholder="' + t('ابحث عن عميل أو قسم أو اختيار','Search customer, section or choice') + '" value="' + esc(query) + '">' +
      '<select id="df-f">' +
      '<option value="all">' + t('كل العملاء','All customers') + '</option>' +
      '<option value="click">' + t('من قاموا باختيارات','Made choices') + '</option>' +
      '<option value="section">' + t('من زاروا أقسامًا','Visited sections') + '</option>' +
      '<option value="property">' + t('من شاهدوا عقارات أو أسعارًا','Viewed properties or prices') + '</option></select></div>';
    if (!slice.length) html += '<p>' + t('لا توجد نتائج مطابقة.','No matching customers.') + '</p>';
    html += '<div class="df-grid">' + slice.map(function (g) {
      var name = MAP[clean(g.visitor)] ? (lang() === 'en' ? MAP[clean(g.visitor)][1] : MAP[clean(g.visitor)][0]) : g.visitor;
      return '<article class="df-card"><h3>' + esc(name) + ' — ' + t('جلسة','Session') + ' ' + g.n + '</h3>' +
        '<div class="df-meta">' + t('اللغة','Language') + ': ' + (g.lang === 'en' ? t('الإنجليزية','English') : t('العربية','Arabic')) +
        ' · ' + g.events.length + ' ' + t('نشاطًا','activities') + '<br>' + t('آخر نشاط','Last activity') + ': ' + fmt.format(g.last) + '</div>' +
        '<div class="df-row"><b>' + t('الأقسام التي زارها','Sections visited') + '</b>' + chips(g.sections, t('لا أقسام مسجلة','No sections recorded')) + '</div>' +
        '<div class="df-row"><b>' + t('العقارات التي شاهدها','Properties viewed') + '</b>' + chips(g.properties, t('لم يشاهد عقارًا محددًا بعد','No specific property viewed yet')) + '</div>' +
        '<div class="df-row"><b>' + t('الأسعار التي شاهدها','Prices seen') + '</b>' + chips(g.prices, t('لا أسعار مسجلة','No prices recorded')) + '</div>' +
        '<div class="df-row"><b>' + t('اختياراته','Choices made') + '</b>' + chips(g.choices, t('لا اختيارات مسجلة','No choices recorded')) + '</div></article>';
    }).join('') + '</div>';
    html += '<div class="df-pager"><button type="button" id="df-prev"' + (page <= 1 ? ' disabled' : '') + '>' + t('السابق','Previous') + '</button>' +
      '<span>' + t('صفحة','Page') + ' ' + page + ' / ' + pages + ' · ' + filtered.length + ' ' + t('عميلًا','customers') + '</span>' +
      '<button type="button" id="df-next"' + (page >= pages ? ' disabled' : '') + '>' + t('التالي','Next') + '</button></div>';
    box.innerHTML = html;
    var q = box.querySelector('#df-q'), f = box.querySelector('#df-f');
    f.value = filter;
    q.addEventListener('input', function () { query = q.value; page = 1; var pos = q.selectionStart; renderJourneys(box); var nq = box.querySelector('#df-q'); nq.focus(); nq.setSelectionRange(pos, pos); });
    f.addEventListener('change', function () { filter = f.value; page = 1; renderJourneys(box); });
    var prev = box.querySelector('#df-prev'), next = box.querySelector('#df-next');
    if (prev) prev.onclick = function () { if (page > 1) { page--; renderJourneys(box); } };
    if (next) next.onclick = function () { if (page < pages) { page++; renderJourneys(box); } };
  }
  function fixJourneys() {
    var raw = Array.prototype.slice.call(document.querySelectorAll('li')).filter(function (li) {
      return !li.closest('.df-j') && /\d{4}-\d{2}-\d{2}T/.test(li.textContent) && /(section_view|click)/.test(li.textContent);
    });
    if (raw.length) {
      var heading = Array.prototype.slice.call(document.querySelectorAll('h1,h2,h3,h4')).filter(function (h) {
        return /رحلات العملاء|Customer Journeys|Client Journeys/.test(h.textContent);
      })[0];
      if (!heading) return;
      var box0 = heading.closest('section,article,.card') || heading.parentElement;
      groups = parseEvents(raw); page = 1;
      var del = Array.prototype.slice.call(box0.querySelectorAll('button')).filter(function (b) { return /حذف أحداث الاختبار|Delete Test Events/.test(b.textContent); })[0];
      Array.prototype.slice.call(box0.children).forEach(function (ch) { if (ch !== heading && ch !== del) ch.remove(); });
      var box = document.createElement('div');
      box.className = 'df-j';
      box0.appendChild(box);
      if (del) box0.appendChild(del);
      renderJourneys(box);
    } else if (groups && lastLang !== lang()) {
      var existing = document.querySelector('.df-j');
      if (existing) renderJourneys(existing);
    }
  }
  var observer = null, timer = null;
  function apply() {
    if (observer) observer.disconnect();
    try { injectCss(); hideSupabase(); fixJourneys(); translatePage(); lastLang = lang(); } catch (e) {}
    if (observer) observer.observe(document.body, { childList: true, subtree: true });
  }
  function start() {
    observer = new MutationObserver(function () { clearTimeout(timer); timer = setTimeout(apply, 500); });
    apply();
    [800, 2000, 4000].forEach(function (ms) { setTimeout(apply, ms); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* Refinements */
(function(){
var A={'العنوان عربي':['العنوان بالعربية','Title (Arabic)'],'Title EN':['العنوان بالإنجليزية','Title (English)'],'الحالة عربي':['الحالة بالعربية','Status (Arabic)'],'Status EN':['الحالة بالإنجليزية','Status (English)'],'النوع عربي':['النوع بالعربية','Type (Arabic)'],'Type EN':['النوع بالإنجليزية','Type (English)'],'المنطقة عربي':['المنطقة بالعربية','Area (Arabic)'],'Area EN':['المنطقة بالإنجليزية','Area (English)'],'الطابق عربي':['الطابق بالعربية','Floor (Arabic)'],'Floor EN':['الطابق بالإنجليزية','Floor (English)'],'نوع السعر عربي':['نوع السعر بالعربية','Price type (Arabic)'],'Price type EN':['نوع السعر بالإنجليزية','Price type (English)'],'المميزات عربي':['المميزات بالعربية','Features (Arabic)'],'Features EN':['المميزات بالإنجليزية','Features (English)'],'الوصف عربي':['الوصف بالعربية','Description (Arabic)'],'Description EN':['الوصف بالإنجليزية','Description (English)'],'نوع الخصم percent/amount':['نوع الخصم (نسبة أو مبلغ)','Discount type (percent or amount)'],'click':['نقرة','Click'],'section_view':['مشاهدة قسم','Section Viewed'],'Home':['الرئيسية','Home'],'الطلبات CRM':['طلبات العملاء','Customer Requests']};
function lang(){var l='';try{l=localStorage.getItem('emu-lang')||'';}catch(e){}return (l||document.documentElement.lang||'ar').indexOf('en')===0?'en':'ar';}
function fix(){
if(!document.getElementById('df-style2')){var st=document.createElement('style');st.id='df-style2';st.textContent='img{max-height:300px!important;object-fit:cover;width:100%}article *,section *{overflow:visible!important}article{line-height:1.5}';document.head.appendChild(st);}
var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),ns=[];while(w.nextNode())ns.push(w.currentNode);
ns.forEach(function(n){var p=n.parentElement;if(!p||p.closest('script,style,textarea'))return;var s=n.nodeValue.trim();if(!s)return;
if(A[s]){n.nodeValue=n.nodeValue.replace(s,lang()==='en'?A[s][1]:A[s][0]);return;}
if(/Supabase/.test(s)&&!p.closest('label'))n.nodeValue=n.nodeValue.replace(/Supabase/g,lang()==='en'?'the system':'النظام');
if(/·\s*\{\}\s*$/.test(s))n.nodeValue=n.nodeValue.replace(/\s*·\s*\{\}\s*$/,'');});
document.querySelectorAll('option').forEach(function(o){var s=o.textContent;if(s.indexOf(' / ')>-1){var parts=s.split(' / ');var num=(parts[0].match(/^\s*\d+\s*—\s*/)||[''])[0];var ar=parts[0].replace(/^\s*\d+\s*—\s*/,'').trim();o.textContent=num+(lang()==='en'?parts[1].trim():ar);}});
var sel=document.querySelector('#emuEditor select');
if(sel){var names=Array.prototype.map.call(sel.options,function(o){return o.textContent.replace(/^\s*\d+\s*—\s*/,'').trim();});
document.querySelectorAll('article').forEach(function(a){var h=a.querySelector('h3');if(h&&/العقارات والأسعار|Properties and Prices/.test(h.textContent)){var i=0,w2=document.createTreeWalker(a,NodeFilter.SHOW_TEXT),ns2=[];while(w2.nextNode())ns2.push(w2.currentNode);ns2.forEach(function(n){if(n.nodeValue.trim()==='—'&&names[i])n.nodeValue=names[i++];});}});}
}
setInterval(fix,1200);setTimeout(fix,600);
})();

(function(){
function lang(){var l='';try{l=localStorage.getItem('emu-lang')||'';}catch(e){}return (l||document.documentElement.lang||'ar').indexOf('en')===0?'en':'ar';}
function fix(){
if(!document.getElementById('df-style3')){var st=document.createElement('style');st.id='df-style3';st.textContent='#app>*{max-width:none!important;width:100%!important;margin-inline:0!important}.card{width:100%!important;max-width:none!important}#emuSbUrl,#emuSbKey,label:has(>#emuSbUrl),label:has(>#emuSbKey){display:none!important}div:has(>img[alt*="كورنيش"]){display:none!important}';document.head.appendChild(st);}
var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),ns=[];while(w.nextNode())ns.push(w.currentNode);
ns.forEach(function(n){var p=n.parentElement;if(!p||p.closest('script,style,textarea,input'))return;var s=n.nodeValue;
if(lang()==='ar'){if(/CRM/.test(s))n.nodeValue=s.replace(/CRM/g,'العملاء');if(/\blead\b/.test(s))n.nodeValue=n.nodeValue.replace(/\blead\b/g,'عميل جاد');}
if(p.closest('.df-card')&&s.indexOf(' · ')>-1){var parts=s.split(' · ');if(parts.length===2){var a=/[\u0600-\u06FF]/.test(parts[0]),b=/[\u0600-\u06FF]/.test(parts[1]);if(a!==b)n.nodeValue=lang()==='en'?(a?parts[1]:parts[0]):(a?parts[0]:parts[1]);}}
});
}
setInterval(fix,1200);setTimeout(fix,700);
})();

(function(){function fix(){if(!document.getElementById('df-style4')){var st=document.createElement('style');st.id='df-style4';st.textContent='#app section:has(img[alt*="كورنيش"]),#app div:has(>div>img[alt*="كورنيش"]){display:none!important}';document.head.appendChild(st);}document.querySelectorAll('.df-chip').forEach(function(c){if(c.textContent.length>48)c.textContent=c.textContent.slice(0,48)+'…';});}setInterval(fix,1200);setTimeout(fix,800);})();

(function(){
var P=[['المساحة m²','Area (m²)'],['الغرف','Bedrooms'],['المواقف','Parking'],['السعر (ر.ع)','Price (OMR)'],['قيمة الخصم','Discount value'],['بداية العرض','Offer start'],['نهاية العرض','Offer end'],['البريد','Email'],['نوع العقار','Property type'],['المنطقة','Area'],['التوقيت','Timing'],['التمويل','Financing'],['أسئلته','Their questions'],['الخطوة التالية','Next step'],['موعد المتابعة','Follow-up date'],['إضافة وتصنيف','Add & classify'],['إضافة عميلين تجريبيين (جاد + متردد)','Add two sample customers'],['حذف التجريبيين','Delete samples'],['لا عملاء بعد.','No customers yet.'],['قائمة الرسائل المجدولة','Scheduled messages'],['إضافة شهادة عميل حقيقية','Add a real customer testimonial'],['نص الشهادة','Testimonial text'],['نشر الشهادة','Publish testimonial'],['الاسم','Name'],['الرئيسية','Home'],['تعديل العقارات والأسعار والعروض','Edit properties, prices & offers'],['تصنيف ومتابعة العملاء','Customer classification & follow-up'],['إعدادات حساب المالك','Owner account settings'],['رحلات العملاء','Customer Journeys'],['حفظ ونشر','Save & publish'],['إعادة القيم التوضيحية','Reset'],['العقار','Property'],['تفعيل العرض','Offer active'],['الحمامات','Bathrooms']];
var M={};P.forEach(function(p){M[p[0]]=p;M[p[1]]=p;});
function lang(){var l='';try{l=localStorage.getItem('emu-lang')||'';}catch(e){}return (l||document.documentElement.lang||'ar').indexOf('en')===0?'en':'ar';}
function fix(){
var img=document.querySelector('#app img');
if(img){var el=img;for(var i=0;i<4&&el.parentElement;i++){el=el.parentElement;if(/SECURE OWNER|دخول آمن/.test(el.textContent)){el.style.display='none';break;}}}
var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),ns=[];while(w.nextNode())ns.push(w.currentNode);
ns.forEach(function(n){var p=n.parentElement;if(!p||p.closest('script,style,textarea'))return;var s=n.nodeValue.trim();if(M[s])n.nodeValue=n.nodeValue.replace(s,lang()==='en'?M[s][1]:M[s][0]);
if(lang()==='en'&&/مشترٍ جاد/.test(s))n.nodeValue='Serious = a ready buyer; hesitant = needs guidance and follow-up. Readiness is scored automatically and can be adjusted.';
if(lang()==='en'&&/لا رسائل مجدولة/.test(s))n.nodeValue='No scheduled messages. Sending requires the owner to connect an email provider.';});
var sel=document.querySelector('#emuEditor select');
if(sel){var names=Array.prototype.map.call(sel.options,function(o){return o.textContent.replace(/^\s*\d+\s*—\s*/,'').trim();});
document.querySelectorAll('article').forEach(function(a){if(/OMR/.test(a.textContent)){var i=0,w2=document.createTreeWalker(a,NodeFilter.SHOW_TEXT),ns2=[];while(w2.nextNode())ns2.push(w2.currentNode);ns2.forEach(function(n){if(n.nodeValue.trim()==='—'&&names[i])n.nodeValue=names[i++];});}});}
}
setInterval(fix,1200);setTimeout(fix,900);
})();

(function(){function fix(){if(!/تسجيل الخروج|Log out/.test(document.body.textContent))return;document.querySelectorAll('img').forEach(function(img){var el=img;for(var i=0;i<5&&el.parentElement;i++){el=el.parentElement;if(/SECURE OWNER|دخول آمن/.test(el.textContent)&&el.textContent.length<300){el.style.display='none';break;}}});}setInterval(fix,1200);setTimeout(fix,1000);})();

(function(){function fix(){if(!/خروج|Log out/.test(document.body.textContent))return;document.querySelectorAll('img').forEach(function(img){var el=img;for(var i=0;i<6&&el.parentElement;i++){el=el.parentElement;if(/SECURE OWNER|دخول آمن/.test(el.textContent)&&el.textContent.length<800){el.style.display='none';break;}}});}setInterval(fix,1200);setTimeout(fix,1000);})();

(function(){var st=document.createElement('style');st.textContent='section,article,.card,.df-j{max-width:100%!important}h2,h3{padding-inline:6px}';document.head.appendChild(st);})();

