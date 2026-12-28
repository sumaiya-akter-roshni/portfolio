export type ProjectLink = { label: string; href: string };

export type ProjectImage = { src: string; alt: string; width: number; height: number };

export type FeaturedProject = {
  name: string;
  kind: string;
  summary: string;
  contributions: string[];
  stack: string[];
  links: ProjectLink[];
  images: ProjectImage[];
  caption?: string;
};

export type SmallProject = { name: string; summary: string; stack: string; href: string };

export type Activity = { title: string; meta: string; detail: string };

export const SITE_URL = 'https://sumaiya-akter-roshni.vercel.app';

export const profile = {
  name: 'Sumaiya Akter Roshni',
  role: 'Full-stack developer and final-year CSE student',
  headline: 'I build web apps end to end, from the database to the screen.',
  summary:
    'I work with ASP.NET Core and NestJS on the server, SQL Server and PostgreSQL for data, and Next.js and React in the browser. I am looking for a software engineering internship.',
  description:
    'Portfolio of Sumaiya Akter Roshni, a final-year CSE student at AIUB in Dhaka who builds full-stack web applications with ASP.NET Core, NestJS, Next.js and React.',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? '',
  github: 'https://github.com/sumaiya-akter-roshni',
  linkedin: 'https://www.linkedin.com/in/sumaiya-akter-roshni-a08820395',
  resume: '/assets/Sumaiya_Akter_Roshni_Resume.pdf',
} as const;

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Activities', href: '#activities' },
  { label: 'Contact', href: '#contact' },
] as const;

export const facts = [
  { label: 'University', value: 'AIUB, Software Engineering major' },
  { label: 'CGPA', value: '3.84 / 4.00' },
  { label: 'Location', value: 'Dhaka, Bangladesh' },
  { label: 'Available', value: 'From February 2027' },
] as const;

export const about = {
  paragraphs: [
    'I am a final-year Computer Science & Engineering student at American International University-Bangladesh, majoring in Software Engineering. I like owning a feature from start to finish: the schema, the API, and the page that uses it.',
    'I build in teams, with automated tests and Docker. On the server I care about transactions that either finish completely or leave nothing behind. In the browser I care about pages that work well on a small phone.',
  ],
  details: [
    { label: 'Career interests', value: 'Full-stack development and software engineering' },
    {
      label: 'Learning next',
      value: 'Database administration: backup and recovery, and performance monitoring',
    },
    { label: 'Languages', value: 'Bengali (native), English (fluent)' },
  ],
} as const;

export const skillGroups = [
  { title: 'Languages', items: ['C#', 'TypeScript', 'JavaScript', 'SQL', 'Python', 'Java', 'C/C++'] },
  { title: 'Frontend', items: ['Next.js', 'React', 'Tailwind CSS', 'HTML/CSS'] },
  {
    title: 'Backend',
    items: ['ASP.NET Core', 'Node.js', 'NestJS', 'EF Core', 'TypeORM', 'REST APIs', 'Swagger/OpenAPI'],
  },
  {
    title: 'Databases',
    items: ['SQL Server', 'PostgreSQL', 'MySQL', 'Schema design', 'Transactions', 'Row-level locking'],
  },
  { title: 'Security', items: ['JWT', 'Two-factor login (TOTP)', 'Role-based access', 'Rate limiting'] },
  { title: 'Testing and DevOps', items: ['xUnit', 'Vitest', 'Playwright', 'Docker', 'Docker Compose'] },
  { title: 'Tools and data', items: ['Git', 'GitHub', 'Postman', 'scikit-learn', 'Pandas', 'NumPy'] },
] as const;

