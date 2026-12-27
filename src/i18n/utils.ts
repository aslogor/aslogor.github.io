export type Lang = 'en' | 'es' | 'pl';
export type PageKey = 'home' | 'publications' | 'talks' | 'teaching' | 'contact';

export const LANGS: Lang[] = ['en', 'es', 'pl'];

const ROUTE_MAP: Record<PageKey, Record<Lang, string>> = {
  home: { en: '/', es: '/es/', pl: '/pl/' },
  publications: { en: '/publications/', es: '/es/publications/', pl: '/pl/publications/' },
  talks: { en: '/talks/', es: '/es/talks/', pl: '/pl/talks/' },
  teaching: { en: '/teaching/', es: '/es/teaching/', pl: '/pl/teaching/' },
  contact: { en: '/contact/', es: '/es/contact/', pl: '/pl/contact/' },
};

export function getLocalizedPath(page: PageKey, lang: Lang): string {
  return ROUTE_MAP[page][lang];
}

const MONTHS_EN = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const MONTHS_ES = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
];

// Nominative (for "Month Year", e.g., "grudzień 2026")
const MONTHS_PL_NOM = [
  'styczeń', 'luty', 'marzec', 'kwiecień', 'maj', 'czerwiec',
  'lipiec', 'sierpień', 'wrzesień', 'październik', 'listopad', 'grudzień',
];

// Genitive (for "Day Month Year", e.g., "29 października 2026")
const MONTHS_PL_GEN = [
  'stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca',
  'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia',
];

/**
 * Formats an ISO-like date string ("YYYY-MM-DD", "YYYY-MM-DD..DD", "YYYY-MM", or "YYYY")
 * into idiomatic English, Spanish, or Polish.
 */
export function formatDate(iso: string, lang: Lang): string {
  if (iso.includes('..')) {
    const [start, endDayStr] = iso.split('..');
    const [year, month, startDay] = start.split('-').map(Number);
    return formatDateRange(year, month, startDay, Number(endDayStr), lang);
  }
  const parts = iso.split('-').map(Number);
  if (parts.length === 1) {
    return String(parts[0]);
  }
  const [year, month, day] = parts;
  const mIdx = month - 1;

  if (parts.length === 2) {
    if (lang === 'en') return `${MONTHS_EN[mIdx]} ${year}`;
    if (lang === 'es') return `${MONTHS_ES[mIdx]} de ${year}`;
    return `${MONTHS_PL_NOM[mIdx]} ${year}`;
  }

  // Full date YYYY-MM-DD
  if (lang === 'en') return `${MONTHS_EN[mIdx]} ${day}, ${year}`;
  if (lang === 'es') return `${day} de ${MONTHS_ES[mIdx]} de ${year}`;
  return `${day} ${MONTHS_PL_GEN[mIdx]} ${year}`;
}

/**
 * Formats a same-month date range (e.g., 17–18 December 2026).
 */
export function formatDateRange(
  year: number,
  month: number,
  startDay: number,
  endDay: number,
  lang: Lang
): string {
  const mIdx = month - 1;
  if (lang === 'en') return `${startDay}–${endDay} ${MONTHS_EN[mIdx]} ${year}`;
  if (lang === 'es') return `${startDay}–${endDay} de ${MONTHS_ES[mIdx]} de ${year}`;
  return `${startDay}–${endDay} ${MONTHS_PL_GEN[mIdx]} ${year}`;
}

export function joinAuthors(authors: string[], lang: Lang): string {
  if (authors.length === 0) return '';
  if (authors.length === 1) return authors[0];
  const conj = lang === 'en' ? ' and ' : lang === 'es' ? ' y ' : ' i ';
  if (authors.length === 2) return `${authors[0]}${conj}${authors[1]}`;
  return `${authors.slice(0, -1).join(', ')}${lang === 'en' ? ',' : ''}${conj}${authors[authors.length - 1]}`;
}

export const UI = {
  en: {
    siteName: 'Asier López-Gordón',
    affiliation: 'Faculty of Physics and Applied Informatics, University of Łódź',
    nav: {
      home: 'About',
      publications: 'Research',
      talks: 'Talks',
      teaching: 'Teaching',
      contact: 'Contact',
    },
    theme: {
      dark: 'Dark',
      light: 'Light',
      toggleLabel: 'Toggle color theme',
    },
    pages: {
      home: 'Asier López-Gordón',
      publications: 'Research — Asier López-Gordón',
      talks: 'Talks & Posters — Asier López-Gordón',
      teaching: 'Teaching — Asier López-Gordón',
      contact: 'Contact — Asier López-Gordón',
      links: 'Useful Links — Asier López-Gordón',
    },
    copyBibtex: 'BibTeX',
    copied: 'Copied!',
    pdf: 'PDF',
    slides: 'Slides',
    notes: 'Notes',
    poster: 'Poster',
    video: 'Video',
    pagesAbbr: 'pp.',
    pageAbbr: 'p.',
    footerNote: 'University of Łódź · Faculty of Physics and Applied Informatics',
  },
  es: {
    siteName: 'Asier López Gordón',
    affiliation: 'Facultad de Física e Informática Aplicada, Universidad de Łódź',
    nav: {
      home: 'Inicio',
      publications: 'Investigación',
      talks: 'Charlas',
      teaching: 'Docencia',
      contact: 'Contacto',
    },
    theme: {
      dark: 'Oscuro',
      light: 'Claro',
      toggleLabel: 'Cambiar tema de color',
    },
    pages: {
      home: 'Asier López Gordón',
      publications: 'Investigación — Asier López Gordón',
      talks: 'Charlas y pósteres — Asier López Gordón',
      teaching: 'Docencia — Asier López Gordón',
      contact: 'Contacto — Asier López Gordón',
      links: 'Enlaces útiles — Asier López Gordón',
    },
    copyBibtex: 'BibTeX',
    copied: '¡Copiado!',
    pdf: 'PDF',
    slides: 'Diapositivas',
    notes: 'Notas',
    poster: 'Póster',
    video: 'Vídeo',
    pagesAbbr: 'págs.',
    pageAbbr: 'pág.',
    footerNote: 'Universidad de Łódź · Facultad de Física e Informática Aplicada',
  },
  pl: {
    siteName: 'Asier López-Gordón',
    affiliation: 'Wydział Fizyki i Informatyki Stosowanej, Uniwersytet Łódzki',
    nav: {
      home: 'O mnie',
      publications: 'Badania',
      talks: 'Wykłady',
      teaching: 'Dydaktyka',
      contact: 'Kontakt',
    },
    theme: {
      dark: 'Ciemny',
      light: 'Jasny',
      toggleLabel: 'Zmień motyw kolorystyczny',
    },
    pages: {
      home: 'Asier López-Gordón',
      publications: 'Badania — Asier López-Gordón',
      talks: 'Wykłady i plakaty — Asier López-Gordón',
      teaching: 'Dydaktyka — Asier López-Gordón',
      contact: 'Kontakt — Asier López-Gordón',
      links: 'Przydatne linki — Asier López-Gordón',
    },
    copyBibtex: 'BibTeX',
    copied: 'Skopiowano!',
    pdf: 'PDF',
    slides: 'Slajdy',
    notes: 'Notatki',
    poster: 'Plakat',
    video: 'Wideo',
    pagesAbbr: 's.',
    pageAbbr: 's.',
    footerNote: 'Uniwersytet Łódzki · Wydział Fizyki i Informatyki Stosowanej',
  },
} as const;
