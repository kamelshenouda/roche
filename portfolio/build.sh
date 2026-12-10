#!/bin/sh
# Rebuild deck.js and the image/film folders from the main site.
set -e
cd "$(dirname "$0")"
cat ../site/data.js deck-src.js > deck.js
rm -rf img film && mkdir -p img film
cp ../site/img/*.webp img/
cp ../site/img/logo-cream.png ../site/img/logo-ink.png pub/
cp ../site/video/film-sound.mp4 film/film.mp4
cp ../site/video/film-sound-720.mp4 film/film-720.mp4
cp ../site/img/roche-film-s.webp film/poster.webp
