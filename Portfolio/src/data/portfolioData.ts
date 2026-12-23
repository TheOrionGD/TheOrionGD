export interface RoleStat {
  label: string;
  target: number;
  suffix?: string;
  detail: string;
}

export interface TechCategory {
  id: string;
  title: string;
  roleAlignment: string;
  items: string[];
}

export type ArchiveFilterCategory =
  | 'Applied AI & RAG'
  | 'Security & Systems'
  | 'Full-Stack & SaaS'
  | 'Mobile, AR & Games'
  | 'Desktop, CLI & Tooling';

export interface ProjectRecord {
  id: string;
  slug: string;
  name: string;
  domain: string;
  category: ArchiveFilterCategory;
  platform: string;
  year: string;
  semester: string;
  bannerUrl: string;
  posterUrl: string;
  description: string;
  programmingLanguage: string;
  techStack: string[];
  compositionSummary: string;
  composition: { label: string; pct: number }[];
  githubUrl: string;
  repoName: string;
  fallbackCollaborators: { login: string; role: string; avatar?: string }[];
  featured?: boolean;
  status?: 'Published';
  liveUrl?: string;
}

export interface ProjectLifecycleMeta {
  status: 'Published';
  isMonorepo: boolean;
  repositoryKind: string;
  ownershipLabel: string;
  maintenanceSummary: string;
  oneLineSummary: string;
}

const MONOREPO_NAMES = new Set(['Academia-Archive', 'Intern-Archive', 'Kaggle-Archive']);

export function getProjectLifecycleMeta(project: ProjectRecord): ProjectLifecycleMeta {
  const isMonorepo = MONOREPO_NAMES.has(project.repoName);
  const repositoryKind = isMonorepo
    ? `Monorepo · ${project.repoName}`
    : `Standalone Repository · ${project.repoName}`;
  const isTeamBuild = project.id === 'argovisum';
  const ownershipLabel = isTeamBuild
    ? 'Team IDIAN FUTURE · @TheOrionGD'
    : 'Individual System · @TheOrionGD';
  const maintenanceSummary = isMonorepo
    ? `Maintained inside TheOrionGD/${project.repoName} alongside structured codebase composition metrics.`
    : `Maintained as a dedicated repository under TheOrionGD/${project.repoName}.`;

  const trimmed = project.description.trim();
  const dotIdx = trimmed.indexOf('. ');
  const oneLineSummary = dotIdx > 12 ? `${trimmed.slice(0, dotIdx + 1)}` : trimmed;

  return {
    status: project.status ?? 'Published',
    isMonorepo,
    repositoryKind,
    ownershipLabel,
    maintenanceSummary,
    oneLineSummary,
  };
}

export interface LeadershipRole {
  id: string;
  index: string;
  role: string;
  scope: string;
  organization: string;
  period: string;
  impactMetric: string;
  summary: string;
  outcomes: string[];
}

export interface InternshipItem {
  id: string;
  index: string;
  role: string;
  company: string;
  period: string;
  location: string;
  shortSummary: string;
  certificateFile: string;
  certificateUrl: string;
  keyLearnings: string[];
  knowledgeGained: string;
  appliedWork: string;
  stack: string[];
}

export interface HackathonItem {
  id: string;
  index: string;
  name: string;
  organizer: string;
  projectBuilt: string;
  badge: string;
  date: string;
  summary: string;
  stack: string[];
  image: string;
}

export interface FreelanceDomain {
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
  architecturePattern: string;
}

const POSTER_CDN = 'https://cdn.jsdelivr.net/gh/TheOrionGD/theoriongd-assets/poster';
const CERT_CDN = 'https://raw.githubusercontent.com/TheOrionGD/theoriongd-assets/main/certificate';
const VIDEO_CDN = 'https://cdn.jsdelivr.net/gh/TheOrionGD/theoriongd-assets/video';
const GALLERY_CDN = 'https://cdn.jsdelivr.net/gh/TheOrionGD/theoriongd-assets/gallery';

export const BRAND_ASSETS = {
  profileImage: 'https://avatars.githubusercontent.com/u/179440918?v=4',
  avatarUrl: `${POSTER_CDN}/avatar.jpg`,
  logoUrl: `${POSTER_CDN}/logo.png`,
  bannerUrl: `${POSTER_CDN}/Banner.png`,
  desktopVideos: [
    `${VIDEO_CDN}/VITE_VID_DESKTOP_1.mp4`,
    `${VIDEO_CDN}/VITE_VID_DESKTOP_2.mp4`,
    `${VIDEO_CDN}/VITE_VID_DESKTOP_3.mp4`,
    `${VIDEO_CDN}/VITE_VID_DESKTOP_4.mp4`,
    `${VIDEO_CDN}/VITE_VID_DESKTOP_5.mp4`,
  ],
  mobileVideos: [
    `${VIDEO_CDN}/VITE_VID_MOBILE_1.mp4`,
    `${VIDEO_CDN}/VITE_VID_MOBILE_2.mp4`,
    `${VIDEO_CDN}/VITE_VID_MOBILE_3.mp4`,
    `${VIDEO_CDN}/VITE_VID_MOBILE_4.mp4`,
  ],
};

export const HERO_PROFILE_IMAGE = BRAND_ASSETS.profileImage;

export const PERSONAL_INFO = {
  name: 'Godfrey T R',
  handle: '@TheOrionGD',
  monogram: 'TØG',
  tagline: 'INNOVATE // BUILD // IMPACT',
  location: 'Manachanallur / Tiruchirappalli, Tamil Nadu, India (621216)',
  portfolioUrl: 'https://the-orion-gd.vercel.app',
  githubUrl: 'https://github.com/TheOrionGD',
  linkedinUrl: 'https://www.linkedin.com/in/theoriongd/',
  philosophy: 'Understand how technologies connect; build complete, working systems.',
  mission: 'Turn curiosity and technical experiments into working solutions.',
  careerVision:
    'Become a versatile engineering generalist capable of designing and building complex, intelligent systems.',
  languages: ['English (Professional working proficiency)', 'Japanese (Elementary proficiency)'],
};

export const EDUCATION_RECORDS = [
  {
    degree: 'B.E. Computer Science and Engineering',
    institution: 'K.Ramakrishnan College of Technology (KRCT)',
    period: '2023 - 2027',
    metric: 'CGPA 7.29/10',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Sribala Vidyamandir Matriculation Hr. Sec. School',
    period: '2019 - 2023',
    metric: '79%',
  },
];

export const ACADEMIC_HIGHLIGHTS = [
  {
    title: 'B.E. CSE (CGPA 7.29/10)',
    desc: 'Pursuing Bachelor of Engineering in Computer Science and Engineering at KRCT (2023-2027).',
  },
  {
    title: 'Indian Patent Published',
    desc: '"ANDROID TV BY USING REMOTE SENSOR (IR)" — Application No. 202441033032 A (Filed Jul 12, 2024).',
  },
  {
    title: 'NPTEL & Play Release',
    desc: 'Completed Joy of Computing using Python, Soft Skills & Patent Drafting; published Connify (com.connify) under CSE23A Labs.',
  },
];

export const HERO_ROLES = [
  'Software Engineering Generalist',
  'Applied AI Engineer',
  'Platform & Systems Engineer',
  'UI Designer',
  'Android Developer',
];

// Exact 3 pillars from hero_expertise aligned to INNOVATE // BUILD // IMPACT
export const HERO_PILLARS = [
  {
    index: '01 · INNOVATE',
    title: 'AI & Edge Systems',
    copy: 'Architecting RAG, agentic AI, and edge-computing solutions grounded in research and patent work.',
  },
  {
    index: '02 · BUILD',
    title: 'Full-Stack Engineering',
    copy: 'Shipping end-to-end web, mobile (Connify), and real-time platforms with React, Node.js, and FastAPI.',
  },
  {
    index: '03 · IMPACT',
    title: 'Practical Problem Solving',
    copy: 'Turning curiosity and technical experiments into working systems across hackathons and production.',
  },
];

export const HERO_STATS: RoleStat[] = [
  {
    label: 'Internships',
    target: 4,
    detail: 'VDart OJT, SkillCraft Technology, Prodigy InfoTech, Adaovi',
  },
  {
    label: 'Hackathons',
    target: 7,
    detail: 'NHAI 7.0, AI x MedTech Cohort, CampusX, Codeathon, Code Sprint 6.0, Oasys IT, Jet',
  },
  {
    label: 'Working Projects',
    target: 46,
    detail: 'Documented systems across AI, security, full-stack web, desktop & Android',
  },
  {
    label: 'Freelancer Projects',
    target: 15,
    suffix: '+',
    detail: 'NDA-protected client builds across web, AI, UI/UX & mobile',
  },
  {
    label: 'GitHub Repositories',
    target: 24,
    detail: '24 public repositories including Academia-Archive, Intern-Archive, and Kaggle-Archive',
  },
  {
    label: 'Recognitions',
    target: 6,
    detail: 'Patent 202441033032 A, Connify on Play, XR Club VP, NSS Senior Coord., Enthusia, Overall Coord.',
  },
];

// Exact 5 skill categories from database section 1. skills
export const TECH_STACK_CATEGORIES: TechCategory[] = [
  {
    id: 'swe-generalist',
    title: 'Software Engineering Generalist',
    roleAlignment: 'Full-stack web engineering, algorithms, debugging, and shipping apps.',
    items: [
      'Full-Stack Development',
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'MERN Stack',
      'Express',
      'Node.js',
      'NestJS',
      'FastAPI',
      'Python',
      'JavaScript',
      'Java',
      'C#',
      'MongoDB',
      'SQL',
      'REST APIs',
      'Algorithms',
      'Data Structures',
      'Debugging',
    ],
  },
  {
    id: 'applied-ai',
    title: 'Applied AI Engineer',
    roleAlignment: 'Agentic AI, RAG pipelines, LLMs, and multimodal inference systems.',
    items: [
      'Google ADK',
      'Agentic AI',
      'RAG',
      'LangChain',
      'Large Language Models (LLMs)',
      'Generative AI',
      'Prompt Engineering',
      'HuggingFace',
      'Llama-3',
      'Whisper-Large',
      'Groq API',
      'Google Gemini',
      'ChromaDB',
      'Semantic Search',
      'Isolation Forest (ML)',
      'OpenCV',
    ],
  },
  {
    id: 'platform-systems',
    title: 'Platform & Systems Engineer',
    roleAlignment: 'Cloud, DevOps, SIEM/SOAR security, edge systems, and observability.',
    items: [
      'Microsoft Azure',
      'Azure AI Studio',
      'Docker',
      'Terraform',
      'OpenTelemetry',
      'SIEM/SOAR',
      'Snort 3',
      'Vulnerability Assessment',
      'Zero-Trust AI Governance',
      'GDPR',
      'OAuth2',
      'Cryptography',
      'Embedded Systems',
      'Sensor Control',
      'Digital Twin Simulation',
      'VMware',
      'NetworkX',
    ],
  },
  {
    id: 'ui-designer',
    title: 'UI Designer',
    roleAlignment: 'User-centered design, Figma prototyping, 3D web, and design thinking.',
    items: [
      'UI/UX Principles',
      'User-centered Design',
      'Design Thinking',
      'Figma',
      'Three.js',
      'Framer Motion',
      'User Experience Testing',
      'Product Ideation',
      'Canva',
      'Human Computer Interaction',
    ],
  },
  {
    id: 'android-dev',
    title: 'Android Developer',
    roleAlignment: 'Native/hybrid Android app development and Google Play publishing.',
    items: [
      'Android Development',
      'Google Play Console',
      'Mobile UI/UX',
      'Kotlin / Java',
      'REST API Integration',
      'App Publishing (Connify)',
    ],
  },
];

