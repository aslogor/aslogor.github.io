import type { Lang } from '../i18n/utils';

export interface Profile {
  name: string;
  badge: string;
  detail?: string;
  url: string;
}

export interface Publication {
  id: string;
  authors: string[];
  title: string;
  venue?: string;
  venuePrefix?: Record<Lang, string>;
  volume?: string;
  issue?: string;
  pages?: string;
  singlePage?: boolean;
  date: string; // YYYY-MM or YYYY
  doi?: string;
  arxiv?: string;
  arxivCat?: string;
  pdf: string;
  extraVenue?: Record<Lang, string>;
}

export interface Thesis {
  id: string;
  degree: Record<Lang, string>;
  title: string;
  institution: Record<Lang, string>;
  date: string; // YYYY-MM
  arxiv?: string;
  arxivCat?: string;
  doi?: string;
  pdf: string;
}

export interface Collaborator {
  name: string;
  url?: string;
  affiliation: Record<Lang, string>;
}

export const PROFILES: Profile[] = [
  {
    name: 'arXiv',
    badge: 'arXiv',
    detail: 'lopezgordon_a_1',
    url: 'https://arxiv.org/a/lopezgordon_a_1',
  },
  {
    name: 'Google Scholar',
    badge: 'GS',
    detail: 'Citations & profile',
    url: 'https://scholar.google.com/citations?user=F_wm5p0AAAAJ&hl=en',
  },
  {
    name: 'MathSciNet',
    badge: 'MR',
    detail: 'Author ID: 1431337',
    url: 'https://mathscinet.ams.org/mathscinet/search/author.html?mrauthid=1431337',
  },
  {
    name: 'ORCID',
    badge: 'iD',
    detail: '0000-0002-9620-9647',
    url: 'https://orcid.org/0000-0002-9620-9647',
  },
  {
    name: 'Scopus',
    badge: 'SC',
    detail: 'ID: 57222113719',
    url: 'https://www.scopus.com/authid/detail.uri?authorId=57222113719',
  },
  {
    name: 'Web of Science',
    badge: 'WoS',
    detail: 'AAN-4932-2021',
    url: 'https://publons.com/researcher/3958181/asier-lopez-gordon/',
  },
  {
    name: 'ResearchGate',
    badge: 'RG',
    detail: 'Asier-Lopez-Gordon',
    url: 'https://www.researchgate.net/profile/Asier-Lopez-Gordon',
  },
  {
    name: 'Zotero',
    badge: 'Z',
    detail: 'aslogor',
    url: 'https://www.zotero.org/aslogor',
  },
];

export const PREPRINTS: Publication[] = [
  {
    id: 'bajo-2026-clocks',
    authors: ['J. Bajo', 'M. de León', 'A. López-Gordón', 'X. Zhao'],
    title: 'Almost cosymplectic structures of higher order and dissipative dynamics with several clocks',
    date: '2026-12',
    arxiv: '2612.03615',
    arxivCat: 'math-ph',
    pdf: 'https://arxiv.org/pdf/2612.03615',
  },
  {
    id: 'grabowski-2026-frobenius',
    authors: ['J. Grabowski', 'A. López-Gordón'],
    title: 'Homogeneity actions, N-manifolds, and the Frobenius theorem',
    date: '2026-06',
    arxiv: '2606.27135',
    arxivCat: 'math.DG',
    pdf: 'https://arxiv.org/pdf/2606.27135',
  },
];

