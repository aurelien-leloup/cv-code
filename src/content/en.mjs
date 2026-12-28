export default {
  lang: 'en',
  title: 'Aurélien Leloup — Resume',

  roleStrong: 'Senior Software Engineer',
  roleSpan: 'Java · Angular · AWS Certified',
  summaryBold1: "I build software end to end,",
  summaryText: "from the cloud infrastructure to the user interface. Ten years across Java, Node.js, Angular, Vue and Svelte, often joining projects under way and delivering within the first weeks. AWS Certified Solutions Architect: I design and deploy the infrastructure my code runs on, and I've taught cloud computing to graduate students.",

  location: 'Copenhagen, Denmark',
  phone: '+45 71 53 41 89',

  sContact: 'Contact',
  sSkills: 'Skills',
  sLanguages: 'Languages',
  sCertifications: 'Certifications',
  sEducation: 'Education',
  sInvolvement: 'Additional experiences',

  languages: [
    { name: 'French',  level: 'NATIVE' },
    { name: 'English', level: 'C1 · TOEIC' },
    { name: 'Danish',  level: 'B2 · PD3' },
    { name: 'German',  level: 'A2' },
  ],

  certifications: [
    { year: '2024', title: 'Amazon Web Services', sub: 'Solutions Architect — Associate' },
  ],

  education: [
    { year: '2011 — 2016', title: 'INSA Toulouse', sub: 'Master of Engineering · Computer Science & Networks' },
  ],

  involvement: [
    { year: '2026 — Present', title: 'La French Tech Copenhagen', sub: 'Tech Ambassador · website contributor' },
    { year: '2024 — 2025',   title: 'EPSI',                      sub: 'Cloud Computing Lecturer · M1 AWS, Docker, Kubernetes' },
    { year: '2021 — 2023',   title: 'Medium · @AurelienLeloup',  sub: 'Tech Writer · AWS, serverless, front-end' },
  ],

  experienceTitle: 'Professional experience',

  jobs: [
    {
      flagship: true,
      period: '2025 — Present',
      total: 'ongoing',
      company: 'Keylane',
      jobTitle: 'Software Engineer - Payments & Money Movement',
      context: "Plexus is a pension administration platform for the Dutch, Danish and Norwegian markets. The MoneyFlow team owns all of its money movements.",
      tasks: [
        "Built the Norwegian trading flow end-to-end, opening the platform's third market",
        "Led the KID number integration that reconciles incoming payments with member accounts",
        "Work to strict auditability, transactional integrity and regulatory reporting standards",
      ],
      stackBold: 'Java',
      stackRest: '· GWT · TestNG · Financial services · MS SQL',
    },
    {
      period: '2022 — 2024',
      total: '2 years 6 months',
      company: 'Syngenta',
      jobTitle: 'Full-Stack Developer & AWS DevOps',
      context: "GASEL is a genomic-selection platform that accelerates Syngenta's seed-breeding R&D.",
      tasks: [
        "Designed and built the entire platform alone, from cloud infrastructure to UI",
        "Created a multi-account serverless AWS architecture with CDK and CodePipeline CI/CD",
        "Set up integration tests running real AWS services locally via LocalStack",
        "Migrated other legacy applications onto Fargate / ECS with CloudFormation",
      ],
      stackBold: 'AWS',
      stackRest: '· Java · Micronaut · Svelte · CDK · PostgreSQL · LocalStack',
    },
    {
      period: '2020 — 2024',
      total: '4 years 11 months',
      company: 'Osteopratic',
      jobTitle: 'Part-time Tech Lead',
      context: "Osteopratic is France's first booking app dedicated to osteopaths, with a mobile app, a back-office and a WordPress site.",
      tasks: [
        "Built the Angular / Spring back-office from scratch",
        "Redesigned the availability algorithm to improve mobile performance",
        "Embedded a Vue booking module into the WordPress site",
        "Owned CI/CD and VPS deployment across the full stack",
      ],
      stackBold: 'Angular',
      stackRest: '· Java · Spring · Vue · Ionic · Firebase · Node.js',
    },
    {
      period: '2022',
      total: '6 months',
      company: 'Air Liquide',
      jobTitle: 'Front-end Angular Developer',
      context: "BPM is an internal dashboard that visualizes and simulates the profitability of Air Liquide's industrial basins.",
      tasks: [
        "Built the front-end from Figma designs, with NGRX state and full API mocking",
        "Created a Storybook component library and custom D3.js charts",
      ],
      stackBold: 'Angular',
      stackRest: '· NGRX · Storybook · D3.js',
    },
    {
      period: '2021',
      total: '6 months',
      company: 'Bimpli (Natixis / BPCE)',
      jobTitle: 'Full-Stack Java / Angular Developer',
      context: "Sitiz is a platform for managing employee meal-voucher programs.",
      tasks: [
        "Built Angular interfaces with client-side caching",
        "Developed secure Java APIs exposed via Axway API Gateway",
      ],
      stackBold: 'Java',
      stackRest: '· Angular · Axway API Gateway · Oracle SQL',
    },
    {
      period: '2020 — 2021',
      total: '11 months',
      company: 'Orange Wholesale',
      jobTitle: 'Full-Stack Java / Angular Developer',
      context: "Gr@ce Exchange is a platform for France's national public-fiber program (RIP).",
      tasks: [
        "Developed the Angular front-end and the Spring back-end",
        "Added a global error-handling layer and Cucumber end-to-end tests",
      ],
      stackBold: 'Java',
      stackRest: '· Angular · Spring · Cucumber · PostgreSQL',
    },
    {
      period: '2020',
      total: '8 months',
      company: 'Open Airlines',
      jobTitle: 'Full-Stack Developer',
      context: "SkyBreathe is a SaaS that helps airlines improve their fuel efficiency.",
      tasks: [
        "Migrated the front-end from Backbone.js to Angular, with large-file uploads via GCS",
        "Maintained the Java / Kotlin back-end",
      ],
      stackBold: 'Java',
      stackRest: '· Kotlin · Angular · GCP · Spring · Backbone.js',
    },
    {
      period: '2016 — 2019',
      total: '3 years 5 months',
      company: 'Quadran',
      jobTitle: 'Tech Lead',
      context: "appYuser is a SaaS platform built on appYdex, Quadran's own UX measurement standard.",
      tasks: [
        "Co-created appYdex, which became the company's core methodology",
        "Led full-stack Java / AngularJS development and mentored the engineering team",
        "Operated a replicated and sharded on-premise MongoDB cluster",
        "Delivered web-performance audits and Akamai CDN integrations for enterprise clients",
      ],
      stackBold: 'Java',
      stackRest: '· Spring · AngularJS · MongoDB · Akamai',
    },
  ],
};
