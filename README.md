# privatetantra.ch

The Private Tantra website: one page in German and one in English, in plain HTML, CSS and a little
JavaScript. There is no build step, no WordPress and no database, so any static web host can serve it as
it is. It is published with GitHub Pages from this repository's `main` branch.

## The page

`index.html` (German) and `en/index.html` (English) have the same seven sections, in this order: hero,
Massagen & Preise (`#massagen`), the premium Companion Experience box (`#companion`), Galerie
(`#galerie`), Über mich (`#ueber-mich`), Erfahrungen (`#erfahrungen`) and Termin buchen with the booking
form (`#kontakt`). The section ids are the same in both languages, so the DE / EN switch in the header
opens the other page at the section being read.

The old addresses (`/massagen/`, `/kontakt/`, …) are small pages that forward to the matching section,
so links shared over the years still work. The old massage anchors (`/massagen#standard` and so on) still
land on the right card.

Shared files:

- `assets/css/style.css`: all styles (colours and fonts at the top, under `:root`)
- `assets/js/main.js`: mobile menu, language switch, photo viewer, booking form, the floating booking
  button, the 18+ notice and the fade-in on scroll. The texts it writes (form messages, the 18+ notice)
  are in `T` at the top, in German and English; the page's `lang` attribute picks one.
- `assets/fonts/`: Cormorant Garamond and Jost, served from the site itself so no visitor data goes to
  Google
- `assets/img/`: logo and photos (`-sm` files are the smaller versions used in grids)

## Booking

Every booking goes through the form in `#kontakt`. It sends nothing to any server: it checks the entries
and opens WhatsApp with an English message, which the client sends themselves. The WhatsApp number is
otherwise only in the footer.

The session the client picks sets the form's mode:

- **Massages** ask for duration, date, time, first visit and a few words about the client. Date and time
  are checked against the opening hours, `HOURS` in `assets/js/main.js`. Same-day requests are fine, but
  not for a time that has already passed; the message marks them "(today)".
- **Companion packages** show the companion instructions (request, review, deposit) and ask for the start
  date, an optional start time, full name, age, nationality, first visit, a few words about the client,
  how the date should be planned, and a tick that the request is reviewed first and a deposit follows.
  Requests under 18 are refused.

The parts that switch are marked `data-mode="massage"` or `data-mode="companion"` in the form.

- **Sessions and prices** are read from the page, so a price is changed in one place: each massage
  card's `data-session` and its price lines (`<div><dt>60 min</dt><dd><small>CHF</small>300</dd></div>`),
  and each `.tier` box in `#companion`. The "Buchen" and "Anfrage stellen" buttons preselect their
  session through `data-book`.
- **Companion packages**: the two `.tier` boxes show "Preis auf Anfrage" in `.tier__price`. Put the
  price there, and the package text under `.tier__unit`, once there is one.
- **Same day**: said in the hero and in the note beside the form.
- **Phone number**: `data-phone` on `<form id="booking-form">`, plus the WhatsApp link in the footer.

## Common edits

- **Both languages**: every change to text, prices, durations or hours goes into `index.html` and
  `en/index.html`. The English page links the shared files one folder up (`../assets/…`). The German
  reviews are translated on the English page and marked "translated from German".

- **Opening hours** are shown in the hero and in the `.info` list beside the form; the form checks
  against `HOURS` in `assets/js/main.js`. Change all three together.
- **A review**: the three short quotes are under `#erfahrungen`; all eight in full are in the
  "Alle 8 Bewertungen lesen" block below them. Update the count in the hero and the section title too.
- **Photos**: the six in the grid are the `<a>` elements in `.gallery`; the others are hidden links
  that only the photo viewer opens. Update the number on the "Alle … Fotos ansehen" button.
- **The 18+ notice**: remove the `// 18+ notice` block at the end of `assets/js/main.js` and the
  `age-pending` lines in the `<head>` of `index.html` to turn it off.

## Preview

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Publishing

Commit and `git push`; GitHub Pages rebuilds within a minute or two. This repository's git settings push
with the site's own GitHub account, so check `git config --local --list` before pushing from a new clone.
