/* Case study contents list: marks the link of the section being read.
   A section counts as "being read" once its top passes a line 30% down
   the screen. */
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll(".case-nav__list a"));
  if (!links.length) return;

  var sections = links.map(function (link) {
    return document.querySelector(link.getAttribute("href"));
  });

  function update() {
    var line = window.innerHeight * 0.3;
    var current = 0;
    sections.forEach(function (section, i) {
      if (section && section.getBoundingClientRect().top <= line) current = i;
    });
    // at the very bottom, mark the last section
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = sections.length - 1;
    links.forEach(function (link, i) {
      if (i === current) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  var ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { update(); ticking = false; });
  }, { passive: true });
  window.addEventListener("resize", update);
  update();
})();
