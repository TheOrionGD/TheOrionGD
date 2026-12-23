export type ExplorationPath =
  | 'Engineering'
  | 'Discovery'
  | 'Leadership'
  | 'Creativity'
  | 'Professional Growth';

export interface JourneyChapter {
  id: number;
  code: string;
  actId: number;
  actTitle: string;
  year: string;
  title: string;
  subtitle: string;
  paths: ExplorationPath[];
  narrative: string;
  evidenceTitle: string;
  evidenceType: string;
  evidenceUrl?: string;
  image: string;
  associatedWork: string[];
  reflection: string;
}

export interface JourneyAct {
  id: number;
  roman: string;
  title: string;
  year: string;
  summary: string;
}

export const JOURNEY_ACTS: JourneyAct[] = [
  {
    id: 1,
    roman: 'ACT I',
    title: 'The Unknown World',
    year: '2023',
    summary: 'Stepping beyond school bells into university engineering, first codebases, and patented invention.',
  },
  {
    id: 2,
    roman: 'ACT II',
    title: 'The Awakening',
    year: '2024',
    summary: 'Establishing TheOrionGD, shipping first web and cybersecurity systems, and stepping onto national stages.',
  },
  {
    id: 3,
    roman: 'ACT III',
    title: 'The Expansion',
    year: '2025',
    summary: 'UI/UX craftsmanship, hackathon arenas, applied AI pipelines, campus leadership, and Google Play release.',
  },
  {
    id: 4,
    roman: 'ACT IV',
    title: 'The Multiverse of Possibilities',
    year: '2026',
    summary: 'Industry OJT at VDart, 46 engineering builds, multi-agent GenAI architectures, and flagship product lines.',
  },
  {
    id: 5,
    roman: 'ACT V',
    title: 'The Unwritten Chapter',
    year: '2027 & Beyond',
    summary: 'Looking outward from a solid foundation toward systems yet to be imagined and built.',
  },
];

const IMG_CAMPUS = '/src/assets/images/journey_campus_dawn_1797264330980.jpg';
const IMG_LAB = '/src/assets/images/journey_ai_lab_1797264332376.jpg';
const IMG_HACK = '/src/assets/images/hackathon_arena_stage_1797264332947.jpg';
const IMG_STAGE = '/src/assets/images/gallery_convocation_stage_1797264331029.jpg';
const IMG_STUDIO = '/src/assets/images/freelance_portal_banner_1797264331104.jpg';

