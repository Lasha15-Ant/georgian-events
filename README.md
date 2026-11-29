# georgian-events

Interactieve kaart met Georgische sport- en cultuurevenementen in Europa.

## Lokaal starten

```bash
npm install
npm run dev
```

## Evenementen toevoegen

De evenementen staan in Supabase, in de tabel `events` (schema: `supabase/schema.sql`).
Toevoegen: Supabase-dashboard → **Table Editor** → `events` → **Insert row**.

- `category`: `sport` of `culture`
- `subcategory`: bv. `football`, `rugby`, `basketball`, `wrestling`, `judo`, `concert`, `dance`, `theatre`, `exhibition`, `festival` (zie `src/i18n.ts`)
- `title_en` / `title_ka` en `description_en` / `description_ka`: tekst in het Engels en Georgisch
- `start`: datum en tijd, bv. `2027-03-26 20:45+01`
- `country`: landcode, bv. `BE`, `FR`, `DE`, `NL`
- `lat` / `lng`: coördinaten (rechtsklik op een plek in Google Maps om ze te kopiëren)

Meerdere tegelijk: vul `supabase/events-template.csv` aan (bv. in Google Sheets) en importeer via **Insert → Import data from CSV**.

Alleen evenementen in de toekomst worden getoond.

## Stack

React + TypeScript + Vite, kaart met Leaflet en OpenStreetMap, data uit Supabase.
