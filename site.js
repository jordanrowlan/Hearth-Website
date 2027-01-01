// Shared page bits: footer year, social links and form destinations,
// all read from data.js so they're edited in one place.
(function () {
  var C = HEARTH.contact;
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  // Seasonal swaps: [data-until="x"] shows until that offer closes, [data-after="x"] after (christmas, freshstart).
  if (window.HEARTH && HEARTH.christmas && HEARTH.christmas.orderBy) {
    var xmasOver = new Date() > new Date(HEARTH.christmas.orderBy);
    document.querySelectorAll('[data-until="christmas"]').forEach(function (el) { el.hidden = xmasOver; });
    document.querySelectorAll('[data-after="christmas"]').forEach(function (el) { el.hidden = !xmasOver; });
  }
  if (window.HEARTH && HEARTH.freshStart && HEARTH.freshStart.closeBy) {
    var fsOver = new Date() > new Date(HEARTH.freshStart.closeBy);
    document.querySelectorAll('[data-until="freshstart"]').forEach(function (el) { el.hidden = fsOver; });
    document.querySelectorAll('[data-after="freshstart"]').forEach(function (el) { el.hidden = !fsOver; });
  }
  if (window.HEARTH && HEARTH.newYears && HEARTH.newYears.orderBy) {
    var nyeOver = new Date() > new Date(HEARTH.newYears.orderBy);
    document.querySelectorAll('[data-until="nye"]').forEach(function (el) { el.hidden = nyeOver; });
  }
  var ann = document.querySelector(".announce");
  if (ann && !ann.querySelector("a:not([hidden])")) ann.hidden = true;

  var social = document.querySelector("[data-social]");
  if (social) {
    var links = [];
    if (C.tiktok) links.push('<a href="https://www.tiktok.com/@' + C.tiktok.replace(/^@/, "") + '" rel="noopener">TikTok</a>');
    if (C.instagram) links.push('<a href="https://www.instagram.com/' + C.instagram.replace(/^@/, "") + '" rel="noopener">Instagram</a>');
    if (links.length) social.innerHTML = links.join(""); else social.remove();
  }

  document.querySelectorAll("form[data-formspree]").forEach(function (f) { f.setAttribute("action", HEARTH.formsApi); });

  // Phone menu: a Menu button that shows and hides the links (hidden on wide screens by CSS).
  var head = document.querySelector(".site-head"), nav = head && head.querySelector(".site-nav");
  if (head && nav) {
    nav.id = nav.id || "site-nav";
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "menu-btn";
    btn.setAttribute("aria-controls", nav.id); btn.setAttribute("aria-expanded", "false");
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg><span>Menu</span>';
    head.insertBefore(btn, nav);
    var set = function (open) {
      head.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.querySelector("span").textContent = open ? "Close" : "Menu";
      btn.querySelector("path").setAttribute("d", open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16");
    };
    btn.addEventListener("click", function () { set(!head.classList.contains("open")); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && head.classList.contains("open")) { set(false); btn.focus(); } });
  }
})();