export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    id: 1,
    code: '01',
    actId: 1,
    actTitle: 'The Unknown World',
    year: '2019–2023',
    title: 'The Last Bell',
    subtitle: 'Completing Higher Secondary (79%) at Sribala Vidyamandir and stepping into open terrain.',
    paths: ['Discovery', 'Professional Growth'],
    narrative:
      'Every structured school routine came to a quiet halt after completing HSC (79%) at Sribala Vidyamandir Matriculation Hr. Sec. School (2019–2023). For the first time, the path was no longer handed out in advance—curiosity had to choose the direction.',
    evidenceTitle: 'HSC Completion (79%) — Sribala Vidyamandir Matriculation Hr. Sec. School',
    evidenceType: 'Academic Transition',
    image: IMG_CAMPUS,
    associatedWork: ['Higher Secondary Certificate (79%)', 'Early Hardware Tinkering'],
    reflection:
      'Leaving certainty behind felt daunting, yet it created the exact vacuum required for independent engineering to take root.',
  },
  {
    id: 2,
    code: '02',
    actId: 1,
    actTitle: 'The Unknown World',
    year: 'Aug 2023',
    title: 'The First Gate',
    subtitle: 'Entering K. Ramakrishnan College of Technology (KRCT) for B.E. CSE (2023–2027, CGPA 7.29/10).',
    paths: ['Discovery', 'Engineering'],
    narrative:
      'Walking through the gates of KRCT in August 2023 marked the formal beginning of my B.E. in Computer Science and Engineering (2023–2027, CGPA 7.29/10). Classrooms and labs became launchpads for peer collaboration and late-night engineering.',
    evidenceTitle: 'KRCT B.E. CSE Enrollment (2023–2027 · CGPA 7.29/10)',
    evidenceType: 'Academic Milestone',
    image: IMG_CAMPUS,
    associatedWork: ['CSE23A Cohort Foundations', 'C & Python Problem Solving'],
    reflection:
      'The campus offered more than lectures—it offered a sandbox of peers who wanted to build real software.',
  },
  {
    id: 3,
    code: '03',
    actId: 1,
    actTitle: 'The Unknown World',
    year: '2023–2024',
    title: 'The First Spark',
    subtitle: 'Moving from syntax exercises to systems like Queuslatx (C) and Texnlporx (Python NLP).',
    paths: ['Engineering', 'Creativity'],
    narrative:
      'Writing isolated terminal scripts quickly felt insufficient. Building Queuslatx (C priority queues) and Texnlporx (modular Python NLP) ignited a lasting systems builder instinct.',
    evidenceTitle: 'Academia-Archive Early Foundations',
    evidenceType: 'Repository Archive',
    image: IMG_LAB,
    associatedWork: ['Queuslatx (CGB1122 DSA)', 'Texnlporx (CGB1121 Python)'],
    reflection:
      'Once code stopped being homework and became a tool for invention, every problem looked solvable.',
  },
  {
    id: 4,
    code: '04',
    actId: 1,
    actTitle: 'The Unknown World',
    year: 'Jul 2024',
    title: 'Beyond the Classroom',
    subtitle: 'Filing Indian Patent 202441033032 A: "ANDROID TV BY USING REMOTE SENSOR (IR)".',
    paths: ['Engineering', 'Discovery'],
    narrative:
      'Pushing past textbook boundaries led to formal intellectual property research—culminating in Indian Patent Application No. 202441033032 A ("ANDROID TV BY USING REMOTE SENSOR (IR)", filed Jul 12, 2024) alongside NPTEL Patent Drafting and TNSCST IPR workshops.',
    evidenceTitle: 'Indian Patent Publication No. 202441033032 A (Filed Jul 12, 2024)',
    evidenceType: 'Official Patent Filing',
    image: IMG_STUDIO,
    associatedWork: ['Indian Patent 202441033032 A', 'Cableronx & Sensor Control'],
    reflection:
      'Patenting an idea taught me rigor: an invention only matters when every edge case is defended on paper.',
  },
  {
    id: 5,
    code: '05',
    actId: 2,
    actTitle: 'The Awakening',
    year: '2024',
    title: 'The Language of Creation',
    subtitle: 'Mastering Java, Python, TypeScript, and architectural thinking.',
    paths: ['Engineering', 'Creativity'],
    narrative:
      '2024 became a year of fluency across paradigms—object-oriented design in Java and C#, rapid backend scripting in Python, and interactive web engineering in TypeScript and React.',
    evidenceTitle: 'HackerRank C# & Python Verified Assessments',
    evidenceType: 'Skill Verification',
    image: IMG_LAB,
    associatedWork: ['Multi-Language Core Stack', 'LeetCode & HackerRank Practice'],
    reflection:
      'Learning multiple languages stopped being memorization; it became choosing the sharpest instrument for each constraint.',
  },
  {
    id: 6,
    code: '06',
    actId: 2,
    actTitle: 'The Awakening',
    year: 'Aug 2024',
    title: 'The First Digital Footprints',
    subtitle: 'Launching TheOrionGD (TØG) in August 2024 as an engineering identity.',
    paths: ['Creativity', 'Professional Growth'],
    narrative:
      'In August 2024, @TheOrionGD took shape on GitHub and across developer platforms—a single banner uniting open-source builds, product experiments, and consistent shipping discipline.',
    evidenceTitle: 'GitHub @TheOrionGD Public Archive & Identity',
    evidenceType: 'Developer Identity',
    image: IMG_STUDIO,
    associatedWork: ['TheOrionGD GitHub Organization', 'theoriongd-assets'],
    reflection:
      'Naming the workshop gave every project a standard of craft to live up to.',
  },
  {
    id: 7,
    code: '07',
    actId: 2,
    actTitle: 'The Awakening',
    year: 'Jun–Sep 2024',
    title: 'The First Professional Trial',
    subtitle: 'Cyber Security at Adaovi (VigilCage) & Web Development at Prodigy InfoTech.',
    paths: ['Professional Growth', 'Engineering'],
    narrative:
      'Entering real internships tested classroom theory against production expectations—building the VigilCage blue-team security toolkit at Adaovi and shipping REST-powered web applications at Prodigy InfoTech.',
    evidenceTitle: 'Adaovi & Prodigy InfoTech Internship Certificates',
    evidenceType: 'Internship Verification',
    image: IMG_LAB,
    associatedWork: ['Adaovi VigilCage Toolkit', 'Prodigy OpenWeather REST App'],
    reflection:
      'Security taught me defensive thinking; web development taught me shipping on tight timelines.',
  },
  {
    id: 8,
    code: '08',
    actId: 2,
    actTitle: 'The Awakening',
    year: '2024',
    title: 'The World Beyond the Campus',
    subtitle: 'Early freelance builds and understanding real stakeholder constraints.',
    paths: ['Professional Growth', 'Discovery'],
    narrative:
      'Stepping outside academic boundaries into early client work revealed what matters in production: clear scoping, reliability under real traffic, and interfaces users understand without a manual.',
    evidenceTitle: 'Confidential Client Delivery Logs (15+ Projects)',
    evidenceType: 'Delivery Practice',
    image: IMG_STUDIO,
    associatedWork: ['NDA Client Web Platforms', 'API & Dashboard Systems'],
    reflection:
      'Real users do not care how clever your abstraction is—they care whether the workflow solves their problem effortlessly.',
  },
  {
    id: 9,
    code: '09',
    actId: 3,
    actTitle: 'The Expansion',
    year: 'Feb–Mar 2025',
    title: 'The First Professional Identity',
    subtitle: 'UI/UX Design Internship at SkillCraft Technology.',
    paths: ['Creativity', 'Professional Growth'],
    narrative:
      'Working as a UI/UX Design Intern at SkillCraft Technology sharpened visual hierarchy, mobile-first ergonomics, and interactive prototyping in Figma before writing a single line of frontend code.',
    evidenceTitle: 'SkillCraft Technology UI/UX Design Certificate',
    evidenceType: 'Internship Credential',
    image: IMG_STUDIO,
    associatedWork: ['Mobile-First Interface Redesigns', 'Design System Tokens'],
    reflection:
      'Good engineering feels invisible when design systems respect human attention.',
  },
  {
    id: 10,
    code: '10',
    actId: 3,
    actTitle: 'The Expansion',
    year: '2025',
    title: 'The Art of Seeing Differently',
    subtitle: 'Design Thinking and human-centered problem framing.',
    paths: ['Creativity', 'Discovery'],
    narrative:
      'Studying Design Thinking reshaped how I begin every build—replacing assumption-driven coding with empathy mapping, rapid low-fidelity validation, and crisp spatial choreography.',
    evidenceTitle: 'Design Thinking Certification & UI Case Studies',
    evidenceType: 'Design Credential',
    image: IMG_STAGE,
    associatedWork: ['User Journey Flows', 'Accessible Typography Systems'],
    reflection:
      'Seeing a system through the eyes of a first-time user changes every architectural decision.',
  },
  {
    id: 11,
    code: '11',
    actId: 3,
    actTitle: 'The Expansion',
    year: '2025–2026',
    title: 'The Arena of Challenges',
    subtitle: 'Competing across 7 hackathons: NHAI 7.0, AI x MedTech, CampusX, Codeathon, Code Sprint 6.0, Jet & Oasys IT.',
    paths: ['Engineering', 'Leadership'],
    narrative:
      'High-pressure hackathons—from Oasys IT Hackathon (Best Participant) and Code Sprint 6.0 in 2025 to AI x MedTech (Jan 2026), CampusX & Codeathon 4.0 (Mar 2026), and NHAI Innovation Hackathon 7.0 (Jun–Jul 2026)—forged rapid full-stack execution under live judge scrutiny.',
    evidenceTitle: '7 Verified Hackathon & Startup Cohort Credentials',
    evidenceType: 'Competition Evidence',
    image: IMG_HACK,
    associatedWork: ['FaceShield Auth Platform (Facivestx)', 'HEALT-S6B4VA · Oasys IT Best Participant'],
    reflection:
      'Hackathons compress months of product discovery into a single sleepless weekend.',
  },
  {
    id: 12,
    code: '12',
    actId: 3,
    actTitle: 'The Expansion',
    year: '2025',
    title: 'The Awakening of Artificial Intelligence',
    subtitle: 'Azure AI-102, HuggingFace open-source models, RAG, and applied ML pipelines.',
    paths: ['Engineering', 'Discovery'],
    narrative:
      'From Microsoft Azure AI Engineer Associate (AI-102) to HuggingFace open-source models and Kaggle ML notebooks, AI evolved from buzzword to concrete engineering discipline: embeddings, retrieval, evaluation, and latency budgets.',
    evidenceTitle: 'Microsoft AI-102 & Applied Generative AI Credentials',
    evidenceType: 'AI Certification',
    image: IMG_LAB,
    associatedWork: ['Scholragx', 'Kaggle ML Monorepo (6+ Notebooks)'],
    reflection:
      'Applied AI is 20% model selection and 80% deterministic retrieval, guardrails, and UX.',
  },
  {
    id: 13,
    code: '13',
    actId: 3,
    actTitle: 'The Expansion',
    year: '2025',
    title: 'The Weight of Responsibility',
    subtitle: 'NSS Senior Coordinator (150 volunteers), XR Club VP, Enthusia & FESTRONIX2K25.',
    paths: ['Leadership', 'Professional Growth'],
    narrative:
      'Stepping into executive leadership meant coordinating 150 NSS volunteers across a 7-day rural camp, serving as Vice President of the XR Club, directing Enthusia events, and serving as Overall Coordinator for FESTRONIX2K25.',
    evidenceTitle: 'NSS Camp, XR Club VP & FESTRONIX2K25 Leadership Records',
    evidenceType: 'Leadership Mandate',
    image: IMG_STAGE,
    associatedWork: ['NSS 7-Day Camp (150 Volunteers)', 'FESTRONIX2K25', 'Enthusia 2024–2025'],
    reflection:
      'Leading people taught me what no compiler can: calm logistics, clear delegation, and shared ownership.',
  },
  {
    id: 14,
    code: '14',
    actId: 3,
    actTitle: 'The Expansion',
    year: '2025',
    title: 'The First Published Creation',
    subtitle: 'Shipping Connify (com.connify) publicly on Google Play under CSE23A Labs.',
    paths: ['Engineering', 'Creativity', 'Professional Growth'],
    narrative:
      'Taking an Android build from Kotlin/Java source code through Play Console signing, store compliance, and production release made Connify my first publicly distributed mobile product.',
    evidenceTitle: 'Google Play Release — Connify (com.connify)',
    evidenceType: 'Production App Launch',
    image: IMG_STUDIO,
    associatedWork: ['Connify Android App', 'Google Play Console Pipeline'],
    reflection:
      'Publishing to a public app store changes your mindset from "it works on my machine" to "it works for everyone."',
  },
  {
    id: 15,
    code: '15',
    actId: 4,
    actTitle: 'The Multiverse of Possibilities',
    year: 'Jan 2026',
    title: 'The Professional World Opens',
    subtitle: 'Full Stack Developer (OJT) at VDart in Tiruchirappalli — building FenceIN.',
    paths: ['Professional Growth', 'Engineering'],
    narrative:
      'Joining VDart as a Full Stack Developer (On-Job Training) in January 2026 brought enterprise engineering workflows, collaborative Git velocity, and production MERN architecture on FenceIN.',
    evidenceTitle: 'VDart OJT Full Stack Developer Certificate',
    evidenceType: 'Enterprise OJT',
    image: IMG_STUDIO,
    associatedWork: ['FenceIN MERN Stack Platform', 'VDart Engineering Workflows'],
    reflection:
      'Enterprise teams thrive on predictable contracts, clean PRs, and code anyone on the team can maintain.',
  },
  {
    id: 16,
    code: '16',
    actId: 4,
    actTitle: 'The Multiverse of Possibilities',
    year: '2026',
    title: "The Builder's Universe",
    subtitle: 'Reaching 46 documented projects and 32 public GitHub repositories.',
    paths: ['Engineering', 'Discovery'],
    narrative:
      'Consistent iteration compounded into 46 working builds across 32 public GitHub repositories—spanning flagship systems, 15+ confidential freelance platforms, and three structured monorepos (Academia-Archive, Intern-Archive, Kaggle-Archive).',
    evidenceTitle: '32 Public GitHub Repositories & 46 Verified Project Builds',
    evidenceType: 'Portfolio Milestone',
    image: IMG_LAB,
    associatedWork: ['46 Documented Projects', '15+ Freelance Builds', '32 GitHub Repos'],
    reflection:
      'Volume builds intuition; shipping forty-six times teaches you which abstractions survive reality.',
  },
  {
    id: 17,
    code: '17',
    actId: 4,
    actTitle: 'The Multiverse of Possibilities',
    year: '2026',
    title: 'The Human Side of Engineering',
    subtitle: 'AI x MedTech Startup Hackathon Cohort & human-impact software.',
    paths: ['Leadership', 'Discovery'],
    narrative:
      'Participating in the AI x MedTech Startup Hackathon Cohort (CU-TBI | HEALT-S6B4VA) reinforced that healthcare and public-sector technology demand reliability, privacy, and empathy first.',
    evidenceTitle: 'AI x MedTech Startup Hackathon Cohort (HEALT-S6B4VA)',
    evidenceType: 'Cohort Credential',
    image: IMG_HACK,
    associatedWork: ['AI x MedTech Cohort Solution', 'GDPR & Zero-Trust Governance'],
    reflection:
      'Technology earns trust when it protects vulnerable users as fiercely as it accelerates workflows.',
  },
  {
    id: 18,
    code: '18',
    actId: 4,
    actTitle: 'The Multiverse of Possibilities',
    year: '2026',
    title: 'The Architecture of Intelligence',
    subtitle: 'Building agentic GenAI orchestration, RAG engines, and Jotvibekx.',
    paths: ['Engineering', 'Creativity'],
    narrative:
      'Moving beyond simple prompt wrappers into multi-step agentic architectures using LangChain, Google ADK, ChromaDB, Llama-3, Groq, and Gemini—powering systems like Jotvibekx and Scholragx.',
    evidenceTitle: 'Jotvibekx & Scholragx Architecture Specifications',
    evidenceType: 'AI System Design',
    image: IMG_LAB,
    associatedWork: ['Jotvibekx', 'Scholragx', 'LangChain + Google ADK'],
    reflection:
      'Intelligence at scale is an orchestration problem: routing, memory, verification, and clean telemetry.',
  },
  {
    id: 19,
    code: '19',
    actId: 4,
    actTitle: 'The Multiverse of Possibilities',
    year: '2026',
    title: 'The Convergence of Worlds',
    subtitle: 'Flagship product lines: Walmerklx, Anomkorx, Echovexel, Acktelmx, Unimeshzk.',
    paths: ['Engineering', 'Creativity', 'Discovery'],
    narrative:
      'Security, applied AI, network intelligence, and full-stack design converged into signature flagship builds—including Walmerklx, Anomkorx, Echovexel, Acktelmx, Unimeshzk, Facivestx, and Epyxmerkl.',
    evidenceTitle: 'TheOrionGD Product Line Archive',
    evidenceType: 'Flagship Systems',
    image: IMG_STUDIO,
    associatedWork: ['Walmerklx', 'Anomkorx', 'Echovexel', 'Acktelmx', 'Unimeshzk'],
    reflection:
      'Every discipline I practiced separately—UI, security, backend, AI—finally spoke the same architectural language.',
  },
  {
    id: 20,
    code: '20',
    actId: 4,
    actTitle: 'The Multiverse of Possibilities',
    year: '2026',
    title: 'The Name Behind the Creations',
    subtitle: 'TheOrionGD — Innovate, Build, Impact.',
    paths: ['Professional Growth', 'Leadership'],
    narrative:
      'What started as a personal handle matured into a unified engineering ethos: turning curiosity into working research (Innovate), shipping full systems end-to-end (Build), and solving real-world problems at scale (Impact).',
    evidenceTitle: 'TheOrionGD Engineering Manifesto & Portfolio',
    evidenceType: 'Brand Synthesis',
    image: IMG_STAGE,
    associatedWork: ['the-orion-gd.vercel.app', '40 Verified Certifications'],
    reflection:
      'A personal brand is simply the sum of everything you consistently deliver when nobody is watching.',
  },
  {
    id: 21,
    code: '21',
    actId: 5,
    actTitle: 'The Unwritten Chapter',
    year: '2027 & Beyond',
    title: 'The Beginning After the Beginning',
    subtitle: 'The horizon ahead: platform-scale AI systems, resilient infrastructure, and new arenas.',
    paths: ['Discovery', 'Engineering', 'Leadership', 'Creativity', 'Professional Growth'],
    narrative:
      'Graduation is not a finish line—it is the second gate. Armed with 4 internships, 7 hackathons, 46 builds, 40 verified certificates, Indian Patent 202441033032 A, and Connify on Google Play, the next chapter focuses on high-leverage systems and global impact.',
    evidenceTitle: 'Open Horizon — Ready for Engineering Collaboration',
    evidenceType: 'Future Trajectory',
    image: IMG_CAMPUS,
    associatedWork: ['Applied AI Systems', 'Platform & Distributed Engineering'],
    reflection:
      'Some journeys have a destination. Others create their own direction. The next chapter is unwritten.',
  },
];