export const JOURNAL_ARTICLES: Publication[] = [
  {
    id: 'colombo-2026-egorov',
    authors: ['L. Colombo', 'A. López-Gordón'],
    title: 'Egorov-Type Semiclassical Limits for Open Quantum Systems with a Bi-Lindblad Structure',
    venue: 'Anal. Math. Phys.',
    volume: '16',
    issue: '118',
    date: '2026',
    doi: '10.1007/s13324-026-01265-9',
    pdf: 'https://rdcu.be/fCsaN',
  },
  {
    id: 'grabowski-2026-darboux',
    authors: ['J. Grabowski', 'A. López-Gordón'],
    title: 'A Darboux classification of homogeneous Pfaffian forms on graded manifolds',
    venue: 'Rev. R. Acad. Cienc. Exactas Fís. Nat. Ser. A Mat.',
    volume: '120',
    issue: '88',
    date: '2026',
    doi: '10.1007/s13398-026-01885-7',
    pdf: 'https://rdcu.be/fonRs',
  },
  {
    id: 'bajo-2026-thermo',
    authors: ['J. Bajo', 'M. de León', 'A. López-Gordón'],
    title: 'Geometric integrators for adiabatically closed simple thermodynamic systems',
    venue: 'J. Phys. A: Math. Theor.',
    volume: '59',
    date: '2026-01',
    doi: '10.1088/1751-8121/ae3ff7',
    pdf: 'https://arxiv.org/pdf/2511.14154',
  },
  {
    id: 'colombo-2025-hybrid',
    authors: ['L. J. Colombo', 'M. de León', 'M. E. Eyrea Irazú', 'A. López-Gordón'],
    title: 'Generalized hybrid momentum maps and reduction by symmetries of simple hybrid forced mechanical systems',
    venue: 'J. Math. Phys.',
    volume: '66',
    issue: '6',
    date: '2025-06',
    doi: '10.1063/5.0178542',
    pdf: 'https://arxiv.org/pdf/2112.02573.pdf',
  },
  {
    id: 'colombo-2025-liouville',
    authors: ['L. Colombo', 'M. de León', 'M. Lainz', 'A. López-Gordón'],
    title: 'Liouville-Arnold theorem for homogeneous symplectic and contact Hamiltonian systems',
    venue: 'Geom. Mech.',
    volume: '02',
    issue: '03',
    pages: '275–307',
    date: '2025',
    doi: '10.1142/S2972458925400039',
    pdf: 'https://arxiv.org/pdf/2302.12061',
  },
  {
    id: 'colombo-2024-hj',
    authors: ['L. Colombo', 'M. de León', 'M. E. Eyrea Irazú', 'A. López-Gordón'],
    title: 'Hamilton-Jacobi theory for nonholonomic and forced hybrid mechanical systems',
    venue: 'Geom. Mech.',
    volume: '01',
    issue: '02',
    date: '2024-07',
    doi: '10.1142/S2972458924500059',
    pdf: 'https://arxiv.org/pdf/2211.06252',
  },
  {
    id: 'deleon-2024-nonholonomic',
    authors: ['M. de León', 'M. Lainz', 'A. López-Gordón', 'J. C. Marrero'],
    title: 'A new perspective on nonholonomic brackets and Hamilton-Jacobi theory',
    venue: 'J. Geom. Phys.',
    volume: '198',
    pages: '105116',
    singlePage: true,
    date: '2024-02',
    doi: '10.1016/j.geomphys.2024.105116',
    pdf: 'https://www.sciencedirect.com/science/article/pii/S0393044024000172/pdfft?md5=e816932833bc873cedd448e4836771a9&pid=1-s2.0-S0393044024000172-main.pdf',
  },
  {
    id: 'gaset-2023-contact',
    authors: ['J. Gaset', 'A. López-Gordón', 'X. Rivas'],
    title: 'Symmetries, conservation and dissipation in time-dependent contact systems',
    venue: 'Fortschr. Phys.',
    volume: '71',
    issue: '8–9',
    pages: '2300048',
    singlePage: true,
    date: '2023-05',
    doi: '10.1002/prop.202300048',
    pdf: 'https://onlinelibrary.wiley.com/doi/epdf/10.1002/prop.202300048',
  },
  {
    id: 'deleon-2023-hj-contact',
    authors: ['M. de León', 'M. Lainz', 'A. López-Gordón', 'X. Rivas'],
    title: 'Hamilton-Jacobi theory and integrability for autonomous and non-autonomous contact systems',
    venue: 'J. Geom. Phys.',
    volume: '187',
    pages: '104787',
    singlePage: true,
    date: '2023-02',
    doi: '10.1016/j.geomphys.2023.104787',
    pdf: 'https://www.sciencedirect.com/science/article/pii/S0393044023000396/pdfft?md5=0bec355bc6416b861567143249897a9c&pid=1-s2.0-S0393044023000396-main.pdf',
  },
  {
    id: 'colombo-2022-impulsive',
    authors: ['L. J. Colombo', 'M. de León', 'A. López-Gordón'],
    title: 'Contact Lagrangian systems subject to impulsive constraints',
    venue: 'J. Phys. A: Math. Theor.',
    volume: '55',
    issue: '42',
    pages: '425203',
    singlePage: true,
    date: '2022-10',
    doi: '10.1088/1751-8121/ac96de',
    pdf: 'https://arxiv.org/pdf/2206.11702.pdf',
  },
  {
    id: 'deleon-2022-discrete-hj',
    authors: ['M. de León', 'M. Lainz', 'A. López-Gordón'],
    title: 'Discrete Hamilton–Jacobi theory for systems with external forces',
    venue: 'J. Phys. A: Math. Theor.',
    volume: '55',
    issue: '20',
    pages: '205201',
    singlePage: true,
    date: '2022-03',
    doi: '10.1088/1751-8121/ac6240',
    pdf: 'https://arxiv.org/pdf/2110.14431.pdf',
  },
  {
    id: 'deleon-2022-geom-hj',
    authors: ['M. de León', 'M. Lainz', 'A. López-Gordón'],
    title: 'Geometric Hamilton–Jacobi theory for systems with external forces',
    venue: 'J. Math. Phys.',
    volume: '63',
    issue: '2',
    pages: '022901',
    singlePage: true,
    date: '2022-02',
    doi: '10.1063/5.0073214',
    pdf: 'https://pubs.aip.org/aip/jmp/article-pdf/doi/10.1063/5.0073214/16560792/022901_1_online.pdf',
  },
  {
    id: 'deleon-2021-symmetries',
    authors: ['M. de León', 'M. Lainz', 'A. López-Gordón'],
    title: 'Symmetries, constants of the motion, and reduction of mechanical systems with external forces',
    venue: 'J. Math. Phys.',
    volume: '62',
    issue: '4',
    pages: '042901',
    singlePage: true,
    date: '2021-04',
    doi: '10.1063/5.0045073',
    pdf: 'https://arxiv.org/pdf/2101.09036.pdf',
  },
];

