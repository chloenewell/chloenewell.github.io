// Portfolio analytics only; exclude student-facing and legacy paths.
(function () {
  var path = window.location.pathname;
  if (!/^\/(?:$|(?:index|about|blog|k12|adult|systems)\.html$|(?:case-studies|blog)\/[^/]+\.html$)/.test(path)) return;
  if (window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', 'G-8J4Q5DTF9P', {allow_google_signals: false, allow_ad_personalization_signals: false});
  var tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=G-8J4Q5DTF9P';
  document.head.appendChild(tag);
})();

(function () {
  // Header shadow + mobile menu
  var header = document.querySelector('.site-header');
  addEventListener('scroll', function () { header && header.classList.toggle('scrolled', scrollY > 8); }, { passive: true });
  var menuBtn = document.querySelector('.menu-btn'), links = document.querySelector('.nav-links');
  if (menuBtn) menuBtn.addEventListener('click', function () {
    var open = links.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', open);
  });

  // Reveal on scroll
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .12, rootMargin: '0px 0px -40px 0px' }) : null;
  document.querySelectorAll('.reveal').forEach(function (el) { io ? io.observe(el) : el.classList.add('in'); });

  // Count-up metrics
  var cio = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return; cio.unobserve(e.target);
      var el = e.target, end = parseFloat(el.dataset.count), pre = el.dataset.pre || '', suf = el.dataset.suf || '', t0 = null;
      function f(t) { t0 = t0 || t; var p = Math.min((t - t0) / 1400, 1), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
        el.textContent = pre + v + suf; if (p < 1) requestAnimationFrame(f); }
      requestAnimationFrame(f);
    });
  }, { threshold: .5 }) : null;
  document.querySelectorAll('[data-count]').forEach(function (el) { cio && cio.observe(el); });

  // Reel
  var reel = document.querySelector('.reel');
  if (reel) {
    var slides = reel.querySelectorAll('.reel-slide'), ticks = reel.querySelectorAll('.reel-tick i'), btn = reel.querySelector('.reel-play');
    var i = 0, dur = 5200, start = performance.now(), playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    var icoPause = '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><rect x="3" y="2" width="3.5" height="12" rx="1"/><rect x="9.5" y="2" width="3.5" height="12" rx="1"/></svg>';
    var icoPlay = '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M4 2.5v11l9.5-5.5z"/></svg>';
    function show(n) {
      slides[i].classList.remove('active'); ticks.forEach(function (t, k) { t.style.width = k < n ? '100%' : '0'; });
      i = (n + slides.length) % slides.length; if (i === 0) ticks.forEach(function (t) { t.style.width = '0'; });
      slides[i].classList.add('active'); start = performance.now();
    }
    function loop(now) {
      if (playing) { var p = (now - start) / dur; ticks[i].style.width = Math.min(p, 1) * 100 + '%'; if (p >= 1) show(i + 1); }
      requestAnimationFrame(loop);
    }
    btn.innerHTML = playing ? icoPause : icoPlay;
    btn.addEventListener('click', function () { playing = !playing; start = performance.now() - (parseFloat(ticks[i].style.width) || 0) / 100 * dur; btn.innerHTML = playing ? icoPause : icoPlay; btn.setAttribute('aria-label', playing ? 'Pause reel' : 'Play reel'); });
    reel.querySelectorAll('.reel-tick').forEach(function (t, k) { t.addEventListener('click', function () { show(k); }); });
    requestAnimationFrame(loop);
  }

  // Testimonials
  var quotes = document.querySelectorAll('.quote');
  if (quotes.length) {
    var nav = document.querySelector('.quote-nav'), q = 0, timer;
    quotes.forEach(function (_, k) { var b = document.createElement('button'); b.setAttribute('aria-label', 'Show quote ' + (k + 1)); b.onclick = function () { go(k); reset(); }; nav.appendChild(b); });
    function go(n) { quotes[q].classList.remove('active'); nav.children[q].classList.remove('active'); q = (n + quotes.length) % quotes.length; quotes[q].classList.add('active'); nav.children[q].classList.add('active'); }
    function reset() { clearInterval(timer); timer = setInterval(function () { go(q + 1); }, 7000); }
    go(0); reset();
  }

  // Lightbox: any element with data-gallery="img|caption;;img|caption" or data-full
  var lb = document.createElement('div'); lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
  lb.innerHTML = '<span class="n"></span><button class="x" aria-label="Close">×</button><button class="prev" aria-label="Previous">‹</button><img alt=""><div class="cap"></div><button class="nxt" aria-label="Next">›</button>';
  document.body.appendChild(lb);
  var items = [], li = 0, lastFocus;
  function render() { var it = items[li]; lb.querySelector('img').src = it[0]; lb.querySelector('img').alt = it[1].replace(/<[^>]+>/g, ''); lb.querySelector('.cap').innerHTML = it[1]; lb.querySelector('.n').textContent = (li + 1) + ' / ' + items.length; lb.querySelector('.prev').style.display = lb.querySelector('.nxt').style.display = items.length > 1 ? '' : 'none'; }
  function open(list, n) { items = list; li = n || 0; lastFocus = document.activeElement; render(); lb.classList.add('open'); document.body.style.overflow = 'hidden'; lb.querySelector('.x').focus(); }
  function close() { lb.classList.remove('open'); document.body.style.overflow = ''; lastFocus && lastFocus.focus(); }
  lb.querySelector('.x').onclick = close;
  lb.querySelector('.prev').onclick = function () { li = (li - 1 + items.length) % items.length; render(); };
  lb.querySelector('.nxt').onclick = function () { li = (li + 1) % items.length; render(); };
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  addEventListener('keydown', function (e) { if (!lb.classList.contains('open')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') lb.querySelector('.prev').click(); if (e.key === 'ArrowRight') lb.querySelector('.nxt').click(); });
  document.querySelectorAll('[data-gallery]').forEach(function (el) {
    el.addEventListener('click', function () {
      open(el.dataset.gallery.split(';;').map(function (s) { return s.split('|'); }), 0);
    });
  });
})();
