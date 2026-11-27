# Analyse-Report: Black Tomato Feelings Engine (blacktomato.com/us/feelings-engine/)

Analysegrundlage: Live-Seite (Cloudflare-Bot-Wall blockiert automatisierte Zugriffe) und
Wayback-Machine-Snapshot vom 11.05.2026 (13 Captures, Zeitraum 14.02.2025 bis 11.05.2026),
im echten Browser geladen und interaktiv durchgetestet. Alle Aussagen unten beziehen sich
auf den Stand vom 11.05.2026.

## 1. Die Seite im Überblick

Die Feelings Engine ist ein Werkzeug zur inspirationsbasierten Reiseplanung. Kernidee:
Statt "Wohin willst du?" wird gefragt "Wie willst du dich fühlen?". Das Original ist
eine WordPress-Seite mit PHP-Template, Bootstrap-artigem Theme und mehreren JS-Bibliotheken.

Gefunden im Seitenkopf der Analyse:
- WordPress, Theme `blacktomato`, Template `template-feelings-engine` (page-id 295941)
- Body-Klassen: `wp-singular page-template page-feelings-engine new_2023 legacy-styles transparent-header has_last_posts has_contact_section`
- Datenspuren: `dataLayer.push({'event': 'microsite', 'microsite': 'Pursuit of Feeling'})`,
  die Engine gehört also zur Kampagne "Pursuit of Feeling" (dort auch Podcast, ID in der
  Navigation unter Signature Experiences)

## 2. Frontend-Stack (Alle geladenen Skripte)

| Skript | Zweck |
|---|---|
| `jquery.min.js` 3.3.1 | Basis-Interaktion |
| `vendor.min.js` / `script.min.js` | Theme-Bundle |
| `feelings.min.js` | Logik der Feelings Engine |
| `vue-app.min.js` | Vue-App für die Ergebnis-Filterung (Trip Finder) |
| `select2` | die beiden Dropdowns (Gefühl, Monat) sind select2-Widgets |
| `recaptcha/api.js` (Site-Key 6LfQDq0U...) | Formularschutz |
| Google Tag Manager (GTM-5H7CJG), Pingdom RUM, VWO (A/B-Tests, visualwebsiteoptimizer 819550), Trustpilot-Widget, Vimeo-Player-API, Trackedlink/_dmpt.js (E-Mail-Marketing), l2.io/ip.js (Geolokation) | Tracking/Marketing |
| Google Fonts: Cabin, Josefin Sans, League Gothic (dieselben drei Familien nutzt übrigens auch der Nachbau, soweit identisch gewählt, damit das Schriftbild vergleichbar bleibt) | Typografie |

Media-Bilder laufen über einen eigenen Host `media.blacktomato.com` hinter Cloudflare
Image Resizing: URL-Schema `cdn-cgi/image/width=...,height=...,fit=cover,quality=82,format=auto`
(automatische WebP/AVIF-Konvertierung).

## 3. Aufbau der Seite (sichtbare Blöcke)

1. Region-Banner (UK/US/Rest-of-World-Umschaltung,Geo-IP-basiert via l2.io)
2. Header mit Logo, Mega-Menü, Telefonnummer mit Öffnungszeiten-Anzeige ("We are open today until 5.30pm"),
   My-BT-Login (my.blacktomato.com) und "Inquire Now"-Button -> /us/make-an-enquiry/
3. Hero mit Vollbild-Stimmungsfoto
4. **Das Kernformular** "Or filter further":
   - Text: "Explore our inspiring experiences based on when you want to travel and how you want to feel."
   - select2-Dropdown `name=feeling`: "Unsure, show all" + die fünf Gefühle
     **Challenged, Contentment, Distraction, Freedom, Revitalized**
   - select2-Dropdown `name=when`: "Unsure, show all" + Januar bis Dezember
     (im Snapshot sichtbar Januar-November, Dezember existiert als Slug im System)
   - Button "Take me there"
   - Dasselbe Formular sitzt zusätzlich als Trip-Finder-Klon im Mega-Menü (Nav-Panel),
     ebenfalls mit den fünf Gefühlen als Schnellfilter-Chips
5. Ergebnis-/Inspirationsteil ("Most Popular"-Kacheln mit Ländern wie Iceland, Italy, Japan, Morocco, Australia, Chile, Portugal, Argentina)
6. Kontakt-/Newsletter-Bereiche, großer Footer mit Sitz (16 Madison Square West, 12th Fl, New York, NY 10010,
   Tel. +1 646 558 3644), UK-Nummer +44 207 426 9888, ATOL-Hinweis (Hays Tour Operating Ltd, ATOL 10531), rechtliche Links

## 4. Funktionsmechanik (der eigentliche "Chat")

1. Der Nutzer wählt Gefühl und/oder Monat in den beiden select2-Dropdowns.
2. Klick auf "Take me there" leitet als GET-Formular weiter auf:
   **`/us/the-trip-finder/results/?feeling=<slug>&when=<slug>`**
   (leer bleibt der Parameter bei "Unsure, show all").
