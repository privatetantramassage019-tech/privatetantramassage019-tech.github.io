# privatetantra.ch

The redesigned Private Tantra website: plain HTML, CSS and a little JavaScript. There is no build step,
no WordPress and no database, so any static web host can serve it as it is.

## Pages

The site keeps the old site's addresses, so existing links and search results still work:

| Address         | File                      |
| --------------- | ------------------------- |
| `/`             | `index.html`              |
| `/uber-mich/`   | `uber-mich/index.html`    |
| `/massagen/`    | `massagen/index.html`     |
| `/fotografien/` | `fotografien/index.html`  |
| `/kontakt/`     | `kontakt/index.html`      |
| `/erfahrungen/` | `erfahrungen/index.html`  |

The section anchors from the old site (`/massagen#standard`, `/fotografien#selfies` and so on) still
point at the same massages and galleries.

Shared files:

- `assets/css/style.css`: all styles (colours and fonts are set at the top, under `:root`)
- `assets/js/main.js`: mobile menu, photo lightbox, the 18+ notice and the fade-in on scroll
- `assets/fonts/`: Cormorant Garamond and Jost, served from the site itself so no visitor data goes to
  Google
- `assets/img/`: logo, photos (`-sm` files are the smaller versions used in grids)

## Common edits

- **Prices**: each massage appears twice, as a card on `index.html` and in full on
  `massagen/index.html`. Change both. Every price is a line like
  `<div><dt>60 min</dt><dd><small>CHF</small>300</dd></div>`.
- **Opening hours and phone number**: in the footer of every page, and on `kontakt/index.html`.
- **A new review**: copy one `<article class="review">…</article>` block in `erfahrungen/index.html`,
  change the date, title, text and name, then update the count and the bars at the top of the page.
- **Photos**: put the full image in `assets/img/galerie/` and a copy about 800 px wide next to it with
  `-sm` before `.jpg`, then copy one `<a … data-lightbox=…>` line in `fotografien/index.html`. Add
  `width` and `height` to the `<img>` (the pixel size of the `-sm` file) so the page doesn't jump while
  it loads.
- **The 18+ notice**: remove the `// 18+ notice` block at the end of `assets/js/main.js` and the
  `age-pending` lines in each page's `<head>` to turn it off.

## Preview

Links point at folders (`massagen/`), which a web server resolves to `index.html` but a browser opening
files from disk doesn't. To click around locally, serve the folder:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Hosting

Upload everything in this folder (except this README, if you like) to the web root of the host that
serves privatetantra.ch, replacing the WordPress files. Back up the WordPress site first.
