/* Private Tantra – small enhancements; the page reads fine without them. */
(function () {
  "use strict";

  var root = document.documentElement;
  var body = document.body;

  // Texts the script writes, in the page's language: index.html is German, en/ English, fr/ French
  var TEXTS = {
    en: {
      menuOpen: "Open menu",
      menuClose: "Close menu",
      photo: "Photo",
      close: "Close",
      prev: "Previous photo",
      next: "Next photo",
      groups: { massage: "Tantra massages", companion: "Companion Experience · Premium" },
      choose: "Please choose",
      chooseSession: "Choose a session first",
      sunday: "Sunday is not available. Please choose another day.",
      closed: "I am not available on this day. Please choose another day.",
      tooLate: "Sorry, it is too late for today. Please choose another day.",
      hours: function (day, from, to) {
        return (day === 6 ? "On Saturdays" : day === 0 ? "On Sundays" : "Monday to Friday") +
          " I am available from " + from + " to " + to + ".";
      },
      past: "This time has already passed today. Please choose a later time.",
      under18: "Requests are only possible from the age of 18.",
      missing: "Please fill in the marked fields.",
      checkWhen: "Please check the date and time.",
      phone: "Please check your phone number.",
      gateEyebrow: "Adults only",
      gateTitle: "Welcome to <em>Private Tantra</em>",
      gateText: "This website contains erotic content. Please confirm that you are at least 18 years old.",
      gateYes: "I am 18+",
      gateLeave: "Leave"
    },
    de: {
      menuOpen: "Menü öffnen",
      menuClose: "Menü schliessen",
      photo: "Foto",
      close: "Schliessen",
      prev: "Vorheriges Foto",
      next: "Nächstes Foto",
      groups: { massage: "Tantra-Massagen", companion: "Companion Experience · Premium" },
      choose: "Bitte wählen",
      chooseSession: "Zuerst Sitzung wählen",
      sunday: "Sonntag ist nicht verfügbar. Bitte wählen Sie einen anderen Tag.",
      closed: "An diesem Tag bin ich nicht verfügbar. Bitte wählen Sie einen anderen Tag.",
      tooLate: "Für heute ist es leider zu spät. Bitte wählen Sie einen anderen Tag.",
      hours: function (day, from, to) {
        return (day === 6 ? "Samstags" : day === 0 ? "Sonntags" : "Montag bis Freitag") +
          " bin ich von " + from + " bis " + to + " Uhr verfügbar.";
      },
      past: "Diese Uhrzeit ist heute schon vorbei. Bitte wählen Sie eine spätere Uhrzeit.",
      under18: "Anfragen sind nur ab 18 Jahren möglich.",
      missing: "Bitte füllen Sie die markierten Felder aus.",
      checkWhen: "Bitte prüfen Sie Datum und Uhrzeit.",
      phone: "Bitte prüfen Sie Ihre Telefonnummer.",
      gateEyebrow: "Nur für Erwachsene",
      gateTitle: "Willkommen bei <em>Private Tantra</em>",
      gateText: "Diese Website enthält erotische Inhalte. Bitte bestätigen Sie, dass Sie " +
        "mindestens 18 Jahre alt sind.",
      gateYes: "Ich bin 18+",
      gateLeave: "Verlassen"
    },
    fr: {
      menuOpen: "Ouvrir le menu",
      menuClose: "Fermer le menu",
      photo: "Photo",
      close: "Fermer",
      prev: "Photo précédente",
      next: "Photo suivante",
      groups: { massage: "Massages tantriques", companion: "Companion Experience · Premium" },
      choose: "Veuillez choisir",
      chooseSession: "Choisissez d'abord une séance",
      sunday: "Le dimanche n'est pas disponible. Veuillez choisir un autre jour.",
      closed: "Je ne suis pas disponible ce jour-là. Veuillez choisir un autre jour.",
      tooLate: "Désolée, il est trop tard pour aujourd'hui. Veuillez choisir un autre jour.",
      hours: function (day, from, to) {
        return (day === 6 ? "Le samedi" : day === 0 ? "Le dimanche" : "Du lundi au vendredi") +
          ", je suis disponible de " +
          from.replace(":", "h") + " à " + to.replace(":", "h") + ".";
      },
      past: "Cette heure est déjà passée aujourd'hui. Veuillez choisir une heure plus tardive.",
      under18: "Les demandes ne sont possibles qu'à partir de 18 ans.",
      missing: "Veuillez remplir les champs marqués.",
      checkWhen: "Veuillez vérifier la date et l'heure.",
      phone: "Veuillez vérifier votre numéro de téléphone.",
      gateEyebrow: "Réservé aux adultes",
      gateTitle: "Bienvenue chez <em>Private Tantra</em>",
      gateText: "Ce site contient du contenu érotique. Veuillez confirmer que vous avez au moins 18 ans.",
      gateYes: "J'ai 18 ans ou plus",
      gateLeave: "Quitter"
    }
  };
  var T = TEXTS[(root.lang || "").slice(0, 2)] || TEXTS.de;

  // Mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  var closeNav = function () {
    body.classList.remove("nav-open");
    if (toggle) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", T.menuOpen);
    }
  };
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? T.menuClose : T.menuOpen);
    });
    document.querySelectorAll(".nav a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });
  }

  // Language menu: on small screens a button opens the list of languages
  var langBox = document.querySelector(".lang");
  var langToggle = langBox && langBox.querySelector(".lang__toggle");
  if (langToggle) {
    var setLangOpen = function (open) {
      langBox.classList.toggle("is-open", open);
      langToggle.setAttribute("aria-expanded", open ? "true" : "false");
    };
    langToggle.addEventListener("click", function () {
      setLangOpen(!langBox.classList.contains("is-open"));
    });
    document.addEventListener("click", function (event) {
      if (!langBox.contains(event.target)) setLangOpen(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setLangOpen(false);
    });
  }

  // Language links: open the other language at the section being read
  document.querySelectorAll(".lang a:not([aria-current])").forEach(function (link) {
    var base = link.getAttribute("href");
    link.addEventListener("click", function () {
      var here = "";
      document.querySelectorAll("main > section[id]").forEach(function (section) {
        if (section.getBoundingClientRect().top <= window.innerHeight * 0.35) here = section.id;
      });
      link.setAttribute("href", here && here !== "top" ? base + "#" + here : base);
    });
  });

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
    dialog.setAttribute("aria-label", T.photo);
    dialog.innerHTML =
      '<div class="lightbox__stage"><img class="lightbox__img" alt=""></div>' +
      '<button class="lightbox__btn lightbox__close" type="button" aria-label="' + T.close + '">' +
      "&times;</button>" +
      '<button class="lightbox__btn lightbox__prev" type="button" aria-label="' + T.prev + '">' +
      "&larr;</button>" +
      '<button class="lightbox__btn lightbox__next" type="button" aria-label="' + T.next + '">' +
      "&rarr;</button>" +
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
    var tel = form.querySelector("#f-phone");
    var when = form.querySelector("#f-when");
    var error = form.querySelector("#f-error");

    // Opening hours for massages by weekday (0 = Sunday): [first start, last start]. They come from
    // _data/settings.yml through the form's data-hours; a day that is missing is closed.
    var HOURS = {};
    try {
      HOURS = JSON.parse(form.getAttribute("data-hours")) || {};
    } catch (e) {
      HOURS = {};
    }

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
        groups[kind].label = T.groups[kind];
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
      first.textContent = massage ? T.choose : T.chooseSession;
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
          problem = day === 0 ? T.sunday : T.closed;
          bad = date;
        } else if (today && nowTime() > hours[1]) {
          problem = T.tooLate;
          bad = date;
        } else if (time.value && (time.value < hours[0] || time.value > hours[1])) {
          problem = T.hours(day, hours[0], hours[1]);
          bad = time;
        }
      }
      if (!problem && today && time.value && time.value <= nowTime()) {
        problem = T.past;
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
      var telShort = tel.value.trim() && tel.value.replace(/\D/g, "").length < 7;
      if (telShort) {
        tel.classList.add("is-invalid");
        if (!firstBad) firstBad = tel;
      }
      var whenBad = checkWhen();
      if (firstBad || whenBad) {
        if (!age.disabled && age.value && +age.value < 18) {
          error.textContent = T.under18;
        } else if (firstBad === tel && telShort) {
          error.textContent = T.phone;
        } else if (firstBad) {
          error.textContent = T.missing;
        } else {
          error.textContent = T.checkWhen;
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
          "• Phone: " + text("phone"),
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
          "• Name: " + text("alias"),
          "• Phone: " + text("phone"),
          "• First visit: " + data.get("first")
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

  // The floating booking button steps aside where the page has its own booking buttons: over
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
      '<p class="eyebrow">' + T.gateEyebrow + "</p>" +
      '<h2 id="age-title">' + T.gateTitle + "</h2>" +
      "<p>" + T.gateText + "</p>" +
      '<div class="actions">' +
      '<button class="btn" type="button" data-age="yes">' + T.gateYes + "</button>" +
      '<a class="btn btn--ghost" href="https://www.google.ch/">' + T.gateLeave + "</a>" +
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
