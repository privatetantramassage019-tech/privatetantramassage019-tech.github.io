# privatetantra.ch

The Private Tantra website: one page of plain HTML, CSS and a little JavaScript. There is no build step,
no WordPress and no database, so any static web host can serve it as it is. It is published with GitHub
Pages from this repository's `main` branch.

## The page

`index.html` has six sections, in this order: hero, Massagen & Preise (`#massagen`), Galerie
(`#galerie`), Über mich (`#ueber-mich`), Erfahrungen (`#erfahrungen`) and the booking form (`#buchen`).

The old addresses (`/massagen/`, `/kontakt/`, …) are small pages that forward to the matching section,
so links shared over the years still work. The old massage anchors (`/massagen#standard` and so on) still
land on the right card.

Shared files:

- `assets/css/style.css`: all styles (colours and fonts at the top, under `:root`)
- `assets/js/main.js`: mobile menu, photo viewer, booking form, the 18+ notice and the fade-in on scroll
- `assets/fonts/`: Cormorant Garamond and Jost, served from the site itself so no visitor data goes to
  Google
- `assets/img/`: logo and photos (`-sm` files are the smaller versions used in grids)

## Booking form

The form sends nothing to any server. It checks the entries, writes an English WhatsApp message with
the massage, duration, price, preferred date and time, alternative, first visit, introduction and notes,
and opens WhatsApp with it. The client sends it themselves.

- **Massages, durations and prices** in the form are read from the massage cards, so a price is changed
  in one place: the card's `<div><dt>60 min</dt><dd><small>CHF</small>300</dd></div>` line.
- **Deposit**: for now the page only says, in the "Längere Termine" note beside the form, that longer
  sessions need a deposit. To make the form ask for it, put a number of minutes in `data-deposit-from`
  on `<form id="booking-form">` (it is empty): sessions at least that long then show a deposit box the
  client must tick, and the WhatsApp message says the deposit is understood. The box's wording is in the
  `#f-deposit` block.
- **Opening hours** for the date and time check are `HOURS` in `assets/js/main.js`. The hours shown on
  the page are in the hero and beside the form.
- **Phone number**: `data-phone` on the form, plus the WhatsApp links in the page.

## Common edits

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
