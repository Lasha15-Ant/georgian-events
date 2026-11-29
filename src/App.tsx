import { useEffect, useMemo, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { fetchUpcomingEvents } from './supabase';
import type { EventCategory, GeorgianEvent, Lang } from './types';
import {
  UI,
  LOCALES,
  eventDescription,
  eventTitle,
  initialLang,
  saveLang,
  subcategoryLabel,
} from './i18n';

const COLORS: Record<EventCategory, string> = {
  sport: '#c8102e', // Georgian red
  culture: '#1f6feb',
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

type Filter = 'all' | EventCategory;

export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang);
  const [filter, setFilter] = useState<Filter>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [events, setEvents] = useState<GeorgianEvent[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const t = UI[lang];

  useEffect(() => {
    fetchUpcomingEvents()
      .then((data) => {
        setEvents(data);
        setStatus('ready');
      })
      .catch((err) => {
        console.error(err);
        setStatus('error');
      });
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.title;
    saveLang(lang);
  }, [lang, t.title]);

  const { dateFmt, countryName } = useMemo(() => {
    const locale = LOCALES[lang];
    const df = new Intl.DateTimeFormat(locale, {
      weekday: 'short',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
    const dn = new Intl.DisplayNames([locale], { type: 'region' });
    return {
      // Events whose time is not known yet are stored at 12:00 UTC on their date and shown as date only.
      dateFmt: (e: GeorgianEvent) =>
        e.time_tbc
          ? new Intl.DateTimeFormat(locale, {
              weekday: 'short',
              day: 'numeric',
              month: 'long',
              year: 'numeric',
              timeZone: 'UTC',
            }).format(new Date(e.start))
          : df.format(new Date(e.start)),
      countryName: (code: string) => dn.of(code) ?? code,
    };
  }, [lang]);

  const upcoming = useMemo(
    () => events.filter((e) => filter === 'all' || e.category === filter),
    [events, filter],
  );

  const selected = upcoming.find((e) => e.id === selectedId) ?? null;

  return (
    <div className="layout">
      <aside className="sidebar">
        <header>
          <div className="lang" role="group" aria-label="Language">
            {(['en', 'ka'] as Lang[]).map((l) => (
              <button key={l} className={lang === l ? 'active' : ''} onClick={() => setLang(l)}>
                {l === 'en' ? 'EN' : 'ქარ'}
              </button>
            ))}
          </div>
          <h1>{t.title}</h1>
          <p className="sub">{t.subtitle}</p>
        </header>

        <div className="filters" role="group" aria-label={t.filterLabel}>
          {(['all', 'sport', 'culture'] as Filter[]).map((f) => (
            <button key={f} className={filter === f ? 'active' : ''} onClick={() => setFilter(f)}>
              {t[f]}
            </button>
          ))}
        </div>

        {selected ? (
          <article className="detail">
            <button className="back" onClick={() => setSelectedId(null)}>
              {t.back}
            </button>
            <span className="tag" style={{ background: COLORS[selected.category] }}>
              {subcategoryLabel(selected.subcategory, lang)}
            </span>
            <h2>{eventTitle(selected, lang)}</h2>
            <p className="when">{dateFmt(selected)}</p>
            <p className="where">
              {selected.venue}, {selected.city} ({countryName(selected.country)})
            </p>
            <p>{eventDescription(selected, lang)}</p>
            <a
              href={`https://www.openstreetmap.org/?mlat=${selected.lat}&mlon=${selected.lng}#map=16/${selected.lat}/${selected.lng}`}
              target="_blank"
              rel="noreferrer"
            >
              {t.location}
            </a>
            {selected.url && (
              <a href={selected.url} target="_blank" rel="noreferrer">
                {t.moreInfo}
              </a>
            )}
          </article>
        ) : (
          <ul className="list">
            {status === 'loading' && <li className="empty">{t.loading}</li>}
            {status === 'error' && <li className="empty">{t.loadError}</li>}
            {status === 'ready' && upcoming.length === 0 && <li className="empty">{t.noEvents}</li>}
            {upcoming.map((e) => (
              <li key={e.id}>
                <button onClick={() => setSelectedId(e.id)}>
                  <span className="dot" style={{ background: COLORS[e.category] }} />
                  <span>
                    <strong>{eventTitle(e, lang)}</strong>
                    <small>
                      {dateFmt(e)} · {e.city}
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
                <strong>{eventTitle(e, lang)}</strong>
                <br />
                {dateFmt(e)}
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
