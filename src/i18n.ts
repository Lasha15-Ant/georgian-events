import type { GeorgianEvent, Lang } from './types';

export const UI = {
  en: {
    title: 'Georgian events in Europe',
    subtitle: 'Sport and culture near you',
    all: 'All',
    sport: 'Sport',
    culture: 'Culture',
    back: '← Back to list',
    location: 'View location / directions',
    moreInfo: 'More info / tickets',
    noEvents: 'No upcoming events.',
    loading: 'Loading events…',
    loadError: 'Could not load events. Please try again later.',
    filterLabel: 'Filter by category',
  },
  ka: {
    title: 'ქართული ღონისძიებები ევროპაში',
    subtitle: 'სპორტი და კულტურა თქვენთან ახლოს',
    all: 'ყველა',
    sport: 'სპორტი',
    culture: 'კულტურა',
    back: '← სიაში დაბრუნება',
    location: 'ადგილმდებარეობა / მარშრუტი',
    moreInfo: 'მეტი ინფორმაცია / ბილეთები',
    noEvents: 'მომავალი ღონისძიებები არ არის.',
    loading: 'ღონისძიებები იტვირთება…',
    loadError: 'ღონისძიებების ჩატვირთვა ვერ მოხერხდა. გთხოვთ, სცადოთ მოგვიანებით.',
    filterLabel: 'კატეგორიის მიხედვით გაფილტვრა',
  },
} satisfies Record<Lang, Record<string, string>>;

export const SUBCATEGORIES: Record<string, Record<Lang, string>> = {
  football: { en: 'Football', ka: 'ფეხბურთი' },
  rugby: { en: 'Rugby', ka: 'რაგბი' },
  basketball: { en: 'Basketball', ka: 'კალათბურთი' },
  wrestling: { en: 'Wrestling', ka: 'ჭიდაობა' },
  judo: { en: 'Judo', ka: 'ძიუდო' },
  concert: { en: 'Concert', ka: 'კონცერტი' },
  dance: { en: 'Dance', ka: 'ცეკვა' },
  theatre: { en: 'Theatre', ka: 'თეატრი' },
  opera: { en: 'Opera', ka: 'ოპერა' },
  exhibition: { en: 'Exhibition', ka: 'გამოფენა' },
  festival: { en: 'Festival', ka: 'ფესტივალი' },
};

export const LOCALES: Record<Lang, string> = { en: 'en-GB', ka: 'ka-GE' };

export function subcategoryLabel(key: string, lang: Lang) {
  return SUBCATEGORIES[key]?.[lang] ?? key;
}

/** Falls back to English when the Georgian text is missing, and vice versa. */
export function eventTitle(e: GeorgianEvent, lang: Lang) {
  return (lang === 'ka' ? e.title_ka : e.title_en) || e.title_en || e.title_ka;
}

export function eventDescription(e: GeorgianEvent, lang: Lang) {
  return (lang === 'ka' ? e.description_ka : e.description_en) || e.description_en || e.description_ka;
}

export function initialLang(): Lang {
  try {
    const saved = localStorage.getItem('lang');
    if (saved === 'en' || saved === 'ka') return saved;
  } catch {
    /* storage unavailable */
  }
  return navigator.language?.toLowerCase().startsWith('ka') ? 'ka' : 'en';
}

export function saveLang(lang: Lang) {
  try {
    localStorage.setItem('lang', lang);
  } catch {
    /* storage unavailable */
  }
}
