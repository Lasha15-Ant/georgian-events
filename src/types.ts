export type EventCategory = 'sport' | 'cultuur';

export interface GeorgianEvent {
  id: string;
  title: string;
  category: EventCategory;
  /** Bv. "Voetbal", "Rugby", "Concert", "Dans", "Festival" */
  subcategory: string;
  /** ISO-datum met tijd, bv. "2027-03-21T20:45:00+01:00" */
  start: string;
  venue: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
  description: string;
  /** Link naar tickets of officiële info */
  url?: string;
}
