// ─── Personal Info ────────────────────────────────────────────────────────────
export const personal = {
  name: 'Kashyap Ajudiya',
  role: 'Software Engineer',
  tagline: 'Building scalable .NET full-stack applications with Angular, REST APIs, and Azure',
  email: 'kashyapajudiya11@gmail.com',
  phone: '+91 7383567059',
  github: 'https://github.com/Kashyap3003',
  linkedin: 'https://www.linkedin.com/in/kashyapajudiya/',
  location: 'Ahmedabad, Gujarat',
  resumeFile: '/Kashyap_CV.pdf',
  avatar: '/avatar.jpg',
};

// ─── About ────────────────────────────────────────────────────────────────────
// First person, specific. Paragraphs render in order.
export const aboutParagraphs = [
  "I'm a software engineer in Ahmedabad who enjoys the part of business software most people never see: the workflows, queues and integrations that decide whether a system holds up in production.",
  'At Outamation I build a legal case management platform for a U.S. mortgage technology company, from the form engine that adapts to each case to the data isolation behind 20+ tenants. Before that, at NSR Information Systems, I built event-driven healthcare integrations on Azure that keep 15+ practice management systems in sync.',
  "I work across Angular and .NET Core, and I'm most at home on the backend: clear APIs, reliable message flows and code the next engineer can change without fear.",
];

export const stats = [
  { value: '20+', label: 'Isolated tenants on one platform' },
  { value: '40%', label: 'Less manual effort on workflow updates' },
  { value: '500+', label: 'Healthcare events processed a day' },
  { value: '350+', label: 'DSA problems solved' },
];

// ─── Skills ───────────────────────────────────────────────────────────────────
// Strongest first. Engineering skills only; project-management apps left out.
export const skillGroups = [
  {
    category: 'Backend',
    items: ['C#', '.NET Core', 'ASP.NET Core', 'ASP.NET MVC', 'Entity Framework Core', 'REST APIs'],
  },
  {
    category: 'Frontend',
    items: ['Angular', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    category: 'Cloud and DevOps',
    items: ['Microsoft Azure', 'Azure Service Bus', 'Azure Functions', 'Docker', 'GCP (basic)'],
  },
  {
    category: 'Databases',
    items: ['SQL Server', 'MySQL', 'PostgreSQL', 'MongoDB', 'SQLite'],
  },
  {
    category: 'Architecture',
    items: ['Event-driven architecture', 'Multi-tenant architecture', 'Workflow systems', 'SOLID principles', 'OOP'],
  },
  {
    category: 'Quality and tooling',
    items: ['xUnit', 'NSubstitute', 'SonarQube', 'Datadog', 'Git', 'GitLab', 'AI-assisted development'],
  },
];

// ─── Projects ─────────────────────────────────────────────────────────────────
export const projects = [
  {
    title: 'OpenDental Report Utility',
    subtitle: 'Healthcare data ETL pipeline',
    context: 'Work project at NSR Information Systems',
    problem:
      'Healthcare providers needed a reliable, automated way to extract incremental data from 40+ Open Dental locations and deliver it to a central cloud platform — without data loss, duplication, or manual intervention.',
    solution:
      'Designed a config-driven ETL pipeline that extracts delta records from Open Dental (MySQL), stages them in encrypted SQLite, maps schemas, and packages them as Avro files for GCP upload. Built-in retry logic, JWT auth, and Datadog integration ensure reliability and full observability.',
    impact:
      'Deployed across 42+ Open Dental locations with consistent data processing. Datadog dashboards provide real-time error tracking and operational visibility for every sync cycle.',
    tech: ['.NET Core', 'MySQL', 'SQLite', 'Avro', 'GCP', 'Datadog', 'JWT', 'ETL'],
    github: '#',
    demo: null,
    figure: { value: '42+', label: 'Open Dental locations in production' },
  },
  {
    title: 'Answerly',
    subtitle: 'Community Q&A platform',
    problem:
      'Developers and learners lacked a dedicated, interactive space for technical Q&A with quality content management, rich user profiles, and community engagement features.',
    solution:
      'Built a full-stack MERN platform featuring JWT authentication, CRUD operations for questions, answers, and blogs via RESTful APIs, plus interactive features like likes, nested comments, and user profiles.',
    impact:
      'A working community platform with REST APIs, JWT auth flows and a React frontend covering questions, answers, blogs and user profiles.',
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'REST APIs', 'JWT'],
    github: 'https://github.com/Kashyap3003/Answerly-A_Question_Answer_Forum',
    demo: null,
  },
];

