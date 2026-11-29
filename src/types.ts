export type Lang = 'en' | 'ka';

export type EventCategory = 'sport' | 'culture';

export interface GeorgianEvent {
  id: string;
  category: EventCategory;
  /** Key from SUBCATEGORIES in i18n.ts, e.g. "football", "rugby", "concert" */
  subcategory: string;
  title_en: string;
  title_ka: string;
  description_en: string;
  description_ka: string;
  /** ISO date-time, e.g. "2027-03-21T20:45:00+01:00" */
  start: string;
  /** True when only the date is known; the site then hides the time */
  time_tbc?: boolean;
  venue: string;
  city: string;
  /** ISO 3166 country code, e.g. "BE" — the name is translated automatically */
  country: string;
  lat: number;
  lng: number;
  /** Tickets or official info */
  url?: string | null;
}