export type TopologyTierId = '0' | '1' | '2';

export const TECH_TOPOLOGY_TIERS: {
  id: TopologyTierId;
  code: string;
  label: string;
  summary: string;
}[] = [
  {
    id: '0',
    code: '01',
    label: 'Client, UI & Android',
    summary:
      'Responsive React 19 interfaces, Figma design systems, Three.js / Framer Motion visuals, and Google Play Android builds (Connify).',
  },
  {
    id: '1',
    code: '02',
    label: 'AI & Service Orchestration',
    summary:
      'Google ADK agentic workflows, LangChain & RAG pipelines, FastAPI & NestJS microservices, Groq/Gemini/HuggingFace inference.',
  },
  {
    id: '2',
    code: '03',
    label: 'Data, Cloud & Zero-Trust',
    summary:
      'MongoDB, SQL & ChromaDB stores, Microsoft Azure, Docker & Terraform, OpenTelemetry, SIEM/SOAR, Snort 3, and cryptographic governance.',
  },
];

const TIER_0_SKILLS = new Set([
  'React 19',
  'TypeScript',
  'Vite',
  'Tailwind CSS',
  'JavaScript',
  'Java',
  'C#',
  'UI/UX Principles',
  'User-centered Design',
  'Design Thinking',
  'Figma',
  'Three.js',
  'Framer Motion',
  'User Experience Testing',
  'Product Ideation',
  'Canva',
  'Human Computer Interaction',
  'Android Development',
  'Google Play Console',
  'Mobile UI/UX',
  'Kotlin / Java',
  'REST API Integration',
  'App Publishing (Connify)',
]);

const TIER_2_SKILLS = new Set([
  'MongoDB',
  'SQL',
  'ChromaDB',
  'Microsoft Azure',
  'Azure AI Studio',
  'Docker',
  'Terraform',
  'OpenTelemetry',
  'SIEM/SOAR',
  'Snort 3',
  'Vulnerability Assessment',
  'Zero-Trust AI Governance',
  'GDPR',
  'OAuth2',
  'Cryptography',
  'Embedded Systems',
  'Sensor Control',
  'Digital Twin Simulation',
  'VMware',
  'NetworkX',
]);

export function getTechTopologyTier(techName: string): TopologyTierId {
  if (TIER_0_SKILLS.has(techName)) return '0';
  if (TIER_2_SKILLS.has(techName)) return '2';
  return '1';
}

// Helper to build exact composition bars cleanly
function parseComp(comp: [string, number][]): { label: string; pct: number }[] {
  return comp.map(([label, pct]) => ({ label, pct }));
}

const ACADEMIA_REPO = 'https://github.com/TheOrionGD/Academia-Archive';
const ACADEMIA_BANNER = 'https://opengraph.githubassets.com/1/TheOrionGD/Academia-Archive';
const ACADEMIA_COMP =
  'Monorepo (Academia-Archive): TypeScript 56%, Python 27.6%, JavaScript 5.5%, HTML 4.3%, Java 2.9%, CSS 1.9%';
const INTERN_REPO = 'https://github.com/TheOrionGD/Intern-Archive';
const INTERN_BANNER = 'https://opengraph.githubassets.com/1/TheOrionGD/Intern-Archive';
const INTERN_COMP =
  'Monorepo (Intern-Archive): TypeScript 50.1%, JavaScript 26.1%, Python 10.6%, HTML 6.9%, CSS 5.7%';
const KAGGLE_REPO = 'https://github.com/TheOrionGD/Kaggle-Archive';
const KAGGLE_BANNER = 'https://opengraph.githubassets.com/1/TheOrionGD/Kaggle-Archive';
const KAGGLE_COMP =
  'Monorepo (Kaggle-Archive): Python 49.6%, HTML 25.9%, JavaScript 15.7%, TypeScript 3.2%, HCL 2.5%, CSS 1.4%';

