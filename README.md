# Indonesia in Numbers — National Statistics

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/abitaceng2221-cmyk/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/abitaceng2221-cmyk/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

Entry for the make.fun bounty [Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

An original national statistics site about **Indonesia**: population, economy, health and education, and how Indonesia compares with its ASEAN neighbours. Every figure carries its publisher and year (BPS — Statistics Indonesia, World Bank, United Nations, UNDP, Ministry of Home Affairs).

## The site

Static files in `app/`, no build step, works offline in a desktop browser and on a phone:

- `app/index.html` — page shell, header, navigation and footer
- `app/data.js` — every verified figure, each with source and year
- `app/app.js` — hash routing, page rendering and hand-drawn SVG charts
- `app/styles.css` — the whole look, system fonts only

Sections: Overview (headline numbers, GDP growth and population charts), Economy, People, Health & Education, ASEAN Compare, and Sources & Methods.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's vendored library. To look at the site directly, serve `app/` with any static server and open `index.html`.
