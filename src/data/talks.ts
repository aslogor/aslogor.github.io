import type { Lang } from '../i18n/utils';

export interface TalkEntry {
  event: string | Record<Lang, string>;
  eventUrl?: string;
  date?: string; // YYYY-MM-DD or YYYY-MM
  title: string;
  location?: Record<Lang, string>;
  note?: Record<Lang, string>;
  pdf: string;
  pdfLabel?: 'slides' | 'notes' | 'poster';
  video?: string;
}

export const SEMINARS: TalkEntry[] = [
  {
    event: 'Theory of Duality',
    eventUrl: 'https://www.fuw.edu.pl/KMMF/sem.czw.przedp.ogon/sem.czw.przedp.programme.html',
    date: '2026-10-29',
    title: 'Egorov-type semiclassical limits for open quantum systems with a bi-Lindblad structure',
    location: {
      en: 'Katedra Metod Matematycznych Fizyki, University of Warsaw, Poland',
      es: 'Katedra Metod Matematycznych Fizyki, Universidad de Varsovia, Polonia',
      pl: 'Katedra Metod Matematycznych Fizyki, Uniwersytet Warszawski, Polska',
    },
    pdf: '/talk_slides/KMMF_2026.pdf',
  },
  {
    event: 'Seminarium Matematyki UKSW',
    eventUrl: 'https://wmp.uksw.edu.pl/instytuty/instytut-matematyki/seminaria/',
    date: '2026-05-22',
    title: 'Jednorodne rozmaitości symplektyczne i całkowalne układy kontaktowe',
    location: {
      en: 'Institute of Mathematics, Cardinal Stefan Wyszyński University, Warsaw, Poland',
      es: 'Instituto de Matemáticas, Universidad Cardenal Stefan Wyszyński, Varsovia, Polonia',
      pl: 'Instytut Matematyki, Uniwersytet Kardynała Stefana Wyszyńskiego, Warszawa, Polska',
    },
    note: {
      en: 'in Polish',
      es: 'en polaco',
      pl: '',
    },
    pdf: '/talk_slides/beamer_UKSW_2026.pdf',
  },
  {
    event: 'Geometry and Differential Equations Seminar',
    eventUrl: 'https://www.impan.pl/~krynski/GDEseminar/',
    date: '2026-05-20',
    title: 'Homogeneous Darboux and Frobenius theorems on graded manifolds',
    location: {
      en: 'Institute of Mathematics of the Polish Academy of Sciences, Warsaw, Poland',
      es: 'Instituto de Matemáticas de la Academia Polaca de Ciencias, Varsovia, Polonia',
      pl: 'Instytut Matematyczny Polskiej Akademii Nauk, Warszawa, Polska',
    },
    pdf: '/talk_slides/beamer_GDE_2026.pdf',
  },
  {
    event: 'Geometry and Applications: Modern Mathematical Approaches (Gamma) Seminar',
    eventUrl: 'https://www.fuw.edu.pl/KMMF/gamma/',
    date: '2026-04-16',
    title: 'The inverse problem for contact Hamiltonian vector fields and applications to stability',
    note: {
      en: 'online',
      es: 'en línea',
      pl: 'online',
    },
    pdf: '/talk_slides/beamer_Gamma_2026.pdf',
    video: 'https://youtu.be/swKBSEwV4_w?si=9k33QO5VI0PKqP0v',
  },
  {
    event: 'Theory of Duality',
    eventUrl: 'https://www.fuw.edu.pl/KMMF/sem.czw.przedp.ogon/sem.czw.przedp.programme.html',
    date: '2025-10-02',
    title: 'Homogeneous Darboux and Frobenius theorems',
    location: {
      en: 'Katedra Metod Matematycznych Fizyki, University of Warsaw, Poland',
      es: 'Katedra Metod Matematycznych Fizyki, Universidad de Varsovia, Polonia',
      pl: 'Katedra Metod Matematycznych Fizyki, Uniwersytet Warszawski, Polska',
    },
    pdf: '/talk_slides/beamer_KMMF_2025.pdf',
  },
  {
    event: 'Basic Notions and Applied Topology',
    eventUrl: 'https://dioscuri-tda.org/BasicNotionsSeminar.html',
    date: '2025-04-28',
    title: 'A friendly invitation to geometric mechanics',
    location: {
      en: 'Institute of Mathematics of the Polish Academy of Sciences, Warsaw, Poland',
      es: 'Instituto de Matemáticas de la Academia Polaca de Ciencias, Varsovia, Polonia',
      pl: 'Instytut Matematyczny Polskiej Akademii Nauk, Warszawa, Polska',
    },
    pdf: '/talk_slides/Slides_Basic_Notions_2025.pdf',
    video: 'https://youtu.be/rimu2xIWMG0?si=HAU8dPtDLBvTQsHS',
  },
  {
    event: 'Trans-Carpathian Seminar on Geometry & Physics',
    eventUrl: 'https://tcs.fuw.edu.pl/index.php/the-trans-carpathian-seminar-on-geometry-physics/',
    date: '2025-03-12',
    title: 'Homogeneous symplectic manifolds and integrable contact systems',
    pdf: '/talk_slides/beamer_Trans-Carpathian_2025.pdf',
  },
  {
    event: 'Geometry and Differential Equations Seminar',
    eventUrl: 'https://www.impan.pl/~krynski/GDEseminar/',
    date: '2024-12-04',
    title: "Liouville-Arnol'd theorem for contact Hamiltonian systems",
    location: {
      en: 'Institute of Mathematics of the Polish Academy of Sciences, Warsaw, Poland',
      es: 'Instituto de Matemáticas de la Academia Polaca de Ciencias, Varsovia, Polonia',
      pl: 'Instytut Matematyczny Polskiej Akademii Nauk, Warszawa, Polska',
    },
    pdf: '/talk_slides/beamer_IMPAN_GDE_seminar_2024.pdf',
  },
  {
    event: 'Seminario de Doctorandos',
    eventUrl: 'https://blogs.mat.ucm.es/doctorandosmat/',
    date: '2024-05-30',
    title: 'A first contact with contact geometry',
    location: {
      en: 'Facultad de Matemáticas, Universidad Complutense de Madrid, Spain',
      es: 'Facultad de Matemáticas, Universidad Complutense de Madrid, España',
      pl: 'Wydział Matematyki, Uniwersytet Complutense w Madrycie, Hiszpania',
    },
    pdf: '/talk_slides/notes_seminario_UCM.pdf',
    pdfLabel: 'notes',
  },
  {
    event: 'Joint Mathematics Junior Colloquium (ICMAT–UAM–UC3M–UCM)',
    eventUrl: 'https://www.icmat.es/events/colloquium-junior-icmat-uam-uc3m-ucm/',
    date: '2023-05-24',
    title: 'Cómo la geometría nos permite entender la dinámica: una introducción a los sistemas integrables',
    location: {
      en: 'Institute of Mathematical Sciences (ICMAT), Madrid, Spain',
      es: 'Instituto de Ciencias Matemáticas (ICMAT), Madrid, España',
      pl: 'Instytut Nauk Matematycznych (ICMAT), Madryt, Hiszpania',
    },
    note: {
      en: 'in Spanish',
      es: '',
      pl: 'po hiszpańsku',
    },
    pdf: '/talk_slides/beamer_coloquio_junior.pdf',
  },
  {
    event: 'Geometry and Applications: Modern Mathematical Approaches (Gamma) Seminar',
    eventUrl: 'https://www.fuw.edu.pl/KMMF/gamma/',
    date: '2023-05-11',
    title: 'An introduction to integrable systems',
    note: {
      en: 'online',
      es: 'en línea',
      pl: 'online',
    },
    pdf: '/talk_slides/beamer_gamma_2023.pdf',
    video: 'https://youtu.be/y1-vfiHdF00',
  },
  {
    event: 'Geometry, Mechanics and Control Seminar',
    date: '2022-04-01',
    title: 'Reduction, Hamilton-Jacobi theory and discretization of mechanical systems with external forces',
    location: {
      en: 'Institute of Mathematical Sciences (ICMAT), Madrid, Spain',
      es: 'Instituto de Ciencias Matemáticas (ICMAT), Madrid, España',
      pl: 'Instytut Nauk Matematycznych (ICMAT), Madryt, Hiszpania',
    },
    note: {
      en: 'online',
      es: 'en línea',
      pl: 'online',
    },
    pdf: '/talk_slides/beamer_GMC_ICMAT_2022.pdf',
  },
];

