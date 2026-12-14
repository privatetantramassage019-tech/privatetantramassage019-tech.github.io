# privatetantra.ch

The Private Tantra website: one page each in German, English and French, in HTML, CSS and a little
JavaScript. Jekyll fills the pages from one settings file and the photo folder, and a GitHub workflow
publishes the result on GitHub Pages after every change to `main`. There is no WordPress and no
database.

## Everyday changes

Both can be made on github.com, in the browser: open the file or folder, change it, and commit. The
site is rebuilt and published by itself within a few minutes (the repository's Actions tab shows the
run).

- **Opening hours, prices, packages, the WhatsApp number**: `_data/settings.yml`, the same for all three
  languages. The comments in the file say what each value does.
- **Gallery photos**: the `gallery/` folder. Upload a photo there (Add file → Upload files) and it
  appears on all three pages; delete one and it disappears. Photos are shown in file-name order, so
  `01-…` comes first; the first six (`gallery_grid` in the settings) fill the grid, and the others
  open with "View all photos". JPEG, PNG and WebP work, at any size: the workflow makes smaller copies
  for the site.
- **Photo descriptions** (optional): `_data/photos.yml`, in German, English and French. A photo without
  one is described as "Ainhoa, photo 20". `position` picks which part of a photo a grid tile keeps
  when it crops it.

The repository is public, so everything uploaded can be seen there in full, including what a phone
stores in a photo, such as where it was taken. The site's own copies leave that out, but the files in
`gallery/` keep it: turn the location off when sharing or saving a photo before uploading it.

Texts and translations are in the pages themselves.

## The pages

`index.html` (German), `en/index.html` (English) and `fr/index.html` (French) have the same seven
sections, in this order: hero, Massagen & Preise (`#massagen`), the premium Companion Experience box
(`#companion`), Galerie (`#galerie`), Über mich (`#ueber-mich`), Erfahrungen (`#erfahrungen`) and
Termin buchen with the booking form (`#kontakt`). The section ids are the same in every language, so the
DE / EN / FR switch in the header opens the other page at the section being read. On phones and tablets
the switch folds into a round button that opens a small language menu.

Each page starts with a few lines of front matter (`lang`, and `root`, the way back to the site's top
folder). The values from the settings are put in with `{{ … }}` and `{% include … %}`; the pieces that
all three pages share are in `_includes/`:

- `hours.html`: the opening hours in the hero and beside the form, and the hours the form checks
- `prices.html` and `chf.html`: a massage's price rows, and amounts like 1'500 or 1,500
- `gallery.html`: the gallery grid, the photos only the photo viewer opens, and its button
- `time.html` and `hhmm.html`: times written the way each language writes them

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
- `assets/img/`: logo, hero and the photos of the massage cards and the About section
- `tools/photos.py`: makes the gallery's copies (see Building)

## Booking

Every booking goes through the form in `#kontakt`. It sends nothing to any server: it checks the entries
and opens WhatsApp with an English message, which the client sends themselves.

The session the client picks sets the form's mode. Both modes ask for the client's phone number (at least
seven digits), which goes into the message.

- **Massages** ask for duration, date, time, a name or alias, and first visit. Date and time are checked
  against the opening hours in the settings, which reach the script through the form's `data-hours`.
  Same-day requests are fine, but not for a time that has already passed; the message marks them
  "(today)".
- **Companion packages** show the companion instructions (request, review, deposit) and ask for the start
  date, an optional start time, full name, age, nationality, first visit, a few words about the client,
  how the date should be planned, and a tick that the request is reviewed first and a deposit follows.
  Requests under 18 are refused.

The parts that switch are marked `data-mode="massage"` or `data-mode="companion"` in the form.

- **Sessions and prices**: the form reads them from the massage cards (`data-session` and their price
  rows) and from the `.tier` boxes in `#companion`. The "Buchen" and "Anfrage stellen" buttons preselect
  their session through `data-book`.
- **Names in the message**: on the cards and the packages, `data-label` is the name in the form's list,
  in the page's language; `data-name` is the English name that goes into the WhatsApp message, so it is
  the same on all three pages and Ainhoa can read it.
- **Same day**: said in the hero and in the note beside the form.
- **Languages**: Ainhoa writes in English and Spanish; the note beside the form says so on every page.

## Other edits

- **All three languages**: every change to a text goes into `index.html`, `en/index.html` and
  `fr/index.html`. The English and French pages link the shared files one folder up (`../assets/…`).
  Reviews stay in the language they were written in, on every page.
- **A review**: the three short quotes are under `#erfahrungen`; all eight in full are in the
  "Alle 8 Bewertungen lesen" block below them. Update the count in the hero and the section title too.
- **The 18+ notice**: remove the `// 18+ notice` block at the end of `assets/js/main.js` and the
  `age-pending` lines in the `<head>` of each page to turn it off.

## Building

`.github/workflows/pages.yml` builds and publishes the site; nothing has to be built by hand. To see a
change before publishing it, on a computer with Ruby and Python:

```sh
pip install pillow                  # once
bundle install                      # once: Jekyll, as Gemfile asks
python3 tools/photos.py             # the gallery's copies and _data/gallery.json
bundle exec jekyll serve            # then open http://localhost:4000
```

`tools/photos.py` makes, for each photo in `gallery/`, a copy of at most 1600 px for the photo viewer
and a thumbnail for the grid, in `assets/img/gallery/`, both without the photo's camera data. It lists
them in `_data/gallery.json`. Both are made anew on each build and are not committed.

## Publishing

Commit and `git push`; the workflow publishes within a few minutes. In the repository's settings, Pages
takes its site from GitHub Actions. This repository's git settings push with the site's own GitHub
account, so check `git config --local --list` before pushing from a new clone.
