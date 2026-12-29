// Bouwt de site van Benning Bouw naar public/. Draai: node build.mjs
// Teksten staan in copy.json, projecten hieronder. Geen afhankelijkheden.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const hier = path.dirname(fileURLToPath(import.meta.url));
const uit = path.join(hier, 'public');
const c = JSON.parse(fs.readFileSync(path.join(hier, 'copy.json'), 'utf8'));
const DOMEIN = 'https://benning-bouw.nl';
// Proefversie (GitHub Pages): zoekmachines blijven weg. Bij livegang op benning-bouw.nl: node build.mjs --live
const PROEF = !process.argv.includes('--live');

const B = {
  naam: 'Benning Bouw BV', straat: 'Zegeringen 5', postcode: '7932 PL', plaats: 'Echten',
  tel: '0528 25 12 88', telHref: '+31528251288', mobiel: '06 546 015 98', mobielHref: '+31654601598',
  mail: 'info@benning-bouw.nl', kvk: '56110197', btw: 'NL113232275B01',
  facebook: 'https://www.facebook.com/Benning-Bouw-BV-484871808351679',
  route: 'https://www.google.com/maps/dir/?api=1&destination=Zegeringen+5%2C+7932+PL+Echten',
};

// slug = map op de huidige site, n = aantal foto's, cover = omslagfoto, cat = filter
const P = [
  ['ansen-om-de-kamp-17', 'Ansen', 'Om de Kamp 17', 'Woning', 'woning', 12, 0],
  ['zeegse-hoofdweg-66', 'Zeegse', 'Hoofdweg 66', 'Woning', 'woning', 16, 11],
  ['zuidwolde-ekelenberg-villa-nieuwbouw', 'Zuidwolde', 'Ekelenberg', 'Nieuwbouw villa', 'woning', 4, 0],
  ['hoogeveen-nijstad-16', 'Hoogeveen', 'Nijstad 16', 'Woning', 'woning', 8, 4],
  ['echten-zuidwoldigerweg-nieuwbouw', 'Echten', 'Zuidwoldigerweg', 'Nieuwbouw woning', 'woning', 4, 1],
  ['zuidwolde-ommerweg-nieuwbouw', 'Zuidwolde', 'Ommerweg', 'Nieuwbouw woning', 'woning', 4, 3],
  ['hoogeveen-nijstad-18', 'Hoogeveen', 'Nijstad 18', 'Woning', 'woning', 4, 1],
  ['beilen-kaardbol-8', 'Beilen', 'Kaardbol 8', 'Woning', 'woning', 6, 0],
  ['witteveen-meester-j-b-kanweg-89', 'Witteveen', 'Meester J.B. Kanweg 89', 'Woning', 'woning', 8, 1],
  ['nieuweroord-verlengde-hoogeveenschevaart-183a', 'Nieuweroord', 'Verlengde Hoogeveenschevaart 183a', 'Woning', 'woning', 12, 2],
  ['hoogeveen-nijstad-12', 'Hoogeveen', 'Nijstad 12', 'Woning', 'woning', 5, 3],
  ['hoogeveen-nijstad-24', 'Hoogeveen', 'Nijstad 24', 'Woning', 'woning', 5, 0],
  ['ruinen-anserweg-nieuwbouw', 'Ruinen', 'Anserweg', 'Nieuwbouw woning', 'woning', 4, 1],
  ['borger-hunnebedstraat-24', 'Borger', 'Hunnebedstraat 24', 'Aanleunwoning', 'woning', 6, 0],
  ['zuidwolde-ekelenberg', 'Zuidwolde', 'Ekelenberg', 'Woning', 'woning', 9, 5],
  ['hollandscheveld-3e-zandwijkje', 'Hollandscheveld', '3e Zandwijkje', 'Woning', 'woning', 7, 5],
  ['pesse-echtensedijk-2', 'Pesse', 'Echtensedijk 2', 'Verbouw', 'verbouw', 5, 0],
  ['fluitenberg-kinholtsweg-nieuwbouw', 'Fluitenberg', 'Kinholtsweg', 'Nieuwbouw woning', 'woning', 4, 2],
  ['ruinerwold-haakswold-37', 'Ruinerwold', 'Haakswold 37', 'Woning', 'woning', 3, 0],
  ['uffelte-lindelaan-nieuwbouw', 'Uffelte', 'Lindelaan', 'Nieuwbouw woning', 'woning', 4, 2],
  ['beilen-madelief-nieuwbouw', 'Beilen', 'Madelief', 'Nieuwbouw woning', 'woning', 5, 0],
  ['nieuw-moscow-zuideropgaande-158e', 'Nieuw Moscow', 'Zuideropgaande 158e', 'Woning', 'woning', 7, 4],
  ['hoogeveen-nijstad-recreatiewoning-nieuwbouw', 'Hoogeveen', 'Nijstad', 'Nieuwbouw recreatiewoning', 'woning', 4, 1],
  ['echten-oshaarseweg-verbouwing', 'Echten', 'Oshaarseweg', 'Verbouw', 'verbouw', 4, 3],
  ['echten-zegeringen-bedrijfspand-nieuwbouw', 'Echten', 'Zegeringen', 'Nieuwbouw bedrijfspand', 'bedrijf', 4, 0],
  ['hoogeveen-agbellstraat-bedrijfspand-nieuwbouw', 'Hoogeveen', 'A.G. Bellstraat', 'Nieuwbouw bedrijfspand', 'bedrijf', 2, 0],
].map(([slug, plaats, straat, type, cat, n, cover]) => ({ slug, plaats, straat, type, cat, n, cover }));
// Zeegse: de vier bouwfoto's stonden op de oude site als los project "Zuidlaren | Zeegse"
const BOUWFOTOS = { 'zeegse-hoofdweg-66': { slug: 'zuidlaren-zeegse-nieuwbouw', n: 4 } };
const proj = (slug) => P.find((p) => p.slug === slug);
const plaatsen = [...new Set(P.map((p) => p.plaats))].sort((a, b) => a.localeCompare(b, 'nl'));