export const featuredProjects: FeaturedProject[] = [
  {
    name: 'CertVerify',
    kind: 'Certificate verification platform, team project, 2026',
    summary: 'A live demo platform for issuing SSC and HSC certificates and checking whether one is genuine.',
    contributions: [
      'Designed the initial Entity Framework Core schema, built ASP.NET Core REST APIs, and built the initial Next.js public site and staff portal.',
      'Built a two-person approval workflow that signs and saves each certificate in one database transaction.',
      'Added ES256 signature checks that flag a tampered certificate.',
      'Implemented JWT, two-factor login, role-based access and rate limiting, with xUnit integration tests.',
    ],
    stack: ['ASP.NET Core', 'EF Core', 'SQL Server', 'Next.js', 'Docker'],
    links: [
      { label: 'Live demo', href: 'https://certificate-verification-iota.vercel.app/' },
      { label: 'Source code', href: 'https://github.com/sumaiya-akter-roshni/certificate-verification-platform' },
    ],
    images: [
      {
        src: '/images/certverify.webp',
        alt: 'CertVerify public page with a form to check a certificate number and a specimen certificate',
        width: 1920,
        height: 1290,
      },
    ],
  },
  {
    name: 'Bhorsha',
    kind: 'Ride-sharing platform, team project, 2026',
    summary:
      'A ride-sharing platform for Dhaka. I built the Driver module, from the database queries to the driver web app.',
    contributions: [
      'Built 16 documented NestJS endpoints for profiles, vehicles, ride acceptance and PIN-verified trips.',
      'Used a transaction with row-level locking so only one driver can win a ride. The other gets a 409 Conflict.',
      'Wrote a raw SQL haversine query with a bounding-box filter to find open requests within 3 km.',
      'Built the Next.js driver app with live GPS updates, ride requests and trip screens.',
    ],
    stack: ['NestJS', 'PostgreSQL', 'TypeORM', 'Next.js', 'Vitest'],
    links: [{ label: 'Source code', href: 'https://github.com/ALPHAMAN-0/Bhorsha_Backend' }],
    images: [
      {
        src: '/images/bhorsha-requests.webp',
        alt: 'Driver screen listing three open ride requests with fares and accept buttons',
        width: 390,
        height: 844,
      },
      {
        src: '/images/bhorsha-pickup.webp',
        alt: 'Driver screen asking for the rider’s four-digit PIN before the trip starts',
        width: 390,
        height: 844,
      },
    ],
    caption: 'Driver screens from the project’s design guide.',
  },
  {
    name: 'FuelOps',
    kind: 'BUP CSE Fest 2026 Hackathon Finals, team project',
    summary:
      'Predicts fuel stockouts on simulated data, plans allocations, and keeps working when one of its own services fails.',
    contributions: [
      'Wrote domain models and the risk scoring for inventory and stockouts.',
      'Worked on the operator console, Docker Compose setup and Grafana dashboard.',
      'Wrote load tests and drills for restarts and database outages.',
    ],
    stack: ['Python', 'FastAPI', 'Docker Compose', 'Grafana'],
    links: [
      {
        label: 'Source code',
        href: 'https://github.com/ALPHAMAN-0/Intelligent_Fuel_Supply_Operations_Platfrom_Capable',
      },
    ],
    images: [],
  },
];

export const smallProjects: SmallProject[] = [
  {
    name: 'Shasroi Bazar',
    summary:
      'Desktop app, first called BazarWatch BD, that tracks food prices in the Dhaka area and flags unusual spikes. Team course project.',
    stack: 'Python, Tkinter, NumPy',
    href: 'https://github.com/sumaiya-akter-roshni/Shasroi_Bazar',
  },
  {
    name: 'Sprout Study Timer',
    summary: 'Focus timer with a plant that grows as you finish study sessions.',
    stack: 'HTML, CSS, JavaScript',
    href: 'https://github.com/sumaiya-akter-roshni/sprout-study-timer',
  },
  {
    name: 'Math Rush',
    summary: 'Timed mental math game with streaks, difficulty levels and saved best scores.',
    stack: 'HTML, CSS, JavaScript',
    href: 'https://github.com/sumaiya-akter-roshni/math-rush',
  },
];

export const education = {
  school: 'American International University-Bangladesh (AIUB)',
  degree: 'B.Sc. in Computer Science & Engineering, major in Software Engineering',
  expected: 'Expected 2027',
  points: [
    'CGPA 3.84 / 4.00',
    'Dean’s List Honor Award for Fall 2024–25 and Spring 2025–26, with a semester GPA of 3.95',
  ],
} as const;

export const research: Activity[] = [
  {
    title: 'Satellite-Based Monitoring of Land Use Change and Its Effects on Biodiversity in Bangladesh',
    meta: 'GAUIC 2025, presented',
    detail: 'First author and presenter.',
  },
  {
    title: 'An Explainable and Leakage-Aware Machine Learning Framework for Probable PTSD Classification',
    meta: 'ICEEICT 2027, accepted',
    detail: 'Co-author.',
  },
];

export const activities: Activity[] = [
  {
    title: 'Nascenia AI Hackathon',
    meta: 'Hackathon',
    detail: 'Fine-tuned a Qwen2.5-1.5B language model for Bengali medical dialogue using LoRA/QLoRA.',
  },
  { title: 'AIUB Programming Contest 2024', meta: 'Contest', detail: 'Ranked in the top 30%.' },
  { title: 'IEEE', meta: 'Membership', detail: 'Student Member. Participated in IEEE SPAVE 7.0.' },
  {
    title: 'Google Data Analytics Professional Certificate',
    meta: 'Certificate',
    detail: 'Also Kaggle certificates in Intro to Python and Pandas.',
  },
];