export const CONFERENCE_PAPERS: Publication[] = [
  {
    id: 'colombo-2025-gsi-hybrid',
    authors: ['L. Colombo', 'M. E. Eyrea Irazú', 'M. E. García', 'A. López-Gordón', 'M. Zuccalli'],
    title: 'Reduction of hybrid Hamiltonian systems with non-equivariant momentum maps',
    venue: 'Geometric Science of Information',
    venuePrefix: { en: 'in', es: 'en', pl: 'w:' },
    extraVenue: {
      en: 'F. Nielsen and F. Barbaresco, Eds., Cham: Springer Nature Switzerland',
      es: 'F. Nielsen y F. Barbaresco, Eds., Cham: Springer Nature Switzerland',
      pl: 'F. Nielsen i F. Barbaresco, red., Cham: Springer Nature Switzerland',
    },
    pages: '303–310',
    date: '2025-10',
    doi: '10.1007/978-3-032-03924-8_31',
    pdf: 'https://arxiv.org/pdf/2503.22290',
  },
  {
    id: 'colombo-2025-gsi-biham',
    authors: ['L. Colombo', 'M. de León', 'M. E. Eyrea Irazú', 'A. López-Gordón'],
    title: 'Homogeneous bi-Hamiltonian structures and integrable contact systems',
    venue: 'Geometric Science of Information',
    venuePrefix: { en: 'in', es: 'en', pl: 'w:' },
    extraVenue: {
      en: 'F. Nielsen and F. Barbaresco, Eds., Cham: Springer Nature Switzerland',
      es: 'F. Nielsen y F. Barbaresco, Eds., Cham: Springer Nature Switzerland',
      pl: 'F. Nielsen i F. Barbaresco, red., Cham: Springer Nature Switzerland',
    },
    pages: '30–39',
    date: '2025-10',
    doi: '10.1007/978-3-032-03924-8_4',
    pdf: 'https://arxiv.org/pdf/2502.17269',
  },
  {
    id: 'lopezgordon-2024-lhmnc',
    authors: ['A. López-Gordón', 'L. J. Colombo'],
    title: 'On the integrability of hybrid Hamiltonian systems',
    venue: '8th IFAC Workshop on Lagrangian and Hamiltonian Methods for Nonlinear Control (LHMNC 2024)',
    extraVenue: {
      en: 'IFAC-PapersOnLine, vol. 58, no. 6',
      es: 'IFAC-PapersOnLine, vol. 58, núm. 6',
      pl: 'IFAC-PapersOnLine, t. 58, nr 6',
    },
    pages: '83–88',
    date: '2024',
    doi: '10.1016/j.ifacol.2024.08.261',
    pdf: 'https://www.sciencedirect.com/science/article/pii/S2405896324010036/pdf?md5=223946ac5141d6a9cecb51a20e4bcbf0&pid=1-s2.0-S2405896324010036-main.pdf',
  },
  {
    id: 'deleon-2023-gsi-eden',
    authors: ['M. de León', 'M. Lainz', 'A. López-Gordón', 'J. C. Marrero'],
    title: 'Nonholonomic brackets: Eden revisited',
    venue: 'Geometric Science of Information (GSI 2023)',
    extraVenue: {
      en: 'Lecture Notes in Computer Science, vol. 14072, Springer, Cham',
      es: 'Lecture Notes in Computer Science, vol. 14072, Springer, Cham',
      pl: 'Lecture Notes in Computer Science, t. 14072, Springer, Cham',
    },
    pages: '105–112',
    date: '2023',
    doi: '10.1007/978-3-031-38299-4_12',
    pdf: 'https://arxiv.org/pdf/2303.03002.pdf',
  },
  {
    id: 'simoes-2023-acc-walking',
    authors: ['A. Anahory Simoes', 'A. López-Gordón', 'A. Bloch', 'L. Colombo'],
    title: 'Discrete Mechanics and Optimal Control for Passive Walking with Foot Slippage',
    venue: '2023 American Control Conference (ACC)',
    extraVenue: {
      en: 'San Diego, CA, USA',
      es: 'San Diego, CA, EE. UU.',
      pl: 'San Diego, CA, USA',
    },
    pages: '4587–4592',
    date: '2023',
    doi: '10.23919/ACC55779.2023.10156020',
    pdf: 'https://arxiv.org/pdf/2209.14255',
  },
  {
    id: 'lopezgordon-2023-acc-herglotz',
    authors: ['A. López-Gordón', 'L. Colombo', 'M. de León'],
    title: 'Nonsmooth Herglotz variational principle',
    venue: '2023 American Control Conference (ACC)',
    extraVenue: {
      en: 'San Diego, CA, USA',
      es: 'San Diego, CA, EE. UU.',
      pl: 'San Diego, CA, USA',
    },
    pages: '3376–3381',
    date: '2023',
    doi: '10.23919/ACC55779.2023.10156228',
    pdf: 'https://arxiv.org/pdf/2208.02033.pdf',
  },
  {
    id: 'eyrea-2022-ecc',
    authors: ['M. E. Eyrea Irazú', 'A. López-Gordón', 'L. J. Colombo', 'M. de León'],
    title: 'Hybrid Routhian reduction for simple hybrid forced Lagrangian systems',
    venue: '2022 European Control Conference (ECC)',
    extraVenue: {
      en: 'London, United Kingdom',
      es: 'Londres, Reino Unido',
      pl: 'Londyn, Wielka Brytania',
    },
    pages: '345–350',
    date: '2022',
    doi: '10.23919/ECC55457.2022.9838077',
    pdf: 'https://arxiv.org/pdf/2202.08588.pdf',
  },
];

