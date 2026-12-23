export type PlatformId =
  | 'github'
  | 'linkedin'
  | 'hackerrank'
  | 'leetcode'
  | 'kaggle'
  | 'googleplay';

export interface CodingPlatformProfile {
  id: PlatformId;
  name: string;
  handle: string;
  url: string;
  headline: string;
  summary: string;
  primaryMetricLabel: string;
  primaryMetricValue: string;
  secondaryMetrics: { label: string; value: string }[];
  highlights: string[];
  accentTag: string;
}

export interface GitHubLiveSnapshot {
  loaded: boolean;
  isLive: boolean;
  publicRepos: number;
  followers: number;
  following: number;
  bio: string;
  location: string;
  createdAt: string;
  avatarUrl: string;
  topRepos: {
    name: string;
    description: string;
    language: string;
    stars: number;
    forks: number;
    url: string;
    updatedAt: string;
  }[];
  languages: { name: string; count: number; pct: number }[];
  recentEvents: { type: string; repo: string; createdAt: string }[];
}

export const CODING_PLATFORMS: CodingPlatformProfile[] = [
  {
    id: 'github',
    name: 'GitHub',
    handle: '@TheOrionGD',
    url: 'https://github.com/TheOrionGD',
    headline: 'Open-Source Systems, Flagships & Monorepos (46 Documented Projects)',
    summary:
      '32 public GitHub repositories (26 owned + monorepos: Academia-Archive, Intern-Archive, Kaggle-Archive; 46 total documented systems) created since August 2024.',
    primaryMetricLabel: 'Public Repositories',
    primaryMetricValue: '32',
    secondaryMetrics: [
      { label: 'Documented Projects', value: '46' },
      { label: 'Followers', value: '9' },
      { label: 'Following', value: '29' },
    ],
    highlights: [
      'Featured systems: Walmerklx, Scholragx, Facivestx, Echovexel, Unimeshzk, Acktelmx, Epyxmerkl',
      '3 structured monorepos: Academia-Archive, Intern-Archive, Kaggle-Archive',
      'Dedicated jsDelivr-backed asset repository: theoriongd-assets (posters, certificates, videos, gallery)',
    ],
    accentTag: 'Live REST API Synced',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: '/in/theoriongd',
    url: 'https://www.linkedin.com/in/theoriongd/',
    headline: 'Industry OJT, Campus Leadership & 40 Verified Credentials',
    summary:
      'Verified record across 4 engineering & UI/UX internships (VDart OJT, SkillCraft, Prodigy InfoTech, Adaovi), XR Club VP, NSS Senior Coordinator (150 volunteers), and Indian Patent 202441033032 A.',
    primaryMetricLabel: 'Valid Certificates',
    primaryMetricValue: '40',
    secondaryMetrics: [
      { label: 'Internships / OJT', value: '4' },
      { label: 'Leadership Roles', value: '5' },
      { label: 'B.E. CSE CGPA', value: '7.29/10' },
    ],
    highlights: [
      'Full Stack Developer (OJT) at VDart, Tiruchirappalli (Jan 2026 — FenceIN MERN)',
      'UI/UX Designer at SkillCraft Technology, Web Dev at Prodigy InfoTech, Cyber Security at Adaovi',
      'Indian Patent Published: "ANDROID TV BY USING REMOTE SENSOR (IR)" — App No. 202441033032 A',
    ],
    accentTag: 'Verified Career Record',
  },
  {
    id: 'hackerrank',
    name: 'HackerRank',
    handle: '@oriongd07',
    url: 'https://www.hackerrank.com/profile/oriongd07',
    headline: 'C#, Python & Problem Solving Verified Skill Assessments',
    summary:
      'Proctored HackerRank skill verification including C# (Basic) Certificate earned August 2025 alongside Python and algorithmic problem-solving tracks.',
    primaryMetricLabel: 'C# (Basic)',
    primaryMetricValue: 'Verified',
    secondaryMetrics: [
      { label: 'Handle', value: '@oriongd07' },
      { label: 'Core Tracks', value: 'C# · Python' },
      { label: 'Focus', value: 'OOP & DSA' },
    ],
    highlights: [
      'Proctored C# (Basic) Certificate verified on HackerRank',
      'Applied C#/.NET 8 skills in Epyxmerkl Windows Agent & Xorionhud desktop overlay',
      'Python & problem-solving fundamentals powering FastAPI and ML pipelines',
    ],
    accentTag: 'Verified Skill Certs',
  },
  {
    id: 'leetcode',
    name: 'LeetCode',
    handle: '@oriongd',
    url: 'https://leetcode.com/u/oriongd/',
    headline: 'Data Structures, Algorithms & Complexity Practice',
    summary:
      'Active problem solving across arrays, linked lists, priority queues, trees, graphs, and dynamic programming in Python, Java, C, and TypeScript.',
    primaryMetricLabel: 'Status',
    primaryMetricValue: 'Active Solver',
    secondaryMetrics: [
      { label: 'Handle', value: '@oriongd' },
      { label: 'Languages', value: 'Python · Java' },
      { label: 'Focus', value: 'DSA & Graphs' },
    ],
    highlights: [
      'Hands-on DSA implementations including Queuslatx (C priority queue & linked lists)',
      'Algorithm visualization built in Argovisum (Kotlin + SceneView AR)',
      'Public profile directly verifiable at leetcode.com/u/oriongd',
    ],
    accentTag: 'Active Solver',
  },
  {
    id: 'kaggle',
    name: 'Kaggle',
    handle: '@godfreytr',
    url: 'https://www.kaggle.com/godfreytr',
    headline: 'ML Notebooks, Datasets & AI Agents Capstone (Jotvibekx & Trifstudx)',
    summary:
      'Kaggle Contributor profile paired with Kaggle-Archive monorepo (Python 49.6%) featuring Google ADK agentic capstones Jotvibekx and Trifstudx.',
    primaryMetricLabel: 'Kaggle Status',
    primaryMetricValue: 'Contributor',
    secondaryMetrics: [
      { label: 'Handle', value: '@godfreytr' },
      { label: 'Capstone Builds', value: 'Jotvibekx · Trifstudx' },
      { label: 'Monorepo', value: 'Kaggle-Archive' },
    ],
    highlights: [
      'Trifstudx Agent: AI Agents Intensive Vibe Coding Capstone submission (Google ADK + FastMCP + Groq Llama 3)',
      'Jotvibekx: 5-day progressive agentic engineering showcase with Docker, Terraform & OpenTelemetry',
      'Applied ML models including IsolationForest in Anomkorx SIEM/SOAR IDS',
    ],
    accentTag: 'Kaggle Contributor',
  },
  {
    id: 'googleplay',
    name: 'Google Play',
    handle: 'CSE23A Labs — Connify',
    url: 'https://play.google.com/store/apps/details?id=com.connify',
    headline: 'Connify (com.connify) — Published Android Application',
    summary:
      'Published Android application Connify (com.connify) distributed publicly on Google Play under CSE23A Labs. (Other CSE23A Labs apps are not displayed.)',
    primaryMetricLabel: 'Published App',
    primaryMetricValue: '1 App',
    secondaryMetrics: [
      { label: 'Package ID', value: 'com.connify' },
      { label: 'Organization', value: 'CSE23A Labs' },
      { label: 'Platform', value: 'Google Play' },
    ],
    highlights: [
      'Dedicated Google Play publication: Connify (com.connify) under CSE23A Labs',
      'End-to-end Android development, UI/UX, and Google Play Console publishing pipeline',
      'Developer profile: play.google.com/store/apps/dev?id=6046998261523250624 (Connify only)',
    ],
    accentTag: '1 Published App',
  },
];

