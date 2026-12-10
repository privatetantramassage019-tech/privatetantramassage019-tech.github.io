/* Private Tantra – small enhancements; the page reads fine without them. */
(function () {
  "use strict";

  var root = document.documentElement;
  var body = document.body;

  // Mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  var closeNav = function () {
    body.classList.remove("nav-open");
    if (toggle) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Menü öffnen");
    }
  };
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Menü schliessen" : "Menü öffnen");
    });
    document.querySelectorAll(".nav a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });
  }

  // Header background once the page scrolls
  var header = document.querySelector(".site-header");
  var onScroll = function () {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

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
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
    );
    revealItems.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealItems.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  // Lightbox: links with data-lightbox="group"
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
      img.alt = link.getAttribute("data-alt") || (thumb ? thumb.alt : "");
      count.textContent = index + 1 + " / " + group.length;
    };

    var open = function (name, link) {
      group = links.filter(function (l) {
        return l.getAttribute("data-lightbox") === name;
      });
      show(link ? group.indexOf(link) : 0);
      dialog.showModal();
    };

    links.forEach(function (link) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        open(link.getAttribute("data-lightbox"), link);
      });
    });

    document.querySelectorAll("[data-open-gallery]").forEach(function (button) {
      button.hidden = false;
      button.addEventListener("click", function () {
        open(button.getAttribute("data-open-gallery"));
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

  // Companion request form: builds a WhatsApp message, nothing is sent anywhere else.
  var form = document.getElementById("companion-form");
  if (form) setUpCompanion(form);

  function setUpCompanion(form) {
    var phone = form.getAttribute("data-phone");
    var date = form.querySelector("#c-date");
    var time = form.querySelector("#c-time");
    var age = form.querySelector("#c-age");
    var error = form.querySelector("#c-error");

    var pad = function (n) {
      return (n < 10 ? "0" : "") + n;
    };
    var today = new Date();
    date.min = today.getFullYear() + "-" + pad(today.getMonth() + 1) + "-" + pad(today.getDate());

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      error.hidden = true;
      form.querySelectorAll(".is-invalid").forEach(function (el) {
        el.classList.remove("is-invalid");
      });

      var firstBad = null;
      var mark = function (el) {
        el.classList.add("is-invalid");
        if (!firstBad) firstBad = el;
      };
      form.querySelectorAll("input, select, textarea").forEach(function (el) {
        if (!el.required) return;
        var bad = el.type === "radio"
          ? !form.querySelector('[name="' + el.name + '"]:checked')
          : !el.checkValidity() || (el.type !== "checkbox" && !el.value.trim());
        if (bad) mark(el);
      });
      if (firstBad) {
        error.textContent = age.value && +age.value < 18 && age === firstBad
          ? "Anfragen sind nur ab 18 Jahren möglich."
          : "Bitte füllen Sie die markierten Felder aus.";
        error.hidden = false;
        firstBad.focus();
        return;
      }

      var data = new FormData(form);
      var d = new Date(date.value + "T12:00:00");
      var start = d.toLocaleDateString("en-GB", {
        weekday: "long", day: "numeric", month: "long", year: "numeric"
      });
      if (time.value) start += ", " + time.value;
      var lines = [
        "Hello Ainhoa,",
        "",
        "I would like to request a companion booking:",
        "• Package: " + data.get("package"),
        "• Preferred start: " + start,
        "• Full name: " + data.get("name").trim(),
        "• Age: " + data.get("age"),
        "• Nationality: " + data.get("nationality").trim(),
        "",
        "How I would like our date to be planned:",
        data.get("plan").trim(),
        "",
        "I understand that my request will be reviewed first and that a deposit is required afterwards.",
        "",
        "Thank you"
      ];

      var url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(lines.join("\n"));
      var win = window.open(url, "_blank");
      if (win) {
        win.opener = null;
      } else {
        window.location.href = url;
      }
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
