/* Small usability helpers: back-to-top button and current-section highlighting.
   The pages work without this file; it only adds conveniences. */
(function () {
  'use strict';
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');
  function glide() { return still.matches ? 'auto' : 'smooth'; }

  // Back to top
  var top = document.createElement('button');
  top.type = 'button';
  top.className = 'to-top';
  top.setAttribute('aria-label', 'Back to top');
  top.title = 'Back to top';
  top.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M12 19V6M6 12l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  top.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: glide() });
    var home = document.querySelector('.site-title a');
    if (home) home.focus({ preventScroll: true });
  });
  document.body.appendChild(top);

  // Highlight the section being read in a sticky section bar
  var bar = document.querySelector('.is-sticky-nav');
  var links = bar ? [].slice.call(bar.querySelectorAll('a[href^="#"]')) : [];
  var parts = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  var active = null, picked = null;

  function mark(link) {
    if (link === active) return;
    if (active) active.removeAttribute('aria-current');
    active = link;
    if (!link) return;
    link.setAttribute('aria-current', 'true');
    if (bar.scrollWidth > bar.clientWidth) {
      bar.scrollTo({ left: link.offsetLeft - (bar.clientWidth - link.offsetWidth) / 2, behavior: glide() });
    }
  }

  function update() {
    waiting = false;
    top.classList.toggle('is-visible', window.scrollY > window.innerHeight);
    if (!bar) return;
    if (picked) { mark(picked); return; }
    var line = bar.offsetHeight + 40, best = null, bestTop = -Infinity;
    parts.forEach(function (el, i) {
      if (!el) return;
      var y = el.getBoundingClientRect().top;
      // Sections that sit side by side share a row: keep the first of them.
      if (y <= line && y > bestTop + 8) { best = links[i]; bestTop = y; }
    });
    mark(best);
  }

  links.forEach(function (a) { a.addEventListener('click', function () { picked = a; mark(a); }); });
  ['wheel', 'touchmove', 'keydown'].forEach(function (e) {
    window.addEventListener(e, function (ev) {
      if (e === 'keydown' && (ev.key === 'Enter' || ev.key === 'Tab')) return;
      picked = null;
    }, { passive: true });
  });
  top.addEventListener('click', function () { picked = null; });

  var waiting = false;
  function queue() { if (!waiting) { waiting = true; window.requestAnimationFrame(update); } }
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  update();
})();
