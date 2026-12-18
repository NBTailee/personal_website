/* The site's only script. Everything here is an enhancement: the page works without it. */
(function () {
  var root = document.documentElement;

  // Theme toggle: explicit choice is saved; otherwise follow the OS.
  var toggle = document.querySelector('[data-theme-toggle]');
  if (toggle) {
    var dark = function () {
      var t = root.getAttribute('data-theme');
      return t ? t === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    };
    var sync = function () { toggle.setAttribute('aria-pressed', String(dark())); };
    toggle.hidden = false;
    sync();
    toggle.addEventListener('click', function () {
      var next = dark() ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      sync();
    });
  }

  // Masthead gets a rule once the page scrolls under it.
  var head = document.querySelector('.masthead');
  if (head) {
    var onScroll = function () { head.classList.toggle('is-scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Local time in Ho Chi Minh City.
  var clock = document.querySelector('[data-clock]');
  if (clock && window.Intl) {
    var fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: clock.getAttribute('data-tz') });
    var tick = function () { clock.textContent = fmt.format(new Date()) + ' GMT+7'; };
    tick();
    setInterval(tick, 15000);
  }

  // Reveal sections as they enter the viewport (CSS skips this under reduced motion).
  var items = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  // Copy-citation buttons.
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    var src = document.querySelector(btn.getAttribute('data-copy'));
    if (!src || !navigator.clipboard) return;
    btn.hidden = false;
    btn.addEventListener('click', function () {
      navigator.clipboard.writeText(src.innerText.trim()).then(function () {
        btn.textContent = 'Copied';
        setTimeout(function () { btn.textContent = 'Copy'; }, 1600);
      });
    });
  });
})();
