/* Private Tantra – small enhancements; the site works without them. */
(function () {
  "use strict";

  var root = document.documentElement;
  var body = document.body;

  // Mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Menü schliessen" : "Menü öffnen");
    });
    document.querySelectorAll(".nav a").forEach(function (link) {
      link.addEventListener("click", function () {
        body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Header background once the page scrolls
  var header = document.querySelector(".site-header");
  var onScroll = function () {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Current year in the footer
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  // Fade sections in as they come into view
  var revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealItems.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealItems.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  // Lightbox for photo galleries: links with data-lightbox="group"
  var links = Array.prototype.slice.call(document.querySelectorAll("a[data-lightbox]"));
  if (links.length && typeof HTMLDialogElement === "function") {
    var dialog = document.createElement("dialog");
    dialog.className = "lightbox";
    dialog.setAttribute("aria-label", "Foto");
    dialog.innerHTML =
      '<div class="lightbox__stage"><img class="lightbox__img" alt=""></div>' +
      '<button class="lightbox__btn lightbox__close" type="button" aria-label="Schliessen">&times;</button>' +
      '<button class="lightbox__btn lightbox__prev" type="button" aria-label="Vorheriges Foto">&larr;</button>' +
      '<button class="lightbox__btn lightbox__next" type="button" aria-label="Nächstes Foto">&rarr;</button>' +
      '<p class="lightbox__count" aria-live="polite"></p>';
    body.appendChild(dialog);

    var img = dialog.querySelector(".lightbox__img");
    var count = dialog.querySelector(".lightbox__count");
    var group = [];
    var index = 0;

    var show = function (i) {
      index = (i + group.length) % group.length;
      var link = group[index];
      var thumb = link.querySelector("img");
      img.src = link.getAttribute("href");
      img.alt = thumb ? thumb.alt : "";
      count.textContent = index + 1 + " / " + group.length;
    };

    links.forEach(function (link) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        var name = link.getAttribute("data-lightbox");
        group = links.filter(function (l) {
          return l.getAttribute("data-lightbox") === name;
        });
        show(group.indexOf(link));
        dialog.showModal();
      });
    });

    dialog.querySelector(".lightbox__close").addEventListener("click", function () {
      dialog.close();
    });
    dialog.querySelector(".lightbox__prev").addEventListener("click", function () {
      show(index - 1);
    });
    dialog.querySelector(".lightbox__next").addEventListener("click", function () {
      show(index + 1);
    });
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog || event.target.classList.contains("lightbox__stage")) dialog.close();
    });
    dialog.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") show(index - 1);
      if (event.key === "ArrowRight") show(index + 1);
    });

    var startX = null;
    dialog.addEventListener(
      "touchstart",
      function (event) {
        startX = event.touches[0].clientX;
      },
      { passive: true }
    );
    dialog.addEventListener("touchend", function (event) {
      if (startX === null) return;
      var dx = event.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
      startX = null;
    });
  }

  // 18+ notice, remembered on this device
  var ageOk = false;
  try {
    ageOk = localStorage.getItem("pt-age-ok") === "1";
  } catch (e) {
    ageOk = false;
  }
  if (!ageOk) {
    window.ptAgeGate = true;
    root.classList.add("age-pending");
    var gate = document.createElement("div");
    gate.className = "age-gate";
    gate.setAttribute("role", "dialog");
    gate.setAttribute("aria-modal", "true");
    gate.setAttribute("aria-labelledby", "age-title");
    var logo = document.querySelector(".brand img");
    gate.innerHTML =
      '<div class="age-gate__panel">' +
      (logo ? '<img class="mandala" src="' + logo.getAttribute("src") + '" alt="">' : "") +
      '<p class="eyebrow">Nur für Erwachsene</p>' +
      '<h2 id="age-title">Willkommen bei <em>Private Tantra</em></h2>' +
      "<p>Diese Website enthält erotische Inhalte. Bitte bestätigen Sie, dass Sie mindestens " +
      "18 Jahre alt sind.</p>" +
      '<div class="actions">' +
      '<button class="btn" type="button" data-age="yes">Ich bin 18+</button>' +
      '<a class="btn btn--ghost" href="https://www.google.ch/">Verlassen</a>' +
      "</div></div>";
    body.appendChild(gate);
    var enter = gate.querySelector("[data-age=yes]");
    enter.focus();
    enter.addEventListener("click", function () {
      try {
        localStorage.setItem("pt-age-ok", "1");
      } catch (e) {
        /* private mode: ask again next visit */
      }
      root.classList.remove("age-pending");
      gate.remove();
    });
  }
})();
