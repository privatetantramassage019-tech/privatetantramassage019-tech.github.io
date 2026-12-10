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

  // Booking form: builds a WhatsApp message, nothing is sent anywhere else.
  var form = document.getElementById("booking-form");
  if (form) setUpBooking(form);

  function setUpBooking(form) {
    var phone = form.getAttribute("data-phone");
    var session = form.querySelector("#f-session");
    var duration = form.querySelector("#f-duration");
    var date = form.querySelector("#f-date");
    var time = form.querySelector("#f-time");
    var age = form.querySelector("#f-age");
    var when = form.querySelector("#f-when");
    var error = form.querySelector("#f-error");

    // Opening hours for massages by weekday (0 = Sunday): [first start, last start]
    var HOURS = { 1: ["10:00", "19:00"], 2: ["10:00", "19:00"], 3: ["10:00", "19:00"],
      4: ["10:00", "19:00"], 5: ["10:00", "19:00"], 6: ["12:00", "17:00"] };
    var GROUPS = { massage: "Tantra-Massagen", companion: "Companion Experience · Premium" };

    // The massage cards and the companion packages are the single source of names and prices.
    var sessions = {};
    var groups = {};
    document.querySelectorAll("[data-session]").forEach(function (el) {
      var id = el.getAttribute("data-session");
      var kind = el.getAttribute("data-kind") || "massage";
      var options = [];
      el.querySelectorAll(".prices > div").forEach(function (row) {
        options.push({
          label: row.querySelector("dt").textContent.trim(),
          price: row.querySelector("dd").textContent.replace(/[^0-9]/g, "")
        });
      });
      sessions[id] = { kind: kind, name: el.getAttribute("data-name"), options: options };
      if (!groups[kind]) {
        groups[kind] = document.createElement("optgroup");
        groups[kind].label = GROUPS[kind];
        session.appendChild(groups[kind]);
      }
      var opt = document.createElement("option");
      opt.value = id;
      opt.textContent = el.getAttribute("data-label") || el.getAttribute("data-name");
      groups[kind].appendChild(opt);
    });

    var pad = function (n) {
      return (n < 10 ? "0" : "") + n;
    };
    var iso = function (d) {
      return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
    };
    var nowTime = function () {
      var d = new Date();
      return pad(d.getHours()) + ":" + pad(d.getMinutes());
    };
    date.min = iso(new Date());

    var current = function () {
      return sessions[session.value] || null;
    };
    var mode = function () {
      var s = current();
      return s ? s.kind : "massage";
    };

    var fillDurations = function () {
      var s = current();
      var massage = !!s && s.kind === "massage";
      duration.innerHTML = "";
      var first = document.createElement("option");
      first.value = "";
      first.textContent = massage ? "Bitte wählen" : "Zuerst Sitzung wählen";
      duration.appendChild(first);
      if (massage) {
        s.options.forEach(function (o, i) {
          var opt = document.createElement("option");
          opt.value = String(i);
          opt.textContent = o.label + " · CHF " + o.price;
          duration.appendChild(opt);
        });
      }
      duration.disabled = !massage;
    };

    // Massages and companion requests show different instructions and questions.
    var setMode = function () {
      var m = mode();
      form.querySelectorAll("[data-mode]").forEach(function (el) {
        var on = el.getAttribute("data-mode") === m;
        el.hidden = !on;
        el.querySelectorAll("input, select, textarea").forEach(function (input) {
          input.disabled = !on;
        });
      });
      time.required = m === "massage";
      fillDurations();
      checkWhen();
    };

    // Same-day requests are fine, but not for a time that has passed or outside opening hours.
    // Returns the field with a problem, or null.
    var checkWhen = function () {
      when.hidden = true;
      date.classList.remove("is-invalid");
      time.classList.remove("is-invalid");
      if (!date.value) return null;
      var day = new Date(date.value + "T12:00:00").getDay();
      var hours = HOURS[day];
      var today = date.value === iso(new Date());
      var problem = null;
      var bad = null;
      if (mode() === "massage") {
        if (!hours) {
          problem = "Sonntag ist nicht verfügbar. Bitte wählen Sie einen anderen Tag.";
          bad = date;
        } else if (today && nowTime() > hours[1]) {
          problem = "Für heute ist es leider zu spät. Bitte wählen Sie einen anderen Tag.";
          bad = date;
        } else if (time.value && (time.value < hours[0] || time.value > hours[1])) {
          problem = (day === 6 ? "Samstags" : "Montag bis Freitag") + " bin ich von " + hours[0] +
            " bis " + hours[1] + " Uhr verfügbar.";
          bad = time;
        }
      }
      if (!problem && today && time.value && time.value <= nowTime()) {
        problem = "Diese Uhrzeit ist heute schon vorbei. Bitte wählen Sie eine spätere Uhrzeit.";
        bad = time;
      }
      if (!problem) return null;
      when.textContent = problem;
      when.hidden = false;
      bad.classList.add("is-invalid");
      return bad;
    };

    session.addEventListener("change", setMode);
    date.addEventListener("change", checkWhen);
    time.addEventListener("change", checkWhen);

    // "Buchen" on a card and "Anfrage stellen" on a package preselect that session.
    document.querySelectorAll("[data-book]").forEach(function (button) {
      button.addEventListener("click", function () {
        session.value = button.getAttribute("data-book");
        setMode();
      });
    });

    setMode();

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      error.hidden = true;
      form.querySelectorAll(".is-invalid").forEach(function (el) {
        el.classList.remove("is-invalid");
      });

      var firstBad = null;
      form.querySelectorAll("input, select, textarea").forEach(function (el) {
        if (!el.required || el.disabled) return;
        var bad = el.type === "radio"
          ? !form.querySelector('[name="' + el.name + '"]:checked')
          : !el.checkValidity() || (el.type !== "checkbox" && !el.value.trim());
        if (bad) {
          el.classList.add("is-invalid");
          if (!firstBad) firstBad = el;
        }
      });
      var whenBad = checkWhen();
      if (firstBad || whenBad) {
        if (!age.disabled && age.value && +age.value < 18) {
          error.textContent = "Anfragen sind nur ab 18 Jahren möglich.";
        } else if (firstBad) {
          error.textContent = "Bitte füllen Sie die markierten Felder aus.";
        } else {
          error.textContent = "Bitte prüfen Sie Datum und Uhrzeit.";
        }
        error.hidden = false;
        (firstBad || whenBad).focus();
        return;
      }

      var s = current();
      var data = new FormData(form);
      var text = function (name) {
        return String(data.get(name) || "").trim();
      };
      var day = new Date(date.value + "T12:00:00").toLocaleDateString("en-GB", {
        weekday: "long", day: "numeric", month: "long", year: "numeric"
      });
      if (date.value === iso(new Date())) day += " (today)";

      var lines = ["Hello Ainhoa,", ""];
      if (s.kind === "companion") {
        lines.push(
          "I would like to request a Companion Experience:",
          "• Package: " + s.name,
          "• Preferred start: " + day + (time.value ? ", " + time.value : ""),
          "• Full name: " + text("name"),
          "• Age: " + text("age"),
          "• Nationality: " + text("nationality"),
          "• First visit: " + data.get("first"),
          "",
          "About me:",
          text("about"),
          "",
          "How I would like our date to be planned:",
          text("plan"),
          "",
          "I understand that my request will be reviewed first and that a deposit is required afterwards."
        );
      } else {
        var option = s.options[+duration.value];
        lines.push(
          "I would like to book a session:",
          "• Massage: " + s.name,
          "• Duration: " + option.label + " (CHF " + option.price + ")",
          "• Date: " + day,
          "• Time: " + time.value,
          "• First visit: " + data.get("first"),
          "",
          "About me:",
          text("about")
        );
      }
      lines.push("", "Thank you");

      var url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(lines.join("\n"));
      var win = window.open(url, "_blank");
      if (win) {
        win.opener = null;
      } else {
        window.location.href = url;
      }
    });
  }

  // The floating "Termin buchen" button steps aside where the page has its own booking buttons: over
  // the companion packages and the booking form. Only the bottom strip of the screen, where it sits,
  // counts.
  var bookFloat = document.querySelector(".book-float");
  if (bookFloat && "IntersectionObserver" in window) {
    var under = {};
    var floatIo = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          under[entry.target.id] = entry.isIntersecting;
        });
        bookFloat.classList.toggle("is-away", !!(under.companion || under.kontakt));
      },
      { rootMargin: "-85% 0px 0px 0px" }
    );
    ["companion", "kontakt"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) floatIo.observe(el);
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
