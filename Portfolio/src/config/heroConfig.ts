export interface HeroPhilosophyItem {
  id: string;
  keyword: string;
  description: string;
}

export interface HeroConfig {
  /** Replaceable transparent-background PNG/WebP portrait asset path */
  portraitSrc: string;
  portraitAlt: string;
  availability: {
    /** Toggle false when not accepting select freelance or engineering engagements */
    enabled: boolean;
    label: string;
  };
  left: {
    eyebrow: string;
    heading: string;
    role: string;
    description: string;
    expertise: string[];
    primaryCta: {
      label: string;
      to: string;
    };
    secondaryCta: {
      label: string;
      href: string;
    };
  };
  center: {
    name: string;
    brandId: string;
    descriptor: string;
  };
  right: {
    heading: string;
    items: HeroPhilosophyItem[];
  };
  meta: {
    journey: string;
    location: string;
    focus: string;
    disciplines: string;
  };
}

export const HERO_CONFIG: HeroConfig = {
  portraitSrc: '/assets/hero/ChatGPT_Image_Dec_23__2026__05_06_57_PM_2a684538.png',
  portraitAlt: 'Anonymous back-facing developer portrait wearing an oversized black hoodie and cargo pants',
  availability: {
    enabled: true,
    label: 'Open to High-Impact Collaborations',
  },
  left: {
    eyebrow: 'TØG',
    heading: 'Engineering Beyond Boundaries.',
    role: 'Software Engineering Generalist',
    description:
      'I explore how technology connects, design intelligent systems, and engineer complete digital experiences — from concept and architecture to deployment.',
    expertise: [
      'Applied AI Engineering',
      'Full-Stack Development',
      'Platform & Systems Engineering',
      'Android Development',
      'UI / UX Design',
    ],
    primaryCta: {
      label: 'Explore Projects',
      to: '/projects',
    },
    secondaryCta: {
      label: "Let's Connect",
      href: '#enquiry',
    },
  },
  center: {
    name: 'GODFREY T R',
    brandId: 'THEORIONGD',
    descriptor: 'SOFTWARE ENGINEERING GENERALIST',
  },
  right: {
    heading: 'THE PHILOSOPHY',
    items: [
      {
        id: 'innovate',
        keyword: 'INNOVATE.',
        description: 'Turning curiosity and research into intelligent, working systems.',
      },
      {
        id: 'build',
        keyword: 'BUILD.',
        description:
          'Architecting full-stack platforms, AI pipelines, and Android applications end-to-end.',
      },
      {
        id: 'impact',
        keyword: 'IMPACT.',
        description: 'Shipping practical software that solves real-world problems.',
      },
    ],
  },
  meta: {
    journey: 'EST. 2023 — ENGINEERING JOURNEY',
    location: 'TAMIL NADU, INDIA',
    focus: 'BUILDING DIGITAL PRODUCTS',
    disciplines: 'ENGINEERING / AI / SYSTEMS',
  },
};
