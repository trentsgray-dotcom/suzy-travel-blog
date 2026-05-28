(function () {
  'use strict';

  var SELECTORS = [
    /* section eyebrows, titles, subtitles */
    '.sec-eye', '.sec-title', '.sec-sub',
    /* blog.html page header */
    '.page-header-eye', '.page-header-title', '.page-header-sub',
    /* index.html map filter row */
    '.filter-row',
    /* cards — staggered within their grid parent */
    '.blog-card', '.post-card',
    /* about.html */
    '.stat-card', '.stat', '.bio-p',
    /* newsletter */
    '.nl-eye', '.nl-title', '.nl-sub', '.nl-form',
    /* article pages — structural blocks only (not every paragraph) */
    '.post-lead',
    '.post-body > h2',
    '.post-figure',
    '.post-tips',
    '.post-body > blockquote',
    '.post-author-inner',
    '.post-back-link',
  ].join(', ');

  /* How many ms to stagger each sibling within the same parent */
  var STEP = 90;
  /* Cap so no element waits more than this before animating */
  var MAX_DELAY = 270;

  function init() {
    var els = Array.from(document.querySelectorAll(SELECTORS));
    if (!els.length) return;

    /* Assign each element its sibling index within its parent,
       so elements in the same row/group stagger one after another. */
    var parentIdx = new Map();
    els.forEach(function (el) {
      var p   = el.parentElement;
      var idx = parentIdx.has(p) ? parentIdx.get(p) : 0;
      parentIdx.set(p, idx + 1);
      el.dataset.revealIdx = idx;
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el    = entry.target;
        var idx   = parseInt(el.dataset.revealIdx || '0', 10);
        var delay = Math.min(idx * STEP, MAX_DELAY);
        el.style.setProperty('--reveal-delay', delay + 'ms');
        el.classList.add('revealed');
        observer.unobserve(el);
      });
    }, {
      threshold:  0.1,
      rootMargin: '0px 0px -30px 0px',
    });

    els.forEach(function (el) {
      /* Skip elements already visible in the viewport on page load —
         they render at full opacity immediately, no flash. */
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) return;

      el.classList.add('reveal');
      observer.observe(el);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}());
