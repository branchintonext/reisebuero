# reisebuero

Nachbau der Funktionalität der Black Tomato "Feelings Engine" als eigenständige Astro-Site mit eigenem Design und eigenen Inhalten (Marke: Reisebüro).

## Funktionsumfang (1:1 zum Original-Mechanismus)

- **Feelings-Engine-Startseite** (`/`): Fragebogen-Strecke in drei Schritten
  1. Gefühl auswählen (Gefordert, Gelassenheit, Ablenkung, Freiheit, Neu belebt) oder "Egal"
  2. Reisemonat auswählen oder "Egal"
  3. Zusammenfassung mit Zurück-Schritt und Ergebnis-Link
- **Ergebnisseite** (`/results?feeling=<slug>&month=<slug>`): filtert die Reise-Erlebnisse
  clientseitig nach Gefühl und Monat, zeigt Anzahl, dynamische Überschrift und Empty-State.
- **Anfrageseite** (`/anfrage` bzw. `/anfrage?trip=<slug>`): übernimmt die gewählte Reise,
  füllt Betreff/Nachricht vor, Versand über mailto (kein Server nötig).
- Redirects wie im Original-Pfad: `/feelings-engine` -> `/`, `/the-trip-finder/results` -> `/results`.

## Daten

Alle Inhalte in `src/data/trips.js` (Gefühle, Monate, 12 Beispielreisen mit Budget und Dauer).
Filterlogik: leerer Filter = zeige alles, exakt wie die Taxonomie-Filterung im Original.

## Entwicklung

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # statischer Build nach dist/
```

## Hinweis zum Original

Struktur und Mechanik sind der Feelings Engine von blacktomato.com nachgebaut
(nachvollzogen aus dem Wayback-Snapshot vom 11.05.2026, siehe REPORT.md).
Texte, Design und Daten sind eigene Inhalte, keine Kopie.
