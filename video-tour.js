/* Property video tour: turns the static .video-slot placeholder (cover image +
   decorative play ring, no <video> element) into a real, playable player on
   every property detail page, in Arabic and English, desktop and mobile.
   Clips: licensed, watermark-free Pexels stock (Kindel Media house interiors),
   used as illustrative tours until footage of each property is supplied. */
(function () {
  'use strict';
  var CLIPS = [7578547, 7578552, 7578555];
  function clipUrls(id) {
    var base = 'https://videos.pexels.com/video-files/' + id + '/' + id + '-';
    return [base + 'hd_1280_720_30fps.mp4', base + 'hd_1920_1080_30fps.mp4', base + 'uhd_3840_2160_30fps.mp4'];
  }
  var TXT = {
    ar: { play: 'تشغيل جولة الفيديو', tap: 'اضغط للتشغيل', note: '▶ اضغط على الفيديو أو زر التشغيل للمشاهدة، واستخدم أزرار التحكم للإيقاف والتقديم وملء الشاشة. مقطع توضيحي مرخّص من Pexels بلا علامة مائية، لحين توفر تصوير فعلي لهذا العقار.', err: 'تعذّر تحميل الفيديو، اضغط للمحاولة مجددًا.' },
    en: { play: 'Play the video tour', tap: 'Tap to play', note: '▶ Tap the video or the play button to watch; use the controls to pause, seek and go full screen. Licensed, watermark-free illustrative clip from Pexels until footage of this property is supplied.', err: 'The video could not load — tap to try again.' }
  };
  function lang() {
    var l = (document.documentElement.lang || '').toLowerCase();
    if (l.indexOf('en') === 0) return 'en';
    if (l.indexOf('ar') === 0) return 'ar';
    var label = document.getElementById('videoLabel');
    return label && /[A-Za-z]{3}/.test(label.textContent) ? 'en' : 'ar';
  }
  function propertyIndex() {
    var m = /property-(\d+)/.exec(location.hash || '');
    return m ? Math.max(0, parseInt(m[1], 10) - 1) : 0;
  }
  var css = '.video-slot{position:relative;cursor:pointer;background:#000}' +
    '.video-slot video.tour-video{width:100%;height:100%;min-height:220px;aspect-ratio:16/9;object-fit:cover;display:block;background:#000}' +
    '.tour-overlay{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:linear-gradient(180deg,rgba(0,0,0,.08),rgba(0,0,0,.38));border:0;width:100%;cursor:pointer;z-index:3;-webkit-tap-highlight-color:transparent}' +
    '.tour-overlay .tour-btn{width:88px;height:88px;min-width:88px;border-radius:50%;background:rgba(194,160,90,.95);color:#fff;display:flex;align-items:center;justify-content:center;font-size:34px;box-shadow:0 10px 30px rgba(0,0,0,.45);border:3px solid rgba(255,255,255,.9)}' +
    '.tour-overlay .tour-tap{background:rgba(0,0,0,.65);color:#fff;padding:8px 18px;border-radius:999px;font-size:16px;font-weight:700}' +
    '.tour-overlay:focus-visible{outline:3px solid #c2a05a;outline-offset:-3px}' +
    '.tour-note{margin:12px 2px 2px;font-size:14px;line-height:1.8;opacity:.92}' +
    '@media(max-width:640px){.tour-overlay .tour-btn{width:76px;height:76px;min-width:76px;font-size:30px}.video-slot video.tour-video{min-height:190px}}';
  function build() {
    var slot = document.querySelector('.video-slot');
    if (!slot) return;
    if (slot.dataset.tourReady) { sync(); return; }
    slot.dataset.tourReady = '1';
    if (!document.getElementById('tourCss')) {
      var st = document.createElement('style'); st.id = 'tourCss'; st.textContent = css;
      document.head.appendChild(st);
    }
    var cover = document.getElementById('videoCover');
    var video = document.createElement('video');
    video.className = 'tour-video'; video.controls = true; video.playsInline = true;
    video.setAttribute('playsinline', ''); video.setAttribute('webkit-playsinline', '');
    video.preload = 'metadata';
    if (cover && cover.src) video.poster = cover.src;
    var overlay = document.createElement('button');
    overlay.type = 'button'; overlay.className = 'tour-overlay';
    overlay.innerHTML = '<span class="tour-btn" aria-hidden="true">▶</span><span class="tour-tap"></span>';
    var note = document.createElement('p'); note.className = 'tour-note'; note.id = 'tourNote';
    slot.removeAttribute('role'); slot.removeAttribute('aria-label');
    slot.appendChild(video); slot.appendChild(overlay);
    if (slot.parentNode) slot.parentNode.insertBefore(note, slot.nextSibling);
    var state = { idx: -1, urls: [], urlIdx: 0 };
    slot._tour = { video: video, overlay: overlay, note: note, cover: cover, state: state };
    function load() {
      var idx = propertyIndex() % CLIPS.length;
      if (idx === state.idx && video.src) return;
      state.idx = idx; state.urls = clipUrls(CLIPS[idx]); state.urlIdx = 0;
      if (cover && cover.src) video.poster = cover.src;
      video.src = state.urls[0]; video.load();
      overlay.style.display = 'flex';
    }
    slot._tour.load = load;
    function play() {
      var p = video.play();
      if (p && p.catch) p.catch(function () { overlay.style.display = 'flex'; });
    }
    overlay.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); play(); });
    slot.addEventListener('click', function (e) { if (e.target === video && video.paused) play(); });
    video.addEventListener('playing', function () { overlay.style.display = 'none'; });
    video.addEventListener('pause', function () { overlay.style.display = 'flex'; });
    video.addEventListener('ended', function () { overlay.style.display = 'flex'; });
    video.addEventListener('error', function () {
      if (state.urlIdx < state.urls.length - 1) {
        state.urlIdx++; video.src = state.urls[state.urlIdx]; video.load(); play();
      } else { note.textContent = TXT[lang()].err; overlay.style.display = 'flex'; state.idx = -1; }
    }, true);
    load(); sync();
  }
  function sync() {
    var slot = document.querySelector('.video-slot');
    if (!slot || !slot._tour) return;
    var t = TXT[lang()], tour = slot._tour;
    tour.overlay.setAttribute('aria-label', t.play);
    var tap = tour.overlay.querySelector('.tour-tap');
    if (tap) tap.textContent = t.tap;
    tour.note.textContent = (tour.note.textContent === TXT.ar.err || tour.note.textContent === TXT.en.err) ? t.err : t.note;
    if (tour.cover && tour.cover.src && tour.video.paused && tour.video.currentTime === 0) tour.video.poster = tour.cover.src;
    if (tour.load) tour.load();
  }
  function init() {
    build();
    window.addEventListener('hashchange', function () { setTimeout(function () { build(); sync(); }, 60); });
    new MutationObserver(function () { build(); sync(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
    setInterval(function () { build(); sync(); }, 1500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
;(function(){var s=document.createElement('style');s.textContent='.video-slot>*:not(video):not(.tour-overlay){display:none!important}.tour-note{color:#f0e6cc!important}.video-slot{height:auto!important;min-height:0!important}';document.head.appendChild(s);})();