const DIENSTEN = [
  { key: 'nieuwbouw', paneel: 'p/ansen-om-de-kamp-17-06', held: 'p/zeegse-hoofdweg-66-04', rel: ['ansen-om-de-kamp-17', 'echten-zuidwoldigerweg-nieuwbouw', 'zuidwolde-ekelenberg-villa-nieuwbouw', 'zuidwolde-ommerweg-nieuwbouw', 'hoogeveen-nijstad-16', 'ruinen-anserweg-nieuwbouw'] },
  { key: 'verbouw', paneel: 'p/echten-oshaarseweg-verbouwing-03', held: 'team/01', rel: ['echten-oshaarseweg-verbouwing', 'pesse-echtensedijk-2'] },
  { key: 'onderhoud', paneel: 'team/10', held: 'team/10', rel: ['pesse-echtensedijk-2', 'echten-oshaarseweg-verbouwing', 'ruinerwold-haakswold-37'] },
  { key: 'utiliteitsbouw', paneel: 'p/hoogeveen-agbellstraat-bedrijfspand-nieuwbouw-00', held: 'p/echten-zegeringen-bedrijfspand-nieuwbouw-00', rel: ['echten-zegeringen-bedrijfspand-nieuwbouw', 'hoogeveen-agbellstraat-bedrijfspand-nieuwbouw'] },
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const nn = (i) => String(i).padStart(2, '0');
const pijl = '<i aria-hidden="true">→</i>';
const foto = (r, pad, alt, { sizes = '(max-width:960px) 100vw, 50vw', lui = true, attr = '' } = {}) =>
  `<img src="${r}img/${pad}-s.webp" srcset="${r}img/${pad}-s.webp 760w, ${r}img/${pad}-l.webp 1800w" sizes="${sizes}" alt="${esc(alt)}"${lui ? ' loading="lazy" decoding="async"' : ' fetchpriority="high"'} ${attr}>`;
const pfoto = (p, i) => `p/${p.slug}-${nn(i)}`;
const palt = (p) => `${p.type} van Benning Bouw aan de ${p.straat} in ${p.plaats}`;

const NAV = [['nieuwbouw.html', 'Nieuwbouw'], ['verbouw.html', 'Verbouw'], ['onderhoud.html', 'Onderhoud'], ['utiliteitsbouw.html', 'Utiliteitsbouw'], ['projecten.html', 'Projecten'], ['over-ons.html', 'Over ons']];

const dak = `<svg class="voet__dak" viewBox="0 0 1440 120" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="miter" aria-hidden="true" preserveAspectRatio="none"><path vector-effect="non-scaling-stroke" d="M0 112H70V66l66-50 66 50v46h96V58h132V34h84v78h70V74l44-30h92l44 30v38h82V78l76-68 76 68v34h36V84l42-30 42 30v28h96V52l132-22v82h102"/><path vector-effect="non-scaling-stroke" stroke-width="1" opacity=".5" d="M104 112V82h64v30M330 112V80h56v32M620 112V84h40v28M880 112V86h56v26M1224 112V74h84v38"/></svg>`;

function layout({ file, title, description, body, actief = '', ld = [] }) {
  const r = file.includes('/') ? '../' : '';
  const url = `${DOMEIN}/${file === 'index.html' ? '' : file}`;
  const nav = NAV.map(([h, t]) => `<a href="${r}${h}"${h === actief ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  const html = `<!doctype html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${PROEF ? '<meta name="robots" content="noindex, nofollow">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website"><meta property="og:locale" content="nl_NL"><meta property="og:site_name" content="Benning Bouw">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${DOMEIN}/img/p/zeegse-hoofdweg-66-11-l.webp">
<meta name="theme-color" content="#161615">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23161615'/%3E%3Cpath d='M6 14 16 5l10 9v13H6z' fill='%23FDD307'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,400..800&family=Martian+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${r}css/stijl.css">
<script>document.documentElement.classList.add('js')</script>
${ld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n')}
</head>
<body>
<a class="sr" href="#inhoud">Naar de inhoud</a>
<header class="kop">
  <a class="kop__logo" href="${r}index.html" aria-label="Benning Bouw, naar de homepage"><img src="${r}img/merk/logo.svg" alt="Benning Bouw BV" width="206" height="73"></a>
  <nav class="kop__nav" aria-label="Hoofdmenu">${nav}</nav>
  <a class="kop__tel" href="tel:${B.telHref}">${B.tel}</a>
  <a class="knop knop--geel kop__cta" href="${r}contact.html">${c.algemeen.cta_kennismaking} ${pijl}</a>
  <button class="kop__menu" type="button" aria-expanded="false" aria-controls="menu"><span aria-hidden="true"></span>Menu</button>
</header>
<nav class="menu" id="menu" aria-label="Mobiel menu">
  ${[['index.html', 'Home'], ...NAV, ['contact.html', 'Contact']].map(([h, t]) => `<a class="groot" href="${r}${h}">${t}<i aria-hidden="true">→</i></a>`).join('\n  ')}
  <div class="menu__voet"><a href="tel:${B.telHref}">${B.tel}</a><a href="mailto:${B.mail}">${B.mail}</a><span>${B.straat}, ${B.postcode} ${B.plaats}</span></div>
</nav>
<main id="inhoud">
${body(r)}
</main>
<footer class="voet">
  <div class="wrap">
    ${dak}
    <div class="voet__in">
      <div class="voet__logo"><img src="${r}img/merk/logo-wit.svg" alt="Benning Bouw BV" width="200" height="71" loading="lazy"><p>${c.algemeen.voet_tekst}</p></div>
      <div><h4>Diensten</h4><ul>${DIENSTEN.map((d) => `<li><a href="${r}${d.key}.html">${c.diensten[d.key].naam}</a></li>`).join('')}</ul></div>
      <div><h4>Benning Bouw</h4><ul><li><a href="${r}projecten.html">Projecten</a></li><li><a href="${r}over-ons.html">Over ons</a></li><li><a href="${r}contact.html">Contact</a></li><li><a href="${B.facebook}" rel="noopener" target="_blank">Facebook</a></li></ul></div>
      <div><h4>Contact</h4><ul><li><a href="tel:${B.telHref}">${B.tel}</a></li><li><a href="tel:${B.mobielHref}">${B.mobiel}</a></li><li><a href="mailto:${B.mail}">${B.mail}</a></li><li>${B.straat}<br>${B.postcode} ${B.plaats}</li></ul></div>
    </div>
    <div class="voet__onder"><span>© ${new Date().getFullYear()} ${B.naam}</span><span>KvK ${B.kvk}</span><span>Btw ${B.btw}</span><span>Fotografie: Image by Ilse</span></div>
  </div>
</footer>
<script src="${r}js/app.js" defer></script>
</body>
</html>
`;
  const doel = path.join(uit, file);
  fs.mkdirSync(path.dirname(doel), { recursive: true });
  fs.writeFileSync(doel, html);
}

// ---------- gedeelde blokken ----------
const kaart = (r, p, i = 0, sizes = '(max-width:620px) 100vw, (max-width:960px) 50vw, 33vw') => `<a class="kaart" href="${r}projecten/${p.slug}.html" data-cat="${p.cat}" data-r style="--i:${i % 3}">
  <figure>${foto(r, pfoto(p, p.cover), palt(p), { sizes })}</figure>
  <div class="kaart__t"><strong>${p.plaats}</strong><span>${p.straat}</span><em>${p.type}</em></div>
</a>`;

const band = (r) => `<section class="band">
  <div class="wrap"><div class="band__in" data-r>
    <h2>${c.algemeen.slogan}</h2>
    <p>${c.algemeen.slogan_tekst}</p>
    <div class="knoppen"><a class="knop" href="${r}contact.html">${c.algemeen.cta_kennismaking} ${pijl}</a><a class="tekstlink" style="border-color:var(--ink)" href="tel:${B.telHref}">${c.algemeen.cta_bel} ${pijl}</a></div>
  </div></div>
</section>`;

const contactblok = (r, metKop = true) => `<section class="sectie donker" id="contact">
  <div class="wrap contact">
    <div data-r>
      ${metKop ? `<h2>${c.contact.h2}</h2>
      <p class="lead">${c.contact.tekst}</p>` : ''}
      <dl class="cgegevens"${metKop ? '' : ' style="margin-top:0"'}>
        <div><dt>${c.contact.bellen}</dt><dd><a href="tel:${B.telHref}">${B.tel}</a><br><a href="tel:${B.mobielHref}">${B.mobiel}</a></dd></div>
        <div><dt>${c.contact.mailen}</dt><dd><a href="mailto:${B.mail}">${B.mail}</a></dd></div>
        <div><dt>${c.contact.adres}</dt><dd>${B.straat}<small>${B.postcode} ${B.plaats}</small><a class="tekstlink" href="${B.route}" target="_blank" rel="noopener">${c.contact.route} ${pijl}</a></dd></div>
      </dl>
    </div>
    <form class="formulier" data-mail="${B.mail}" data-r style="--i:1">
      <h3>${c.contact.formulier_kop}</h3>
      <div class="veld"><label for="f-naam">${c.contact.veld_naam}</label><input id="f-naam" name="naam" autocomplete="name" required></div>
      <div class="veld"><label for="f-tel">${c.contact.veld_telefoon}</label><input id="f-tel" name="telefoon" type="tel" autocomplete="tel"></div>
      <div class="veld"><label for="f-mail">${c.contact.veld_email}</label><input id="f-mail" name="email" type="email" autocomplete="email" required></div>
      <div class="veld"><label for="f-plaats">${c.contact.veld_plaats}</label><input id="f-plaats" name="plaats" autocomplete="postal-code"></div>
      <fieldset class="veld veld--breed"><legend>${c.contact.veld_soort}</legend><div class="kies">${c.contact.soorten.map((s) => `<label><input type="checkbox" name="soort" value="${esc(s)}"><span>${s}</span></label>`).join('')}</div></fieldset>
      <div class="veld veld--breed"><label for="f-bericht">${c.contact.veld_bericht}</label><textarea id="f-bericht" name="bericht" required></textarea></div>
      <button class="knop knop--geel" type="submit">${c.contact.knop} ${pijl}</button>
    </form>
  </div>
</section>`;

const keurblok = (r, h) => `<section class="sectie">
  <div class="wrap">
    <div class="sk sk--een" data-r><h2>${h.keurmerken_h2}</h2></div>
    <ul class="keur">
      ${h.keurmerken.map((k, i) => `<li data-r style="--i:${i}"><img src="${r}img/merk/${['k2', 'k1', 'sbb'][i]}.svg" alt="${esc(k.titel)}" loading="lazy" width="120" height="58"><h3>${k.titel}</h3><p>${k.tekst}</p></li>`).join('\n      ')}
    </ul>
  </div>
</section>`;

const schuif = (r, h) => `<div class="schuif" data-schuif>
  <img src="${r}img/zeegse-na.webp" alt="Woning aan de Hoofdweg in Zeegse na de oplevering, met aangelegde tuin" loading="lazy" width="2470" height="1560">
  <div class="schuif__voor"><img src="${r}img/zeegse-voor.webp" alt="Dezelfde woning in Zeegse tijdens de bouw, met het bouwbord van Benning Bouw" loading="lazy" width="2470" height="1560"></div>
  <span class="schuif__lab schuif__lab--l">${h.voorna_links}</span><span class="schuif__lab schuif__lab--r">${h.voorna_rechts}</span>
  <div class="schuif__greep" aria-hidden="true"></div>
  <input type="range" min="0" max="100" value="50" step="0.1" aria-label="Schuif tussen de foto tijdens de bouw en de foto na de oplevering">
</div>`;

// ---------- home, met drie hero-ontwerpen ----------
const HELD = ['zeegse-hoofdweg-66', 'ansen-om-de-kamp-17', 'zuidwolde-ekelenberg-villa-nieuwbouw'].map(proj);
const HELDFOTO = { 'zeegse-hoofdweg-66': 11, 'ansen-om-de-kamp-17': 6, 'zuidwolde-ekelenberg-villa-nieuwbouw': 0 };
const h1Woorden = (h) => h.h1.replace(h.h1_accent, '§').split(' ').map((w, i) => `<span class="w" style="--i:${i}"><span>${w === '§' ? `<mark>${h.h1_accent}</mark>` : w}</span></span>`).join(' ');
const heldFotos = (r, sizes) => HELD.map((p, i) => foto(r, pfoto(p, HELDFOTO[p.slug]), palt(p), { lui: i > 0, sizes, attr: `data-naam="${esc(p.plaats + ', ' + p.straat)}" data-soort="${esc(p.type)}" data-href="projecten/${p.slug}.html"${i === 0 ? ' class="is-actief"' : ''}` })).join('\n        ');
const heldOnder = () => `<a class="held__naam" data-heldlink href="projecten/${HELD[0].slug}.html"><span class="maatlijn"><em data-heldsoort>${HELD[0].type}</em></span><strong><span data-heldnaam>${HELD[0].plaats}, ${HELD[0].straat}</span> →</strong></a>
        <div class="duimen" role="group" aria-label="Kies een project">${HELD.map((p, i) => `<button type="button" aria-label="${esc(p.plaats)}" aria-pressed="${i === 0}"${i === 0 ? ' class="is-actief"' : ''}><img src="img/${pfoto(p, HELDFOTO[p.slug])}-s.webp" alt="" width="62" height="66"></button>`).join('')}</div>`;
const heldKnoppen = () => `<div class="knoppen"><a class="knop knop--geel" href="contact.html">${c.algemeen.cta_kennismaking} ${pijl}</a><a class="tekstlink" href="projecten.html">${c.algemeen.cta_projecten} ${pijl}</a></div>`;
const heldKeur = () => `<div class="keurrij"><img src="img/merk/k2.svg" alt="BouwGarant" width="40" height="40"><img class="breed" src="img/merk/k1.svg" alt="Bouwend Nederland" width="98" height="36"><img src="img/merk/sbb.svg" alt="Erkend leerbedrijf" width="40" height="40"></div>`;

const HEROS = {
  // A. Het grote huis: de hele hero is een gevel, tekst staat in de foto
  a: (r, h) => `<section class="held ha">
  <div class="wrap">
    <div class="gevelblok"><div class="gevel" data-gevel>
        ${heldFotos(r, '100vw')}
        <div class="ha__in">
          <h1 aria-label="${esc(h.h1)}">${h1Woorden(h)}</h1>
          <div class="ha__rij in-op" style="--d:.8s"><p>${h.intro}</p>${heldKnoppen()}</div>
        </div>
    </div></div>
    <div class="held__onder in-op" style="--d:1s">
        ${heldOnder()}
        ${heldKeur()}
    </div>
  </div>
</section>`,
  // B. Het straatje: grote kop, daaronder een rij huizen die uit de grond komen
  b: (r, h) => {
    const huizen = [
      ['ansen-om-de-kamp-17', 6, 'polygon(0 46%,50% 0,100% 46%,100% 100%,0 100%)', 1.05, '1/1.14'],
      ['hoogeveen-nijstad-12', 3, 'polygon(0 24%,40% 24%,40% 0,100% 0,100% 100%,0 100%)', 1.25, '1.42/1'],
      ['zeegse-hoofdweg-66', 11, 'polygon(0 36%,50% 0,100% 36%,100% 100%,0 100%)', 1.7, '1.46/1'],
      ['echten-zuidwoldigerweg-nieuwbouw', 1, 'polygon(0 42%,24% 0,76% 0,100% 42%,100% 100%,0 100%)', 1.3, '1.5/1'],
      ['zuidwolde-ekelenberg-villa-nieuwbouw', 0, 'polygon(0 27%,100% 0,100% 100%,0 100%)', 1, '1.14/1'],
    ].map(([slug, f, vorm, b, ar]) => ({ p: proj(slug), f, vorm, b, ar }));
    return `<section class="held hb">
  <div class="raster" aria-hidden="true"></div>
  <div class="wrap">
    <h1 aria-label="${esc(h.h1)}">${h1Woorden(h)}</h1>
    <div class="hb__rij in-op" style="--d:.75s"><p class="lead">${h.intro}</p><div>${heldKnoppen()}${heldKeur()}</div></div>
    <div class="straatbak"><div class="straatbak__in">
      <div class="straat">${huizen.map((x, i) => `<a class="huis" href="projecten/${x.p.slug}.html" aria-label="${esc(x.p.plaats + ', ' + x.p.straat)}" style="--b:${x.b};--ar:${x.ar};--v:${x.vorm};--i:${i}"><span>${foto(r, pfoto(x.p, x.f), palt(x.p), { lui: false, sizes: '(max-width:700px) 60vw, 30vw' })}</span></a>`).join('')}</div>
      <div class="straat__maten" aria-hidden="true">${huizen.map((x, i) => `<span class="maatlijn in-op" style="--b:${x.b};--d:${1.1 + i * 0.1}s">${x.p.plaats}</span>`).join('')}</div>
    </div></div>
  </div>
</section>`;
  },
  // C. Voor en na: de schuif is de hero, de kop loopt van bouwplaats naar oplevering
  c: (r, h) => `<section class="hc">
  <div class="hc__beeld schuif" data-schuif>
    <img src="img/zeegse-na.webp" alt="Woning aan de Hoofdweg in Zeegse na de oplevering" fetchpriority="high" width="2470" height="1560">
    <div class="schuif__voor"><img src="img/zeegse-voor.webp" alt="Dezelfde woning in Zeegse tijdens de bouw" width="2470" height="1560"></div>
    <span class="schuif__lab schuif__lab--l">${h.voorna_links}</span><span class="schuif__lab schuif__lab--r">${h.voorna_rechts}</span>
    <div class="schuif__greep" aria-hidden="true"></div>
    <h1 class="hc__h1"><span class="in-op" style="--d:.3s">${h.h1_voorna_links}</span> <span class="in-op" style="--d:.55s">${h.h1_voorna_rechts}</span></h1>
    <input type="range" min="0" max="100" value="50" step="0.1" aria-label="Schuif tussen de foto tijdens de bouw en de foto na de oplevering">
  </div>
  <div class="hc__balk donker"><div class="wrap hc__rij in-op" style="--d:.8s"><p>${h.intro}</p>${heldKnoppen()}</div></div>
</section>`,
};

function home(file, v, canoniek = false) {
  const h = c.home;
  const uitgelicht = ['ansen-om-de-kamp-17', 'hoogeveen-nijstad-16', 'echten-zuidwoldigerweg-nieuwbouw', 'zuidwolde-ekelenberg-villa-nieuwbouw', 'zuidwolde-ommerweg-nieuwbouw', 'beilen-kaardbol-8'].map(proj);
  const lint = plaatsen.map((p) => `<span>${p}</span>`).join('');
  layout({
    file, title: h.title, description: h.description,
    ld: [
      { '@context': 'https://schema.org', '@type': 'GeneralContractor', name: B.naam, url: DOMEIN, telephone: B.telHref, email: B.mail, image: `${DOMEIN}/img/p/zeegse-hoofdweg-66-11-l.webp`, address: { '@type': 'PostalAddress', streetAddress: B.straat, postalCode: B.postcode, addressLocality: B.plaats, addressRegion: 'Drenthe', addressCountry: 'NL' }, areaServed: 'Drenthe', sameAs: [B.facebook] },
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: h.faq.map((f) => ({ '@type': 'Question', name: f.v, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
    body: (r) => `${HEROS[v](r, h)}

<div class="lint" aria-label="${esc(h.lint_label)}: ${esc(plaatsen.join(', '))}">
  <div class="lint__label">${h.lint_label}</div>
  <div class="lint__baan" aria-hidden="true">${lint}${lint}</div>
</div>

<section class="sectie" id="diensten">
  <div class="wrap">
    <div class="sk" data-r><h2>${h.diensten_h2}</h2><p>${h.diensten_intro}</p></div>
    <div class="panelen" data-r>
      ${DIENSTEN.map((d, i) => `<a class="paneel${i === 0 ? ' is-actief' : ''}" href="${d.key}.html">
        ${foto(r, d.paneel, c.diensten[d.key].naam + ' door Benning Bouw', { sizes: '(max-width:960px) 100vw, 55vw' })}
        <span class="paneel__nr">${nn(i + 1)}</span>
        <div class="paneel__in"><h3>${c.diensten[d.key].naam}</h3><div class="paneel__meer"><div><p>${c.diensten[d.key].kort}</p><span>Meer over ${c.diensten[d.key].naam.toLowerCase()} ${pijl}</span></div></div></div>
      </a>`).join('\n      ')}
    </div>
  </div>
</section>
${v === 'c' ? '' : `
<section class="sectie donker">
  <div class="wrap voorna">
    <div data-r><h2>${h.voorna_h2}</h2><p>${h.voorna_tekst}</p><a class="tekstlink" href="projecten/zeegse-hoofdweg-66.html">${h.voorna_cta} ${pijl}</a></div>
    <div data-r style="--i:1">${schuif(r, h)}</div>
  </div>
</section>`}
<section class="sectie${v === 'c' ? ' wit' : ''}" id="projecten">
  <div class="wrap">
    <div class="sk" data-r><h2>${h.projecten_h2}</h2><p>${h.projecten_intro}</p></div>
    <div class="uitgelicht">
      ${uitgelicht.map((p, i) => kaart(r, p, i, i === 0 ? '(max-width:960px) 100vw, 58vw' : '(max-width:620px) 100vw, 40vw')).join('\n      ')}
    </div>
    <div class="onder" data-r><span class="maatlijn" style="flex:1;min-width:200px">${P.length} projecten op deze site</span><a class="knop" href="projecten.html">${c.algemeen.cta_alle_projecten} ${pijl}</a></div>
  </div>
</section>

<section class="sectie${v === 'c' ? '' : ' wit'}" id="werkwijze">
  <div class="wrap">
    <div class="sk sk--een" data-r><h2>${h.werkwijze_h2}</h2></div>
    <ol class="stappen">
      ${h.stappen.map((s, i) => `<li class="stap" data-r style="--i:${i}"><span class="stap__nr">Stap ${nn(i + 1)}</span><h3>${s.titel}</h3><p>${s.tekst}</p></li>`).join('\n      ')}
    </ol>
  </div>
</section>

<section class="sectie donker" id="over">
  <div class="wrap team">
    <div class="team__beeld" data-r>
      ${foto(r, 'team/08', 'Timmerman van Benning Bouw steekt zijn duim op vanuit een dakraam', {})}
      ${foto(r, 'team/12', 'Twee vakmensen van Benning Bouw aan het werk op een dak', { sizes: '(max-width:960px) 50vw, 26vw' })}
    </div>
    <div data-r style="--i:1">
      <h2>${h.team_h2}</h2>
      <p class="lead">${h.team_tekst}</p>
      <div class="getal"><b>${h.team_getal}</b><span>${h.team_getal_tekst}</span></div>
      <ul class="punten">${h.team_punten.map((p) => `<li>${p}</li>`).join('')}</ul>
      <a class="knop knop--geel" href="over-ons.html">${h.team_cta} ${pijl}</a>
    </div>
  </div>
</section>

${keurblok(r, h)}

${band(r)}

<section class="sectie wit">
  <div class="wrap faq">
    <div class="faq__kop" data-r><h2>${h.faq_h2}</h2></div>
    <div data-r style="--i:1">
      ${h.faq.map((f, i) => `<details${i === 0 ? ' open' : ''}><summary>${f.v}</summary><p>${f.a}</p></details>`).join('\n      ')}
    </div>
  </div>
</section>

${contactblok(r)}
<nav class="kiezer" aria-label="Kies een hero-ontwerp"><span>Hero</span>${['a', 'b', 'c'].map((x) => `<a href="hero-${x}.html"${x === v ? ' aria-current="true"' : ''}>${x.toUpperCase()}</a>`).join('')}</nav>`,
  });
}
home('hero-a.html', 'a'); home('hero-b.html', 'b'); home('hero-c.html', 'c');
home('index.html', 'b'); // voorlopige keuze, zie de kiezer linksonder

// ---------- dienstpagina's ----------
for (const d of DIENSTEN) {
  const t = c.diensten[d.key];
  const rel = d.rel.map(proj);
  layout({
    file: `${d.key}.html`, title: t.title, description: t.description, actief: `${d.key}.html`,
    ld: [{ '@context': 'https://schema.org', '@type': 'Service', name: t.naam, description: t.description, areaServed: 'Drenthe', provider: { '@type': 'GeneralContractor', name: B.naam, url: DOMEIN } }],
    body: (r) => `<section class="blad">
  <div class="raster" aria-hidden="true"></div>
  <div class="wrap blad__in">
    <div>
      <nav class="kruimel in-op" style="--d:.05s" aria-label="Kruimelpad"><a href="index.html">Home</a><span>/</span><span>${t.naam}</span></nav>
      <h1 class="in-op" style="--d:.15s">${t.h1}</h1>
      <p class="lead in-op" style="--d:.3s">${t.lead}</p>
      <div class="knoppen in-op" style="--d:.42s"><a class="knop knop--geel" href="contact.html">${c.algemeen.cta_kennismaking} ${pijl}</a><a class="tekstlink" href="tel:${B.telHref}">${c.algemeen.cta_bel} ${pijl}</a></div>
    </div>
    <div class="held__beeld"><div class="gevelblok"><div class="gevel">${foto(r, d.held, t.naam + ' door Benning Bouw', { lui: false, attr: 'class="is-actief"', sizes: '(max-width:960px) 92vw, 42vw' })}</div></div></div>
  </div>
</section>

<section class="sectie wit" style="padding-top:clamp(48px,6vw,90px)">
  <div class="wrap">
    <div class="blokken">
      ${t.blokken.map((b, i) => `<div class="blok" data-r><div><span class="blok__nr">${nn(i + 1)}</span><h2>${b.kop}</h2></div><p>${b.tekst}</p></div>`).join('\n      ')}
      <div class="blok" data-r><div><span class="blok__nr">${nn(t.blokken.length + 1)}</span><h2>${t.lijst_kop}</h2></div><ul class="chips">${t.lijst.map((l) => `<li>${l}</li>`).join('')}</ul></div>
    </div>
  </div>
</section>
${d.key === 'verbouw' ? `
<section class="sectie donker">
  <div class="wrap">
    <div class="sk" data-r><h2>${t.voorbeeld_kop}</h2><p>${t.voorbeeld_tekst}</p></div>
    <div class="duo" data-r>
      <figure>${foto(r, 'team/05', 'Houten geraamte van de aanbouw aan de Oshaarseweg in Echten')}<figcaption>${t.voorbeeld_links}</figcaption></figure>
      <figure>${foto(r, 'p/echten-oshaarseweg-verbouwing-03', 'De aanbouw aan de Oshaarseweg in Echten na de oplevering')}<figcaption>${t.voorbeeld_rechts}</figcaption></figure>
    </div>
  </div>
</section>` : ''}${d.key === 'onderhoud' ? `
<section class="sectie donker">
  <div class="wrap">
    <div class="sk sk--een" data-r><h2>${t.beeld_kop}</h2></div>
    <div class="strook" data-r>${['07', '09', '11'].map((n) => foto(r, `team/${n}`, 'Vakmensen van Benning Bouw aan het werk op een dak', { sizes: '(max-width:620px) 100vw, 33vw' })).join('')}</div>
  </div>
</section>` : ''}
<section class="sectie">
  <div class="wrap">
    <div class="sk sk--een" data-r><h2>${t.projecten_kop}</h2></div>
    <div class="rooster">${rel.map((p, i) => kaart(r, p, i)).join('\n')}</div>
    <div class="onder" data-r><span class="maatlijn" style="flex:1;min-width:200px">${P.length} projecten op deze site</span><a class="knop" href="projecten.html">${c.algemeen.cta_alle_projecten} ${pijl}</a></div>
  </div>
</section>

${band(r)}`,
  });
}

// ---------- projecten-overzicht ----------
{
  const t = c.projecten;
  const tel = (cat) => (cat === 'alle' ? P.length : P.filter((p) => p.cat === cat).length);
  layout({
    file: 'projecten.html', title: t.title, description: t.description, actief: 'projecten.html',
    body: (r) => `<section class="blad blad--smal">
  <div class="raster" aria-hidden="true"></div>
  <div class="wrap blad__in"><div>
    <nav class="kruimel in-op" style="--d:.05s" aria-label="Kruimelpad"><a href="index.html">Home</a><span>/</span><span>${t.label}</span></nav>
    <h1 class="in-op" style="--d:.15s">${t.h1}</h1>
    <p class="lead in-op" style="--d:.3s">${t.lead}</p>
  </div></div>
</section>
<section class="sectie" style="padding-top:0">
  <div class="wrap">
    <div class="filters" role="group" aria-label="Filter projecten">${Object.entries(t.filters).map(([k, v]) => `<button type="button" data-cat="${k}" aria-pressed="${k === 'alle'}">${v}<small>${tel(k)}</small></button>`).join('')}</div>
    <div class="rooster">${P.map((p, i) => kaart(r, p, i)).join('\n')}</div>
  </div>
</section>

${band(r)}`,
  });
}

// ---------- projectpagina's ----------
P.forEach((p, idx) => {
  const t = c.projecten;
  const vorige = P[(idx - 1 + P.length) % P.length], volgende = P[(idx + 1) % P.length];
  const fotos = [...Array(p.n).keys()].filter((i) => i !== p.cover);
  const bouw = BOUWFOTOS[p.slug];
  const knopFoto = (pad, alt) => `<button type="button" data-foto="../img/${pad}-l.webp" data-r>${foto('../', pad, alt, { sizes: '(max-width:960px) 50vw, 33vw' })}</button>`;
  const titel = `${p.plaats}, ${p.straat}`;
  layout({
    file: `projecten/${p.slug}.html`, title: `${titel} | ${p.type} | Benning Bouw`, actief: 'projecten.html',
    description: `${p.type} aan de ${p.straat} in ${p.plaats}, gebouwd door Benning Bouw uit Echten. Bekijk de fotoreeks van dit project.`,
    body: (r) => `<section class="blad blad--smal" style="padding-bottom:clamp(30px,4vw,56px)">
  <div class="raster" aria-hidden="true"></div>
  <div class="wrap blad__in"><div>
    <nav class="kruimel in-op" style="--d:.05s" aria-label="Kruimelpad"><a href="../index.html">Home</a><span>/</span><a href="../projecten.html">${t.label}</a><span>/</span><span>${p.plaats}</span></nav>
    <h1 class="in-op" style="--d:.15s">${titel}</h1>
    <dl class="feiten in-op" style="--d:.3s"><div><dt>${t.detail_plaats}</dt><dd>${p.plaats}</dd></div><div><dt>${t.detail_type}</dt><dd>${p.type}</dd></div><div><dt>${t.detail_door}</dt><dd>Benning Bouw</dd></div><div><dt>${t.detail_fotos}</dt><dd>${p.n + (bouw ? bouw.n : 0)}</dd></div></dl>
  </div></div>
</section>
<section class="wrap groot-beeld in-op" style="--d:.4s"><button type="button" data-foto="../img/${pfoto(p, p.cover)}-l.webp" style="display:block;width:100%;padding:0;border:0;background:none;cursor:zoom-in">${foto(r, pfoto(p, p.cover), palt(p), { lui: false, sizes: '100vw' })}</button></section>
<section class="sectie" style="padding-top:clamp(10px,1.2vw,18px)">
  <div class="wrap">
    <div class="galerij">${fotos.map((i) => knopFoto(pfoto(p, i), palt(p))).join('\n')}</div>
  </div>
</section>
${bouw ? `<section class="sectie donker">
  <div class="wrap voorna">
    <div data-r><h2>${c.home.voorna_h2}</h2><p>${c.home.voorna_tekst}</p></div>
    <div data-r style="--i:1">${schuif(r, c.home)}</div>
  </div>
  <div class="wrap" style="margin-top:clamp(48px,6vw,90px)">
    <div class="sk sk--een" data-r><h2 style="font-size:clamp(1.5rem,2.3vw,2.3rem)">${t.detail_bouw_kop}</h2></div>
    <div class="galerij" style="columns:4">${[...Array(bouw.n).keys()].map((i) => knopFoto(`p/${bouw.slug}-${nn(i)}`, `De woning in ${p.plaats} tijdens de bouw`)).join('\n')}</div>
  </div>
</section>` : ''}
<section class="wrap" style="padding-bottom:clamp(72px,10vw,150px)${bouw ? ';padding-top:clamp(72px,10vw,150px)' : ''}">
  <nav class="buren" aria-label="Andere projecten">
    <a href="${vorige.slug}.html">${foto(r, pfoto(vorige, vorige.cover), '', {})}<span>← ${t.detail_vorige}</span><strong>${vorige.plaats}, ${vorige.straat}</strong></a>
    <a href="${volgende.slug}.html">${foto(r, pfoto(volgende, volgende.cover), '', {})}<span>${t.detail_volgende} →</span><strong>${volgende.plaats}, ${volgende.straat}</strong></a>
  </nav>
</section>
<dialog class="licht" aria-label="Foto vergroot">
  <div class="licht__top"><span data-tel></span><button type="button" data-sluit>Sluiten</button></div>
  <figure><img src="" alt=""></figure>
  <div class="licht__bodem"><button type="button" data-vorige aria-label="Vorige foto">←</button><button type="button" data-volgende aria-label="Volgende foto">→</button></div>
</dialog>

${band(r)}`,
  });
});

// ---------- over ons ----------
{
  const t = c.over;
  layout({
    file: 'over-ons.html', title: t.title, description: t.description, actief: 'over-ons.html',
    body: (r) => `<section class="blad">
  <div class="raster" aria-hidden="true"></div>
  <div class="wrap blad__in">
    <div>
      <nav class="kruimel in-op" style="--d:.05s" aria-label="Kruimelpad"><a href="index.html">Home</a><span>/</span><span>${t.label}</span></nav>
      <h1 class="in-op" style="--d:.15s">${t.h1}</h1>
      <p class="lead in-op" style="--d:.3s">${t.lead}</p>
      <div class="knoppen in-op" style="--d:.42s"><a class="knop knop--geel" href="contact.html">${c.algemeen.cta_kennismaking} ${pijl}</a><a class="tekstlink" href="projecten.html">${c.algemeen.cta_projecten} ${pijl}</a></div>
    </div>
    <div class="held__beeld"><div class="gevelblok"><div class="gevel">${foto(r, 'team/15', 'Echten in Drenthe, gezien vanaf het kanaal', { lui: false, attr: 'class="is-actief"', sizes: '(max-width:960px) 92vw, 42vw' })}</div></div></div>
  </div>
</section>
<section class="sectie wit" style="padding-top:clamp(48px,6vw,90px)">
  <div class="wrap"><div class="blokken">
    ${t.blokken.map((b, i) => `<div class="blok" data-r><div><span class="blok__nr">${nn(i + 1)}</span><h2>${b.kop}</h2></div><p>${b.tekst}</p></div>`).join('\n    ')}
  </div></div>
</section>
<section class="sectie">
  <div class="wrap henry">
    <div class="gevelblok" data-r><div class="gevel gevel--leeg"><span>Foto van Henry Benning</span></div></div>
    <div data-r style="--i:1"><h2>Henry Benning</h2><p class="lead">[Functie van Henry en twee of drie zinnen in zijn eigen woorden]</p></div>
  </div>
</section>
<section class="sectie donker">
  <div class="wrap">
    <div class="sk" data-r><h2>${t.team_kop}</h2><ul class="punten" style="margin:0">${c.home.team_punten.map((p) => `<li>${p}</li>`).join('')}</ul></div>
    <div class="strook strook--4" data-r>${['08', '02', '12', '09'].map((n) => foto(r, `team/${n}`, 'Vakmensen van Benning Bouw aan het werk', { sizes: '(max-width:960px) 50vw, 25vw' })).join('')}</div>
  </div>
</section>
${keurblok(r, c.home)}
${band(r)}`,
  });
}

// ---------- contact ----------
layout({
  file: 'contact.html', title: c.contact.title, description: c.contact.description,
  body: (r) => `<section class="blad blad--smal">
  <div class="raster" aria-hidden="true"></div>
  <div class="wrap blad__in"><div>
    <nav class="kruimel in-op" style="--d:.05s" aria-label="Kruimelpad"><a href="index.html">Home</a><span>/</span><span>${c.contact.label}</span></nav>
    <h1 class="in-op" style="--d:.15s">${c.contact.h1}</h1>
    <p class="lead in-op" style="--d:.3s">${c.contact.tekst}</p>
  </div></div>
</section>
${contactblok(r, false)}`,
});

// ---------- sitemap en robots ----------
const paginas = ['', ...DIENSTEN.map((d) => `${d.key}.html`), 'projecten.html', ...P.map((p) => `projecten/${p.slug}.html`), 'over-ons.html', 'contact.html'];
fs.writeFileSync(path.join(uit, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paginas.map((p) => `  <url><loc>${DOMEIN}/${p}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(uit, 'robots.txt'), PROEF ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nSitemap: ${DOMEIN}/sitemap.xml\n`);
console.log(`Gebouwd: ${paginas.length} pagina's, ${P.length} projecten, ${plaatsen.length} plaatsen`);
