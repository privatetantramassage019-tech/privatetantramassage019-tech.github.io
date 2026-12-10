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
    var depositFrom = parseInt(form.getAttribute("data-deposit-from"), 10) || Infinity;
    var massage = form.querySelector("#f-massage");
    var duration = form.querySelector("#f-duration");
    var summary = form.querySelector("#f-summary");
    var date = form.querySelector("#f-date");
    var time = form.querySelector("#f-time");
    var when = form.querySelector("#f-when");
    var deposit = form.querySelector("#f-deposit");
    var depositOk = form.querySelector("#f-deposit-ok");
    var error = form.querySelector("#f-error");

    // Opening hours by weekday (0 = Sunday): [first start, last start]
    var HOURS = { 1: ["10:00", "19:00"], 2: ["10:00", "19:00"], 3: ["10:00", "19:00"],
      4: ["10:00", "19:00"], 5: ["10:00", "19:00"], 6: ["12:00", "17:00"] };

    // The massage cards are the single source of names and prices.
    var sessions = {};
    document.querySelectorAll("[data-session]").forEach(function (card) {
      var id = card.getAttribute("data-session");
      var options = [];
      card.querySelectorAll(".prices > div").forEach(function (row) {
        var label = row.querySelector("dt").textContent.trim();
        var price = row.querySelector("dd").textContent.replace(/[^0-9]/g, "");
        var n = parseFloat(label);
        options.push({ label: label, price: price, minutes: /h/.test(label) ? n * 60 : n });
      });
      sessions[id] = { name: card.getAttribute("data-name"), options: options };
      var opt = document.createElement("option");
      opt.value = id;
      opt.textContent = sessions[id].name;
      massage.appendChild(opt);
    });

    var pad = function (n) {
      return (n < 10 ? "0" : "") + n;
    };
    var today = new Date();
    date.min = today.getFullYear() + "-" + pad(today.getMonth() + 1) + "-" + pad(today.getDate());

    var selected = function () {
      var s = sessions[massage.value];
      return s && duration.value !== "" ? { session: s, option: s.options[+duration.value] } : null;
    };

    var fillDurations = function () {
      var s = sessions[massage.value];
      duration.innerHTML = "";
      if (!s) {
        duration.disabled = true;
        duration.innerHTML = '<option value="">Zuerst Massage wählen</option>';
      } else {
        duration.disabled = false;
        duration.innerHTML = '<option value="">Bitte wählen</option>';
        s.options.forEach(function (o, i) {
          var opt = document.createElement("option");
          opt.value = String(i);
          opt.textContent = o.label + " · CHF " + o.price;
          duration.appendChild(opt);
        });
      }
      update();
    };

    var update = function () {
      var pick = selected();
      summary.hidden = !pick;
      if (pick) {
        var strong = document.createElement("strong");
        strong.textContent = "CHF " + pick.option.price;
        summary.textContent = pick.session.name + ", " + pick.option.label + ": ";
        summary.appendChild(strong);
      }
      var needsDeposit = !!pick && pick.option.minutes >= depositFrom;
      deposit.hidden = !needsDeposit;
      depositOk.required = needsDeposit;
    };

    var checkWhen = function () {
      when.hidden = true;
      date.classList.remove("is-invalid");
      time.classList.remove("is-invalid");
      if (!date.value) return true;
      var day = new Date(date.value + "T12:00:00").getDay();
      var hours = HOURS[day];
      if (!hours) {
        when.textContent = "Sonntag ist nicht verfügbar. Bitte wählen Sie einen anderen Tag.";
        when.hidden = false;
        date.classList.add("is-invalid");
        return false;
      }
      time.min = hours[0];
      time.max = hours[1];
      if (time.value && (time.value < hours[0] || time.value > hours[1])) {
        when.textContent = (day === 6 ? "Samstags" : "Montag bis Freitag") + " bin ich von " + hours[0] +
          " bis " + hours[1] + " Uhr verfügbar.";
        when.hidden = false;
        time.classList.add("is-invalid");
        return false;
      }
      return true;
    };

    massage.addEventListener("change", fillDurations);
    duration.addEventListener("change", update);
    date.addEventListener("change", checkWhen);
    time.addEventListener("change", checkWhen);

    // "Buchen" on a card preselects that massage.
    document.querySelectorAll("[data-book]").forEach(function (button) {
      button.addEventListener("click", function () {
        massage.value = button.getAttribute("data-book");
        fillDurations();
        setTimeout(function () {
          duration.focus({ preventScroll: true });
        }, 500);
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      error.hidden = true;
      form.querySelectorAll(".is-invalid").forEach(function (el) {
        el.classList.remove("is-invalid");
      });

      var firstBad = null;
      form.querySelectorAll("input, select, textarea").forEach(function (el) {
        var empty = el.type === "radio" ? !form.querySelector('[name="' + el.name + '"]:checked') : !el.checkValidity();
        if (el.required && empty) {
          el.classList.add("is-invalid");
          if (!firstBad) firstBad = el;
        }
      });
      var whenOk = checkWhen();
      if (firstBad || !whenOk) {
        error.textContent = "Bitte füllen Sie die markierten Felder aus.";
        error.hidden = false;
        (firstBad || date).focus();
        return;
      }

      var pick = selected();
      var data = new FormData(form);
      var d = new Date(date.value + "T12:00:00");
      var dateText = d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
      var lines = [
        "Hello Ainhoa,",
        "",
        "I would like to book a session:",
        "• Massage: " + pick.session.name,
        "• Duration: " + pick.option.label + " (CHF " + pick.option.price + ")",
        "• Preferred date: " + dateText + ", " + time.value
      ];
      if (data.get("alt").trim()) lines.push("• Alternative: " + data.get("alt").trim());
      lines.push("• First visit: " + data.get("first"));
      lines.push("", "About me: " + data.get("intro").trim());
      if (data.get("notes").trim()) lines.push("", "Notes: " + data.get("notes").trim());
      if (!deposit.hidden) lines.push("", "I understand that a deposit is required for this booking.");
      lines.push("", "Thank you,", data.get("name").trim());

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
