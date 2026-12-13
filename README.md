# privatetantra.ch

The Private Tantra website: one page each in German, English and French, in plain HTML, CSS and a
little JavaScript. There is no build step, no WordPress and no database, so any static web host can
serve it as it is. It is published with GitHub Pages from this repository's `main` branch.

## The page

`index.html` (German), `en/index.html` (English) and `fr/index.html` (French) have the same seven sections, in
this order: hero, Massagen & Preise (`#massagen`), the premium Companion Experience box (`#companion`),
Galerie (`#galerie`), Über mich (`#ueber-mich`), Erfahrungen (`#erfahrungen`) and Termin buchen with the
booking form (`#kontakt`). The section ids are the same in every language, so the DE / EN / FR switch in the
header opens the other page at the section being read. On phones and tablets the switch folds into a round
button that opens a small language menu.

The old addresses (`/massagen/`, `/kontakt/`, …) are small pages that forward to the matching section,
so links shared over the years still work. The old massage anchors (`/massagen#standard` and so on) still
land on the right card.

Shared files:

- `assets/css/style.css`: all styles (colours and fonts at the top, under `:root`)
- `assets/js/main.js`: mobile menu, language switch, photo viewer, booking form, the floating booking
  button, the 18+ notice and the fade-in on scroll. The texts it writes (form messages, the 18+ notice)
  are in `TEXTS` at the top, in German, English and French; the page's `lang` attribute picks one.
- `assets/fonts/`: Cormorant Garamond and Jost, served from the site itself so no visitor data goes to
  Google
- `assets/img/`: logo and photos (`-sm` files are the smaller versions used in grids)

## Booking

Every booking goes through the form in `#kontakt`. It sends nothing to any server: it checks the entries
and opens WhatsApp with an English message, which the client sends themselves. The WhatsApp number is
otherwise only in the footer.

The session the client picks sets the form's mode:

Both modes ask for the client's phone number (at least seven digits), which goes into the message.

- **Massages** ask for duration, date, time, first visit and a few words about the client. Date and time
  are checked against the opening hours, `HOURS` in `assets/js/main.js`. Same-day requests are fine, but
  not for a time that has already passed; the message marks them "(today)".
- **Companion packages** show the companion instructions (request, review, deposit) and ask for the start
  date, an optional start time, full name, age, nationality, first visit, a few words about the client,
  how the date should be planned, and a tick that the request is reviewed first and a deposit follows.
  Requests under 18 are refused.

The parts that switch are marked `data-mode="massage"` or `data-mode="companion"` in the form.

- **Sessions and prices** are read from the page, so a price is changed in one place per page: each massage
  card's `data-session` and its price lines (`<div><dt>60 min</dt><dd><small>CHF</small>300</dd></div>`), and
  each `.tier` box in `#companion`. The "Buchen" and "Anfrage stellen" buttons preselect their session through
  `data-book`.
- **Companion packages**: three `.tier` boxes (5, 12 and 24 hours), each with its name, text and "from"
  price.
- **Names in the message**: on the cards and the packages, `data-label` is the name in the form's list,
  in the page's language; `data-name` is the English name that goes into the WhatsApp message, so it is
  the same on all three pages and Ainhoa can read it.
- **Same day**: said in the hero and in the note beside the form.
- **Languages**: Ainhoa writes in English and Spanish; the note beside the form says so on every page.
- **WhatsApp number**: `data-phone` on `<form id="booking-form">`, plus the WhatsApp link in the footer.

## Common edits

- **All three languages**: every change to text, prices, durations or hours goes into `index.html`,
  `en/index.html` and `fr/index.html`. The English and French pages link the shared files one folder up
  (`../assets/…`). Reviews stay in the language they were written in, on every page.

- **Opening hours** are shown in the hero and in the `.info` list beside the form; the form checks
  against `HOURS` in `assets/js/main.js`. Change all three together.
- **A review**: the three short quotes are under `#erfahrungen`; all eight in full are in the
  "Alle 8 Bewertungen lesen" block below them. Update the count in the hero and the section title too.
- **Photos**: the six in the grid are the `<a>` elements in `.gallery`; the others are hidden links
  that only the photo viewer opens. Update the number on the "Alle … Fotos ansehen" button.
- **The 18+ notice**: remove the `// 18+ notice` block at the end of `assets/js/main.js` and the
  `age-pending` lines in the `<head>` of each page to turn it off.

## Preview

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Publishing

Commit and `git push`; GitHub Pages rebuilds within a minute or two. This repository's git settings push
with the site's own GitHub account, so check `git config --local --list` before pushing from a new clone.
