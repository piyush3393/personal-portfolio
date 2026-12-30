import portraitUrl from '../assets/images/portrait.png';

export interface NavItem {
  id: string;
  label: string;
}

export interface Pillar {
  id: string;
  icon: 'architecture' | 'ai' | 'saas' | 'learning';
  title: string;
  description: string;
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  status: string;
  active: boolean;
  description: string;
}

export interface SkillDomain {
  id: string;
  icon: 'code' | 'web' | 'backend' | 'database' | 'tools' | 'ai';
  title: string;
  skills: string[];
}

export type ProjectCategory = 'all' | 'academic' | 'ai' | 'saas' | 'web';

export interface ProjectDetail {
  id: string;
  title: string;
  shortTitle: string;
  kicker: string;
  domain: string;
  summary: string;
  stack: string[];
  categories: Exclude<ProjectCategory, 'all'>[];
  status: 'Ongoing' | 'Completed';
  visible: boolean;
  demoUrl?: string;
  releaseNote: string;
  overview: string;
  problemStatement: string;
  proposedArchitecture: string;
  capabilities: string[];
  milestones: { phase: string; label: string; state: 'Current' | 'Planned' }[];
}

export const PORTFOLIO_PROFILE = {
  brand: 'PIYUSH.DEO',
  name: 'Piyush',
  location: 'Nepal',
  university: 'Pokhara University · NEC',
  email: 'piyushdev773@gmail.com',
  githubUrl: 'https://github.com/piyush3393',
  formAccessKey: 'REMOVED_EXPOSED_FORM_KEY',
  tagline: 'Building, learning and engineering the future.',
  portraitUrl,
  heroHeadline: 'Engineering ideas into intelligent digital experiences.',
  heroSubheadline:
    "I'm a Computer Engineering student passionate about software development, artificial intelligence and building technology-driven products that solve real-world problems.",
  roles: [
    'Software Developer',
    'Computer Engineering Student',
    'AI Enthusiast',
    'Product Builder',
  ],
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_PILLARS: Pillar[] = [
  {
    id: 'software-engineering',
    icon: 'architecture',
    title: 'Software Engineering',
    description:
      'Writing structured, testable code across Python, C/C++, and modern TypeScript ecosystems.',
  },
  {
    id: 'ai-systems',
    icon: 'ai',
    title: 'AI & Applied Systems',
    description:
      'Exploring LLM workflows, anomaly detection, and intelligent automation in developer tooling.',
  },
  {
    id: 'saas-mindset',
    icon: 'saas',
    title: 'SaaS Product Mindset',
    description:
      'Designing end-to-end applications with clear user journeys, observability, and resilient APIs.',
  },
  {
    id: 'continuous-learning',
    icon: 'learning',
    title: 'Continuous Learning',
    description:
      'Building a strong foundation in algorithms, distributed systems, and cloud-native tooling.',
  },
];

export const EDUCATION_ENTRIES: EducationEntry[] = [
  {
    id: 'bce',
    degree: 'Bachelor of Computer Engineering',
    institution: 'Nepal Engineering College · Affiliated with Pokhara University',
    status: 'Ongoing · Dates & GPA pending confirmation',
    active: true,
    description:
      '',
  },
  {
    id: 'high-school',
    degree: 'Higher Secondary (+2)',
    institution: 'Shikshadeep Higher Secondary School, completed in 2024, and got grade 3.22.',
    status: 'Completed',
    active: false,
    description: '',
  },
  {
    id: 'School',
    degree: 'High School (10th Grade) & SEE',
    institution: 'Shikshadeep Higher Secondary School, completed in 2022, and got grade 3.50.',
    status: 'completed',
    active: false,
    description: '',
  },
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'languages',
    icon: 'code',
    title: 'Programming Languages',
    skills: ['Python', 'Java', 'C', 'C++'],
  },
  {
    id: 'frontend',
    icon: 'web',
    title: 'Frontend Development',
    skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js'],
  },
  {
    id: 'backend',
    icon: 'backend',
    title: 'Backend Development',
    skills: ['Python Backend', 'Django', 'REST APIs'],
  },
  {
    id: 'databases',
    icon: 'database',
    title: 'Databases',
    skills: ['MySQL', 'PostgreSQL'],
  },
  {
    id: 'tools',
    icon: 'tools',
    title: 'Development Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Android Studio', 'Docker'],
  },
  {
    id: 'ai',
    icon: 'ai',
    title: 'Artificial Intelligence',
    skills: ['AI App Development', 'LLM Integration', 'AI SaaS Concepts'],
  },
];

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'academic', label: 'Academic Projects' },
  { id: 'ai', label: 'AI Projects' },
  { id: 'saas', label: 'SaaS Applications' },
  { id: 'web', label: 'Web Development' },
];