export const THESES: Thesis[] = [
  {
    id: 'phd-thesis',
    degree: {
      en: 'PhD Thesis',
      es: 'Tesis doctoral',
      pl: 'Praca doktorska',
    },
    title: 'The geometry of dissipation',
    institution: {
      en: 'Universidad Autónoma de Madrid',
      es: 'Universidad Autónoma de Madrid',
      pl: 'Uniwersytet Autonomiczny w Madrycie',
    },
    date: '2024-09',
    arxiv: '2409.11947',
    arxivCat: 'math-ph',
    pdf: 'https://arxiv.org/pdf/2409.11947.pdf',
  },
  {
    id: 'msc-thesis',
    degree: {
      en: "Master's Thesis",
      es: 'Trabajo de Fin de Máster',
      pl: 'Praca magisterska',
    },
    title: 'The geometry of Rayleigh dissipation',
    institution: {
      en: 'Universidad Autónoma de Madrid',
      es: 'Universidad Autónoma de Madrid',
      pl: 'Uniwersytet Autonomiczny w Madrycie',
    },
    date: '2021-07',
    arxiv: '2107.03780',
    arxivCat: 'physics.class-ph',
    pdf: 'https://arxiv.org/pdf/2107.03780.pdf',
  },
  {
    id: 'bsc-thesis',
    degree: {
      en: "Bachelor's Thesis",
      es: 'Trabajo de Fin de Grado',
      pl: 'Praca licencjacka',
    },
    title: 'Integrability, chaos and entanglement in quantum systems',
    institution: {
      en: 'Universidad Complutense de Madrid',
      es: 'Universidad Complutense de Madrid',
      pl: 'Uniwersytet Complutense w Madrycie',
    },
    date: '2020-07',
    doi: '10.13140/RG.2.2.24773.88809',
    pdf: '/papers/A_L_Gordon_Entanglement_XX_model.pdf',
  },
];