export const CONFERENCES: TalkEntry[] = [
  {
    event: 'XXXIV International Fall Workshop on Geometry and Physics',
    date: '2026-09-01..04',
    title: 'Homogeneous Darboux and Frobenius theorems on graded manifolds',
    location: {
      en: 'Tarragona, Spain',
      es: 'Tarragona, España',
      pl: 'Tarragona, Hiszpania',
    },
    pdf: '/talk_slides/beamer_Fall2026.pdf',
  },
  {
    event: 'VIII Iberoamerican Meeting on Geometry, Dynamics, and Field Theory',
    date: '2026-01-21',
    title: 'Homogeneous Darboux theorems',
    location: {
      en: 'Universidad de La Laguna, Tenerife, Spain',
      es: 'Universidad de La Laguna, Tenerife, España',
      pl: 'Uniwersytet w La Lagunie, Teneryfa, Hiszpania',
    },
    pdf: '/talk_slides/beamer_Ibero2026.pdf',
  },
  {
    event: "7th International Conference on Geometric Science of Information (GSI'25)",
    date: '2025-10-29',
    title: 'Homogeneous bi-Hamiltonian structures and integrable contact systems',
    location: {
      en: 'Palais du Grand Large, Saint-Malo, France',
      es: 'Palais du Grand Large, Saint-Malo, Francia',
      pl: 'Palais du Grand Large, Saint-Malo, Francja',
    },
    pdf: '/talk_slides/beamer_GSI_2025_bihamiltonian.pdf',
  },
  {
    event: "7th International Conference on Geometric Science of Information (GSI'25)",
    date: '2025-10-29',
    title: 'Reduction of hybrid Hamiltonian systems with non-equivariant momentum maps',
    location: {
      en: 'Palais du Grand Large, Saint-Malo, France',
      es: 'Palais du Grand Large, Saint-Malo, Francia',
      pl: 'Palais du Grand Large, Saint-Malo, Francja',
    },
    pdf: '/talk_slides/beamer_GSI_2025_hybrid.pdf',
  },
  {
    event: 'XVII International ICMAT Summer School on Geometry, Dynamics and Field Theory',
    date: '2025-06-24',
    title: 'Darboux theorem for homogeneous presymplectic and Pfaffian forms',
    location: {
      en: 'La Cristalera, Miraflores de la Sierra, Madrid, Spain',
      es: 'La Cristalera, Miraflores de la Sierra, Madrid, España',
      pl: 'La Cristalera, Miraflores de la Sierra, Madryt, Hiszpania',
    },
    pdf: '/talk_slides/Miraflores2025.pdf',
  },
  {
    event: {
      en: 'VII Young Researchers Congress of the Royal Spanish Mathematical Society (Parallel session on Geometric Structures in Manifolds)',
      es: 'VII Congreso de Jóvenes Investigadores de la Real Sociedad Matemática Española (Sesión paralela sobre Estructuras Geométricas en Variedades)',
      pl: 'VII Kongres Młodych Badaczy Królewskiego Hiszpańskiego Towarzystwa Matematycznego (Sesja: Struktury geometryczne na rozmaitościach)',
    },
    date: '2025-01-13',
    title: 'On integrable contact systems and bi-Hamiltonian structures',
    location: {
      en: 'University of the Basque Country (UPV/EHU), Bilbao, Spain',
      es: 'Universidad del País Vasco (UPV/EHU), Bilbao, España',
      pl: 'Uniwersytet Kraju Basków (UPV/EHU), Bilbao, Hiszpania',
    },
    pdf: '/talk_slides/beamer_RSME_2025.pdf',
  },
  {
    event: 'XXXII International Fall Workshop on Geometry and Physics',
    date: '2024-09-05',
    title: 'Contact bi-Hamiltonian systems',
    location: {
      en: 'University of Coimbra, Portugal',
      es: 'Universidad de Coímbra, Portugal',
      pl: 'Uniwersytet w Coimbrze, Portugalia',
    },
    pdf: '/talk_slides/beamer_IFWGP_2024.pdf',
  },
  {
    event: 'Workshop on Geometrical Aspects of Material Modelling',
    date: '2024-08-23',
    title: 'Hybrid dynamical systems for the modelling of rigid bodies with impacts',
    location: {
      en: 'National University of Distance Education (UNED), Madrid, Spain',
      es: 'Universidad Nacional de Educación a Distancia (UNED), Madrid, España',
      pl: 'Narodowy Uniwersytet Kształcenia na Odległość (UNED), Madryt, Hiszpania',
    },
    pdf: '/talk_slides/beamer_material_2024.pdf',
  },
  {
    event: 'XVI International ICMAT Summer School on Geometry, Dynamics and Field Theory',
    date: '2024-06-21',
    title: 'Nijenhuis-Jacobi structures and integrability of contact Hamiltonian systems',
    location: {
      en: 'Miraflores de la Sierra, Madrid, Spain',
      es: 'Miraflores de la Sierra, Madrid, España',
      pl: 'Miraflores de la Sierra, Madryt, Hiszpania',
    },
    pdf: '/talk_slides/beamer_SS_GDFT_2024.pdf',
  },
  {
    event: '8th IFAC Workshop on Lagrangian and Hamiltonian Methods for Nonlinear Control',
    date: '2024-06-10',
    title: 'On the integrability of hybrid Hamiltonian systems',
    location: {
      en: 'Besançon, France',
      es: 'Besanzón, Francia',
      pl: 'Besançon, Francja',
    },
    pdf: '/talk_slides/beamer_LHMNC24.pdf',
  },
  {
    event: 'XVIII International Young Researchers Workshop in Geometry, Dynamics and Field Theory',
    date: '2024-02-22',
    title: 'On the stability of contact Hamiltonian systems',
    location: {
      en: 'University of Warsaw, Poland',
      es: 'Universidad de Varsovia, Polonia',
      pl: 'Uniwersytet Warszawski, Polska',
    },
    pdf: '/talk_slides/beamer_YRWGDFT_2024.pdf',
  },
  {
    event: 'XXV Winter Meeting on Geometry, Dynamics and Field Theory',
    date: '2024-01-19',
    title: 'On the stability of contact Hamiltonian systems',
    location: {
      en: 'Universidad de Zaragoza, Spain',
      es: 'Universidad de Zaragoza, España',
      pl: 'Uniwersytet w Saragossie, Hiszpania',
    },
    pdf: '/talk_slides/beamer_WMGDFT_2024.pdf',
  },
  {
    event: 'deLeonfest 2023: An Interdisciplinary Conference on Geometric Mechanics and Related Fields',
    date: '2023-12-11',
    title: 'Integrability of contact Hamiltonian systems',
    location: {
      en: 'Institute of Mathematical Sciences (ICMAT), Madrid, Spain',
      es: 'Instituto de Ciencias Matemáticas (ICMAT), Madrid, España',
      pl: 'Instytut Nauk Matematycznych (ICMAT), Madryt, Hiszpania',
    },
    note: {
      en: 'co-presented with Manuel Lainz',
      es: 'copresentada con Manuel Lainz',
      pl: 'współprowadzony z Manuelem Lainzem',
    },
    pdf: '/talk_slides/beamer_deLeonfest_2023.pdf',
  },
  {
    event: '2023 American Control Conference (ACC)',
    date: '2023-06-02',
    title: 'Nonsmooth Herglotz principle',
    location: {
      en: 'San Diego, CA, USA',
      es: 'San Diego, CA, EE. UU.',
      pl: 'San Diego, CA, USA',
    },
    pdf: '/talk_slides/beamer_ACC_2023.pdf',
  },
  {
    event: '17th International Young Researchers Workshop on Geometry, Mechanics and Control',
    date: '2023-03-29',
    title: 'Liouville-Arnold theorem for contact Hamiltonian systems',
    location: {
      en: 'KU Leuven, Belgium',
      es: 'KU Leuven, Bélgica',
      pl: 'KU Leuven, Belgia',
    },
    pdf: '/talk_slides/beamer_YRWGMC_2023.pdf',
  },
  {
    event: {
      en: 'VI Young Researchers Congress of the Royal Spanish Mathematical Society (Parallel session on Symplectic Geometry and Hamiltonian Dynamics)',
      es: 'VI Congreso de Jóvenes Investigadores de la Real Sociedad Matemática Española (Sesión paralela sobre Geometría Simpléctica y Dinámica Hamiltoniana)',
      pl: 'VI Kongres Młodych Badaczy Królewskiego Hiszpańskiego Towarzystwa Matematycznego (Sesja: Geometria symplektyczna i dynamika hamiltonowska)',
    },
    date: '2023-02-06',
    title: 'Integrability of contact Hamiltonian systems',
    location: {
      en: 'Universidad de León, Spain',
      es: 'Universidad de León, España',
      pl: 'Uniwersytet w León, Hiszpania',
    },
    pdf: '/talk_slides/beamer_RSME_2023.pdf',
  },
  {
    event: 'XXIV Encuentro de Invierno en Geometría, Mecánica y Control',
    date: '2023-01-19',
    title: 'Symmetries, conservation and dissipation in time-dependent contact systems',
    location: {
      en: 'Universidad de Zaragoza, Spain',
      es: 'Universidad de Zaragoza, España',
      pl: 'Uniwersytet w Saragossie, Hiszpania',
    },
    pdf: '/talk_slides/beamer_EI_2023.pdf',
  },
  {
    event: 'Workshop on Nonlinear Systems III',
    date: '2023-01-06',
    title: 'Symmetries, conservation and dissipation in time-dependent contact systems',
    location: {
      en: 'Gebze Teknik Üniversitesi, Kocaeli, Turkey',
      es: 'Gebze Teknik Üniversitesi, Kocaeli, Turquía',
      pl: 'Gebze Teknik Üniversitesi, Kocaeli, Turcja',
    },
    pdf: '/talk_slides/beamer_NLS_2023.pdf',
  },
  {
    event: 'XXX International Fall Workshop in Geometry and Physics',
    date: '2022-09-01',
    title: 'Hamilton-Jacobi theory for contact systems: autonomous and non-autonomous',
    location: {
      en: 'Institute of Mathematical Sciences (ICMAT), Madrid, Spain',
      es: 'Instituto de Ciencias Matemáticas (ICMAT), Madrid, España',
      pl: 'Instytut Nauk Matematycznych (ICMAT), Madryt, Hiszpania',
    },
    pdf: '/talk_slides/beamer_IFWGP_2022.pdf',
  },
  {
    event: '34th International Colloquium on Group Theoretical Methods in Physics',
    date: '2022-07-20',
    title: 'Non-conservative systems can have conserved quantities! Symmetries, reduction and Hamilton-Jacobi theory for forced mechanical systems',
    location: {
      en: 'Université de Strasbourg, France',
      es: 'Université de Strasbourg, Francia',
      pl: 'Uniwersytet w Strasburgu, Francja',
    },
    pdf: '/talk_slides/beamer_ICGTMP_2022.pdf',
  },
  {
    event: 'European Control Conference (ECC)',
    date: '2022-07-13',
    title: 'Hybrid Routhian Reduction for Simple Hybrid Forced Lagrangian Systems',
    location: {
      en: 'Imperial College and University College, London, UK',
      es: 'Imperial College y University College, Londres, Reino Unido',
      pl: 'Imperial College i University College, Londyn, Wielka Brytania',
    },
    note: {
      en: 'online',
      es: 'en línea',
      pl: 'online',
    },
    pdf: '/talk_slides/beamer_ECC_2022.pdf',
    video: 'https://www.youtube.com/watch?v=6lATuzCr4M8',
  },
  {
    event: '14th International Summer School on Geometry, Mechanics and Control',
    date: '2022-07-05',
    title: 'Routh reduction for hybrid forced systems',
    location: {
      en: 'Universidad de Burgos, Spain',
      es: 'Universidad de Burgos, España',
      pl: 'Uniwersytet w Burgos, Hiszpania',
    },
    pdf: '/talk_slides/beamer_SS_GMC_2022.pdf',
  },
  {
    event: 'VII Iberoamerican Meeting on Geometry, Mechanics and Control',
    date: '2022-03',
    title: 'Forced Hamiltonian and Lagrangian systems. Symmetries, reduction and Hamilton-Jacobi theory',
    location: {
      en: 'Departamento de Matemática, Universidad Nacional del Sur, Bahía Blanca, Argentina',
      es: 'Departamento de Matemática, Universidad Nacional del Sur, Bahía Blanca, Argentina',
      pl: 'Katedra Matematyki, Universidad Nacional del Sur, Bahía Blanca, Argentyna',
    },
    note: {
      en: 'online',
      es: 'en línea',
      pl: 'online',
    },
    pdf: '/talk_slides/beamer_IberoGMC_2022.pdf',
    video: 'https://youtu.be/w4_nPCuCXDE',
  },
  {
    event: 'XXIX International Fall Workshop in Geometry and Physics',
    date: '2021-09-08',
    title: 'Mechanical systems with external forces. Symmetries, reduction and Hamilton-Jacobi theory',
    location: {
      en: 'Centro de Matemática e Aplicações, Universidade da Beira Interior, Covilhã, Portugal',
      es: 'Centro de Matemática e Aplicações, Universidade da Beira Interior, Covilhã, Portugal',
      pl: 'Centro de Matemática e Aplicações, Universidade da Beira Interior, Covilhã, Portugalia',
    },
    note: {
      en: 'online',
      es: 'en línea',
      pl: 'online',
    },
    pdf: '/talk_slides/beamer_IFWGP_2021.pdf',
    video: 'https://youtu.be/789BeWY0100',
  },
];