export const INITIAL_GITHUB_SNAPSHOT: GitHubLiveSnapshot = {
  loaded: false,
  isLive: false,
  publicRepos: 32,
  followers: 9,
  following: 29,
  bio: "Don’t let the past define you. Live for what comes next.",
  location: 'Tamilnadu, India',
  createdAt: '2024-08-26',
  avatarUrl: 'https://avatars.githubusercontent.com/u/179440918?v=4',
  topRepos: [
    {
      name: 'Academia-Archive',
      description: 'Monorepo housing Walmerklx, Scholragx, Anomkorx, Unimeshzk, Enticlinx & academic builds',
      language: 'TypeScript',
      stars: 0,
      forks: 0,
      url: 'https://github.com/TheOrionGD/Academia-Archive',
      updatedAt: '2026',
    },
    {
      name: 'Facivestx',
      description: 'Offline-first EdgeAI biometric identity verification and attendance platform (NHAI 7.0)',
      language: 'TypeScript',
      stars: 0,
      forks: 0,
      url: 'https://github.com/TheOrionGD/Facivestx',
      updatedAt: '2026',
    },
    {
      name: 'Echovexel',
      description: 'Full-stack AI meeting intelligence and relational knowledge graph platform',
      language: 'TypeScript',
      stars: 0,
      forks: 0,
      url: 'https://github.com/TheOrionGD/Echovexel',
      updatedAt: '2026',
    },
    {
      name: 'Acktelmx',
      description: 'Consent-first GPS telemetry, WebSocket monitoring, and JavaFX/PWA tracking platform',
      language: 'Python',
      stars: 0,
      forks: 0,
      url: 'https://github.com/TheOrionGD/Acktelmx',
      updatedAt: '2026',
    },
    {
      name: 'Epyxmerkl',
      description: 'Three-tier Precision Endpoint Security (.NET 8 Agent) & Multi-Tenant SaaS governance platform',
      language: 'C#',
      stars: 0,
      forks: 0,
      url: 'https://github.com/TheOrionGD/Epyxmerkl',
      updatedAt: '2026',
    },
    {
      name: 'TheOrionGD',
      description: 'Main developer portfolio and system architecture showcase (the-orion-gd.vercel.app)',
      language: 'TypeScript',
      stars: 0,
      forks: 0,
      url: 'https://github.com/TheOrionGD/TheOrionGD',
      updatedAt: '2026',
    },
  ],
  languages: [
    { name: 'TypeScript', count: 14, pct: 46 },
    { name: 'Python', count: 8, pct: 25 },
    { name: 'JavaScript', count: 5, pct: 15 },
    { name: 'Kotlin / Java', count: 3, pct: 8 },
    { name: 'C# / C', count: 2, pct: 6 },
  ],
  recentEvents: [],
};

