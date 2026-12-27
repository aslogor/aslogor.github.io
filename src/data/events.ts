import type { Lang } from '../i18n/utils';

export interface AcademicEvent {
  title: string;
  url: string;
  schedule: Record<Lang, string>;
}

export const EVENTS: AcademicEvent[] = [
  {
    title: 'Gamma Seminar',
    url: 'https://gamma-seminar.com/',
    schedule: {
      en: 'Thursdays at 15:15 CET',
      es: 'jueves a las 15:15 CET',
      pl: 'czwartki o 15:15 CET',
    },
  },
];