export const FEATURED_PROJECT: ProjectDetail = {
  id: 'api-monitoring',
  title:
    'Design and Development of an Intelligent API Monitoring and Incident Management System',
  shortTitle: 'API Monitor & Incident Insights',
  kicker: 'Academic Project · Local Deployment',
  status: 'Ongoing',
  visible: true,
  demoUrl: '',
  domain: 'API Observability',
  summary:
    'A real-time dashboard that presents API traffic, failures and response latency through linked charts and endpoint rankings.',
  stack: [
    'React',
    'Node.js',
    'Express',
    'RabbitMQ',
    'MongoDB',
    'PostgreSQL',
    'Docker Compose',
  ],
  categories: ['academic', 'saas'],
  releaseNote: 'Running locally',
  overview:
    'API Monitor gives developers a clear view of API health. It records request events, combines them into hourly traffic, error and latency totals, and refreshes the dashboard every five seconds so failures and slow endpoints can be identified quickly.',
  problemStatement:
    'APIs often slow down or fail without immediate visibility, leaving developers to discover problems only after users report them.',
  proposedArchitecture:
    'The monitored application sends request details through an API-key-protected ingest endpoint. Express validates and publishes events to RabbitMQ, where a worker stores raw events in MongoDB and hourly aggregates in PostgreSQL for the React analytics dashboard.',
  capabilities: [
    'Health banner showing whether APIs are healthy or requests are failing',
    'Linked 24-hour traffic, error and latency charts for easy hour-by-hour comparison',
    'Endpoint rankings for the busiest, slowest and most error-prone services',
    'Near real-time dashboard updates every five seconds',
    'Asynchronous ingestion with a retry once and dead-letter queue failure strategy',
    'Deduplicated delivery handling so redelivered messages are not counted twice',
  ],
  milestones: [
    {
      phase: 'Current',
      label: 'Local dashboard with React, Node.js, RabbitMQ, MongoDB and PostgreSQL',
      state: 'Current',
    },
    {
      phase: 'Next',
      label: 'Add user login and separate API keys for individual clients',
      state: 'Planned',
    },
    {
      phase: 'Next',
      label: 'Add configurable alerts and a production deployment workflow',
      state: 'Planned',
    },
  ],
};

export const CREDENTIAL_CATEGORIES = [
  'Programming',
  'Web Development',
  'AI & Tech',
  'Academic',
];

export function buildResumePlainText(): string {
  return [
    'PIYUSH',
    'Software Developer & Computer Engineering Student',
    'Location: Nepal | Email: hello@piyush.dev | Pokhara University (NEC)',
    '',
    'SUMMARY',
    'Computer Engineering student focused on reliable backend systems, clean web',
    'interfaces, and practical AI integration. Seeking software engineering',
    'internships and product-focused engineering collaborations.',
    '',
    'EDUCATION',
    '- Bachelor of Computer Engineering',
    '  Nepal Engineering College (Affiliated with Pokhara University)',
    '  Status: Ongoing (Dates & GPA pending confirmation)',
    '  Focus: Data Structures & Algorithms, OOP, DBMS, Computer Networks, Software Engineering',
    '',
    'TECHNICAL SKILLS',
    '- Languages: Python, Java, C, C++',
    '- Frontend: HTML, CSS, JavaScript, TypeScript, React, Next.js',
    '- Backend: Python Backend, Django, REST APIs',
    '- Databases: MySQL, PostgreSQL',
    '- Tools: Git, GitHub, VS Code, Android Studio, Docker',
    '- AI: AI App Development, LLM Integration, AI SaaS Concepts',
    '',
    'ACADEMIC PROJECT',
    '- Design and Development of an Intelligent API Monitoring and Incident Management System',
    '  Status: Local deployment',
    '  Focus: Real-time API traffic, failure and latency monitoring, hourly',
    '  analytics, endpoint ranking, asynchronous event processing and deduplication.',
    '  Stack: React, Node.js, Express, Zod, RabbitMQ, MongoDB, PostgreSQL, Docker Compose',
    '',
    'EXPERIENCE',
    '- Seeking Software Engineering Internships (Early Career)',
  ].join('\n');
}

export function buildResumeHtmlDocument(): string {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Piyush — Resume</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #191c22; max-width: 760px; margin: 40px auto; padding: 0 24px; line-height: 1.55; }
  h1 { margin: 0 0 4px; font-size: 28px; }
  .meta { color: #534434; font-size: 13px; margin-bottom: 24px; padding-bottom: 16px; border-bottom: 1px solid #d8c3ad; }
  h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; color: #855300; margin: 24px 0 8px; }
  p, li { font-size: 14px; margin: 4px 0; }
  ul { padding-left: 18px; margin: 6px 0; }
</style>
</head>
<body>
  <h1>Piyush</h1>
  <div class="meta">Software Developer &amp; Computer Engineering Student &middot; Nepal &middot; hello@piyush.dev &middot; Pokhara University (NEC)</div>
  <h2>Summary</h2>
  <p>Computer Engineering student focused on reliable backend systems, clean web interfaces, and practical AI integration. Seeking software engineering internships and collaborative product builds.</p>
  <h2>Education</h2>
  <p><strong>Bachelor of Computer Engineering</strong> — Nepal Engineering College (Pokhara University)</p>
  <p>Ongoing &middot; Core focus: Data Structures &amp; Algorithms, OOP, DBMS, Computer Networks, Software Engineering.</p>
  <h2>Technical Skills</h2>
  <ul>
    <li><strong>Languages:</strong> Python, Java, C, C++</li>
    <li><strong>Frontend:</strong> HTML, CSS, JavaScript, TypeScript, React, Next.js</li>
    <li><strong>Backend:</strong> Python Backend, Django, REST APIs</li>
    <li><strong>Databases:</strong> MySQL, PostgreSQL</li>
    <li><strong>Tools:</strong> Git, GitHub, VS Code, Android Studio, Docker</li>
    <li><strong>AI:</strong> AI App Development, LLM Integration, AI SaaS Concepts</li>
  </ul>
  <h2>Academic Project</h2>
  <p><strong>Design and Development of an Intelligent API Monitoring and Incident Management System</strong> (Proposed / In Development)</p>
  <p>Real-time API monitoring dashboard for traffic, failures and latency using React, Node.js, Express, Zod, RabbitMQ, MongoDB, PostgreSQL and Docker Compose. Includes retry and dead-letter handling, deduplicated events and 24-hour analytics.</p>
  <h2>Experience</h2>
  <p>Seeking Software Engineering Internships &middot; Focused on academic systems and independent software development.</p>
</body>
</html>`;
}
