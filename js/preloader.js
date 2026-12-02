/* Preloader (first visit only, see the script in index.html's head):
   the flower and name animate in on navy, then the panel slides up once
   the page has loaded. It never holds the page longer than MAX_WAIT. */
(function () {
  var root = document.documentElement;
  if (!root.classList.contains("is-loading")) return;

  var preloader = document.querySelector(".preloader");
  var panel = preloader.querySelector(".preloader__panel");

  var MIN_DURATION = 1400; // let the flower and name finish
  var MAX_WAIT = 2500;
  var start = performance.now();
  var done = false;

  function finish() {
    if (done) return;
    done = true;
    try { sessionStorage.setItem("preloader-seen", "1"); } catch (e) {}
    root.classList.add("is-loaded");
    panel.addEventListener("transitionend", function (event) {
      if (event.target !== panel) return;
      root.classList.remove("is-loading");
      preloader.remove();
    });
  }

  function whenReady() {
    var wait = Math.max(0, MIN_DURATION - (performance.now() - start));
    setTimeout(finish, wait);
  }

  Promise.all([
    document.fonts ? document.fonts.ready : Promise.resolve(),
    new Promise(function (resolve) {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", resolve, { once: true });
    })
  ]).then(whenReady);
  setTimeout(finish, MAX_WAIT);
})();
