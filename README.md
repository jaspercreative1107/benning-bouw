# Website Benning Bouw

Statische site, gebouwd met `node build.mjs` naar `public/`. Geen afhankelijkheden.

- `copy.json`: alle teksten (door agy gehaald op 29-12-2026).
- `build.mjs`: projecten, pagina's en de drie hero-ontwerpen (`HEROS`, a/b/c). `index.html` gebruikt nu B.
- `public/hero-a.html`, `hero-b.html`, `hero-c.html`: proefpagina's met de keuzeknop onderin. Na de keuze weg, net als `.kiezer`.
- Foto's: projectfoto's van benning-bouw.nl (`public/img/p`), teamfoto's uit `~/Desktop/Freelance/Benning Bouw` (`public/img/team`).

Proefversie: `node build.mjs` zet noindex op elke pagina. Voor livegang op benning-bouw.nl: `node build.mjs --live`.

Nog open: foto en tekst van Henry Benning (over-ons), verzendadres voor het contactformulier (opent nu een mail), keuze hero.
