export type ProjectPreviewTheme =
  | 'cloud'
  | 'lms'
  | 'datascience'
  | 'mobile-3d'
  | 'inventory';

export type ProjectFilterCategory =
  | 'All'
  | 'Kindergarten LMS'
  | 'Data Science'
  | 'Capstone'
  | 'Software Engineering';

export interface ProjectScreenshot {
  src: string;
  caption: string;
  fit?: 'cover' | 'contain';
}

export interface ProjectTech {
  name: string;
  verified: boolean;
}

export interface ProjectItem {
  slug: string;
  indexLabel: string;
  title: string;
  category: string;
  filterCategory: Exclude<ProjectFilterCategory, 'All'>;
  tagline: string;
  overview: string;
  purposeAndObjectives: string[];
  highlights: string[];
  languages: string[];
  technologies: ProjectTech[];
  roleAndContributions: {
    summary: string;
    isPlaceholder: boolean;
    items: string[];
  };
  previewTheme: ProjectPreviewTheme;
  screenshots: ProjectScreenshot[];
  repoUrl: string | null;
  liveUrl: string | null;
  editableFieldsNote: string;
}

export const PROJECT_CATEGORIES: ProjectFilterCategory[] = [
  'All',
  'Kindergarten LMS',
  'Data Science',
  'Capstone',
  'Software Engineering',
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'a-little-step',
    indexLabel: '01',
    title: 'A Little Step (LittleSteps)',
    category: 'Kindergarten Learning Management System',
    filterCategory: 'Kindergarten LMS',
    tagline:
      'A cloud-based kindergarten learning management system designed for preschool learners aged 4–6 and their parents or guardians.',
    overview:
      'LittleSteps is a cloud-based kindergarten learning management system built for preschool children aged 4–6 and their parents or guardians. It brings together 12 weeks of home learning themes, 16 encouraging voice-guided activities led by Pip the Owl, and practical parent learning guides in one child-safe platform.',
    purposeAndObjectives: [
      'Support early childhood education with structured, joyful lessons tailored for 4–6-year-old learners.',
      'Provide interactive, voice-guided learning games and child-friendly visual navigation across devices.',
      'Equip parents and guardians with authentication, home learning themes, and guided progress tracking.',
    ],
    highlights: [
      '12 Weeks of Home Learning Themes & 16 Encouraging Activities',
      'Voice-guided interactive games & Pip the Owl companion for ages 4–6',
      'Parent authentication & child-safe cloud learning management',
      'Responsive, accessible design across desktop, tablet, and mobile',
    ],
    languages: ['TypeScript', 'JavaScript', 'HTML / CSS'],
    technologies: [
      { name: 'Next.js', verified: true },
      { name: 'React', verified: true },
      { name: 'TypeScript', verified: true },
      { name: 'AWS Cloud', verified: true },
      { name: 'Vercel', verified: true },
    ],
    roleAndContributions: {
      summary:
        'Full-Stack Web Developer | Academic Project (2026) — Designed and implemented interactive early childhood activities, authentication flows, and cloud-hosted LMS features.',
      isPlaceholder: false,
      items: [
        'Developed interactive educational activities and child-friendly interfaces for preschool learners aged 4–6.',
        'Implemented user authentication and parent/student engagement features.',
        'Focused on responsive design, accessibility, and reliable cloud deployment.',
      ],
    },
    previewTheme: 'lms',
    screenshots: [
      {
        src: '/assets/projects/littlesteps-preview.jpg',
        caption: 'LittleSteps — Cloud Kindergarten Learning Platform (littlesteps-lms.vercel.app)',
        fit: 'cover',
      },
    ],
    repoUrl: null,
    liveUrl: 'https://littlesteps-lms.vercel.app/',
    editableFieldsNote: 'Live deployment linked directly to littlesteps-lms.vercel.app.',
  },
  {
    slug: 'autovaluate',
    indexLabel: '02',
    title: 'AutoValuate',
    category: 'Data Science',
    filterCategory: 'Data Science',
    tagline:
      'Machine learning-based used-car price prediction and market analytics web application for the Malaysian automotive market.',
    overview:
      'AutoValuate applies supervised machine learning to estimate used-car resale prices and surface empirical market insights across 2,483 verified Malaysian automotive listings. Powered by a Gradient Boosting model served via a FastAPI backend and a Next.js + TypeScript frontend.',
    purposeAndObjectives: [
      'Estimate used-car resale prices accurately using a Gradient Boosting regression model trained on 2,483 verified listings.',
      'Provide an interactive market analytics dashboard to explore segment medians (RM 68.4k) and pricing trends.',
      'Deliver leakage-free (0.00% target leakage) valuations backed by 5-fold cross-validation (80.8% R²).',
    ],
    highlights: [
      '2,483 verified Malaysian used-car listings analyzed',
      'Gradient Boosting predictive model achieving 80.8% 5-fold cross-validated R²',
      '0.00% target leakage with installment terms barred from features',
      'Interactive market analytics dashboard built with FastAPI + Next.js & TypeScript',
    ],
    languages: ['Python', 'TypeScript', 'JavaScript'],
    technologies: [
      { name: 'Python', verified: true },
      { name: 'FastAPI', verified: true },
      { name: 'Gradient Boosting ML', verified: true },
      { name: 'Next.js', verified: true },
      { name: 'TypeScript', verified: true },
      { name: 'Vercel', verified: true },
    ],
    roleAndContributions: {
      summary:
        'Web Application Developer | Academic Project (2026) — Built the interactive market analytics dashboard and integrated the FastAPI ML backend with the Next.js and TypeScript frontend.',
      isPlaceholder: false,
      items: [
        'Implemented a Gradient Boosting model to estimate vehicle prices from vehicle specifications and market features.',
        'Built an interactive market analytics dashboard visualizing used-car pricing trends and insights.',
        'Integrated a Python FastAPI inference API with a Next.js and TypeScript web interface.',
      ],
    },
    previewTheme: 'datascience',
    screenshots: [
      {
        src: '/assets/projects/autovaluate-preview.jpg',
        caption: 'AutoValuate — AI Used-Car Valuation & Market Analytics (maxsilog-car.vercel.app)',
        fit: 'cover',
      },
    ],
    repoUrl: 'https://github.com/Naksu123/autovaluate',
    liveUrl: 'https://maxsilog-car.vercel.app',
    editableFieldsNote: 'Live deployment linked to maxsilog-car.vercel.app and GitHub repo.',
  },
  {
    slug: 'wattipid',
    indexLabel: '03',
    title: 'Wattipid',
    category: 'Capstone',
    filterCategory: 'Capstone',
    tagline:
      'Full-stack IoT smart electricity monitoring and dormitory sub-metering capstone system bridging ESP32 sensing hardware with mobile & web tools.',
    overview:
      'Wattipid is a full-stack IoT electricity monitoring and sub-metering capstone project built for student dormitories. It pairs non-invasive ESP32 sensing hardware (ZMPT101B voltage and SCT-013 current sensors) with a React Native (Expo) mobile app, PHP REST API, and MySQL database to deliver real-time power tracking, Philippine Peso billing predictions, budget alerts, and automated landlord-tenant sub-metering.',
    purposeAndObjectives: [
      'Enable student tenants to monitor active wattage, predict monthly Philippine Peso electricity bills, and curb excessive consumption.',
      'Give dormitory landlords transparent, automated sub-meter accountability with tenant-landlord role-based access control.',
      'Integrate non-invasive ESP32 True RMS telemetry with budget alerts and remote relay control.',
    ],
    highlights: [
      'Capstone Project: Full-stack IoT electricity monitoring & dormitory sub-metering',
      'ESP32 hardware integrated with ZMPT101B voltage & SCT-013 current sensors',
      'React Native (Expo) mobile app + interactive web showcase & 3D hardware explorer',
      'PHP REST API & MySQL on Hostinger with tenant-landlord RBAC, billing records & remote relay control',
    ],
    languages: ['TypeScript', 'JavaScript', 'PHP', 'SQL', 'C++ (ESP32)'],
    technologies: [
      { name: 'React Native (Expo)', verified: true },
      { name: 'PHP REST API', verified: true },
      { name: 'MySQL', verified: true },
      { name: 'ESP32 (ZMPT101B & SCT-013)', verified: true },
      { name: 'Hostinger', verified: true },
      { name: 'Vercel', verified: true },
    ],
    roleAndContributions: {
      summary:
        'Project Manager & Full-Stack Developer | Capstone Project (2025–2026) — Led end-to-end architecture across React Native (Expo), PHP/MySQL REST APIs, and ESP32 sensor telemetry.',
      isPlaceholder: false,
      items: [
        'Developed the full-stack IoT electricity monitoring and sub-metering system using React Native (Expo), PHP, and MySQL hosted on Hostinger.',
        'Integrated ESP32 hardware with ZMPT101B voltage and SCT-013 current sensors for real-time power consumption, budget alerts, and usage analytics.',
        'Built a REST API with tenant-landlord role-based access control to manage room sub-metering, billing records, and remote relay control.',
      ],
    },
    previewTheme: 'mobile-3d',
    screenshots: [
      {
        src: '/assets/projects/wattipid-preview.jpg',
        caption: 'Wattipid — IoT Electricity Monitoring Platform (wattipid-dormitories.vercel.app)',
        fit: 'cover',
      },
    ],
    repoUrl: 'https://github.com/Naksu123/WattipidWebsite',
    liveUrl: 'https://wattipid-dormitories.vercel.app/',
    editableFieldsNote:
      'Live platform linked to wattipid-dormitories.vercel.app; toggle interactive 3D phone preview on the detail page.',
  },
  {
    slug: 'naek-piso-wifi',
    indexLabel: '04',
    title: 'NAEK Piso WiFi',
    category: 'Software Engineering / Inventory Management System',
    filterCategory: 'Software Engineering',
    tagline:
      'An inventory management system developed for NAEK PisoWiFi Parts & Accessories (Bacolod LPB Distributor) for Software Engineering.',
    overview:
      'Developed as part of my Software Engineering subject, NAEK Piso WiFi is an inventory management system built for a Piso WiFi parts and accessories distributor. It organizes product and equipment records, structured database management, inventory monitoring, and operational workflows.',
    purposeAndObjectives: [
      'Organize product and equipment records for a Piso WiFi business into a centralized relational database.',
      'Support accurate inventory monitoring and structured database management.',
      'Apply software engineering principles to deliver a clean, maintainable operational system.',
    ],
    highlights: [
      'Dedicated inventory management workflow for NAEK PisoWiFi Parts & Accessories',
      'Structured relational database management for product and equipment records',
      'Inventory monitoring and clear system organization',
      'Developed as an academic Software Engineering project',
    ],
    languages: ['PHP', 'JavaScript', 'HTML / CSS', 'SQL'],
    technologies: [
      { name: 'PHP', verified: true },
      { name: 'MySQL', verified: true },
      { name: 'JavaScript', verified: true },
      { name: 'HTML / CSS', verified: true },
      { name: 'Software Engineering', verified: true },
    ],
    roleAndContributions: {
      summary:
        '[Editable Placeholder: Add your specific Software Engineering module ownership—such as database schema design, inventory CRUD modules, or documentation—in src/data/projects.ts.]',
      isPlaceholder: true,
      items: [
        '[Editable: Specify inventory or equipment record modules you built]',
        '[Editable: Specify database tables or system engineering deliverables you authored]',
      ],
    },
    previewTheme: 'inventory',
    screenshots: [
      {
        src: '/assets/projects/naek-preview.png',
        caption: 'NAEK PisoWiFi Parts & Accessories — Bacolod LPB Distributor',
        fit: 'contain',
      },
    ],
    repoUrl: null,
    liveUrl: null,
    editableFieldsNote:
      'Add GitHub repository link or additional system UI screenshots in src/data/projects.ts if available.',
  },
];