// All 46 Projects from projects_archive (with Top 7 flagged featured: true)
export const ALL_46_PROJECTS: ProjectRecord[] = [
  {
    id: 'walmerklx',
    slug: 'walmerklx',
    name: 'Walmerklx',
    featured: true,
    domain: 'Zero-Trust AI Governance & Cryptographic Security',
    category: 'Security & Systems',
    platform: 'Desktop (Electron) & Backend',
    year: '2026',
    semester: 'SEM-7 · CSB1411 — Project Phase I',
    bannerUrl: ACADEMIA_BANNER,
    posterUrl: `${POSTER_CDN}/Walmerklx.png`,
    description:
      'walmerklx is a zero-trust cryptographic security framework and desktop console designed to govern autonomous AI agent swarms.',
    programmingLanguage: 'Python, TypeScript',
    techStack: ['FastAPI', 'Google ADK', 'Electron', 'React', 'SQLite (WAL)', 'MongoDB', 'WebAssembly', 'Merkle-DAG'],
    compositionSummary: ACADEMIA_COMP,
    composition: parseComp([['TypeScript', 56], ['Python', 27.6], ['JavaScript', 5.5], ['HTML', 4.3]]),
    githubUrl: ACADEMIA_REPO,
    repoName: 'Academia-Archive',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Lead Architect (CSB1411 Phase I)' }],
  },
  {
    id: 'scholragx',
    slug: 'scholragx',
    name: 'Scholragx',
    featured: true,
    domain: 'Retrieval-Augmented Generation (RAG) & Research Automation',
    category: 'Applied AI & RAG',
    platform: 'Web',
    year: '2026',
    semester: 'SEM-6 · CGI1354 — Building RAG Based Solutions',
    bannerUrl: ACADEMIA_BANNER,
    posterUrl: `${POSTER_CDN}/Scholragx.png`,
    description:
      'Scholragx is a full-stack AI academic research assistant designed for document ingestion, semantic retrieval, analysis, and RAG chat.',
    programmingLanguage: 'Python, TypeScript',
    techStack: ['FastAPI', 'React', 'Vite', 'Express Gateway', 'MongoDB', 'ChromaDB', 'Groq', 'Google Gemini'],
    compositionSummary: ACADEMIA_COMP,
    composition: parseComp([['TypeScript', 56], ['Python', 27.6], ['JavaScript', 5.5]]),
    githubUrl: ACADEMIA_REPO,
    repoName: 'Academia-Archive',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'AI & RAG Architect' }],
  },
  {
    id: 'facivestx',
    slug: 'facivestx',
    name: 'Facivestx',
    featured: true,
    domain: 'Edge-AI Biometrics & Workforce Identity Verification',
    category: 'Security & Systems',
    platform: 'Web PWA',
    year: '2026',
    semester: 'NHAI Innovation Hackathon 7.0',
    bannerUrl: 'https://opengraph.githubassets.com/1/TheOrionGD/Facivestx',
    posterUrl: `${POSTER_CDN}/Facivestx.png`,
    description:
      'Facivestx is an offline-first EdgeAI biometric identity verification and workforce attendance platform developed for NHAI Innovation Hackathon 7.0.',
    programmingLanguage: 'TypeScript, Python',
    techStack: ['NestJS 11', 'React 19', 'Vite 8', 'Tailwind CSS 4.3', 'FastAPI', 'MediaPipe', 'face-api', 'Prisma 7.8', 'PostgreSQL', 'MongoDB', 'Socket.io', 'IndexedDB'],
    compositionSummary: 'TypeScript 81.9%, Python 15.5%, CSS 1.5%, Batchfile 0.8%, JavaScript 0.2%',
    composition: parseComp([['TypeScript', 81.9], ['Python', 15.5], ['CSS', 1.5], ['Batchfile', 0.8]]),
    githubUrl: 'https://github.com/TheOrionGD/Facivestx',
    repoName: 'Facivestx',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Edge-AI & Full-Stack Lead' }],
  },
  {
    id: 'echovexel',
    slug: 'echovexel',
    name: 'Echovexel',
    featured: true,
    domain: 'Enterprise Knowledge Management & Conversational AI',
    category: 'Applied AI & RAG',
    platform: 'Web',
    year: '2026',
    semester: 'Standalone',
    bannerUrl: 'https://opengraph.githubassets.com/1/TheOrionGD/Echovexel',
    posterUrl: `${POSTER_CDN}/Echovexel.png`,
    description:
      'Echovexel is a full-stack AI meeting intelligence and institutional memory platform designed to convert raw meeting audio and reports into a structured, queryable relational knowledge graph.',
    programmingLanguage: 'TypeScript',
    techStack: ['React 19', 'Vite', 'Tailwind CSS', 'Three.js', 'Framer Motion', 'Express 4', 'MongoDB', 'Mongoose', 'Whisper', 'Gemini', 'Groq'],
    compositionSummary: 'TypeScript 96.7%, JavaScript 1.6%, CSS 0.7%, HTML 0.6%, Batchfile 0.4%',
    composition: parseComp([['TypeScript', 96.7], ['JavaScript', 1.6], ['CSS', 0.7], ['HTML', 0.6]]),
    githubUrl: 'https://github.com/TheOrionGD/Echovexel',
    repoName: 'Echovexel',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Full-Stack & Speech AI Architect' }],
  },
  {
    id: 'unimeshzk',
    slug: 'unimeshzk',
    name: 'Unimeshzk',
    featured: true,
    domain: 'Privacy-Preserving Proximity & Personal Safety Systems',
    category: 'Mobile, AR & Games',
    platform: 'Mobile (Android/iOS) & Web',
    year: '2026',
    semester: 'SEM-7 · CSB1401 — Mobile Application Development',
    bannerUrl: ACADEMIA_BANNER,
    posterUrl: `${POSTER_CDN}/Unimeshzk.png`,
    description:
      'UNIMESHZK is a cross-platform mobile safety and mutual-assistance platform designed to help people discover and assist nearby peers while limiting disclosure of personal and location data.',
    programmingLanguage: 'TypeScript',
    techStack: ['React Native 0.86', 'Expo', 'Fastify 5', 'MongoDB', 'WebSockets', 'Vite'],
    compositionSummary: ACADEMIA_COMP,
    composition: parseComp([['TypeScript', 56], ['Python', 27.6], ['JavaScript', 5.5]]),
    githubUrl: ACADEMIA_REPO,
    repoName: 'Academia-Archive',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Mobile & Systems Architect' }],
  },
  {
    id: 'acktelmx',
    slug: 'acktelmx',
    name: 'Acktelmx',
    featured: true,
    domain: 'Geospatial Telemetry & Consent-Driven Fleet Monitoring',
    category: 'Security & Systems',
    platform: 'Web PWA & Desktop (JavaFX)',
    year: '2026',
    semester: 'Standalone',
    bannerUrl: 'https://opengraph.githubassets.com/1/TheOrionGD/Acktelmx',
    posterUrl: `${POSTER_CDN}/Acktelmx.png`,
    description:
      'Acktelmx is a consent-first GPS telemetry, real-time WebSocket monitoring, and multi-portal device tracking platform designed to give device owners explicit control over location sharing.',
    programmingLanguage: 'Python, JavaScript, Java',
    techStack: ['Python Flask 2.3.3', 'Flask-Sock', 'MongoDB', 'JavaFX 17', 'HTML5/CSS3 PWA', 'Fernet', 'JWT', 'Groq API'],
    compositionSummary: 'HTML 36.3%, JavaScript 21%, CSS 17.2%, Java 13.7%, Python 11.3%, Batchfile 0.5%',
    composition: parseComp([['HTML', 36.3], ['JavaScript', 21], ['CSS', 17.2], ['Java', 13.7], ['Python', 11.3]]),
    githubUrl: 'https://github.com/TheOrionGD/Acktelmx',
    repoName: 'Acktelmx',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Creator & Security Architect' }],
  },
  {
    id: 'epyxmerkl',
    slug: 'epyxmerkl',
    name: 'Epyxmerkl',
    featured: true,
    domain: 'Endpoint Security Governance & Multi-Tenant SaaS',
    category: 'Security & Systems',
    platform: 'Desktop (Windows) & Web',
    year: '2026',
    semester: 'v1.0.0',
    bannerUrl: 'https://opengraph.githubassets.com/1/TheOrionGD/Epyxmerkl',
    posterUrl: `${POSTER_CDN}/Epyxmerkl.png`,
    description:
      'Epyxmerkl (v1.0.0) is a three-tier Precision Endpoint Security and Multi-Tenant SaaS governance platform designed to monitor Windows endpoints, compute dynamic trust scores, and enforce multi-tenant security policies.',
    programmingLanguage: 'C#, JavaScript',
    techStack: ['.NET 8 Windows Agent', 'Express 5', 'MongoDB', 'React 19', 'Three.js'],
    compositionSummary: 'JavaScript 72.5%, C# 25.5%, CSS 1.3%, PowerShell 0.4%, Batchfile 0.2%, HTML 0.1%',
    composition: parseComp([['JavaScript', 72.5], ['C#', 25.5], ['CSS', 1.3]]),
    githubUrl: 'https://github.com/TheOrionGD/Epyxmerkl',
    repoName: 'Epyxmerkl',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Creator & Endpoint Security Engineer' }],
  },
  {
    id: 'algorivexara',
    slug: 'algorivexara',
    name: 'Algorivexara',
    domain: 'Interactive Coding Sandboxes & Developer Education',
    category: 'Full-Stack & SaaS',
    platform: 'Web',
    year: '2026',
    semester: 'Intern-Archive (Quintaskv)',
    bannerUrl: INTERN_BANNER,
    posterUrl: `${POSTER_CDN}/Algorivexara.png`,
    description:
      'Algorivexara is an interactive, browser-based coding playground and skill metrics platform developed during the Prodigy InfoTech Web Development Internship.',
    programmingLanguage: 'JavaScript, HTML, CSS',
    techStack: ['HTML5', 'CSS3', 'Vanilla JS', 'localStorage'],
    compositionSummary: INTERN_COMP,
    composition: parseComp([['TypeScript', 50.1], ['JavaScript', 26.1], ['Python', 10.6]]),
    githubUrl: INTERN_REPO,
    repoName: 'Intern-Archive',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Web Development Intern' }],
  },
  {
    id: 'anomkorx',
    slug: 'anomkorx',
    name: 'Anomkorx',
    domain: 'Network Security, SIEM/SOAR & Threat Detection',
    category: 'Security & Systems',
    platform: 'Web',
    year: '2026',
    semester: 'SEM-6 · CSB1323 — Cryptography and Network Security',
    bannerUrl: ACADEMIA_BANNER,
    posterUrl: `${POSTER_CDN}/Anomkorx.png`,
    description:
      'Anomkorx is an AI-driven Network Intrusion Detection System (IDS) and SIEM/SOAR platform designed to detect anomalous network traffic, ingest security alerts, correlate incidents, and stream live telemetry.',
    programmingLanguage: 'Python, JavaScript',
    techStack: ['FastAPI', 'Scikit-Learn (IsolationForest)', 'Snort 3', 'Kafka', 'Redis', 'Elasticsearch', 'PostgreSQL', 'MongoDB', 'React 19', 'Tailwind CSS', 'Docker'],
    compositionSummary: ACADEMIA_COMP,
    composition: parseComp([['TypeScript', 56], ['Python', 27.6], ['JavaScript', 5.5]]),
    githubUrl: ACADEMIA_REPO,
    repoName: 'Academia-Archive',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Security & IDS Architect' }],
  },
  {
    id: 'arcadynovexa',
    slug: 'arcadynovexa',
    name: 'Arcadynovexa',
    domain: 'Local-Multiplayer Web Game Engineering',
    category: 'Mobile, AR & Games',
    platform: 'Web',
    year: '2026',
    semester: 'Intern-Archive (Quintaskv)',
    bannerUrl: INTERN_BANNER,
    posterUrl: `${POSTER_CDN}/Arcadynovexa.png`,
    description:
      'Arcadynovexa is a self-contained, local-multiplayer web arcade developed during the Prodigy InfoTech Web Development Internship.',
    programmingLanguage: 'JavaScript, HTML, CSS',
    techStack: ['HTML5 Canvas', 'Web Audio API', 'CSS3', 'Vanilla JS', 'sessionStorage'],
    compositionSummary: INTERN_COMP,
    composition: parseComp([['JavaScript', 26.1], ['HTML', 6.9], ['CSS', 5.7]]),
    githubUrl: INTERN_REPO,
    repoName: 'Intern-Archive',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Web Development Intern' }],
  },
  {
    id: 'argovisum',
    slug: 'argovisum',
    name: 'Argovisum',
    domain: 'Mixed Reality (AR) & Interactive EdTech',
    category: 'Mobile, AR & Games',
    platform: 'Android (AR) & Web',
    year: '2026',
    semester: 'Team IDIAN FUTURE',
    bannerUrl: 'https://opengraph.githubassets.com/1/TheOrionGD/Argovisum',
    posterUrl: `${POSTER_CDN}/Argovisum.png`,
    description:
      'Argovisum is a Mixed Reality (AR) algorithm visualizer and gamified computer science learning platform developed by Team IDIAN FUTURE.',
    programmingLanguage: 'Kotlin, JavaScript',
    techStack: ['Kotlin', 'Jetpack Compose', 'SceneView AR', 'ARCore', 'Hilt', 'Room', 'WorkManager', 'Express 4.19', 'MongoDB', 'Mongoose'],
    compositionSummary: 'Kotlin 78.3%, JavaScript 9.4%, CSS 6.4%, HTML 5.8%',
    composition: parseComp([['Kotlin', 78.3], ['JavaScript', 9.4], ['CSS', 6.4], ['HTML', 5.8]]),
    githubUrl: 'https://github.com/TheOrionGD/Argovisum',
    repoName: 'Argovisum',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Team IDIAN FUTURE Builder' }],
  },
  {
    id: 'bartexova',
    slug: 'bartexova',
    name: 'Bartexova',
    domain: 'Peer-to-Peer Marketplace & Community Platform',
    category: 'Full-Stack & SaaS',
    platform: 'Web & Android',
    year: '2026',
    semester: 'v2.0.0',
    bannerUrl: 'https://opengraph.githubassets.com/1/TheOrionGD/Bartexova',
    posterUrl: `${POSTER_CDN}/Bartexova.png`,
    description:
      'Bartexova (v2.0.0) is a direct peer-to-peer skill trading and 3-pathway empowerment platform available on Web and Android.',
    programmingLanguage: 'JavaScript',
    techStack: ['Fastify 5', 'MongoDB', 'Socket.IO', 'Capacitor 7', 'Web & Android'],
    compositionSummary: 'JavaScript 92.3%, HTML 5%, CSS 2.4%, Java 0.2%, Batchfile 0.1%',
    composition: parseComp([['JavaScript', 92.3], ['HTML', 5], ['CSS', 2.4]]),
    githubUrl: 'https://github.com/TheOrionGD/Bartexova',
    repoName: 'Bartexova',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Full-Stack & Android Lead' }],
  },
  {
    id: 'cableronx',
    slug: 'cableronx',
    name: 'Cableronx',
    domain: 'Consumer IoT Hardware & Product Showcase',
    category: 'Full-Stack & SaaS',
    platform: 'Web',
    year: '2026',
    semester: 'SEM-6 · EDC1387 — Business Scaling, Marketing and Finance',
    bannerUrl: ACADEMIA_BANNER,
    posterUrl: `${POSTER_CDN}/Cableronx.png`,
    description:
      'Cableronx is a static product showcase web application for a patent-applied smart physical charging disconnect system.',
    programmingLanguage: 'JavaScript, CSS',
    techStack: ['React 19', 'Vite 8', 'CSS', 'Web3Forms'],
    compositionSummary: ACADEMIA_COMP,
    composition: parseComp([['TypeScript', 56], ['JavaScript', 5.5], ['CSS', 1.9]]),
    githubUrl: ACADEMIA_REPO,
    repoName: 'Academia-Archive',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Creator' }],
  },
  {
    id: 'cadenvorx',
    slug: 'cadenvorx',
    name: 'Cadenvorx',
    domain: 'Engineering Workflow Orchestration & Task Governance',
    category: 'Full-Stack & SaaS',
    platform: 'Web',
    year: '2026',
    semester: 'v0.1.0',
    bannerUrl: 'https://opengraph.githubassets.com/1/TheOrionGD/Cadenvorx',
    posterUrl: `${POSTER_CDN}/Cadenvorx.png`,
    description:
      'Cadenvorx (v0.1.0) is a multi-tenant, AI-assisted engineering workspace platform designed to coordinate engineering and data-processing tasks.',
    programmingLanguage: 'TypeScript',
    techStack: ['Next.js 16', 'React 19', 'tRPC 11', 'Prisma 5', 'PostgreSQL', 'Clerk', 'Vercel AI SDK', 'Tailwind CSS'],
    compositionSummary: 'TypeScript 99.1%, JavaScript 0.5%, CSS 0.4%',
    composition: parseComp([['TypeScript', 99.1], ['JavaScript', 0.5], ['CSS', 0.4]]),
    githubUrl: 'https://github.com/TheOrionGD/Cadenvorx',
    repoName: 'Cadenvorx',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Lead Full-Stack Architect' }],
  },
  {
    id: 'chirogexv',
    slug: 'chirogexv',
    name: 'Chirogexv',
    domain: 'Human-Computer Interaction (HCI) & Desktop Automation',
    category: 'Applied AI & RAG',
    platform: 'Desktop (Windows) & Web',
    year: '2026',
    semester: 'v2.5.3',
    bannerUrl: 'https://opengraph.githubassets.com/1/TheOrionGD/Chirogexv',
    posterUrl: `${POSTER_CDN}/Chirogexv.png`,
    description:
      'Chirogexv (v2.5.3) is a multimodal hand-gesture and voice-controlled desktop automation system ("Control Without Contact").',
    programmingLanguage: 'Python, JavaScript',
    techStack: ['FastAPI', 'Pydantic v2', 'MediaPipe', 'OpenCV', 'PyTorch', 'Hugging Face Transformers', 'PyAutoGUI', 'React 19', 'Vite 8', 'Three.js'],
    compositionSummary: 'JavaScript 40.3%, HTML 32.5%, Python 15.6%, CSS 10.2%, PowerShell 1.4%',
    composition: parseComp([['JavaScript', 40.3], ['HTML', 32.5], ['Python', 15.6], ['CSS', 10.2]]),
    githubUrl: 'https://github.com/TheOrionGD/Chirogexv',
    repoName: 'Chirogexv',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'HCI & Vision Engineer' }],
  },
  {
    id: 'daterakiv',
    slug: 'daterakiv',
    name: 'Daterakiv',
    domain: 'Local-First Personal Productivity & PWA Systems',
    category: 'Full-Stack & SaaS',
    platform: 'Web PWA',
    year: '2026',
    semester: 'Standalone',
    bannerUrl: 'https://opengraph.githubassets.com/1/TheOrionGD/Daterakiv',
    posterUrl: `${POSTER_CDN}/Daterakiv.png`,
    description:
      'Daterakiv (Daterakiv Archive Vault) is a client-offline, multi-profile calendar, tasks, notes, and reminders archive vault built as a Progressive Web App (PWA).',
    programmingLanguage: 'TypeScript',
    techStack: ['React 19', 'Vite 6', 'Tailwind CSS 4', 'PWA (Service Worker, localStorage)'],
    compositionSummary: 'TypeScript 98.4%, CSS 0.5%, JavaScript 0.5%, HTML 0.5%',
    composition: parseComp([['TypeScript', 98.4], ['CSS', 0.5], ['JavaScript', 0.5]]),
    githubUrl: 'https://github.com/TheOrionGD/Daterakiv',
    repoName: 'Daterakiv',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Creator' }],
  },
  {
    id: 'enticlinx',
    slug: 'enticlinx',
    name: 'Enticlinx',
    domain: 'Healthcare Informatics & Clinical NLP',
    category: 'Applied AI & RAG',
    platform: 'Web',
    year: '2026',
    semester: 'SEM-6 · CSB1332 — Design Project',
    bannerUrl: ACADEMIA_BANNER,
    posterUrl: `${POSTER_CDN}/Enticlinx.png`,
    description:
      'Enticlinx (v6.4.7) is a full-stack clinical AI and data platform designed for NLP entity extraction, ICD-11 semantic search, and role-based clinical workflows.',
    programmingLanguage: 'Python, TypeScript',
    techStack: ['FastAPI', 'React 18', 'Vite 6', 'Tailwind CSS 4', 'FAISS', 'NumPy', 'MongoDB', 'Prometheus'],
    compositionSummary: ACADEMIA_COMP,
    composition: parseComp([['TypeScript', 56], ['Python', 27.6], ['JavaScript', 5.5]]),
    githubUrl: ACADEMIA_REPO,
    repoName: 'Academia-Archive',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Clinical AI Engineer' }],
  },
  {
    id: 'fenceminuq',
    slug: 'fenceminuq',
    name: 'Fenceminuq',
    domain: 'Multi-Tenant Biometric Workforce & Geofencing',
    category: 'Full-Stack & SaaS',
    platform: 'Web',
    year: '2026',
    semester: 'VDart OJT · Intern-Archive',
    bannerUrl: INTERN_BANNER,
    posterUrl: `${POSTER_CDN}/Fenceminuq.png`,
    description:
      'Fenceminuq is a multi-tenant biometric workforce intelligence and geofenced attendance platform built with NestJS, React, and Python FastAPI.',
    programmingLanguage: 'TypeScript, Python',
    techStack: ['NestJS', 'React', 'Python FastAPI Biometrics Service'],
    compositionSummary: INTERN_COMP,
    composition: parseComp([['TypeScript', 50.1], ['JavaScript', 26.1], ['Python', 10.6]]),
    githubUrl: INTERN_REPO,
    repoName: 'Intern-Archive',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Full Stack Developer (VDart OJT)' }],
  },
  {
    id: 'festnovex',
    slug: 'festnovex',
    name: 'Festnovex',
    domain: 'Real-Time Event & Competitive Assessment Platform',
    category: 'Full-Stack & SaaS',
    platform: 'Web',
    year: '2026',
    semester: 'Standalone',
    bannerUrl: 'https://opengraph.githubassets.com/1/TheOrionGD/Festnovex',
    posterUrl: `${POSTER_CDN}/Festnovex.png`,
    description:
      'Festnovex is a real-time, multi-round technical event and coding competition platform designed for symposiums and hackathons.',
    programmingLanguage: 'JavaScript',
    techStack: ['React', 'Express', 'MongoDB'],
    compositionSummary: 'JavaScript 98%, CSS 1.9%, HTML 0.1%',
    composition: parseComp([['JavaScript', 98], ['CSS', 1.9], ['HTML', 0.1]]),
    githubUrl: 'https://github.com/TheOrionGD/Festnovex',
    repoName: 'Festnovex',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Creator & Event Systems Lead' }],
  },
  {
    id: 'hostelvor',
    slug: 'hostelvor',
    name: 'Hostelvor',
    domain: 'Institutional ERP & Campus Administration',
    category: 'Desktop, CLI & Tooling',
    platform: 'Desktop (Tkinter) & Web',
    year: '2026',
    semester: 'SEM-4 · CGB1221 — Database Management Systems',
    bannerUrl: ACADEMIA_BANNER,
    posterUrl: `${POSTER_CDN}/Hostelvor.png`,
    description:
      'Hostelvor is a role-based desktop hostel management system built with Python, Tkinter, and MySQL, paired with an interactive web presentation simulator.',
    programmingLanguage: 'Python, HTML, CSS, JavaScript',
    techStack: ['Python Tkinter', 'MySQL (mysql-connector-python)', 'HTML/CSS/JS Simulator'],
    compositionSummary: ACADEMIA_COMP,
    composition: parseComp([['Python', 27.6], ['HTML', 4.3], ['CSS', 1.9]]),
    githubUrl: ACADEMIA_REPO,
    repoName: 'Academia-Archive',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Creator (CGB1221 DBMS)' }],
  },
  {
    id: 'imapixorn',
    slug: 'imapixorn',
    name: 'Imapixorn',
    domain: 'Client-Side Media Processing & Graphics Tooling',
    category: 'Desktop, CLI & Tooling',
    platform: 'Web',
    year: '2025',
    semester: 'Standalone',
    bannerUrl: 'https://opengraph.githubassets.com/1/TheOrionGD/Imapixorn',
    posterUrl: `${POSTER_CDN}/Imapixorn.png`,
    description:
      'Imapixorn is a zero-dependency, client-side image manipulation studio built with HTML5, CSS3, and Vanilla JavaScript.',
    programmingLanguage: 'JavaScript, HTML, CSS',
    techStack: ['HTML5 Canvas API', 'FileReader API', 'CSS3', 'Vanilla JS'],
    compositionSummary: 'JavaScript 38.2%, CSS 34.6%, HTML 27.2%',
    composition: parseComp([['JavaScript', 38.2], ['CSS', 34.6], ['HTML', 27.2]]),
    githubUrl: 'https://github.com/TheOrionGD/Imapixorn',
    repoName: 'Imapixorn',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Creator' }],
  },
  {
    id: 'iriskredx',
    slug: 'iriskredx',
    name: 'Iriskredx',
    domain: 'FinTech Credit Risk & Underwriting Analytics',
    category: 'Applied AI & RAG',
    platform: 'Web',
    year: '2026',
    semester: 'Standalone',
    bannerUrl: 'https://opengraph.githubassets.com/1/TheOrionGD/Iriskredx',
    posterUrl: `${POSTER_CDN}/Iriskredx.png`,
    description:
      'Iriskredx is a full-stack, multi-tenant corporate credit risk intelligence and underwriting platform.',
    programmingLanguage: 'TypeScript',
    techStack: ['React 19', 'Vite', 'Tailwind CSS 4', 'Express 4', 'MongoDB', 'Firebase Auth', 'Google GenAI', 'Groq'],
    compositionSummary: 'TypeScript 99.5%, CSS 0.2%, HTML 0.2%, PowerShell 0.1%',
    composition: parseComp([['TypeScript', 99.5], ['CSS', 0.2], ['HTML', 0.2]]),
    githubUrl: 'https://github.com/TheOrionGD/Iriskredx',
    repoName: 'Iriskredx',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'FinTech & AI Architect' }],
  },
  {
    id: 'jotvibekx',
    slug: 'jotvibekx',
    name: 'Jotvibekx',
    domain: 'Agentic AI Engineering & Spec-Driven SDLC',
    category: 'Applied AI & RAG',
    platform: 'Web & CLI',
    year: '2026',
    semester: 'Kaggle-Archive',
    bannerUrl: KAGGLE_BANNER,
    posterUrl: `${POSTER_CDN}/Jotvibekx.png`,
    description:
      'Jotvibekx is a multi-module AI agent curriculum and engineering showcase designed to document a progressive five-day journey from foundational AI agent concepts and vibe coding to spec-driven, production-grade agentic systems.',
    programmingLanguage: 'Python, TypeScript',
    techStack: ['Google ADK', 'FastAPI', 'A2A SDK', 'React 19', 'Vite', 'Tailwind CSS', 'Docker', 'Terraform', 'OpenTelemetry'],
    compositionSummary: KAGGLE_COMP,
    composition: parseComp([['Python', 49.6], ['HTML', 25.9], ['JavaScript', 15.7], ['TypeScript', 3.2]]),
    githubUrl: KAGGLE_REPO,
    repoName: 'Kaggle-Archive',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Agentic Systems Architect' }],
  },
  {
    id: 'jumpavix',
    slug: 'jumpavix',
    name: 'Jumpavix',
    domain: 'Cross-Platform 2D Game Engineering',
    category: 'Mobile, AR & Games',
    platform: 'Web & Android',
    year: '2026',
    semester: 'Standalone',
    bannerUrl: 'https://opengraph.githubassets.com/1/TheOrionGD/Jumpavix',
    posterUrl: `${POSTER_CDN}/Jumpavix.png`,
    description:
      'Jumpavix is a cross-platform 2D arcade game built with HTML5 Canvas, Vanilla JavaScript, CSS3, and Capacitor 8.1.0 for web and Android.',
    programmingLanguage: 'JavaScript, HTML, CSS',
    techStack: ['HTML5 Canvas', 'Web Audio API', 'Capacitor 8.1.0', 'Android'],
    compositionSummary: 'JavaScript 53.6%, CSS 37%, HTML 6.9%, Java 2.5%',
    composition: parseComp([['JavaScript', 53.6], ['CSS', 37], ['HTML', 6.9], ['Java', 2.5]]),
    githubUrl: 'https://github.com/TheOrionGD/Jumpavix',
    repoName: 'Jumpavix',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Creator' }],
  },
  {
    id: 'lumikernx',
    slug: 'lumikernx',
    name: 'Lumikernx',
    domain: 'Systems Programming & Embedded Database Engines',
    category: 'Desktop, CLI & Tooling',
    platform: 'CLI & Web',
    year: '2026',
    semester: 'Standalone',
    bannerUrl: 'https://opengraph.githubassets.com/1/TheOrionGD/Lumikernx',
    posterUrl: `${POSTER_CDN}/Lumikernx.png`,
    description:
      'Lumikernx is a lightweight, pure-C embedded database management system (DBMS) with JSON persistence, indexing, and an interactive CLI.',
    programmingLanguage: 'C, HTML, CSS',
    techStack: ['Pure C Embedded DBMS', 'Custom JSON I/O', 'Windows SRWLOCK pthread wrapper', 'Static HTML/CSS'],
    compositionSummary: 'C 92.3%, HTML 7.4%, PowerShell 0.2%, Makefile 0.1%',
    composition: parseComp([['C', 92.3], ['HTML', 7.4], ['Makefile', 0.1]]),
    githubUrl: 'https://github.com/TheOrionGD/Lumikernx',
    repoName: 'Lumikernx',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Systems & C Programmer' }],
  },
  {
    id: 'meteoclimora',
    slug: 'meteoclimora',
    name: 'Meteoclimora',
    domain: 'Environmental Telemetry & Weather Analytics',
    category: 'Full-Stack & SaaS',
    platform: 'Web',
    year: '2026',
    semester: 'Intern-Archive (Quintaskv)',
    bannerUrl: INTERN_BANNER,
    posterUrl: `${POSTER_CDN}/Meteoclimora.png`,
    description:
      'Meteoclimora is a full-stack meteorological insights and weather operations console developed during the Prodigy InfoTech Web Development Internship.',
    programmingLanguage: 'JavaScript, HTML, CSS',
    techStack: ['Express.js', 'MongoDB', 'Tailwind CSS'],
    compositionSummary: INTERN_COMP,
    composition: parseComp([['JavaScript', 26.1], ['HTML', 6.9], ['CSS', 5.7]]),
    githubUrl: INTERN_REPO,
    repoName: 'Intern-Archive',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Web Development Intern' }],
  },
  {
    id: 'mobitraxv',
    slug: 'mobitraxv',
    name: 'Mobitraxv',
    domain: 'Network Diagnostics & Consent-Aware Geolocation',
    category: 'Desktop, CLI & Tooling',
    platform: 'Desktop (Java Swing) & Web',
    year: '2026',
    semester: 'SEM-3 · CGB1201 — Java Programming',
    bannerUrl: ACADEMIA_BANNER,
    posterUrl: `${POSTER_CDN}/Mobitraxv.png`,
    description:
      'Mobitraxv (GODFREY — Mobile Tracking System) is a Java desktop application for public IP metadata lookup and opt-in browser geolocation.',
    programmingLanguage: 'Java',
    techStack: ['Java Swing', 'OpenStreetMap/Leaflet', 'ipwho.is HTTPS API'],
    compositionSummary: ACADEMIA_COMP,
    composition: parseComp([['Java', 2.9], ['HTML', 4.3], ['JavaScript', 5.5]]),
    githubUrl: ACADEMIA_REPO,
    repoName: 'Academia-Archive',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Creator (CGB1201 Java)' }],
  },
  {
    id: 'narrativisora',
    slug: 'narrativisora',
    name: 'Narrativisora',
    domain: 'Static Web Engineering & Personal Branding',
    category: 'Full-Stack & SaaS',
    platform: 'Web',
    year: '2026',
    semester: 'Intern-Archive (Quintaskv)',
    bannerUrl: INTERN_BANNER,
    posterUrl: `${POSTER_CDN}/Narrativisora.png`,
    description:
      'Narrativisora is a static personal portfolio website developed during the Prodigy InfoTech Web Development Internship as a digital identity for Godfrey T R.',
    programmingLanguage: 'HTML, CSS, JavaScript',
    techStack: ['HTML5', 'CSS3 (Glassmorphism)', 'Vanilla JS'],
    compositionSummary: INTERN_COMP,
    composition: parseComp([['HTML', 6.9], ['CSS', 5.7], ['JavaScript', 26.1]]),
    githubUrl: INTERN_REPO,
    repoName: 'Intern-Archive',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Web Development Intern' }],
  },
  {
    id: 'nyxastrix',
    slug: 'nyxastrix',
    name: 'Nyxastrix',
    domain: 'Mobile Game Engineering & Tactical Puzzle Systems',
    category: 'Mobile, AR & Games',
    platform: 'Android',
    year: '2026',
    semester: 'Standalone',
    bannerUrl: 'https://opengraph.githubassets.com/1/TheOrionGD/Nyxastrix',
    posterUrl: `${POSTER_CDN}/Nyxastrix.png`,
    description:
      'Nyxastrix is a native Android landscape tactical puzzle and investigation game built with Kotlin and Gradle.',
    programmingLanguage: 'Kotlin',
    techStack: ['Android SDK', 'Gradle'],
    compositionSummary: 'Kotlin 100%',
    composition: parseComp([['Kotlin', 100]]),
    githubUrl: 'https://github.com/TheOrionGD/Nyxastrix',
    repoName: 'Nyxastrix',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Android Developer' }],
  },
  {
    id: 'ofradeskx',
    slug: 'ofradeskx',
    name: 'Ofradeskx',
    domain: 'Enterprise HRTech, Campus Placement & ATS',
    category: 'Full-Stack & SaaS',
    platform: 'Web',
    year: '2026',
    semester: 'Standalone',
    bannerUrl: 'https://opengraph.githubassets.com/1/TheOrionGD/Ofradeskx',
    posterUrl: `${POSTER_CDN}/Ofradeskx.png`,
    description:
      'Ofradeskx is a full-stack, multi-tenant SaaS ecosystem for university campus placements, mentorship, wellness, and AI-driven applicant tracking (ATS).',
    programmingLanguage: 'JavaScript',
    techStack: ['Multi-Tenant SaaS Web App & Modular Services', 'AI ATS'],
    compositionSummary: 'JavaScript 95.1%, Python 2%, CSS 1.5%, PowerShell 1.1%, HTML 0.1%, Java 0.1%',
    composition: parseComp([['JavaScript', 95.1], ['Python', 2], ['CSS', 1.5]]),
    githubUrl: 'https://github.com/TheOrionGD/Ofradeskx',
    repoName: 'Ofradeskx',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'SaaS Systems Architect' }],
  },
  {
    id: 'operiedgx',
    slug: 'operiedgx',
    name: 'Operiedgx',
    domain: 'Industrial IoT Telemetry & MSME FinTech Underwriting',
    category: 'Full-Stack & SaaS',
    platform: 'Web',
    year: '2026',
    semester: 'Standalone',
    bannerUrl: 'https://opengraph.githubassets.com/1/TheOrionGD/Operiedgx',
    posterUrl: `${POSTER_CDN}/Operiedgx.png`,
    description:
      'Operiedgx is an interactive React and Express prototype for unified shop-floor intelligence, bridging edge IoT telemetry with MSME credit and underwriting decisions.',
    programmingLanguage: 'JavaScript',
    techStack: ['React', 'Express', 'IoT Telemetry & MSME Underwriting Prototype'],
    compositionSummary: 'HTML 52.1%, TypeScript 47.9%',
    composition: parseComp([['HTML', 52.1], ['TypeScript', 47.9]]),
    githubUrl: 'https://github.com/TheOrionGD/Operiedgx',
    repoName: 'Operiedgx',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Creator' }],
  },
  {
    id: 'paskrypan',
    slug: 'paskrypan',
    name: 'Paskrypan',
    domain: 'Application Security & Credential Hygiene',
    category: 'Security & Systems',
    platform: 'Web',
    year: '2026',
    semester: 'Intern-Archive (Kryptliz)',
    bannerUrl: INTERN_BANNER,
    posterUrl: `${POSTER_CDN}/Paskrypan.png`,
    description:
      'Paskrypan is a browser-based password security application developed during an Adaovi cybersecurity internship to help users evaluate password strength and check breach exposure privately.',
    programmingLanguage: 'JavaScript, HTML, CSS',
    techStack: ['HTML5', 'CSS3', 'Vanilla JS', 'Web Crypto API', 'HIBP k-Anonymity API'],
    compositionSummary: INTERN_COMP,
    composition: parseComp([['JavaScript', 26.1], ['HTML', 6.9], ['CSS', 5.7]]),
    githubUrl: INTERN_REPO,
    repoName: 'Intern-Archive',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Cyber Security Intern (Adaovi)' }],
  },
  {
    id: 'queuslatx',
    slug: 'queuslatx',
    name: 'Queuslatx',
    domain: 'Data Structures & CLI Reservation Systems',
    category: 'Desktop, CLI & Tooling',
    platform: 'CLI',
    year: '2026',
    semester: 'SEM-2 · CGB1122 — Data Structures',
    bannerUrl: ACADEMIA_BANNER,
    posterUrl: `${POSTER_CDN}/Queuslatx.png`,
    description:
      'Queuslatx is a lightweight C-based command-line seat booking and priority waiting list management system.',
    programmingLanguage: 'C',
    techStack: ['Standard C Library', 'Singly Linked List', 'Priority Queue', 'Flat-File .dat Storage', 'CSV Export'],
    compositionSummary: ACADEMIA_COMP,
    composition: parseComp([['TypeScript', 56], ['Python', 27.6], ['JavaScript', 5.5]]),
    githubUrl: ACADEMIA_REPO,
    repoName: 'Academia-Archive',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Creator (CGB1122 DSA)' }],
  },
  {
    id: 'reqtracev',
    slug: 'reqtracev',
    name: 'Reqtracev',
    domain: 'Software Lifecycle Management & Requirements Traceability',
    category: 'Mobile, AR & Games',
    platform: 'Android',
    year: '2026',
    semester: 'Standalone',
    bannerUrl: 'https://opengraph.githubassets.com/1/TheOrionGD/Reqtracev',
    posterUrl: `${POSTER_CDN}/Reqtracev.png`,
    description:
      'Reqtracev is a native Android enterprise software lifecycle and bidirectional traceability platform built with Kotlin and Gradle.',
    programmingLanguage: 'Kotlin',
    techStack: ['Android SDK', 'Gradle'],
    compositionSummary: 'Kotlin 100%',
    composition: parseComp([['Kotlin', 100]]),
    githubUrl: 'https://github.com/TheOrionGD/Reqtracev',
    repoName: 'Reqtracev',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Android Developer' }],
  },
  {
    id: 'scholmsai',
    slug: 'scholmsai',
    name: 'Scholmsai',
    domain: 'Adaptive Learning Management Systems (LMS)',
    category: 'Applied AI & RAG',
    platform: 'Web',
    year: '2026',
    semester: 'SEM-5 · CSB1303 — Object Oriented Analysis and Design',
    bannerUrl: ACADEMIA_BANNER,
    posterUrl: `${POSTER_CDN}/Scholmsai.png`,
    description:
      'Scholmsai is an adaptive AI-powered learning management system (LMS) developed as a college course-end semester project.',
    programmingLanguage: 'TypeScript',
    techStack: ['React 19', 'Vite', 'Express', 'MongoDB', 'Google GenAI', 'localStorage'],
    compositionSummary: ACADEMIA_COMP,
    composition: parseComp([['TypeScript', 56], ['Python', 27.6], ['JavaScript', 5.5]]),
    githubUrl: ACADEMIA_REPO,
    repoName: 'Academia-Archive',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Creator (CSB1303 OOAD)' }],
  },
  {
    id: 'skilbentx',
    slug: 'skilbentx',
    name: 'Skilbentx',
    domain: 'UI/UX Design Systems & Portfolio Showcase',
    category: 'Full-Stack & SaaS',
    platform: 'Web',
    year: '2026',
    semester: 'Intern-Archive',
    bannerUrl: INTERN_BANNER,
    posterUrl: `${POSTER_CDN}/Skilbentx.png`,
    description:
      'Skilbentx is a static, animated UI/UX internship portfolio showcasing SkillCraft internship deliverables, Canva Inspiration, Figma design sources, PDF presentations, and official credentials.',
    programmingLanguage: 'HTML, CSS, JavaScript',
    techStack: ['Static HTML', 'CSS', 'Figma Assets', 'Bento-Grid UI'],
    compositionSummary: INTERN_COMP,
    composition: parseComp([['HTML', 6.9], ['CSS', 5.7], ['JavaScript', 26.1]]),
    githubUrl: INTERN_REPO,
    repoName: 'Intern-Archive',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'UI/UX Designer (SkillCraft)' }],
  },
  {
    id: 'texnlporx',
    slug: 'texnlporx',
    name: 'Texnlporx',
    domain: 'Natural Language Processing (NLP) & Text Analytics',
    category: 'Applied AI & RAG',
    platform: 'CLI & Web',
    year: '2026',
    semester: 'SEM-2 · CGB1121 — Python Programming',
    bannerUrl: ACADEMIA_BANNER,
    posterUrl: `${POSTER_CDN}/Texnlporx.png`,
    description:
      'Texnlporx is a modular Python NLP library and command-line tool designed to explore unstructured text through classical natural language processing analysis.',
    programmingLanguage: 'Python, HTML, CSS, JavaScript',
    techStack: ['Modular Python NLP Package (NLPPipeline, FileLoader)', 'Static HTML/CSS/JS Demo'],
    compositionSummary: ACADEMIA_COMP,
    composition: parseComp([['Python', 27.6], ['JavaScript', 5.5], ['HTML', 4.3]]),
    githubUrl: ACADEMIA_REPO,
    repoName: 'Academia-Archive',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Creator (CGB1121 Python)' }],
  },
  {
    id: 'theoriongd',
    slug: 'theoriongd',
    name: 'TheOrionGD',
    domain: 'Developer Portfolio & System Architecture Showcase',
    category: 'Full-Stack & SaaS',
    platform: 'Web',
    year: '2026',
    semester: 'Main Portfolio',
    bannerUrl: 'https://opengraph.githubassets.com/1/TheOrionGD/TheOrionGD',
    posterUrl: `${POSTER_CDN}/TheOrionGD.png`,
    description:
      'TheOrionGD is the main developer portfolio and system architecture showcase for Godfrey T R (https://the-orion-gd.vercel.app/).',
    programmingLanguage: 'TypeScript',
    techStack: ['Next.js', 'React', 'Tailwind CSS', 'Brevo API', 'Vercel'],
    compositionSummary: 'TypeScript 81%, JavaScript 16.1%, CSS 2.5%, HTML 0.3%',
    composition: parseComp([['TypeScript', 81], ['JavaScript', 16.1], ['CSS', 2.5], ['HTML', 0.3]]),
    githubUrl: 'https://github.com/TheOrionGD/TheOrionGD',
    liveUrl: 'https://the-orion-gd.vercel.app/',
    repoName: 'TheOrionGD',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Creator' }],
  },
  {
    id: 'tickorhythra',
    slug: 'tickorhythra',
    name: 'Tickorhythra',
    domain: 'Precision Timing & Browser Productivity Utilities',
    category: 'Full-Stack & SaaS',
    platform: 'Web',
    year: '2026',
    semester: 'Intern-Archive (Quintaskv)',
    bannerUrl: INTERN_BANNER,
    posterUrl: `${POSTER_CDN}/Tickorhythra.png`,
    description:
      'Tickorhythra is a precision browser-based chronometer, stopwatch, and Pomodoro focus timer developed during the Prodigy InfoTech Web Development Internship.',
    programmingLanguage: 'JavaScript, HTML, CSS',
    techStack: ['HTML5', 'CSS3', 'Vanilla JS', 'performance.now()', 'requestAnimationFrame', 'Web Audio API'],
    compositionSummary: INTERN_COMP,
    composition: parseComp([['JavaScript', 26.1], ['HTML', 6.9], ['CSS', 5.7]]),
    githubUrl: INTERN_REPO,
    repoName: 'Intern-Archive',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Web Development Intern' }],
  },
  {
    id: 'timatendx',
    slug: 'timatendx',
    name: 'Timatendx',
    domain: 'Enterprise Attendance & Roster Management',
    category: 'Full-Stack & SaaS',
    platform: 'Web',
    year: '2026',
    semester: 'SEM-6 · CSB1321 — Web Technology',
    bannerUrl: ACADEMIA_BANNER,
    posterUrl: `${POSTER_CDN}/Timatendx.png`,
    description:
      'Timatendx Workforce is a lightweight Java and MySQL attendance management system for marking and reviewing daily student records.',
    programmingLanguage: 'Java, JavaScript, SQL',
    techStack: ['Java Servlet API 4.0.1', 'AngularJS 1.8.2', 'JDBC', 'MySQL 8.0', 'Maven', 'Apache Tomcat'],
    compositionSummary: ACADEMIA_COMP,
    composition: parseComp([['Java', 2.9], ['JavaScript', 5.5], ['HTML', 4.3]]),
    githubUrl: ACADEMIA_REPO,
    repoName: 'Academia-Archive',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Creator (CSB1321 Web Tech)' }],
  },
  {
    id: 'trifstudx',
    slug: 'trifstudx',
    name: 'Trifstudx',
    domain: 'Personalized EdTech & Human-in-the-Loop AI Coaching',
    category: 'Applied AI & RAG',
    platform: 'Web',
    year: '2026',
    semester: 'Kaggle Capstone',
    bannerUrl: KAGGLE_BANNER,
    posterUrl: `${POSTER_CDN}/Trifstudx.png`,
    description:
      'Trifstudx Agent is an educational AI study coach developed as a Kaggle capstone submission for the AI Agents: Intensive Vibe Coding Capstone Project.',
    programmingLanguage: 'Python, TypeScript',
    techStack: ['Google ADK', 'FastAPI', 'FastMCP', 'React', 'Groq Llama 3'],
    compositionSummary: KAGGLE_COMP,
    composition: parseComp([['Python', 49.6], ['JavaScript', 15.7], ['TypeScript', 3.2]]),
    githubUrl: KAGGLE_REPO,
    repoName: 'Kaggle-Archive',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Kaggle Capstone Builder' }],
  },
  {
    id: 'veltroglos',
    slug: 'veltroglos',
    name: 'Veltroglos',
    domain: 'Multilingual NLP & Real-Time Communication',
    category: 'Applied AI & RAG',
    platform: 'Web',
    year: '2025',
    semester: 'Standalone',
    bannerUrl: 'https://opengraph.githubassets.com/1/TheOrionGD/Veltroglos',
    posterUrl: `${POSTER_CDN}/Veltroglos.png`,
    description:
      'Veltroglos is a browser-based AI language workspace designed for real-time text translation, sentiment analysis, speech transcription, and conversational voice interaction.',
    programmingLanguage: 'TypeScript',
    techStack: ['React 19', 'Vite', 'MongoDB', 'Groq AI', 'Vercel'],
    compositionSummary: 'TypeScript 95.4%, CSS 4.2%, HTML 0.3%, JavaScript 0.1%',
    composition: parseComp([['TypeScript', 95.4], ['CSS', 4.2], ['HTML', 0.3]]),
    githubUrl: 'https://github.com/TheOrionGD/Veltroglos',
    repoName: 'Veltroglos',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Creator' }],
  },
  {
    id: 'vigilcage',
    slug: 'vigilcage',
    name: 'VigilCage',
    domain: 'Endpoint Forensics & Blue-Team Incident Response',
    category: 'Security & Systems',
    platform: 'Desktop (Windows VM CLI)',
    year: '2026',
    semester: 'Intern-Archive (Kryptliz)',
    bannerUrl: INTERN_BANNER,
    posterUrl: `${POSTER_CDN}/VigilCage.png`,
    description:
      'VigilCage is a sandboxed, self-limiting endpoint capture, blue-team remediation, and automated verification toolkit built with Python 3.10+ for isolated Windows virtual machines.',
    programmingLanguage: 'Python',
    techStack: ['Python 3.10+ Sandboxed Forensics & Remediation CLI'],
    compositionSummary: INTERN_COMP,
    composition: parseComp([['Python', 10.6], ['TypeScript', 50.1], ['JavaScript', 26.1]]),
    githubUrl: INTERN_REPO,
    repoName: 'Intern-Archive',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Cyber Security Intern (Adaovi)' }],
  },
  {
    id: 'worldekov',
    slug: 'worldekov',
    name: 'Worldekov',
    domain: 'Sustainability Analytics & Decision-Support Systems',
    category: 'Full-Stack & SaaS',
    platform: 'Web',
    year: '2026',
    semester: 'SEM-7 · GEA1401 — Environmental Sciences',
    bannerUrl: ACADEMIA_BANNER,
    posterUrl: `${POSTER_CDN}/Worldekov.png`,
    description:
      'Worldekov (Ecosphere) is a TypeScript-based sustainability decision-support prototype spanning household, campus, and regional workflows.',
    programmingLanguage: 'TypeScript',
    techStack: ['Next.js / TypeScript Web Prototype'],
    compositionSummary: ACADEMIA_COMP,
    composition: parseComp([['TypeScript', 56], ['Python', 27.6], ['JavaScript', 5.5]]),
    githubUrl: ACADEMIA_REPO,
    repoName: 'Academia-Archive',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Creator (GEA1401)' }],
  },
  {
    id: 'xorionhud',
    slug: 'xorionhud',
    name: 'Xorionhud',
    domain: 'Desktop UI Engineering & System Overlay Widgets',
    category: 'Desktop, CLI & Tooling',
    platform: 'Desktop (Windows)',
    year: '2026',
    semester: 'Standalone',
    bannerUrl: 'https://opengraph.githubassets.com/1/TheOrionGD/Xorionhud',
    posterUrl: `${POSTER_CDN}/Xorionhud.png`,
    description:
      'Xorionhud is a lightweight, hardware-composited 32bpp Windows desktop identity widget built with C# and .NET 8.0 Windows Forms.',
    programmingLanguage: 'C#',
    techStack: ['.NET 8.0 Windows Forms', '32bpp Hardware-Composited UI'],
    compositionSummary: 'C# 100%',
    composition: parseComp([['C#', 100]]),
    githubUrl: 'https://github.com/TheOrionGD/Xorionhud',
    repoName: 'Xorionhud',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Creator' }],
  },
  {
    id: 'zenthmext',
    slug: 'zenthmext',
    name: 'Zenthmext',
    domain: 'Media Extraction & Spatial Web Interfaces',
    category: 'Desktop, CLI & Tooling',
    platform: 'Web',
    year: '2026',
    semester: 'Standalone',
    bannerUrl: 'https://opengraph.githubassets.com/1/TheOrionGD/Zenthmext',
    posterUrl: `${POSTER_CDN}/Zenthmext.png`,
    description:
      'Zenthmext is a spatial UI universal media extraction and local vault management platform.',
    programmingLanguage: 'Python, JavaScript',
    techStack: ['React', 'FastAPI'],
    compositionSummary: 'JavaScript 73.2%, Python 22.1%, CSS 3.8%, HTML 0.5%, Batchfile 0.4%',
    composition: parseComp([['JavaScript', 73.2], ['Python', 22.1], ['CSS', 3.8]]),
    githubUrl: 'https://github.com/TheOrionGD/Zenthmext',
    repoName: 'Zenthmext',
    fallbackCollaborators: [{ login: 'TheOrionGD', role: 'Creator' }],
  },
];

