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
export const aboutText =
  'Software Engineer specializing in .NET Full Stack Development, building scalable web applications using ' +
  '.NET Core, ASP.NET Core, Angular, REST APIs, and Azure. Experienced in developing workflow-driven and ' +
  'event-based systems with a focus on reliable, maintainable software solutions.';

export const stats = [
  { value: '20+', label: 'Isolated tenants on one platform' },
  { value: '40%', label: 'Less manual effort on workflow updates' },
  { value: '500+', label: 'Healthcare events processed a day' },
  { value: '350+', label: 'DSA problems solved' },
];

// ─── Skills ───────────────────────────────────────────────────────────────────
export const skillGroups = [
  {
    category: 'Frontend',
    items: ['Angular', 'JavaScript', 'HTML', 'CSS', 'REST API integration'],
  },
  {
    category: 'Backend',
    items: ['.NET Core', 'ASP.NET Core', 'ASP.NET MVC', 'C#', 'REST APIs', 'Entity Framework Core'],
  },
  {
    category: 'Architecture',
    items: ['Full stack development', 'Workflow management', 'Event-driven architecture', 'SOLID principles', 'OOP'],
  },
  {
    category: 'Cloud and infra',
    items: ['Microsoft Azure', 'Azure Service Bus', 'Azure Functions', 'GCP (Basic)', 'Docker'],
  },
  {
    category: 'Databases',
    items: ['SQL Server', 'MySQL', 'PostgreSQL', 'MongoDB', 'SQLite'],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitLab', 'SonarQube', 'ClickUp', 'ClaudeAI', 'Cursor IDE', 'Datadog'],
  },
];

// ─── Projects ─────────────────────────────────────────────────────────────────
export const projects = [
  {
    title: 'OpenDental Report Utility',
    subtitle: 'Healthcare data ETL pipeline',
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
export const experience = [
  {
    title: 'Software Engineer',
    company: 'Outamation Technologies Pvt. Ltd.',
    location: 'Ahmedabad, Gujarat',
    period: 'May 2026 – Present',
    type: 'Full-time',
    bullets: [
      'Developed a full-stack Legal Case Management System for VIA, a U.S.-based mortgage technology company, using .NET Core, Angular, SQL Server, and Docker.',
      'Built a schema-driven dynamic form engine that dynamically adapts UI components and form behavior based on workflow state, enabling configurable case-management processes.',
      'Implemented a multi-tenant architecture supporting 20+ isolated tenants, enabling tenant-specific configuration and secure data separation.',
      'Developed a rule-based work queue for automated case assignment and workflow-driven task management, improving operational efficiency.',
      'Implemented workflow version propagation, reducing manual effort required to apply legal workflow updates by 40%.',
      'Developed end-to-end features across Angular and .NET Core, building REST APIs, integrating dynamic frontend components, and implementing workflow activities and execution logic.',
    ],
  },
  {
    title: 'Software Engineer',
    company: 'NSR Information Systems Pvt Ltd',
    location: 'Remote, India',
    period: 'Aug 2025 – May 2026',
    type: 'Full-time',
    bullets: [
      'Engineered event-driven healthcare integration systems that process 500+ events/day, enabling real-time data synchronization across 15+ Practice Management Systems.',
      'Built scalable REST APIs in .NET Core; integrated Azure Service Bus and Azure Functions for reliable distributed cloud event processing.',
      'Implemented asynchronous writeback workflows and a config-driven ETL pipeline, reducing manual data-processing overhead significantly.',
      'Improved codebase quality with SonarQube — resolved code smells, reduced cyclomatic complexity, and addressed security hotspots.',
      'Achieved higher test coverage by writing unit tests with xUnit and NSubstitute, increasing system reliability.',
      'Used Cursor IDE for AI-assisted development, accelerating debugging velocity and feature delivery cycles.',
    ],
  },
  {
    title: 'Software Engineer Intern',
    company: 'NSR Information Systems Pvt Ltd',
    location: 'Remote, India',
    period: 'Jan 2025 – Aug 2025',
    type: 'Internship',
    bullets: [
      'Migrated a legacy monolithic system to an event-driven architecture using Azure Service Bus and Azure Functions — improving processing reliability and reducing system downtime.',
      'Developed and debugged backend integration modules in a cloud-based healthcare platform supporting data exchange across multiple Practice Management Systems.',
    ],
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
    detail: 'Ranked top 30 out of 400+ teams',
  },
  {
    icon: 'code',
    title: '350+ DSA problems solved',
    detail: 'LeetCode · CodeChef · HackerRank',
  },
];
