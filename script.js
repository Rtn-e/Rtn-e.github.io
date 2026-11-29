// Tabbed single page: #home, #publications, #cv.
// Without JavaScript every section simply shows, one after another.
(function () {
  document.documentElement.classList.replace("no-js", "js");

  var sections = Array.prototype.slice.call(document.querySelectorAll(".tab[data-tab]"));
  var links = Array.prototype.slice.call(document.querySelectorAll(".tabs a"));
  var names = sections.map(function (s) { return s.getAttribute("data-tab"); });
  var titles = { home: "", publications: "Publications", cv: "CV" };
  var baseTitle = "Artin Elhamirad";

  function show(scroll) {
    var id = location.hash.replace("#", "");
    if (names.indexOf(id) === -1) id = "home";

    sections.forEach(function (s) { s.hidden = s.getAttribute("data-tab") !== id; });
    links.forEach(function (a) {
      if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    document.title = titles[id] ? titles[id] + " · " + baseTitle : baseTitle;
    if (scroll) window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", function () { show(true); });
  show(false);

  // Profile photos: one in front, the other peeking out behind it.
  // The dots, or a click on either photo, bring the other one to the front.
  var slides = Array.prototype.slice.call(document.querySelectorAll(".portrait-frame .slide"));
  var dots = Array.prototype.slice.call(document.querySelectorAll(".photo-dots .dot"));
  var caption = document.querySelector(".cap-text");
  var current = 0;

  function showPhoto(i) {
    current = i;
    slides.forEach(function (img, k) {
      img.classList.toggle("front", k === i);
      img.classList.toggle("back", k !== i);
      if (k === i) img.removeAttribute("aria-hidden");
      else img.setAttribute("aria-hidden", "true");
    });
    dots.forEach(function (d, k) { d.setAttribute("aria-pressed", k === i ? "true" : "false"); });
    if (caption) caption.textContent = slides[i].getAttribute("data-caption");
  }

  if (slides.length > 1) {
    dots.forEach(function (d, k) { d.addEventListener("click", function () { showPhoto(k); }); });
    slides.forEach(function (img) {
      img.addEventListener("click", function () { showPhoto((current + 1) % slides.length); });
    });
    showPhoto(0);
  }
})();
