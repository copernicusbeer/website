# copernicusbeer.xyz

De statische website van Copernicus Beer: plain HTML, één stylesheet en een klein vanilla-JS-bestand. Geen framework, geen buildstap, geen dependencies.

## Structuur

```text
/
├── index.html                 homepage
├── <pagina>/index.html        één map per pagina, zodat de bestaande URL's (/manifest/, /qr07/, …) gelijk blijven
├── qr01/ … qr24/              landingspagina's achter de QR-codes op het etiket
├── 404.html
├── style.css                  alle styling (kleuren en fonts staan als variabelen bovenin)
├── script.js                  menu, popup, fotolightbox, formulieren, bewegend etiket op QR-pagina's
├── assets/
│   ├── images/                geoptimaliseerde WebP-afbeeldingen (+ één MP4 op /holders/)
│   ├── icons/                 app-iconen
│   └── fonts/                 Roboto Mono en Roboto (variabele woff2, self-hosted)
├── favicon.ico
├── robots.txt
├── sitemap.xml
└── vercel.json                clean URL's, redirects van oude WordPress-URL's, cache- en security-headers
```

## Lokaal bekijken

Elke statische webserver werkt, bijvoorbeeld:

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

De redirects en headers uit `vercel.json` werken alleen op Vercel. Wil je die lokaal testen, gebruik dan `vercel dev`.

## Deployen op Vercel

1. Importeer de GitHub-repository in Vercel (**Add New → Project**).
2. Framework preset: **Other**. Laat build command, install command en output directory leeg. Vercel serveert de root van de repository.
3. Elke push naar de production branch (`main`) gaat automatisch live. Andere branches en pull requests krijgen een preview-URL.

### Domein

De oude site gebruikt `https://www.copernicusbeer.xyz` als hoofdadres, en `copernicusbeer.xyz` stuurt door naar www. Om dat zo te houden:

1. Voeg in Vercel onder **Settings → Domains** `www.copernicusbeer.xyz` toe als primair domein.
2. Voeg `copernicusbeer.xyz` toe met **Redirect to www.copernicusbeer.xyz** (308).
3. Pas de DNS pas aan als de Vercel-deployment gecontroleerd is. Vercel toont welke records nodig zijn: meestal een `A`-record voor het apex-domein en een `CNAME` voor `www`.

## Inhoud aanpassen

- **Tekst**: bewerk het `index.html`-bestand van de pagina. Inhoud staat in `<main>`.
- **Menu of footer**: die staan in elk HTML-bestand (er is geen buildstap die ze samenvoegt). Pas ze aan met zoeken en vervangen over alle `*.html`-bestanden.
- **Nieuwe pagina**: kopieer een bestaande map (bijvoorbeeld `manifest/`), pas `<title>`, `description`, canonical/`og:url` en `<main>` aan, en voeg de URL toe aan `sitemap.xml`.
- **Afbeeldingen**: lever ze aan als WebP, maximaal 1600 px breed, en zet `width`, `height` en `loading="lazy"` op de `<img>`. Bijvoorbeeld:
  `magick foto.jpg -resize '1600x1600>' -quality 80 assets/images/foto.webp`

## Formulieren

De WordPress-formulieren (bestellen, CBBP-aanvraag, verzendgegevens, "keep me posted") hebben geen server meer. `script.js` controleert de verplichte velden en opent daarna het mailprogramma van de bezoeker met een ingevuld bericht aan `info@copernicusbeer.xyz`. Het ontvangstadres staat bovenin `script.js` (`FORM_TO`).

Moeten formulieren direct verstuurd worden zonder mailprogramma, dan kan dat met een formulierdienst of een kleine Vercel Function met een e-mailprovider. Daarvoor is alleen een aanpassing in de submit-handler van `script.js` nodig.

## Wat anders werkt dan op de WordPress-site

- **Formulieren** gaan via de mailclient van de bezoeker (zie hierboven). Inzendingen worden nergens centraal opgeslagen en er is geen automatische mailinglijst.
- **WP Statistics** (bezoekersstatistieken) is verwijderd. Vercel Web Analytics is een cookieloze vervanger die je in het dashboard aanzet.
- **Tag- en categoriepagina's** (`/tag/…`, `/category/…`) bestaan niet meer en sturen door naar `/holders/` en `/qr-paginas/`. Op QR-pagina's is de NFT-eigenaar nu gewone tekst in plaats van een link.
- **Countdowns** op de evenementpagina's waren al verlopen. Ze tonen nu de datum en tijd van het evenement.
- **Geanimeerde kop** (cirkel om "Octoberfest"/"Novemberfest") en het **bewegende etiket** op QR-pagina's zijn nagebouwd met CSS en een paar regels JS.
- **Video's** (Vimeo op /nfc24/ en /nfc25/, YouTube op /qr24/) laden lazy. YouTube gebruikt het privacyvriendelijke `youtube-nocookie.com`.
- De afbeelding `viltje@2x-100.jpg` op `/voorbeeld-pagina/` gaf op de oude site al een 404 en is weggelaten.
- De contactpagina bevatte nog WordPress-voorbeeldtekst. Die is vervangen door e-mail, Telegram en Twitter.
