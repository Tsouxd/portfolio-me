import galaxie from './assets/projects/village-du-code-galaxie.webp'
import village from './assets/projects/village-du-code-village.webp'
import defi from './assets/projects/village-du-code-defi.webp'
import personnage from './assets/projects/village-du-code-personnage.webp'
import connexion from './assets/projects/village-du-code-connexion.webp'
import studioPlayground from './assets/projects/agent-studio-playground.webp'
import studioEditor from './assets/projects/agent-studio-studio.webp'
import studioLogin from './assets/projects/agent-studio-connexion.webp'

export const profile = {
  name: 'Tojo Manantsoa Mampionona Rakotoson',
  short: 'Tojo',
  role: 'Développeur Backend',
  email: 'tsourakotoson0@gmail.com',
  phone: '+261 34 64 16 566',
  // numéro au format international, sans « + » ni espaces (format attendu par wa.me)
  whatsapp: '261346416566',
  city: 'Ampahibe, Antananarivo',
  github: 'https://github.com/Tsouxd',
  summary:
    "Développeur backend diplômé d'un Master en informatique, j'ai conçu et déployé des applications web (Symfony, Python/Flask) et automatisé des échanges de données via des API. À l'aise avec Vue.js et React pour le frontend, je privilégie des solutions fiables et adaptées aux besoins réels des utilisateurs.",
  cv: `${import.meta.env.BASE_URL}cv-tojo-rakotoson.pdf`,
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

export type Project = {
  name: string
  tagline: string
  description: string
  highlights: string[]
  stack: string[] // laisse [] tant que la liste n'est pas remplie : rien ne s'affiche
  images: { src: string; alt: string; caption: string }[]
  demo?: string // lien vers le projet en ligne
  repo?: string // lien GitHub du projet
}

export const projects: Project[] = [
  {
    name: 'Le Village du Code',
    tagline: 'Apprendre à programmer en explorant un monde 3D',
    description:
      "Une plateforme d'apprentissage gamifiée : on choisit un langage sur une galaxie de planètes, on explore ses villages en 3D, puis on entre dans les maisons pour résoudre des défis de code directement dans un éditeur intégré.",
    highlights: [
      '5 mondes (Python, JavaScript, PHP, TypeScript, Ruby) et 180 défis',
      'Tests visibles pour s’entraîner, tests cachés vérifiés à la soumission',
      'Points d’XP et progression sauvegardée sur le compte, retrouvée sur tous les appareils',
      'Un héros 3D personnalisable (corpulence, peau, yeux, coiffure) avec aperçu en direct',
    ],
    stack: [], // ex. ['React', 'Three.js', 'Flask'] : à compléter avec la vraie stack
    images: [
      { src: galaxie, alt: 'La galaxie du Village du Code avec les cinq planètes-langages', caption: 'La galaxie' },
      { src: village, alt: 'Le village de la Prairie en 3D, avec une maison et un chemin', caption: 'Un village' },
      { src: defi, alt: 'Un défi Python avec l’énoncé, les tests visibles et l’éditeur de code', caption: 'Un défi' },
      { src: personnage, alt: 'L’écran de personnalisation du héros : corpulence, peau, yeux et coiffure, avec aperçu 3D', caption: 'Ton personnage' },
      { src: connexion, alt: 'L’écran de connexion du Village du Code, avec l’illustration des trois maisons', caption: 'Connexion' },
    ],
    // demo: 'https://...',
    // repo: 'https://github.com/Tsouxd/...',
  },
  {
    name: 'LangChain AI Agent Studio',
    tagline: 'Créer, configurer et tester ses propres agents IA',
    description:
      "Une plateforme pour concevoir des agents IA branchés sur Gemini : on définit son rôle, son modèle et ses outils dans le Studio, puis on le teste en direct dans un Playground de chat où l'on suit chaque appel d'outil en temps réel.",
    highlights: [
      'Deux modes : agent conversationnel (ReAct) ou agent autonome qui planifie en plusieurs étapes et demande validation avant le rapport final',
      'Outils LangChain intégrés : scraping et crawl de sites web, calculatrice, date courante, et agents modèles prêts à l’emploi',
      'Pool de 10 clés Gemini en rotation, avec bascule automatique de clé ou de modèle en cas de quota dépassé',
      'Réponses en streaming (SSE), authentification sécurisée et limitation de débit',
    ],
    stack: ['FastAPI', 'LangChain', 'LangGraph', 'Gemini', 'PostgreSQL', 'React', 'TypeScript'],
    images: [
      { src: studioPlayground, alt: 'Le Playground du LangChain AI Agent Studio avec un agent autonome de veille web', caption: 'Le Playground' },
      { src: studioEditor, alt: 'Le Studio : formulaire de création d’un agent avec modèle, température et outils', caption: 'Le Studio' },
      { src: studioLogin, alt: 'L’écran de connexion du LangChain AI Agent Studio', caption: 'Connexion' },
    ],
    repo: 'https://github.com/Tsouxd/langchain_agent_ia',
  },
]
