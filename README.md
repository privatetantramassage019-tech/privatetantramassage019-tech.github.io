# How to update your website

This guide shows how to change your website yourself:
<https://privatetantramassage019-tech.github.io/>. You can change prices, opening hours, the companion
packages, the WhatsApp number and the gallery photos.

All changes are made here on github.com, in the web browser of a computer. A change goes live by itself a
few minutes after you save it. The German, English and French pages all change together, so you only make
each change once.

| What you want to change                                  | Where                                     |
| -------------------------------------------------------- | ----------------------------------------- |
| Massage prices, opening hours, packages, WhatsApp number | the file [`_data/settings.yml`][settings] |
| Gallery photos                                           | the folder [`gallery`](gallery)           |
| Photo descriptions (optional)                            | the file [`_data/photos.yml`][photos]     |
| Any other text                                           | see [Other texts](#other-texts)           |

First sign in to github.com with the website's account. Without it, you can't edit or upload anything.

## Saving a change

GitHub calls saving a change a "commit". It works the same way every time:

1. Open the file and click the pencil button (**Edit file**) at the top right.
2. Make your change.
3. Click the green **Commit changes...** button at the top right.
4. In the box that opens, keep the option to commit directly to the `main` branch. Then click
   **Commit changes**.

To check that your change is online, see [Is it live?](#is-it-live).

## Prices, opening hours, packages and WhatsApp

All of these are in one file, [`_data/settings.yml`][settings]. This link opens it straight in the
editor: [edit settings.yml][edit-settings].

Three rules keep the file working:

- **Change only what comes after the colon.** Leave the spaces at the start of each line as they are.
  Make spaces with the space bar, never with the Tab key.
- **Write prices as plain numbers:** `1000`, never `1'000`, `1.000` or `CHF 1000`. The site adds "CHF"
  and the apostrophe by itself. A price written any other way can come out wrong on the site: `1'000`
  shows as "CHF 1". So look at the site after you change a price.
- **Everything after a `#` is a note.** The site ignores it, and so can you.

### Massage prices

```yaml
massages:
  lingam:  # Intense Lingam & Body-to-Body
    60 min: 300
    90 min: 450
```

Each massage has one line per length, in the order the site shows them.

- **Change a price:** change the number.
- **Remove a length:** delete its line.
- **Add a length:** add a line in the place where it should appear, with the same spaces in front as the
  lines around it. Here a 2-hour session is added:

  ```yaml
    lingam:  # Intense Lingam & Body-to-Body
      60 min: 300
      90 min: 450
      2 h: 600
  ```

The site shows each length exactly as you write it, on all three pages and in the booking form, so keep
the style `40 min`, `60 min`, `2 h`. The names after `#` are only notes; the names you see on the site
are in the pages.

### Opening hours

```yaml
hours:
  monday_to_friday:
    from: "10:00"
    to: "19:00"
  saturday:
    from: "12:00"
    to: "17:00"
  sunday: closed
```

- `from` is the first time a massage can start, and `to` is the last. The site shows these as the
  opening hours, and the booking form refuses massage times outside them.
- Write times with a colon and in quotes: `"10:00"`.
- **To take a day off,** replace that day's three lines with one, for example `saturday: closed`.
- **To open on Sundays,** replace `sunday: closed` with:

  ```yaml
    sunday:
      from: "12:00"
      to: "16:00"
  ```

Monday to Friday always share the same hours. You can't change one weekday by itself.

### Companion packages

```yaml
packages:
  savouring:  # Savouring Every Moment
    hours: 5
    from: 1500
```

`hours` is the length of the package in hours, and `from` is its starting price in CHF. The package names
and descriptions are in the pages.

### WhatsApp number

```yaml
whatsapp: +41 76 776 99 21
```

Every booking request goes to this number. Write it with `+` and the country code; spaces are fine.

### How many photos the gallery shows

```yaml
gallery_grid: 6
```

This is the number of photos shown on the page. The other photos open with "View all photos".

## Photos

The gallery shows every photo in the [`gallery`](gallery) folder. The site makes smaller copies by
itself, so you can upload photos at full size.

### Add a photo

1. Open the [`gallery`](gallery) folder, then click **Add file** → **Upload files**. Or use this link:
   [upload to the gallery][upload].
2. Drag your photos in. Each photo can be up to 25 MB, and you can upload up to 100 at a time.
3. Click **Commit changes**.

The site shows **JPG, PNG and WebP** photos. It doesn't show HEIC photos, which iPhones take by
default. A HEIC photo is quietly left out: the site still updates, but the photo never appears. To get JPG
photos instead, either:

- make your iPhone take JPG photos: **Settings → Camera → Formats → Most Compatible**, or
- export the photos as JPEG first, for example in Photos on a Mac.

### Choose the order

Photos are shown in the order of their file names:

- Names that start with a number come first, in number order: `2-…` comes before `10-…`.
- Names that don't start with a number come last.
- The first six photos (`gallery_grid` in the settings) are shown on the page.

Give a photo its name on your computer before you upload it. GitHub can't rename a photo after it has been
uploaded. For example:

- To put a photo **at the end**, use the next number: `20-at-the-lake.jpg`.
- To put it **first**, start the name with `00-`.
- To put it **between** `03-…` and `04-…`, start the name with `03b-`.

To move a photo that is already uploaded, do it in three steps:

1. Open the photo and download it with the download button at the top right.
2. Delete it here.
3. Upload it again under its new name.

The grid shows every photo as an upright tile, so wide photos are cropped there. When a visitor opens a
photo, they see the whole of it.

### Remove a photo

1. Open the photo.
2. Click the **…** button at the top right, then **Delete file**.
3. Click **Commit changes**.

The photo disappears from the website, but it stays in the site's history here on GitHub. Anyone who
knows where to look can still find it there.

### Before you upload: privacy

This folder is public. Anyone can open the photos in it at full size, file names included. They can also
see what your phone saved in each photo, which is often the place where it was taken.

The website's own copies leave that information out, but the photos uploaded here keep it. So remove the
location before uploading:

- **On iPhone:** when you share or AirDrop a photo, tap **Options** at the top and turn off **Location**.
- **On a Mac:** in Photos, choose **File → Export → Export 1 Photo…**. Set **Photo Kind** to JPEG and
  untick **Location Information**. This also turns a HEIC photo into a JPG.

A deleted photo stays in the history (see [Remove a photo](#remove-a-photo)). Only upload photos you are
happy to have public for good.

### Photo descriptions (optional)

[`_data/photos.yml`](_data/photos.yml) holds a short description of each photo in German, English and
French. Screen readers read these descriptions aloud for blind visitors. A photo without a description is
called "Ainhoa, photo 20" and so on. To add one, write the photo's exact file name, then the three
languages:

```yaml
20-at-the-lake.jpg:
  de: Ainhoa am See
  en: Ainhoa by the lake
  fr: Ainhoa au bord du lac
```

A `position` line chooses which part of a photo its grid tile keeps when the tile crops it. The first
number is across, the second is down. `50% 50%` is the centre, and `50% 20%` keeps more of the top.

If you give a photo a new name, change its name here too.

## Is it live?

Each change starts a "Publish site" run on the [Actions][actions] page:

- a yellow dot means it is still working,
- a green ✓ means your change is live, usually after about a minute,
- a red ✗ means it failed, and the website stays as it was before.

Then reload the website. Your browser can keep showing the old page for up to ten minutes; if you still
see it, wait a little and reload again.

## If something goes wrong

- **A red ✗ on the Actions page.** It is usually a small typing mistake in `settings.yml`, such as a
  missing space after a colon, a Tab, or a missing quote. Click the run, then **build**, then the step
  with the red mark. The error usually names the file and the line. Fix the line and commit again.
- **A green ✓, but something on the site looks wrong.** Check how the value is written, for example a
  price written as `1'000`.
- **To go back to an earlier version.** Every file has a **History** button that shows its earlier
  versions.

## Other texts

All other texts, such as the massage names and descriptions, "About me", the reviews and the package
descriptions, are written in the page files, one per language:

- [`index.html`](index.html) for German,
- [`en/index.html`](en/index.html) for English,
- [`fr/index.html`](fr/index.html) for French.

**A small wording fix** is fine to do yourself:

1. Open the file in the editor.
2. Find the words.
3. Change only the words, not the `<…>` tags around them.
4. Make the same change in all three files.

Reviews stay in the language they were written in, on every page.

**For anything bigger, ask for help,** for example a new massage, a new review or a new section. One wrong
character in these files can break the layout.

## How bookings arrive

When a visitor books, the form opens WhatsApp with a message in English. The visitor sends it themselves
to the number in the settings. The website itself stores nothing.

---

Technical notes for whoever maintains the code are in [DEVELOPING.md](DEVELOPING.md).

[settings]: _data/settings.yml
[photos]: _data/photos.yml
[edit-settings]: https://github.com/privatetantramassage019-tech/privatetantramassage019-tech.github.io/edit/main/_data/settings.yml
[upload]: https://github.com/privatetantramassage019-tech/privatetantramassage019-tech.github.io/upload/main/gallery
[actions]: https://github.com/privatetantramassage019-tech/privatetantramassage019-tech.github.io/actions
