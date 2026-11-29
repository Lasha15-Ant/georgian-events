import { useMemo, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import rawEvents from './data/events.json';
import type { EventCategory, GeorgianEvent } from './types';

const events = rawEvents as GeorgianEvent[];

const COLORS: Record<EventCategory, string> = {
  sport: '#c8102e', // Georgisch rood
  cultuur: '#1f6feb',
};

function markerIcon(category: EventCategory, active: boolean) {
  const size = active ? 26 : 18;
  return L.divIcon({
    className: '',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    html: `<div class="pin" style="width:${size}px;height:${size}px;background:${COLORS[category]}"></div>`,
  });
}

const dateFmt = new Intl.DateTimeFormat('nl-BE', {
  weekday: 'short',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});

type Filter = 'alle' | EventCategory;

export default function App() {
  const [filter, setFilter] = useState<Filter>('alle');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const upcoming = useMemo(() => {
    const now = Date.now();
    return events
      .filter((e) => new Date(e.start).getTime() >= now)
      .filter((e) => filter === 'alle' || e.category === filter)
      .sort((a, b) => a.start.localeCompare(b.start));
  }, [filter]);

  const selected = upcoming.find((e) => e.id === selectedId) ?? null;

  return (
    <div className="layout">
      <aside className="sidebar">
        <header>
          <h1>Georgische evenementen in Europa</h1>
          <p className="sub">Sport en cultuur bij jou in de buurt</p>
        </header>

        <div className="filters" role="group" aria-label="Filter op categorie">
          {(['alle', 'sport', 'cultuur'] as Filter[]).map((f) => (
            <button
              key={f}
              className={filter === f ? 'active' : ''}
              onClick={() => setFilter(f)}
            >
              {f[0].toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {selected ? (
          <article className="detail">
            <button className="back" onClick={() => setSelectedId(null)}>
              ← Terug naar lijst
            </button>
            <span className="tag" style={{ background: COLORS[selected.category] }}>
              {selected.subcategory}
            </span>
            <h2>{selected.title}</h2>
            <p className="when">{dateFmt.format(new Date(selected.start))}</p>
            <p className="where">
              {selected.venue}, {selected.city} ({selected.country})
            </p>
            <p>{selected.description}</p>
            <a
              href={`https://www.openstreetmap.org/?mlat=${selected.lat}&mlon=${selected.lng}#map=16/${selected.lat}/${selected.lng}`}
              target="_blank"
              rel="noreferrer"
            >
              Route / locatie bekijken
            </a>
            {selected.url && (
              <a href={selected.url} target="_blank" rel="noreferrer">
                Meer info / tickets
              </a>
            )}
          </article>
        ) : (
          <ul className="list">
            {upcoming.length === 0 && <li className="empty">Geen opkomende evenementen.</li>}
            {upcoming.map((e) => (
              <li key={e.id}>
                <button onClick={() => setSelectedId(e.id)}>
                  <span className="dot" style={{ background: COLORS[e.category] }} />
                  <span>
                    <strong>{e.title}</strong>
                    <small>
                      {dateFmt.format(new Date(e.start))} · {e.city}
                    </small>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </aside>

      <main className="map">
        <MapContainer center={[50.5, 10]} zoom={4} scrollWheelZoom style={{ height: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {upcoming.map((e) => (
            <Marker
              key={e.id}
              position={[e.lat, e.lng]}
              icon={markerIcon(e.category, e.id === selectedId)}
              eventHandlers={{ click: () => setSelectedId(e.id) }}
            >
              <Popup>
                <strong>{e.title}</strong>
                <br />
                {dateFmt.format(new Date(e.start))}
                <br />
                {e.venue}, {e.city}
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </main>
    </div>
  );
}