export const FEATURED_PROJECTS: ProjectRecord[] = ALL_46_PROJECTS.filter((p) => p.featured);

export const LEADERSHIP_ROLES: LeadershipRole[] = [
  {
    id: 'xr-vp',
    index: '01',
    role: 'Vice President – XR Club',
    scope: 'Executive Lead',
    organization: 'K. Ramakrishnan College of Technology (KRCT)',
    period: '2025 – 2026',
    impactMetric: 'Executive Lead · XR Club at KRCT',
    summary:
      'Vice President of the XR Club at KRCT, guiding spatial computing initiatives, 3D web sessions, and technical workshops.',
    outcomes: [
      'Directed executive roadmap and student workshops for extended reality and 3D interfaces',
      'Mentored student teams prototyping interactive spatial experiences',
    ],
  },
  {
    id: 'nss-senior',
    index: '02',
    role: 'NSS Senior Coordinator',
    scope: 'Community Lead',
    organization: 'National Service Scheme · KRCT',
    period: '2024 – 2025',
    impactMetric: '150 Volunteers · 7-Day Community Camp',
    summary:
      'Led 150 volunteers across a 7-day community camp (NSS UPES; Godfrey T R-Certificate & Pledge_Merged).',
    outcomes: [
      'Coordinated daily logistics and multi-team outreach for 150 student volunteers',
      'Championed civic awareness campaigns including Pledge Against Drug Abuse and Fit India',
    ],
  },
  {
    id: 'enthusia',
    index: '03',
    role: 'Events Coordinator – Enthusia',
    scope: 'Event Lead',
    organization: 'KRCT Enthusia (2024 & 2025)',
    period: '2024 & 2025',
    impactMetric: 'College-Wide Events Coordinator',
    summary:
      'Organized college-wide technical and cultural events for Enthusia 2024 & 2025.',
    outcomes: [
      'Managed stage scheduling, event registrations, and student coordinator squads',
      'Delivered smooth execution across consecutive 2024 and 2025 Enthusia editions',
    ],
  },
  {
    id: 'overall-coord',
    index: '04',
    role: 'Overall Coordinator',
    scope: 'Fest Lead',
    organization: 'Department Technical Fest & Hackathon Cohorts',
    period: '2025',
    impactMetric: 'Department Fest & Hackathon Operations',
    summary:
      'Overall Coordinator for department technical fest and hackathon cohorts (including FESTRONIX2K25).',
    outcomes: [
      'Synchronized technical competition tracks, judging workflows, and participant operations',
      'Supported real-time event execution alongside platforms like Festnovex',
    ],
  },
  {
    id: 'hackathon-lead',
    index: '05',
    role: 'Hackathon & Cohort Builder',
    scope: 'Team Lead',
    organization: 'NHAI 7.0 · AI x MedTech · CampusX · Codeathon · Oasys IT · Jet',
    period: '2025 – 2026',
    impactMetric: '7 Competitive Hackathons & Startup Cohorts',
    summary:
      'Competed & led builds across AI x MedTech (Health-In-Pixels), Code Sprint 6.0, CampusX, Codeathon, Jet & Oasys IT Hackathons.',
    outcomes: [
      'Recognized as Best Participant in Coding, Debugging, Developing & Hardware Modeling at Oasys IT Hackathon',
      'Led full-stack and Edge-AI architecture on Facivestx (FaceShield Auth Platform) for NHAI 7.0',
    ],
  },
];