export const COLLABORATORS: Collaborator[] = [
  {
    name: 'Jaime Bajo Da Costa',
    url: 'https://scholar.google.com/citations?user=Z1krICUAAAAJ&hl=en',
    affiliation: {
      en: "Master's student at ETH Zürich, Switzerland",
      es: 'Estudiante de máster en la ETH Zürich, Suiza',
      pl: 'Student studiów magisterskich na ETH Zürich, Szwajcaria',
    },
  },
  {
    name: 'Leonardo Jesús Colombo',
    url: 'https://sites.google.com/view/leonardojcolombo',
    affiliation: {
      en: 'Centre for Automation and Robotics (CSIC), Spain',
      es: 'Centro de Automática y Robótica (CSIC), España',
      pl: 'Centrum Automatyki i Robotyki (CSIC), Hiszpania',
    },
  },
  {
    name: 'Manuel de León Rodríguez',
    url: 'https://www.icmat.es/people/mdeleon/',
    affiliation: {
      en: 'Institute of Mathematical Sciences (CSIC) and Royal Academy of Sciences, Madrid, Spain',
      es: 'Instituto de Ciencias Matemáticas (CSIC) y Real Academia de Ciencias, Madrid, España',
      pl: 'Instytut Nauk Matematycznych (CSIC) oraz Hiszpańska Królewska Akademia Nauk, Madryt, Hiszpania',
    },
  },
  {
    name: 'Javier de Lucas Araujo',
    url: 'https://www.fuw.edu.pl/~delucas/',
    affiliation: {
      en: 'Department of Mathematical Methods in Physics, University of Warsaw, Poland',
      es: 'Departamento de Métodos Matemáticos de la Física, Universidad de Varsovia, Polonia',
      pl: 'Katedra Metod Matematycznych Fizyki, Uniwersytet Warszawski, Polska',
    },
  },
  {
    name: 'María Emma Eyrea Irazú',
    url: 'https://scholar.google.com/citations?user=lWbI4BwAAAAJ&hl=es',
    affiliation: {
      en: 'CONICET–CMaLP–Dept. of Mathematics, UNLP, Argentina',
      es: 'CONICET–CMaLP–Dpto. de Matemática, UNLP, Argentina',
      pl: 'Katedra Matematyki, Uniwersytet w La Placie (UNLP), Argentyna',
    },
  },
  {
    name: 'Jordi Gaset Rifà',
    url: 'https://www.cunef.edu/gaset-rifa-jordi/',
    affiliation: {
      en: 'Department of Mathematics, CUNEF University, Madrid, Spain',
      es: 'Departamento de Matemáticas, Universidad CUNEF, Madrid, España',
      pl: 'Katedra Matematyki, Uniwersytet CUNEF, Madryt, Hiszpania',
    },
  },
  {
    name: 'Janusz Roman Grabowski',
    url: 'https://www.impan.pl/~jagrab/',
    affiliation: {
      en: 'Institute of Mathematics of the Polish Academy of Sciences, Warsaw, Poland',
      es: 'Instituto de Matemáticas de la Academia Polaca de Ciencias, Varsovia, Polonia',
      pl: 'Instytut Matematyczny Polskiej Akademii Nauk, Warszawa, Polska',
    },
  },
  {
    name: 'Luis Alberto Ibort Latre',
    url: 'https://www.icmat.es/people/alberto-ibort-2/',
    affiliation: {
      en: 'Universidad Carlos III de Madrid and Institute of Mathematical Sciences, Madrid, Spain',
      es: 'Universidad Carlos III de Madrid e Instituto de Ciencias Matemáticas, Madrid, España',
      pl: 'Uniwersytet Karola III oraz Instytut Nauk Matematycznych, Madryt, Hiszpania',
    },
  },
  {
    name: 'Rubén Izquierdo López',
    url: 'https://rubenizquierdolopez.github.io/',
    affiliation: {
      en: 'Institute of Mathematical Sciences (CSIC), Madrid, Spain',
      es: 'Instituto de Ciencias Matemáticas (CSIC), Madrid, España',
      pl: 'Instytut Nauk Matematycznych (CSIC), Madryt, Hiszpania',
    },
  },
  {
    name: 'Víctor Manuel Jiménez Morales',
    url: 'https://portalcientifico.uned.es/investigadores/274649/detalle/',
    affiliation: {
      en: 'Dept. of Fundamental Mathematics, National Univ. of Distance Education (UNED), Madrid, Spain',
      es: 'Dpto. de Matemáticas Fundamentales, Universidad Nacional de Educación a Distancia (UNED), Madrid, España',
      pl: 'Katedra Matematyki Fundamentalnej, Narodowy Uniwersytet Kształcenia na Odległość (UNED), Madryt, Hiszpania',
    },
  },
  {
    name: 'Manuel Lainz Valcázar',
    url: 'https://www.cunef.edu/claustro-e-investigacion/lainz-valcazar-manuel/',
    affiliation: {
      en: 'Department of Mathematics, CUNEF University, Madrid, Spain',
      es: 'Departamento de Matemáticas, Universidad CUNEF, Madrid, España',
      pl: 'Katedra Matematyki, Uniwersytet CUNEF, Madryt, Hiszpania',
    },
  },
  {
    name: 'Juan Carlos Marrero González',
    url: 'https://wp.ull.es/jcmarrer/',
    affiliation: {
      en: 'Dept. of Mathematics, Statistics and Operational Research, Univ. de La Laguna, Spain',
      es: 'Dpto. de Matemáticas, Estadística e Investigación Operativa, Univ. de La Laguna, España',
      pl: 'Katedra Matematyki, Statystyki i Badań Operacyjnych, Uniwersytet w La Lagunie, Hiszpania',
    },
  },
  {
    name: 'Xavier Rivas Guijarro',
    url: 'http://xrivas.com/',
    affiliation: {
      en: "Dept. d'Enginyeria Informàtica i Matemàtiques, Universitat Rovira i Virgili, Tarragona, Spain",
      es: "Dept. d'Enginyeria Informàtica i Matemàtiques, Universitat Rovira i Virgili, Tarragona, España",
      pl: "Katedra Inżynierii Informatycznej i Matematyki, Uniwersytet Rovira i Virgili, Tarragona, Hiszpania",
    },
  },
  {
    name: 'Nicola Sansonetto',
    url: 'https://sites.google.com/site/niksanson/',
    affiliation: {
      en: 'Department of Computer Science, University of Verona, Italy',
      es: 'Departamento de Informática, Universidad de Verona, Italia',
      pl: 'Katedra Informatyki, Uniwersytet w Weronie, Włochy',
    },
  },
  {
    name: 'María Cristina Sardón Muñoz',
    url: 'https://scholar.google.com/citations?user=pbe8LmIAAAAJ&hl=es',
    affiliation: {
      en: 'Technical University of Madrid (UPM), Spain',
      es: 'Universidad Politécnica de Madrid (UPM), España',
      pl: 'Politechnika w Madrycie (UPM), Hiszpania',
    },
  },
  {
    name: 'Bartosz Maciej Zawora',
    url: 'https://bmzawora.github.io/',
    affiliation: {
      en: 'Department of Mathematics, KU Leuven, Belgium',
      es: 'Departamento de Matemáticas, KU Leuven, Bélgica',
      pl: 'Katedra Matematyki, KU Leuven, Belgia',
    },
  },
  {
    name: 'Xuefeng Zhao',
    url: 'https://www.researchgate.net/profile/Xuefeng-Zhao-12',
    affiliation: {
      en: 'College of Mathematics, Jilin University, Changchun, China',
      es: 'Facultad de Matemáticas, Universidad de Jilin, Changchun, China',
      pl: 'Wydział Matematyki, Uniwersytet Jilin, Changchun, Chiny',
    },
  },
];

export function buildBibtex(pub: Publication, type: 'article' | 'inproceedings' | 'misc'): string {
  const year = pub.date.slice(0, 4);
  const lines = [
    `@${type}{${pub.id},`,
    `  author = {${pub.authors.join(' and ')}},`,
    `  title = {{${pub.title}}},`,
  ];
  if (pub.venue) {
    lines.push(`  ${type === 'inproceedings' ? 'booktitle' : 'journal'} = {${pub.venue}},`);
  }
  if (pub.volume) lines.push(`  volume = {${pub.volume}},`);
  if (pub.issue) lines.push(`  number = {${pub.issue}},`);
  if (pub.pages) lines.push(`  pages = {${pub.pages.replace('–', '--')}},`);
  lines.push(`  year = {${year}},`);
  if (pub.doi) lines.push(`  doi = {${pub.doi}},`);
  if (pub.arxiv) {
    lines.push(`  eprint = {${pub.arxiv}},`);
    lines.push(`  archivePrefix = {arXiv},`);
    if (pub.arxivCat) lines.push(`  primaryClass = {${pub.arxivCat}},`);
  }
  lines.push('}');
  return lines.join('\n');
}
