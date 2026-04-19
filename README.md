# Hamburger Hundeauslaufzonen

Interaktive Karte aller 131 offiziellen Hundeauslaufzonen (nach §9) in Hamburg.

## Features

- Leaflet-Karte mit allen Zonen als Polygone
- Klick auf Zone zeigt Name, Stadtteil, Belegenheit und Fläche
- "Mein Standort" per Browser-Geolocation
- Live-GPS-Tracking (ein-/ausschaltbar)
- "Alle Zonen" — auf Gesamtgebiet zoomen
- Textsuche nach Stadtteil oder Anlagenname
- Offline-fähig (PWA mit gecachten Daten)
- Installierbar als App auf dem Smartphone

## Tech Stack

- React 19 + TypeScript
- Vite 7
- Leaflet / react-leaflet 5
- vite-plugin-pwa (Workbox generateSW)
- Vercel Deployment

## Datenquelle

Hamburg Open Data — OGC API Features
https://api.hamburg.de/datasets/v1/hundeauslaufzonen_paragraf_9

## Entwicklung

```bash
npm install
npm run dev
```

Öffnet auf http://localhost:5173

## Build & Preview

```bash
npm run build
npm run preview
```

## Deployment (Vercel)

1. Repository auf GitHub pushen
2. In Vercel importieren
3. Vercel erkennt Vite automatisch — keine Konfiguration nötig
4. Fertig: App ist per HTTPS-Link teilbar und als PWA installierbar

## Lizenz

MIT