export const POSTERS: TalkEntry[] = [
  {
    event: 'XV International ICMAT Summer School on Geometry, Dynamics and Field Theory',
    date: '2023-07-10',
    title: 'Liouville–Arnold theorem for contact Hamiltonian systems',
    location: {
      en: 'Miraflores de la Sierra, Madrid, Spain',
      es: 'Miraflores de la Sierra, Madrid, España',
      pl: 'Miraflores de la Sierra, Madryt, Hiszpania',
    },
    pdf: '/talk_slides/poster_SS_GMC_2023.pdf',
    pdfLabel: 'poster',
  },
  {
    event: {
      en: 'Congreso Bienal de la Real Sociedad Matemática Española (Biennial Congress of the Royal Spanish Mathematical Society)',
      es: 'Congreso Bienal de la Real Sociedad Matemática Española',
      pl: 'Kongres Dwuletni Królewskiego Hiszpańskiego Towarzystwa Matematycznego (RSME)',
    },
    date: '2022-01',
    title: 'Systems with external forces. Symmetries, reduction and Hamilton-Jacobi theory',
    location: {
      en: 'Universidad de Castilla–La Mancha, Ciudad Real, Spain',
      es: 'Universidad de Castilla–La Mancha, Ciudad Real, España',
      pl: 'Uniwersytet Kastylii–La Manchy, Ciudad Real, Hiszpania',
    },
    pdf: '/talk_slides/poster_RSME_2022.pdf',
    pdfLabel: 'poster',
  },
  {
    event: 'XVI Young Researchers Workshop in Geometry, Mechanics and Control',
    date: '2021-12-03',
    title: 'Symmetries, reduction, Hamilton-Jacobi theory and discretization for systems with external forces',
    location: {
      en: 'Centre de Recerca Matemàtica, Campus de Bellaterra, Barcelona, Spain',
      es: 'Centre de Recerca Matemàtica, Campus de Bellaterra, Barcelona, España',
      pl: 'Centre de Recerca Matemàtica, Campus de Bellaterra, Barcelona, Hiszpania',
    },
    pdf: '/talk_slides/poster_YRWGMC_2021.pdf',
    pdfLabel: 'poster',
  },
];