// Exact 4 Internships from 4. experience
export const INTERNSHIPS: InternshipItem[] = [
  {
    id: 'vdart',
    index: '01',
    role: 'Full Stack Developer',
    company: 'VDart',
    period: 'Jan 2026',
    location: 'Tiruchirappalli',
    shortSummary:
      'Completed rigorous On-the-Job Training (OJT) in full-stack development in Tiruchirappalli, meeting accelerated delivery milestones.',
    certificateFile: 'VDart OJT Internship.pdf',
    certificateUrl: `${CERT_CDN}/VDart%20OJT%20Internship.pdf`,
    keyLearnings: ['Team collaboration', 'Agile scrums', 'Live debugging'],
    knowledgeGained: 'Shipping MERN-stack features in client sprints',
    appliedWork: 'FenceIN (MERN)',
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'NestJS', 'FastAPI'],
  },
  {
    id: 'skillcraft',
    index: '02',
    role: 'UI/UX Designer',
    company: 'SkillCraft Technology',
    period: 'Feb 2025 - Mar 2025',
    location: 'Remote',
    shortSummary:
      'Redesigned a homepage applying improved information architecture and visual hierarchy focused on mobile-first usability.',
    certificateFile: 'UI-UX Design Internship.pdf',
    certificateUrl: `${CERT_CDN}/UI-UX%20Design%20Internship.pdf`,
    keyLearnings: ['Information architecture', 'Visual hierarchy', 'Figma prototyping'],
    knowledgeGained: 'Mobile-first usability & design systems',
    appliedWork: 'Portfolio & client UI/UX redesigns (Skilbentx)',
    stack: ['Figma', 'Information Architecture', 'Visual Hierarchy', 'Mobile-First UX'],
  },
  {
    id: 'prodigy',
    index: '03',
    role: 'Web Development Intern',
    company: 'Prodigy InfoTech',
    period: 'Aug 2024 - Sep 2024',
    location: 'Remote',
    shortSummary:
      'Built a real-time weather web application integrating OpenWeather REST APIs with location-based dynamic rendering.',
    certificateFile: 'Web Dev Internship.pdf',
    certificateUrl: `${CERT_CDN}/Web%20Dev%20Internship.pdf`,
    keyLearnings: ['REST API integration', 'Dynamic DOM rendering', 'Multi-task web delivery'],
    knowledgeGained: 'Frontend state & async API handling',
    appliedWork: 'OpenWeather REST Web App (Meteoclimora, Algorivexara, Arcadynovexa, Narrativisora, Tickorhythra)',
    stack: ['JavaScript', 'HTML5', 'CSS3', 'OpenWeather REST API', 'Express'],
  },
  {
    id: 'adaovi',
    index: '04',
    role: 'Cyber Security Intern',
    company: 'Adaovi',
    period: 'Jun 2024 - Jul 2024',
    location: 'Remote',
    shortSummary:
      'Engineered a password strength checker applying entropy-based validation and real-time feedback logic.',
    certificateFile: 'Cyber Security Internship.pdf',
    certificateUrl: `${CERT_CDN}/Cyber%20Security%20Internship.pdf`,
    keyLearnings: ['Defensive security', 'Entropy validation', 'Real-time feedback logic'],
    knowledgeGained: 'Blue-team hardening & VM isolation',
    appliedWork: 'VigilCage, Password Strength Checker (Paskrypan)',
    stack: ['Python 3.10+', 'Web Crypto API', 'HIBP k-Anonymity', 'VM Hardening'],
  },
];

