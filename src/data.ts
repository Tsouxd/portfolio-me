export const profile = {
  name: 'Tojo Manantsoa Mampionona Rakotoson',
  short: 'Tojo',
  role: 'Développeur Backend',
  email: 'tsourakotoson0@gmail.com',
  phone: '+261 34 64 16 566',
  city: 'Ampahibe, Antananarivo',
  github: 'https://github.com/Tsouxd',
  summary:
    "Développeur backend diplômé d'un Master en informatique, j'ai conçu et déployé des applications web (Symfony, Python/Flask) et automatisé des échanges de données via des API. À l'aise avec Vue.js et React pour le frontend, je privilégie des solutions fiables et adaptées aux besoins réels des utilisateurs.",
}

export type Experience = {
  company: string
  role: string
  place: string
  period: string
  points: string[]
  tags: string[]
}

export const experiences: Experience[] = [
  {
    company: 'DOKATEL',
    role: 'Développeur backend',
    place: 'Antsahavola, Antananarivo',
    period: 'Nov. 2025 – Présent',
    points: [
      "Conception en autonomie d'une application Flask + React qui exporte automatiquement les données de LearnyBox vers Google Sheets via API, avec répartition par onglets : fini la saisie manuelle.",
      'Conteneurisation avec Docker et pipelines CI/CD avec GitHub Actions.',
      "Conception d'une plateforme de gestion de formations en ligne au sein de la police, en collaboration étroite avec les policiers pour des solutions sur mesure.",
    ],
    tags: ['Flask', 'React', 'Docker', 'GitHub Actions', 'API REST'],
  },
  {
    company: 'VoronaAgency',
    role: 'Développeur backend',
    place: 'Tsarahonenana, Antananarivo',
    period: 'Fév. 2025 – Oct. 2025',
    points: [
      'Conception et développement d’applications web sur mesure avec Symfony (backend) et Vue.js (frontend), selon les besoins des clients.',
    ],
    tags: ['Symfony', 'Vue.js', 'PHP'],
  },
  {
    company: 'DSIT',
    role: 'Stagiaire développeur backend',
    place: 'Direction des Systèmes d’Information et des Transmissions, Ampefiloha',
    period: 'Sept. 2023 – Déc. 2023',
    points: ['Stage de développement backend au sein de la direction des systèmes d’information.'],
    tags: ['Backend'],
  },
  {
    company: 'PST',
    role: 'Stagiaire développeur backend',
    place: 'Police Scientifique et Technique, Analakely',
    period: 'Avr. 2023 – Juin 2023',
    points: [
      "Conception, développement et maintenance de l'application « Informatisation des informations sur les criminels » (ICC), avec Symfony.",
      'Gestion des déploiements et des mises à jour de l’application.',
    ],
    tags: ['Symfony', 'Déploiement'],
  },
]

export const skills = [
  { group: 'Langages', color: '#7fa3cc', items: ['Python', 'JavaScript', 'PHP'] },
  { group: 'Frameworks', color: '#e5826a', items: ['Flask', 'Symfony', 'React', 'Vue.js'] },
  { group: 'Bases de données', color: '#86bd78', items: ['PostgreSQL', 'MySQL'] },
  { group: 'Outils', color: '#f2b538', items: ['Git', 'Docker', 'CI/CD', 'API REST', 'Google Cloud Console'] },
]

export const education = [
  { title: 'Master en informatique', school: 'ESMIA, Mahamasina', period: '2023 – 2025' },
  { title: 'Licence en informatique', school: 'ESMIA, Mahamasina', period: '2020 – 2023' },
]

export const languages = [
  { name: 'Malagasy', level: 'Langue maternelle' },
  { name: 'Français', level: 'Courant' },
  { name: 'Anglais', level: 'Technique' },
]

export const interests = ['Technologie', 'Jeux vidéo', 'Voyage']

// Dépôts publics (noms réels). Ajoutez une `desc` pour chacun quand vous voulez.
export const repos: { name: string; desc?: string }[] = [
  { name: 'langchain_agent_ia' },
  { name: 'db-monitor' },
  { name: 'redac_automatisation' },
  { name: 'date-1-synchronisation-wp-flask' },
  { name: 'chatbot_own_files' },
  { name: 'app_oracle_fred' },
  { name: 'Mini-jeu-Flask' },
  { name: 'To-Do-List-test-supabase' },
]
