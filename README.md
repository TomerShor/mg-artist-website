# Michal Goldberg – artist website

A static Hebrew (right-to-left) website that shows Michal Goldberg's abstract oil paintings and collects inquiries from buyers. It does not sell anything directly.

- **Home** (`/`): every painting in turn beside the tagline, each uncovered by a single palette-knife sweep, then About and Contact. It changes every few seconds, pauses on hover, focus or the pause button, and has previous/next buttons. Visitors who turn off animations get the buttons only.
- **Gallery** (`/gallery`): every painting in an aligned grid, all drawn at the same scale with a one-metre scale bar so their sizes can be compared, with full details (year, medium, size in cm, availability) and an Available/Sold filter.
- **Painting pages** (`/works/<name>`): a large image, details, a to-scale drawing of the painting on a wall next to a 1.70 m figure, notes, and an "Ask about this painting" button that opens the contact form with that painting selected.

Built with [Astro](https://astro.build). The site is plain HTML and CSS plus a little JavaScript, and is hosted for free on GitHub Pages.

## Run it locally

Requires Node.js 22.23 or newer.

```sh
npm install
npm run dev      # http://localhost:4321, reloads as you edit
npm run build    # type-checks and builds the site into dist/
```

## Add or change a painting

1. Put the photo in `src/assets/paintings/`. Use a large, well-lit, straight-on photo cropped to the canvas edges. Any size works: the site makes smaller copies automatically and removes camera data such as GPS location.
2. Create a file in `src/content/paintings/`. The file name becomes the address, for example `blue-field.md` becomes `/works/blue-field`:

   ```md
   ---
   title: שדה כחול
   year: 2025
   medium: שמן על בד            # optional, this is the default
   width: 100                   # canvas width in cm
   height: 80                   # canvas height in cm
   status: available            # available | sold | not-for-sale
   order: 1                     # lower numbers appear first, on the home page and in the gallery
   image: ../../assets/paintings/blue-field.jpg
   alt: שכבות של כחול עמוק עם קו כתום דק לרוחב השליש התחתון.
   ---
   הערות על הציור (לא חובה). הן מופיעות בדף של הציור.
   ```

To mark a painting as sold, change `status` to `sold`. It gets a red dot, as in a gallery, and the inquiry button is hidden.

## Change the text

- Artist name, tagline (the home page headline), email, Instagram link and the contact-form key: `src/site.ts`
- About and Contact text: `src/pages/index.astro`
- Logo in the header: `src/assets/logo.png` (a transparent-background copy of `src/assets/logo-original.jpeg`)
- Painting titles, medium and `alt` descriptions are written in Hebrew in each painting's file.

## Deploy

Every push to `main` builds and publishes the site through GitHub Actions (`.github/workflows/deploy.yml`).

One-time setup:

1. Create the GitHub repository and push this project to `main`.
2. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The site will be live at `https://<github-user>.github.io/<repo-name>/`.

### Connect the contact form

The form sends messages through [Web3Forms](https://web3forms.com) (free, up to 250 messages a month).

1. On web3forms.com, enter the email address that should receive inquiries. An access key will be emailed to that address.
2. Paste the key into `web3formsKey` in `src/site.ts` and push. The key is safe to commit: it can only send messages to that one address.

Until a key is added, the form tells visitors to use the email address instead.

### Use a custom domain (optional)

1. Buy a domain from any registrar (about $10–15 a year).
2. In **Settings → Pages → Custom domain**, enter it and follow GitHub's DNS instructions.
3. Push any change, or re-run the workflow. The build picks up the new address automatically.
