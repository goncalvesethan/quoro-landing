# Quoro - landing page

The public page of Quoro, to be served at https://quoro.fr. The application
itself lives at https://app.quoro.fr.

Plain HTML and CSS with a few lines of JavaScript (the questions accordion),
no build step, no framework, no tracking and no third-party request:

- `index.html`: the page
- `assets/style.css`: the styles
- `assets/script.js`: one answer open at a time in « Questions »
- `assets/fonts/`: Manrope and Nunito Sans, served from here rather than
  from Google Fonts (RGPD), under the SIL Open Font License
- `assets/quoro-logo.svg`, `assets/favicon.svg`, `assets/apple-touch-icon.png`

## Preview locally

Serve the folder with any static server, for example:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy

GitHub Pages publishes the `master` branch:

1. Settings > Pages: source "Deploy from a branch", branch `master`, folder
   `/ (root)`. `.nojekyll` tells Pages to serve the files as they are.
2. Custom domain: set `quoro.fr` in Settings > Pages (this adds a `CNAME`
   file), point the DNS apex at GitHub Pages (`A` records `185.199.108.153`
   to `185.199.111.153`, `AAAA` records `2606:50c0:8000::153` to
   `2606:50c0:8003::153`), then tick **Enforce HTTPS** once the check passes.

Cloudflare sits in front of Pages and keeps `style.css` and `script.js` for
up to 4 hours. `index.html` loads them as `style.css?v=YYYY-MM-DD`: change
that date in both links whenever one of the two files changes, or visitors
keep the previous version.

Changes go through a `feature/*` branch and a pull request into `master`.
