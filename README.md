# privatetantra.ch

The Private Tantra website: one page of plain HTML, CSS and a little JavaScript. There is no build step,
no WordPress and no database, so any static web host can serve it as it is. It is published with GitHub
Pages from this repository's `main` branch.

## The page

`index.html` has seven sections, in this order: hero, Massagen & Preise (`#massagen`), Companion
Experience with its request form (`#companion`), Galerie (`#galerie`), Über mich (`#ueber-mich`),
Erfahrungen (`#erfahrungen`) and Termin buchen (`#kontakt`).

The old addresses (`/massagen/`, `/kontakt/`, …) are small pages that forward to the matching section,
so links shared over the years still work. The old massage anchors (`/massagen#standard` and so on) still
land on the right card.

Shared files:

- `assets/css/style.css`: all styles (colours and fonts at the top, under `:root`)
- `assets/js/main.js`: mobile menu, photo viewer, companion form, the 18+ notice and the fade-in on
  scroll
- `assets/fonts/`: Cormorant Garamond and Jost, served from the site itself so no visitor data goes to
  Google
- `assets/img/`: logo and photos (`-sm` files are the smaller versions used in grids)

## Booking

Regular sessions (up to a few hours) are booked over WhatsApp. Each massage card's "Buchen" button and
the "Termin buchen" button open WhatsApp with a short English message to fill in (session, duration,
preferred date and time, about me). The text is in the button's `href`, URL-encoded, after `?text=`.

### Companion form

The 6–12 and 12–24 hour packages are requested with the form in `#companion`, because they are screened
first. The form sends nothing to any server. It checks the entries and opens WhatsApp with an English
message holding the package, preferred start, full name, age, nationality and how the client would like
the date to be planned. The client sends it themselves. Requests under 18 are refused in the form.

- **Packages**: the two `.package` boxes show "Preis auf Anfrage". Put a price in their
  `.package__price` line once there is one. The form's choices are the `name="package"` radios.
- **Steps**: the three steps beside the form (request, review, deposit) are the `ol.steps` list.
- **Deposit**: the form only says that a deposit is arranged after the review, in the `#c-deposit`
  checkbox the client must tick. There is no amount on the page.
- **Phone number**: `data-phone` on `<form id="companion-form">`, plus the WhatsApp links in the page.

## Common edits

- **Opening hours** are shown in the hero and in `ul.hours` under `#kontakt`.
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