export const DEFENSES: TalkEntry[] = [
  {
    event: {
      en: 'PhD Thesis Defense',
      es: 'Defensa de tesis doctoral',
      pl: 'Obrona rozprawy doktorskiej',
    },
    date: '2024-09-18',
    title: 'The geometry of dissipation',
    location: {
      en: 'Institute of Mathematical Sciences (ICMAT), Madrid, Spain',
      es: 'Instituto de Ciencias Matemáticas (ICMAT), Madrid, España',
      pl: 'Instytut Nauk Matematycznych (ICMAT), Madryt, Hiszpania',
    },
    pdf: '/talk_slides/thesis_defense.pdf',
  },
  {
    event: {
      en: "Master's Thesis Defense",
      es: 'Defensa de Trabajo de Fin de Máster',
      pl: 'Obrona pracy magisterskiej',
    },
    date: '2021-07-05',
    title: 'The geometry of Rayleigh dissipation',
    location: {
      en: 'Universidad Autónoma de Madrid, Spain',
      es: 'Universidad Autónoma de Madrid, España',
      pl: 'Uniwersytet Autonomiczny w Madrycie, Hiszpania',
    },
    note: {
      en: 'online',
      es: 'en línea',
      pl: 'online',
    },
    pdf: '/talk_slides/master_thesis_defense.pdf',
  },
  {
    event: {
      en: "Bachelor's Thesis Defense",
      es: 'Defensa de Trabajo de Fin de Grado',
      pl: 'Obrona pracy licencjackiej',
    },
    date: '2020-07-24',
    title: 'Integrabilidad, caos y entrelazamiento en sistemas cuánticos. Estudio de la entropía de entrelazamiento en la cadena XX',
    location: {
      en: 'Universidad Complutense de Madrid, Spain',
      es: 'Universidad Complutense de Madrid, España',
      pl: 'Uniwersytet Complutense w Madrycie, Hiszpania',
    },
    note: {
      en: 'online, in Spanish',
      es: 'en línea',
      pl: 'online, po hiszpańsku',
    },
    pdf: '/talk_slides/bachelor_thesis_defense.pdf',
  },
];
