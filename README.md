# Roche CFF website

Static site for Roche CFF (construction, fit-out, finishing). No build step: open `index.html` or deploy the folder as-is.

- `data.js` holds the project list and image sets.
- `img/` project photos, `video/` the villa film.

## Layout
- `site/` the public website (Vercel project `roche-cff`, roche.kamelnabil.com)
- `portfolio/` the private mobile portfolio (Vercel project `roche-portfolio`, rocheport.kamelnabil.com).
  The access code lives in the `PORTFOLIO_PIN` environment variable on Vercel, never in this repo.
  Run `portfolio/build.sh` after changing photos or project data in `site/`.
  Contact buttons for the last screen are set at the top of `portfolio/deck-src.js`.

## Site versions

- `site/index.html` + `app.js` + `styles.css`: Version 2 (default).
- `site/v1.html` + `site/v1-assets/`: Version 1 (classic), frozen. Both share `img/`, `video/` and `data.js`.
- The menu has a switch between them.
- Version 2 settings at the top of `app.js`: `CONTACT.whatsapp` (fill in to turn the buttons into WhatsApp), `CH` (photos grouped by room), `AREAS` (map pins).

## Share pages, search and the company profile

- `node tools/pages.mjs` rebuilds `site/work/<project>.html` (one link per project with its own title, description and preview image), `site/sitemap.xml` and `site/robots.txt`. Run it after any change to `site/index.html` or `site/data.js`.
- `node tools/pages.mjs --og` also renders the preview images in `site/img/og/` (needs `playwright-core` and Chrome; set `PW` to the playwright-core path if it is not installed here).
- `node tools/profile.mjs` rebuilds `site/roche-cff-profile.pdf` from the same data and photos.
- When the site moves to rochecff.com, change `SITE` in `tools/pages.mjs`, `tools/profile.mjs` and `site/app.js`, and the canonical and og tags in `site/index.html`, then run both tools again.

## Settings in `site/app.js`

- `CONTACT.whatsapp`: Karim's number. Turns the contact buttons and the enquiry form into WhatsApp messages.
- `KARIM_NOTE`: a short note from Karim, shown in the leadership section when filled in.
- `COMPARE`: pairs of a site photo and the finished design from the same angle, shown as a drag slider on the project page.