3. Die Ergebnisseite lädt eine Vue-App, die die Treffer per **WPGraphQL** holt.
   Die komplette Query wurde aus dem Netzwerk-Traffic rekonstruiert:

```
query TripsQuery($types, $feelings, $what, $when, $who, $destination,
                 $orderByMetaKey, $orderByQuery, $budgetMin, $budgetMax,
                 $durationMin, $durationMax, $language) {
  posts(where: {
    language: $language,
    taxQuery: { taxArray: [
      { taxonomy: TYPE,  field: SLUG, terms: $types },        # experience
      { taxonomy: FEELING, field: SLUG, terms: $feelings },   # gewähltes Gefühl
      { taxonomy: WHAT,   field: SLUG, terms: $what },
      { taxonomy: MONTH,  field: SLUG, terms: $when },        # gewählter Monat
      { taxonomy: WHO,    field: SLUG, terms: $who },
      { taxonomy: COUNTRY, field: SLUG, terms: $destination }
    ]},
    metaQuery: { metaArray: [
      { type: NUMERIC, key: "budget",  ... },
      { type: NUMERIC, key: "experience_ideallength", ... },
      { key: "hide_from_countrydestination_page", value: "0", compare: EQUAL_TO }
    ]},
    offsetPagination: { size: 19, offset: 0 },
    orderby: $orderByQuery   # MENU_ORDER ASC, dann DATE DESC
  }) {
    nodes {
      id, title, date, excerpt, uri
      featuredImage { node { sourceUrl(size: HOLIDAY_FINDER_DESKTOP) } }
      facts { experienceIdeallength, budget }        # ACF-Felder
      countries { nodes { name } }
    }
    pageInfo { hasNextPage, offsetPagination { hasMore, total } }
  }
}
```

   Standard-Variablen im beobachteten Request: `types=experience`,
   `budgetMin=0`, `budgetMax=999999`, `durationMin=0`, `durationMax=1000`, `language=us`.
   Ergebnisse pro Seite: 19, danach Offset-Pagination.

4. Jede Ergebnis-Karte zeigt: Titel (Länder-Erlebnis), Excerpt, Bild, Länder, Budget und
   ideale Reisedauer (ACF-Facts), verlinkt auf die Detailseite.
5. Das Gefühl ist also eine **WordPress-Taxonomie** (`FEELING`), jedes Reise-Erlebnis ein
   Post vom Typ `experience`, der beliebig vielen Gefühlen und Monaten zugeordnet ist.
   "Unsure" = Filter weglassen = alle Treffer.

## 5. Was der Original-Flow unserem Nachbau entspricht

| Original | reisebuero (dieses Repo) |
|---|---|
| select2-Dropdown Gefühl + Monat + "Take me there" | Fragebogen-Strecke: Schritt 1 Gefühl, Schritt 2 Monat, Schritt 3 Zusammenfassung mit "Passende Reisen zeigen" (Chips statt Dropdowns, Auto-Weiter) |
| GET-Weiterleitung auf /results?feeling=&when= | GET-Link auf /results?feeling=&month= |
| WPGraphQL-Filterung serverseitig | Filterung clientseitig aus `src/data/trips.js` (statischer Build, keine Server-Abhängigkeit) |
| Ergebnis-Karten mit Budget, Dauer, Ländern, Excerpt, Bild | identische Kartenstruktur; Bild als Farbverlaufs-Platzhalter (keine Fremd-Bilder im Repo) |
| "Inquire Now" / make-an-enquiry | `/anfrage` mit vorbefüllter Reise und mailto-Versand |
| Reisen pro Seite 19, Pagination | 12 Beispielreisen, alle auf einer Seite (Pagination wäre ein Anbau-Punkt) |

Nicht übernommen (bewusst): fremde Texte, Fotos, Logo, Tracking-Stapel, Trustpilot,
Region-Banner, Mega-Menü mit rund 80 Zielländern. Das wäre Urheberrecht bzw. Ballast.

## 6. Offene Punkte / Grenzen der Analyse

- Die Live-Seite war wegen der Cloudflare-Bot-Wall nicht automatisiert erreichbar; alle
  Beobachtungen stammen aus dem Snapshot vom 11.05.2026. Aktuelle Änderungen seit Mai 2026
  sind nicht erfasst.
- Im Snapshot trat der Monats-December-Slug nicht auf; im System existiert er (Nav-Menü
  führt eine Dezember-Seite unter /us/where-travel-now/, dort ohne eigene Monatsseite im
  Mega-Menü). Im Nachbau ist Dezember regulär enthalten.
- Das tatsächliche Look-and-Feel (exakte Farben, Video-Hero, Animationen) wurde am
  Screenshot orientiert, aber nicht pixelweise kopiert.
- Pro Person bewertete Detailattribute wie "budget" sind im Original USD, im Nachbau EUR.
