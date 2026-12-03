/* Email links on computers (mouse or trackpad) copy the address instead
   of opening a mail app: a "Click to copy" tooltip shows on hover, and
   the link's text (or a button's label) reads "Copied!" for a moment.
   Screen readers hear "Email address copied". On phones and tablets the
   mailto: link opens the mail app as usual, and it is also the fallback
   if copying isn't possible. */
(function () {
  var links = document.querySelectorAll('a[href^="mailto:"]');
  var desktop = window.matchMedia("(hover: hover) and (pointer: fine)");
  if (!links.length || !desktop.matches) return;

  var status = document.createElement("span");
  status.className = "visually-hidden";
  status.setAttribute("role", "status");
  document.body.appendChild(status);

  Array.prototype.forEach.call(links, function (link) {
    // the text that swaps to "Copied!" (wrapped so the tooltip survives)
    var target = link.querySelector(".button__label");
    if (!target) {
      target = document.createElement("span");
      target.textContent = link.textContent;
      link.textContent = "";
      link.appendChild(target);
    }
    var original = target.textContent;
    var timer;

    var tip = document.createElement("span");
    tip.className = "copy-tip";
    tip.setAttribute("aria-hidden", "true");
    tip.textContent = "Click to copy";
    link.classList.add("has-copy-tip");
    link.appendChild(tip);

    link.addEventListener("click", function (event) {
      var email = link.getAttribute("data-email") || link.getAttribute("href").replace(/^mailto:/, "").split("?")[0];
      if (!navigator.clipboard || !window.isSecureContext) return; // let mailto: open

      event.preventDefault();
      navigator.clipboard.writeText(email).then(function () {
        target.textContent = "Copied!";
        tip.textContent = "Email copied";
        link.classList.add("is-copied");
        status.textContent = "Email address copied";
        clearTimeout(timer);
        timer = setTimeout(function () {
          target.textContent = original;
          tip.textContent = "Click to copy";
          link.classList.remove("is-copied");
          status.textContent = "";
        }, 1600);
      }, function () {
        window.location.href = link.href;
      });
    });
  });
})();
