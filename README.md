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
