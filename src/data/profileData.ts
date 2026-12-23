export interface SkillGroup {
  id: string;
  label: string;
  description: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period?: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  date: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  url?: string;
  urlLabel?: string;
  imageSrc: string;
  imageAlt: string;
  fallbackTitle: string;
}

export const PROFILE = {
  fullName: '[FULL_NAME]',
  email: '[EMAIL]',
  phone: '[PHONE]',
  address: '[ADDRESS]',
  photoPlaceholder: '[PROFILE_PHOTO]',
  githubUrl: '[GITHUB_URL]',
  headline: 'Full-Stack Developer building practical, production-ready digital products.',
  introSummary:
    'First-Class Computer Science graduate turning business requirements into clean interfaces, reliable databases, and documented production applications.',
  aboutParagraphs: [
    'I am a First-Class Computer Science graduate and full-stack developer focused on building practical digital products from the ground up. My work spans translating business requirements into clean interfaces, integrating databases and APIs, and delivering production applications with clear documentation.',
    'As the digital operations officer at Shimax Homes and the founder of Build With Jess, I manage projects independently from concept to deployment. I bring a structured, technology-driven perspective to operational challenges, whether I am building custom websites for small businesses or engineering AI-powered tools.',
  ],
};

export const HIGHLIGHT_STRIP = [
  {
    label: 'Education',
    value: 'First-Class Honours',
    detail: 'Veritas University, Abuja · 07/2025',
  },
  {
    label: 'Current Role',
    value: 'Digital Operations Officer',
    detail: 'Shimax Homes',
  },
  {
    label: 'Practice',
    value: 'Founder & Freelance Developer',
    detail: 'Build With Jess · 02/2026 – Present',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    label: 'Frontend & Languages',
    description: 'Core languages and responsive interface engineering.',
    items: [
      'HTML',
      'HTML5',
      'CSS',
      'CSS3',
      'JavaScript',
      'Python',
      'React',
      'Responsive Web Design',
    ],
  },
  {
    id: 'ai',
    label: 'AI & LLM Tools',
    description: 'Model integrations and AI-assisted development tools.',
    items: [
      'AI',
      'Gemini API',
      'HuggingFace BART',
      'LangChain',
      'ChatGPT',
      'Claude',
      'Claude Code',
      'GitHub Copilot',
      'Bolt',
      'Lovable',
    ],
  },
  {
    id: 'backend',
    label: 'Backend & Data',
    description: 'Server runtimes, relational storage, and ORM layers.',
    items: ['Node.js', 'PostgreSQL', 'Prisma', 'Supabase'],
  },
  {
    id: 'deployment',
    label: 'Hosting & Tooling',
    description: 'Version control, local environments, and production hosting.',
    items: ['GitHub', 'Version Control', 'Vercel', 'Truehost', 'VS Code'],
  },
  {
    id: 'delivery',
    label: 'Delivery & Management',
    description: 'Structured execution from initial brief to client handover.',
    items: ['Project management', 'Agile', 'Client Handover', 'Documentation'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'build-with-jess',
    role: 'Founder & Freelance Web Developer',
    organization: 'Build With Jess',
    period: '02/2026 – Present',
    highlights: [
      'Build and deploy custom websites for small and medium-sized businesses, managing projects from initial brief through production delivery.',
      'Delivered a production website for an oil & gas client, handling development, hosting and domain management, QA, and client handover documentation.',
      'Developed a reusable component system to streamline development and improve delivery speed across client projects.',
      'Manage deployment workflows using GitHub, Vercel, and Truehost, alongside post-launch support.',
    ],
  },
  {
    id: 'shimax-homes',
    role: 'Digital Operations Officer',
    organization: 'Shimax Homes',
    highlights: [
      'Serve as the sole digital operations officer for a real estate firm, supporting technology adoption within an organization with limited existing digital infrastructure.',
      'Identify opportunities to simplify workflows and improve day-to-day operations through technology and AI-assisted solutions.',
      'Work independently, managing priorities and responsibilities.',
      'Bring a technology-focused perspective to operational challenges in a traditionally non-technical environment.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'veritas-bsc',
    degree: 'BSc Computer Science — First Class Honours',
    institution: 'Veritas University, Abuja',
    date: '07/2025',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'learning-space',
    index: '01',
    title: 'learning space',
    subtitle: 'AI-Assisted Web Development Practice',
    description:
      'Created to help me practice lessons and hone my web development skills using AI to generate quiz questions and challenges I work on.',
    url: 'https://learning-space-weld.vercel.app/',
    urlLabel: 'Visit live site',
    imageSrc: '/src/assets/images/project_learning_space_1797940255216.jpg',
    imageAlt: 'Warm wooden study desk with an open dot-grid notebook, brass pen, laptop, and green ceramic cup beside a sunlit window.',
    fallbackTitle: 'learning space',
  },
  {
    id: 'pulse',
    index: '02',
    title: 'PULSE — AI-Powered News Aggregator',
    subtitle: 'Full-Stack LLM Summarization Pipeline',
    description:
      'Full-stack AI application that aggregates, categorizes, and summarizes news through an LLM-powered pipeline. Engineered the backend summarization engine and connected it to a clean, user-facing interface for news browsing.',
    imageSrc: '/src/assets/images/project_pulse_news_1797940255028.jpg',
    imageAlt: 'Folded printed newspapers beside a sleek matte black tablet on a warm limestone surface in morning light.',
    fallbackTitle: 'PULSE',
  },
  {
    id: 'bakeaway',
    index: '03',
    title: 'BakeAway — E-Commerce Platform',
    subtitle: 'Full-Stack Bakery Storefront & Order Flow',
    description:
      'E-commerce application for a bakery featuring product listings, cart functionality, order management, and real-time database integration.',
    imageSrc: '/src/assets/images/project_bakeaway_bakery_1797940253924.jpg',
    imageAlt: 'Artisan sourdough loaf and golden croissants presented on a pale travertine board with folded linen napkin.',
    fallbackTitle: 'BakeAway',
  },
];

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];
