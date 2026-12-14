(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var base = document.querySelector('script[src$="site.js"]');
  var prefix = base ? base.getAttribute('src').replace(/js\/site\.js$/, '') : '';

  // Scroll reveal: sections and cards fade in as they enter the screen.
  // Content stays visible if JavaScript is off or reduced motion is on.
  if (!reduce && 'IntersectionObserver' in window) {
    var targets = document.querySelectorAll('.tile, .work-card, .timeline li, .connect-card, .edu-grid > *, .figs figure, main section > h2');
    document.documentElement.classList.add('js-reveal');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(function (el, i) {
      el.classList.add('reveal');
      el.style.transitionDelay = (i % 4) * 0.08 + 's';
      io.observe(el);
    });
  }

  // Back to top button: appears after scrolling down on longer pages.
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'to-top';
  btn.setAttribute('aria-label', 'Back to top');
  btn.innerHTML = '&uarr;';
  document.body.appendChild(btn);
  var ticking = false;
  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        btn.classList.toggle('show', window.scrollY > 600);
        ticking = false;
      });
      ticking = true;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });
  onScroll();

  var css = document.createElement('style');
  css.textContent =
    '.js-reveal .reveal{opacity:0;transform:translateY(16px);transition:opacity .6s ease,transform .6s ease}' +
    '.js-reveal .reveal.in{opacity:1;transform:none}' +
    '.to-top{position:fixed;right:1rem;bottom:1rem;z-index:2147483000;width:44px;height:44px;border-radius:50%;border:0;background:#394831;color:#ECE8E5;font-size:1.25rem;line-height:44px;text-align:center;cursor:pointer;box-shadow:0 4px 14px rgba(57,72,49,.25);opacity:0;transform:translateY(8px);transition:opacity .3s ease,transform .3s ease;pointer-events:none}' +
    '.to-top.show{opacity:1;transform:none;pointer-events:auto}' +
    '.to-top:hover,.to-top:focus-visible{background:#5B7856}' +
    '@media (prefers-reduced-motion: reduce){.to-top{transition:none}}';
  document.head.appendChild(css);
})();
