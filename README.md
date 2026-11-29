# georgian-events

Interactieve kaart met Georgische sport- en cultuurevenementen in Europa.

## Lokaal starten

```bash
npm install
npm run dev
```

## Evenementen toevoegen

Voorlopig staan de evenementen in `src/data/events.json` (velden: zie `src/types.ts`), met titel en beschrijving in het Engels (`_en`) en Georgisch (`_ka`).
Later komen ze uit een Supabase-database (schema: `supabase/schema.sql`).

## Stack

React + TypeScript + Vite, kaart met Leaflet en OpenStreetMap.
