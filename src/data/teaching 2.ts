import type { Lang } from '../i18n/utils';

export interface TeachingYear {
  period: Record<Lang, string>;
  institution: Record<Lang, string>;
  courses: Record<Lang, string[]>;
}

export const TEACHING_YEARS: TeachingYear[] = [
  {
    period: {
      en: '2026–2027',
      es: '2026–2027',
      pl: 'Rok akademicki 2026–2027',
    },
    institution: {
      en: 'University of Łódź',
      es: 'Universidad de Łódź',
      pl: 'Uniwersytet Łódzki',
    },
    courses: {
      en: [
        'Mathematical Analysis for Physicists III, BSc in Physics',
        'Introduction to Differential Equations for Physicists III, BSc in Physics',
        'Computational Mathematics, MSc in Computer Science',
      ],
      es: [
        'Análisis Matemático para Físicos III, Grado en Física',
        'Introducción a las Ecuaciones Diferenciales para Físicos III, Grado en Física',
        'Matemática Computacional, Máster en Informática',
      ],
      pl: [
        'Analiza matematyczna dla fizyków III, Fizyka (studia I stopnia)',
        'Wstęp do równań różniczkowych dla fizyków III, Fizyka (studia I stopnia)',
        'Matematyka obliczeniowa, Informatyka (studia II stopnia)',
      ],
    },
  },
  {
    period: {
      en: '2023–2024',
      es: '2023–2024',
      pl: 'Rok akademicki 2023–2024',
    },
    institution: {
      en: 'Autonomous University of Madrid',
      es: 'Universidad Autónoma de Madrid',
      pl: 'Uniwersytet Autonomiczny w Madrycie',
    },
    courses: {
      en: [
        'Mathematics, Degree in Biochemistry',
        'Mathematics I (Linear Algebra), Degree in Biomedical Engineering',
      ],
      es: [
        'Matemáticas, Grado en Bioquímica',
        'Matemáticas I (Álgebra Lineal), Grado en Ingeniería Biomédica',
      ],
      pl: [
        'Matematyka, Biochemia (studia I stopnia)',
        'Matematyka I (Algebra liniowa), Inżynieria biomedyczna (studia I stopnia)',
      ],
    },
  },
  {
    period: {
      en: '2022–2023',
      es: '2022–2023',
      pl: 'Rok akademicki 2022–2023',
    },
    institution: {
      en: 'Autonomous University of Madrid',
      es: 'Universidad Autónoma de Madrid',
      pl: 'Uniwersytet Autonomiczny w Madrycie',
    },
    courses: {
      en: [
        'Mathematics, Degree in Biochemistry',
        'Mathematics, Degree in Food Science and Technology',
      ],
      es: [
        'Matemáticas, Grado en Bioquímica',
        'Matemáticas, Grado en Ciencia y Tecnología de los Alimentos',
      ],
      pl: [
        'Matematyka, Biochemia (studia I stopnia)',
        'Matematyka, Nauka i Technologia Żywności (studia I stopnia)',
      ],
    },
  },
];
