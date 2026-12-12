/* "How the work goes up the ladder": on phones, one role per screen. Tabs and arrows move the carousel; swiping scrolls it. */
(function () {
  document.querySelectorAll('[data-ladder]').forEach(function (box) {
    var track = box.querySelector('.lad');
    var cards = Array.prototype.slice.call(track.children);
    var tabs = box.querySelectorAll('.lad-tab');
    var prev = box.querySelector('[data-lad="prev"]');
    var next = box.querySelector('[data-lad="next"]');
    var cur = 0;
    function show(i) {
      i = Math.max(0, Math.min(cards.length - 1, i));
      track.scrollTo({ left: cards[i].offsetLeft - track.offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
    function mark() {
      var x = track.scrollLeft, best = 0, d = Infinity;
      cards.forEach(function (c, i) { var e = Math.abs(c.offsetLeft - track.offsetLeft - x); if (e < d) { d = e; best = i; } });
      cur = best;
      tabs.forEach(function (t, i) { t.setAttribute('aria-current', i === cur ? 'true' : 'false'); });
      if (prev) prev.disabled = cur === 0;
      if (next) next.disabled = cur === cards.length - 1;
    }
    tabs.forEach(function (t, i) { t.addEventListener('click', function () { show(i); }); });
    if (prev) prev.addEventListener('click', function () { show(cur - 1); });
    if (next) next.addEventListener('click', function () { show(cur + 1); });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); show(cur + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(cur - 1); }
    });
    var t;
    track.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(mark, 60); }, { passive: true });
    mark();
  });
})();