export async function fetchLiveGitHubSnapshot(): Promise<GitHubLiveSnapshot> {
  try {
    const [userRes, reposRes, eventsRes] = await Promise.all([
      fetch('https://api.github.com/users/TheOrionGD'),
      fetch('https://api.github.com/users/TheOrionGD/repos?per_page=100&sort=updated'),
      fetch('https://api.github.com/users/TheOrionGD/events/public?per_page=10'),
    ]);

    if (!userRes.ok) {
      return { ...INITIAL_GITHUB_SNAPSHOT, loaded: true, isLive: false };
    }

    const userData = await userRes.json();
    const reposData = reposRes.ok ? await reposRes.json() : [];
    const eventsData = eventsRes.ok ? await eventsRes.json() : [];

    const langCounts: Record<string, number> = {};
    const repoList = Array.isArray(reposData) ? reposData : [];

    for (const r of repoList) {
      if (r.language) {
        langCounts[r.language] = (langCounts[r.language] || 0) + 1;
      }
    }

    const totalLangRepos = Object.values(langCounts).reduce((a, b) => a + b, 0) || 1;
    const languages = Object.entries(langCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, count]) => ({
        name,
        count,
        pct: Math.round((count / totalLangRepos) * 100),
      }));

    const topRepos = repoList.slice(0, 6).map((r: {
      name: string;
      description: string | null;
      language: string | null;
      stargazers_count: number;
      forks_count: number;
      html_url: string;
      updated_at: string;
    }) => ({
      name: r.name,
      description: r.description || 'Repository under @TheOrionGD',
      language: r.language || 'Multi-language',
      stars: r.stargazers_count ?? 0,
      forks: r.forks_count ?? 0,
      url: r.html_url || 'https://github.com/TheOrionGD',
      updatedAt: r.updated_at ? r.updated_at.slice(0, 10) : '2026',
    }));

    const recentEvents = (Array.isArray(eventsData) ? eventsData : []).slice(0, 5).map((ev: {
      type: string;
      repo?: { name?: string };
      created_at?: string;
    }) => ({
      type: ev.type.replace('Event', ''),
      repo: ev.repo?.name || 'TheOrionGD',
      createdAt: ev.created_at ? ev.created_at.slice(0, 10) : '',
    }));

    return {
      loaded: true,
      isLive: true,
      publicRepos: typeof userData.public_repos === 'number' ? userData.public_repos : 32,
      followers: typeof userData.followers === 'number' ? userData.followers : 9,
      following: typeof userData.following === 'number' ? userData.following : 29,
      bio: userData.bio || INITIAL_GITHUB_SNAPSHOT.bio,
      location: userData.location || INITIAL_GITHUB_SNAPSHOT.location,
      createdAt: userData.created_at ? userData.created_at.slice(0, 10) : '2024-08-26',
      avatarUrl: userData.avatar_url || INITIAL_GITHUB_SNAPSHOT.avatarUrl,
      topRepos: topRepos.length > 0 ? topRepos : INITIAL_GITHUB_SNAPSHOT.topRepos,
      languages: languages.length > 0 ? languages : INITIAL_GITHUB_SNAPSHOT.languages,
      recentEvents,
    };
  } catch {
    return { ...INITIAL_GITHUB_SNAPSHOT, loaded: true, isLive: false };
  }
}

export async function fetchRepoCollaborators(
  repoName: string,
  fallback: { login: string; role: string; avatar?: string }[]
): Promise<{ login: string; role: string; avatar?: string; url?: string }[]> {
  try {
    const res = await fetch(`https://api.github.com/repos/TheOrionGD/${encodeURIComponent(repoName)}/contributors?per_page=10`);
    if (!res.ok) return fallback;
    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) return fallback;
    return data.map((c: { login: string; avatar_url?: string; html_url?: string; contributions?: number }) => ({
      login: c.login,
      role: c.login.toLowerCase() === 'theoriongd' ? 'Creator & Lead Architect' : `Contributor (${c.contributions ?? 1} commits)`,
      avatar: c.avatar_url,
      url: c.html_url,
    }));
  } catch {
    return fallback;
  }
}