// ─── Experience ───────────────────────────────────────────────────────────────
// One-line summary, then at most three outcome-first highlights per role.
export const experience = [
  {
    title: 'Software Engineer',
    company: 'Outamation Technologies Pvt. Ltd.',
    location: 'Ahmedabad, Gujarat',
    period: 'May 2026 – Present',
    type: 'Full-time',
    summary:
      'Building a full-stack legal case management system for VIA, a U.S.-based mortgage technology company.',
    bullets: [
      "Built a schema-driven form engine that adapts UI components and form behavior to each case's workflow state",
      'Designed the multi-tenant architecture behind 20+ isolated tenants, each with its own configuration and secure data separation',
      'Cut manual effort on legal workflow updates by 40% with workflow version propagation, and automated case assignment with a rule-based work queue',
    ],
    tech: ['.NET Core', 'Angular', 'SQL Server', 'Docker'],
  },
  {
    title: 'Software Engineer',
    company: 'NSR Information Systems Pvt Ltd',
    location: 'Remote, India',
    period: 'Aug 2025 – May 2026',
    type: 'Full-time',
    summary:
      'Built event-driven healthcare integrations that keep 15+ practice management systems in sync.',
    bullets: [
      'Processed 500+ events a day in real time with .NET Core REST APIs, Azure Service Bus and Azure Functions',
      'Built asynchronous writeback workflows and a config-driven ETL pipeline for incremental data processing',
      'Raised code quality and test coverage with SonarQube fixes and unit tests in xUnit and NSubstitute',
    ],
    tech: ['.NET Core', 'Azure Service Bus', 'Azure Functions', 'xUnit', 'SonarQube'],
  },
  {
    title: 'Software Engineer Intern',
    company: 'NSR Information Systems Pvt Ltd',
    location: 'Remote, India',
    period: 'Jan 2025 – Aug 2025',
    type: 'Internship',
    summary: 'Joined the healthcare integration platform team, then moved to a full-time role.',
    bullets: [
      'Migrated a legacy monolith to an event-driven architecture on Azure Service Bus and Azure Functions, improving reliability and reducing downtime',
      'Built and debugged backend integration modules for data exchange across practice management systems',
    ],
    tech: ['.NET', 'Azure Service Bus', 'Azure Functions'],
  },
];

// ─── Education ────────────────────────────────────────────────────────────────
export const education = {
  degree: 'B.Tech in Computer Engineering',
  school: 'Dharmsinh Desai University',
  location: 'Nadiad, Gujarat, India',
  graduation: 'May 2025',
  cpi: '7.92 / 10.00',
};

// ─── Achievements ─────────────────────────────────────────────────────────────
export const achievements = [
  {
    icon: 'award',
    title: 'Microsoft Certified: Azure Fundamentals',
    detail: 'AZ-900 · April 2025',
    link: 'https://learn.microsoft.com/api/credentials/share/en-us/KashyapAjudiya-5660/C4420F306DF85161?sharingId=CC9713057CE18951',
  },
  {
    icon: 'trophy',
    title: 'AceHack 3.0, top 30',
    detail: 'Top 30 of 400 teams · 4 hackathons',
  },
  {
    icon: 'code',
    title: '350+ DSA problems solved',
    detail: 'LeetCode · CodeChef · HackerRank',
  },
];