// Exact 7 Hackathons from 13. hackathons
export const HACKATHONS: HackathonItem[] = [
  {
    id: 'nhai-7',
    index: '01',
    name: 'NHAI Innovation Hackathon 7.0',
    organizer: 'NHAI',
    projectBuilt: 'FaceShield Auth Platform (Facivestx)',
    badge: 'Jun - Jul 2026',
    date: 'Jun - Jul 2026',
    summary:
      'Developed the FaceShield Auth Platform (Facivestx)—an offline-first EdgeAI biometric identity verification and workforce attendance platform using NestJS 11, React 19, FastAPI, MediaPipe, and face-api.',
    stack: ['NestJS 11', 'React 19', 'FastAPI', 'MediaPipe', 'PostgreSQL', 'IndexedDB'],
    image: '/src/assets/images/hackathon_arena_stage_1797264332947.jpg',
  },
  {
    id: 'ai-medtech',
    index: '02',
    name: 'AI x MedTech Startup Hackathon Cohort',
    organizer: 'CU-TBI | Chandigarh University',
    projectBuilt: 'HEALT-S6B4VA · Health-In-Pixels',
    badge: 'Jan 2026',
    date: 'Jan 2026',
    summary:
      'Selected for the Health-In-Pixels Startup Hackathon Cohort (Ministry of Health & Electronics and IT · CU-TBI), building AI-driven MedTech solutions with rapid clinical prototyping.',
    stack: ['Applied AI', 'FastAPI', 'React', 'MedTech Workflows'],
    image: '/src/assets/images/journey_ai_lab_1797264332376.jpg',
  },
  {
    id: 'campusx',
    index: '03',
    name: 'CampusX Hackathon',
    organizer: 'Jeppiaar Engineering College · CampusX',
    projectBuilt: 'CampusX Rapid Prototype',
    badge: 'Mar 2026',
    date: 'Mar 2026',
    summary:
      'Participated in the CampusX Hackathon in March 2026, executing collaborative problem-solving, full-stack prototyping, and rapid debugging under competitive sprint constraints.',
    stack: ['Python', 'React', 'FastAPI', 'Rapid Prototyping'],
    image: '/src/assets/images/freelance_portal_banner_1797264331104.jpg',
  },
  {
    id: 'codeathon',
    index: '04',
    name: 'Codeathon',
    organizer: 'Prathyusha Engineering College (PEC) / KRCT',
    projectBuilt: 'Codeathon 4.0 Sprint Solution',
    badge: 'Mar 2026',
    date: 'Mar 2026',
    summary:
      'Competed in Codeathon 4.0 (24-hour hackathon) in March 2026, demonstrating sustained coding velocity, teamwork, and working software delivery under time pressure.',
    stack: ['TypeScript', 'Python', 'Full-Stack Web', 'Debugging'],
    image: '/src/assets/images/journey_campus_dawn_1797264330980.jpg',
  },
  {
    id: 'code-sprint',
    index: '05',
    name: 'Code Sprint 6.0',
    organizer: 'Department of CSE & IT, KRCT',
    projectBuilt: 'Code Sprint 6.0 Rapid Build',
    badge: 'Dec 2025',
    date: 'Dec 2025',
    summary:
      'Participated in CODESPRINT 6.0, a high-intensity internal hackathon organized by the Department of CSE & IT at K. Ramakrishnan College of Technology.',
    stack: ['React', 'Express', 'MongoDB', 'JavaScript'],
    image: '/src/assets/images/gallery_convocation_stage_1797264331029.jpg',
  },
  {
    id: 'oasys',
    index: '06',
    name: 'Oasys IT Hackathon',
    organizer: 'OASYS Institute of Technology',
    projectBuilt: 'Best Participant Award Build',
    badge: 'Dec 2025',
    date: 'Dec 2025',
    summary:
      'Recognized as Best Participant in Coding, Debugging, Developing, and Hardware Modeling at OASYS IT Hackathon.',
    stack: ['Full-Stack', 'Hardware Modeling', 'Debugging', 'Python'],
    image: '/src/assets/images/hackathon_arena_stage_1797264332947.jpg',
  },
  {
    id: 'jet-hackathon',
    index: '07',
    name: 'Jet Hackathon',
    organizer: 'Jeyram Educational Institution',
    projectBuilt: 'JET Hackathon 1.0 Web MVP',
    badge: 'Aug 2025',
    date: 'Aug 2025',
    summary:
      'Competed in JET Hackathon 1.0 highlighting full-stack web development, clean UX, and rapid technical innovation.',
    stack: ['React', 'Vite', 'FastAPI', 'REST APIs'],
    image: '/src/assets/images/journey_ai_lab_1797264332376.jpg',
  },
];

