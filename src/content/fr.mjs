export default {
  lang: 'fr',
  title: 'Aurélien Leloup — CV',

  roleStrong: 'Ingénieur Logiciel Senior',
  roleSpan: 'Java · Angular · Certifié AWS',
  summaryBold1: "Je conçois et développe des logiciels de bout en bout,",
  summaryText: "de l'infrastructure cloud à l'interface utilisateur. Dix ans d'expérience en Java, Node.js, Angular, Vue et Svelte, souvent sur des projets déjà lancés, avec des livraisons dès les premières semaines. Certifié AWS Solutions Architect : je conçois et déploie l'infrastructure sur laquelle tourne mon code, et j'ai enseigné le cloud computing à des étudiants de Master.",

  location: 'Copenhague, Danemark',
  phone: '+33 6 59 57 24 32',

  sContact: 'Contact',
  sSkills: 'Compétences',
  sLanguages: 'Langues',
  sCertifications: 'Certifications',
  sEducation: 'Formation',
  sInvolvement: 'Expériences annexes',

  languages: [
    { name: 'Français', level: 'NATIF' },
    { name: 'Anglais',  level: 'C1 · TOEIC' },
    { name: 'Danois',   level: 'B2 · PD3' },
    { name: 'Allemand', level: 'A2' },
  ],

  certifications: [
    { year: '2024', title: 'Amazon Web Services', sub: 'Solutions Architect — Associate' },
  ],

  education: [
    { year: '2011 — 2016', title: 'INSA Toulouse', sub: "Diplôme d'ingénieur · Informatique & Réseaux" },
  ],

  involvement: [
    { year: '2026 — Présent', title: 'La French Tech Copenhagen', sub: 'Ambassadeur tech · contributeur site web' },
    { year: '2024 — 2025',    title: 'EPSI',                      sub: 'Chargé de cours Cloud Computing · M1 AWS, Docker, Kubernetes' },
    { year: '2021 — 2023',    title: 'Medium · @AurelienLeloup',  sub: 'Auteur technique · AWS, serverless, front-end' },
  ],

  experienceTitle: 'Expérience professionnelle',

  jobs: [
    {
      flagship: true,
      period: '2025 — Présent',
      total: 'en cours',
      company: 'Keylane',
      jobTitle: 'Ingénieur Logiciel — Paiements & Flux Financiers',
      context: "Plexus est une plateforme d'administration de retraites pour les marchés néerlandais, danois et norvégien. L'équipe MoneyFlow en gère tous les mouvements financiers.",
      tasks: [
        "Mise en place du flux monétaire norvégien de bout en bout, ouvrant le troisième marché de la plateforme",
        "Intégration des numéros KID pour réconcilier les paiements entrants",
        "Respect d'exigences strictes d'auditabilité et d'intégrité transactionnelle",
      ],
      stackBold: 'Java',
      stackRest: '· GWT · TestNG · Services financiers · MS SQL',
    },
    {
      period: '2022 — 2024',
      total: '2 ans 6 mois',
      company: 'Syngenta',
      jobTitle: 'Développeur Full-Stack & AWS DevOps',
      context: "GASEL est une plateforme de sélection génomique qui accélère la R&D semencière de Syngenta.",
      tasks: [
        "Conception et développement de toute la plateforme en autonomie, de l'infrastructure cloud à l'UI",
        "Création d'une architecture AWS serverless multi-comptes avec CDK et CI/CD CodePipeline",
        "Tests d'intégration sur de vrais services AWS en local via LocalStack",
        "Migration d'autres applications legacy vers Fargate / ECS avec CloudFormation",
      ],
      stackBold: 'AWS',
      stackRest: '· Java · Micronaut · Svelte · CDK · PostgreSQL · LocalStack',
    },
    {
      period: '2020 — 2024',
      total: '4 ans 11 mois',
      company: 'Osteopratic',
      jobTitle: 'Tech Lead à temps partiel',
      context: "Osteopratic est la première application de réservation dédiée aux ostéopathes en France, avec appli mobile, back-office et site WordPress.",
      tasks: [
        "Construction du back-office Angular / Spring from scratch",
        "Refonte du calcul des disponibilités pour la performance mobile",
        "Intégration d'un module de réservation Vue dans le site WordPress",
        "Gestion de la CI/CD et du déploiement VPS",
      ],
      stackBold: 'Angular',
      stackRest: '· Java · Spring · Vue · Ionic · Firebase · Node.js',
    },
    {
      period: '2022',
      total: '6 mois',
      company: 'Air Liquide',
      jobTitle: 'Développeur Front-end Angular',
      context: "BPM est un outil interne qui visualise et simule la rentabilité des bassins industriels d'Air Liquide.",
      tasks: [
        "Développement du front-end à partir de maquettes Figma, avec NGRX et mocking complet des APIs",
        "Création d'une bibliothèque Storybook et de graphiques D3.js sur-mesure",
      ],
      stackBold: 'Angular',
      stackRest: '· NGRX · Storybook · D3.js',
    },
    {
      period: '2021',
      total: '6 mois',
      company: 'Bimpli (Natixis / BPCE)',
      jobTitle: 'Dév. Full Stack Java / Angular',
      context: "Sitiz est une plateforme de gestion de chèques-restaurant.",
      tasks: [
        "Développement d'interfaces Angular avec cache côté client",
        "Création d'APIs Java sécurisées exposées via Axway API Gateway",
      ],
      stackBold: 'Java',
      stackRest: '· Angular · Axway API Gateway · Oracle SQL',
    },
    {
      period: '2020 — 2021',
      total: '11 mois',
      company: 'Orange Wholesale',
      jobTitle: 'Dév. Full Stack Java / Angular',
      context: "Gr@ce Exchange est une plateforme du programme national de déploiement de la fibre publique (RIP).",
      tasks: [
        "Développement du front-end Angular et du back-end Spring",
        "Gestion globale des erreurs et tests end-to-end Cucumber",
      ],
      stackBold: 'Java',
      stackRest: '· Angular · Spring · Cucumber · PostgreSQL',
    },
    {
      period: '2020',
      total: '8 mois',
      company: 'Open Airlines',
      jobTitle: 'Développeur Full Stack',
      context: "SkyBreathe est un SaaS d'efficacité carburant pour compagnies aériennes.",
      tasks: [
        "Migration du front-end de Backbone.js vers Angular, avec uploads de fichiers volumineux via GCS",
        "Maintenance du back-end Java / Kotlin",
      ],
      stackBold: 'Java',
      stackRest: '· Kotlin · Angular · GCP · Spring · Backbone.js',
    },
    {
      period: '2016 — 2019',
      total: '3 ans 5 mois',
      company: 'Quadran',
      jobTitle: 'Tech Lead',
      context: "appYuser est un SaaS fondé sur appYdex, le standard de mesure UX de Quadran.",
      tasks: [
        "Co-création d'appYdex, devenu la méthodologie centrale de Quadran",
        "Pilotage du développement full-stack Java / AngularJS et mentorat de l'équipe",
        "Exploitation d'un cluster MongoDB on-premise répliqué et shardé",
        "Audits de performance web et intégrations CDN Akamai pour des grands comptes",
      ],
      stackBold: 'Java',
      stackRest: '· Spring · AngularJS · MongoDB · Akamai',
    },
  ],
};
