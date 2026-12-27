import { formatDateRange, type Lang } from '../i18n/utils';

export interface AcademicEvent {
  title: string;
  url: string;
  schedule: Record<Lang, string>;
}

export const EVENTS: AcademicEvent[] = [
  {
    title: 'International Workshop on k-Contact Geometry and Applications',
    url: 'https://www.contactgeom2026.uni.lodz.pl/',
    schedule: {
      en: formatDateRange(2026, 12, 17, 18, 'en'),
      es: formatDateRange(2026, 12, 17, 18, 'es'),
      pl: formatDateRange(2026, 12, 17, 18, 'pl'),
    },
  },
  {
    title: 'Reading Groupoid',
    url: 'https://readinggroupoid.org/',
    schedule: {
      en: 'Tuesdays at 15:30 CET',
      es: 'martes a las 15:30 CET',
      pl: 'wtorki o 15:30 CET',
    },
  },
  {
    title: 'Gamma Seminar',
    url: 'https://users.fuw.edu.pl/~kmmf/gamma/',
    schedule: {
      en: 'Thursdays at 15:15 CET',
      es: 'jueves a las 15:15 CET',
      pl: 'czwartki o 15:15 CET',
    },
  },
];