// Strict NDA-safe Freelancing Domains (NO client names, NO product names, NO client URLs)
export const FREELANCE_DOMAINS: FreelanceDomain[] = [
  {
    id: 'fullstack-platforms',
    title: 'Full-Stack Web Platforms',
    summary: 'End-to-end production web applications with authentication, role permissions, and resilient database schemas.',
    deliverables: ['Multi-role RBAC portals', 'Transactional workflows', 'Automated deployment pipelines'],
    architecturePattern: 'React 19 + TypeScript + NestJS / Express + MongoDB / PostgreSQL',
  },
  {
    id: 'ai-llm-tools',
    title: 'AI & LLM-Integrated Tools',
    summary: 'Applied generative AI assistants, semantic document search, and automated extraction workflows with guardrails.',
    deliverables: ['Citation-grounded RAG chat', 'Document & audio parsing', 'Structured JSON tool execution'],
    architecturePattern: 'FastAPI + LangChain / Google ADK + ChromaDB + Gemini / Groq',
  },
  {
    id: 'admin-dashboards',
    title: 'Admin & Operations Dashboards',
    summary: 'High-density analytics interfaces, tabular reporting views, and live operational control surfaces.',
    deliverables: ['Tabular KPI monitoring', 'Exportable CSV/PDF reports', 'Audit & activity streams'],
    architecturePattern: 'TypeScript + Tailwind CSS + Tabular Metrics + REST APIs',
  },
  {
    id: 'ui-ux-redesigns',
    title: 'Responsive UI/UX Redesigns',
    summary: 'Transforming legacy interfaces into clean, accessible, mobile-first design systems built for speed.',
    deliverables: ['Figma design systems', 'WCAG AA contrast compliance', 'Motion-disciplined React implementation'],
    architecturePattern: 'Figma + Semantic CSS Tokens + Responsive CSS Grid',
  },
  {
    id: 'android-apps',
    title: 'Android Mobile Applications',
    summary: 'Native Android experiences built with offline resilience, smooth navigation, and Play-ready compliance.',
    deliverables: ['Kotlin/Java native builds', 'Local persistence & sync', 'Play Console release packaging'],
    architecturePattern: 'Kotlin + Java + Android SDK + Google Play Console',
  },
  {
    id: 'rest-api-db',
    title: 'REST API & Database Architectures',
    summary: 'Scalable backend services with strict input validation, OAuth2 security, and clean documentation.',
    deliverables: ['OpenAPI / Postman suites', 'OAuth2 & cryptographic tokens', 'Dockerized cloud readiness'],
    architecturePattern: 'FastAPI / NestJS + Docker + PostgreSQL / MongoDB',
  },
];

// 16 Curated Gallery Frames (strictly within the 15–25 approved image count rule)
const LOCAL_FALLBACKS = [
  '/src/assets/images/journey_campus_dawn_1797264330980.jpg',
  '/src/assets/images/hackathon_arena_stage_1797264332947.jpg',
  '/src/assets/images/gallery_convocation_stage_1797264331029.jpg',
  '/src/assets/images/journey_ai_lab_1797264332376.jpg',
  '/src/assets/images/freelance_portal_banner_1797264331104.jpg',
];

export const GALLERY_MEDIA = [
  {
    src: `${GALLERY_CDN}/1.jpg`,
    fallbackSrc: LOCAL_FALLBACKS[0],
    caption: 'KRCT Gates & Early Morning Campus Foundation (Aug 2023)',
    tag: 'Act I · Campus',
  },
  {
    src: `${GALLERY_CDN}/2.jpg`,
    fallbackSrc: LOCAL_FALLBACKS[1],
    caption: 'NHAI Innovation Hackathon 7.0 — FaceShield Auth Sprint',
    tag: 'Hackathon · 01',
  },
  {
    src: `${GALLERY_CDN}/3.jpg`,
    fallbackSrc: LOCAL_FALLBACKS[2],
    caption: 'FESTRONIX2K25 & Enthusia Stage Operations Leadership',
    tag: 'Leadership · Fest',
  },
  {
    src: `${GALLERY_CDN}/4.jpg`,
    fallbackSrc: LOCAL_FALLBACKS[3],
    caption: 'Applied AI Systems Lab — RAG, Google ADK & Telemetry',
    tag: 'Engineering · AI',
  },
  {
    src: `${GALLERY_CDN}/5.jpg`,
    fallbackSrc: LOCAL_FALLBACKS[4],
    caption: 'VDart OJT Tiruchirappalli — FenceIN MERN Engineering',
    tag: 'VDart · OJT',
  },
  {
    src: `${GALLERY_CDN}/6.jpg`,
    fallbackSrc: LOCAL_FALLBACKS[0],
    caption: 'NSS Senior Coordinator — 150 Volunteers Special Camp',
    tag: 'Community · NSS',
  },
  {
    src: `${GALLERY_CDN}/7.jpg`,
    fallbackSrc: LOCAL_FALLBACKS[1],
    caption: 'OASYS IT Hackathon — Best Participant Recognition',
    tag: 'Hackathon · Award',
  },
  {
    src: `${GALLERY_CDN}/8.jpg`,
    fallbackSrc: LOCAL_FALLBACKS[2],
    caption: 'XR Club Vice Presidency — Spatial Computing Workshops',
    tag: 'Leadership · XR',
  },
  {
    src: `${GALLERY_CDN}/9.jpg`,
    fallbackSrc: LOCAL_FALLBACKS[3],
    caption: 'AI x MedTech Startup Cohort (CU-TBI | HEALT-S6B4VA)',
    tag: 'MedTech · Cohort',
  },
  {
    src: `${GALLERY_CDN}/10.jpg`,
    fallbackSrc: LOCAL_FALLBACKS[4],
    caption: 'SkillCraft UI/UX Design Systems & Figma Prototyping',
    tag: 'Design · UI/UX',
  },
  {
    src: `${GALLERY_CDN}/11.jpg`,
    fallbackSrc: LOCAL_FALLBACKS[1],
    caption: 'CampusX & Codeathon 4.0 — 24-Hour Rapid Engineering',
    tag: 'Hackathon · Sprint',
  },
  {
    src: `${GALLERY_CDN}/12.jpg`,
    fallbackSrc: LOCAL_FALLBACKS[3],
    caption: 'Adaovi Cyber Security & VigilCage Blue-Team Tooling',
    tag: 'Security · Ops',
  },
  {
    src: `${GALLERY_CDN}/13.jpg`,
    fallbackSrc: LOCAL_FALLBACKS[2],
    caption: 'NIT Trichy PROBE 2025 — Brain Spark Symposium',
    tag: 'Symposium · NITT',
  },
  {
    src: `${GALLERY_CDN}/14.jpg`,
    fallbackSrc: LOCAL_FALLBACKS[4],
    caption: 'Google Play Release — Connify (com.connify) under CSE23A Labs',
    tag: 'Android · Play Store',
  },
  {
    src: `${GALLERY_CDN}/15.jpg`,
    fallbackSrc: LOCAL_FALLBACKS[0],
    caption: 'Indian Patent Filing 202441033032 A — IR Sensor Research',
    tag: 'Patent · Research',
  },
  {
    src: `${GALLERY_CDN}/16.jpg`,
    fallbackSrc: LOCAL_FALLBACKS[3],
    caption: 'TheOrionGD Workshop — 46 Documented Engineering Systems',
    tag: 'Archive · 46 Builds',
  },
];
