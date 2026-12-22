// Resume content for /resume. The on-screen layouts (Modern and Traditional), the
// one-page PDF (PrintResume, used by "Save as PDF") and the homepage's Experience
// section all read from here, so edit it once.
//
// The PDF must stay on one US Letter page. `printLimit` keeps only the first N bullets
// of an entry in the PDF (the screen shows them all), so put the strongest bullets first.
// After adding content, check the PDF still fits on one page.

export interface ResumeLink {
  name: string;
  label: string;
  url: string;
  icon: 'email' | 'github' | 'linkedin' | 'website';
}

export interface ResumeEntry {
  title: string;
  org: string;
  orgLink?: string;
  location?: string;
  time: string;
  bullets: string[];
  techs?: string[];
  /** Bullets to keep in the one-page PDF (default: all) */
  printLimit?: number;
  /** Homepage only: show the first N bullets (default: all) */
  homeLimit?: number;
  /** Homepage only: a link shown under the entry */
  page?: { href: string; label: string };
}

export interface ResumeProject {
  title: string;
  stack: string;
  time: string;
  bullets: string[];
  /** Bullets to keep in the one-page PDF (default: all) */
  printLimit?: number;
}

export const resume = {
  name: 'Martin Makaveev',
  role: 'Software Engineering Student',
  summary:
    "Software engineering student at Western University, graduating in 2028. I build data tools, vehicle telemetry and hardware projects, and I'm looking for a Summer 2027 internship.",

  links: [
    { name: 'Email', label: 'mmakaveev123@gmail.com', url: 'mailto:mmakaveev123@gmail.com', icon: 'email' },
    { name: 'GitHub', label: 'github.com/shark1Martin', url: 'https://github.com/shark1Martin', icon: 'github' },
    { name: 'LinkedIn', label: 'linkedin.com/in/mmakaveev', url: 'https://linkedin.com/in/mmakaveev', icon: 'linkedin' },
    { name: 'Website', label: 'martinmakaveev.com', url: 'https://martinmakaveev.com', icon: 'website' },
  ] satisfies ResumeLink[],

  experience: [
    {
      title: 'Systems Design & Process Automation (Co-op)',
      org: 'Independent Electricity System Operator (IESO)',
      orgLink: 'https://www.ieso.ca',
      location: 'Mississauga, ON',
      time: 'Jul 2026 – Present',
      bullets: [
        'Designed, built and tested an SME Knowledge Exchange platform as the sole developer (Power Apps, SharePoint, Power Automate, Teams), now used by 60 power system engineers with hundreds of questions answered.',
        'Shipped the MVP in two weeks, then presented it to the team and senior managers ahead of rollout.',
        "Building a Python tool (pandas, NumPy, matplotlib) to replace the team's Excel/VBA workflow for generator excitation and governor test results; projected to make each study 30% faster.",
        "Rebuilt the IESO's public Technical Feasibility Study application as one dynamic PDF scripted in JavaScript, replacing three static forms, and wrote its applicant guide and developer manual.",
        'Added a merge screen that combines duplicate questions and keeps every asker attached, so experts answer each topic once.',
        "Ruled out in-app video upload because of Power Apps' 10 MB attachment limit and linked recordings from the Teams channel's files instead, so links outlive their authors.",
      ],
      techs: ['Power Apps', 'SharePoint', 'Power Automate', 'Microsoft Teams', 'Acrobat JavaScript', 'Python', 'pandas'],
      printLimit: 4,
      homeLimit: 3,
    },
    {
      title: 'Assistant Lead, DAQ Infrastructure & Software',
      org: 'Western Formula Racing (Formula SAE / Formula Hybrid + Electric)',
      orgLink: 'https://westernformularacing.org',
      location: 'London, ON',
      time: 'Sep 2025 – Present',
      bullets: [
        'Built an AI Slack bot that turns plain-English questions into InfluxDB 3 queries and charts, so engineers pull car data for their design documentation without writing SQL.',
        "Ran the bot's LLM-written Python only inside an isolated Docker sandbox, never directly on the team's server.",
        "Wrote the Python health-monitoring service that runs 24/7 on the team's telemetry server, checking the database and data pipeline every minute for downtime, restarts, disk and latency issues.",
        "Helped set up the car's wireless CAN telemetry link and visualized DBC-decoded CAN data in Grafana dashboards.",
        "Designed the health monitor's InfluxDB 3 metrics schema and added a FastAPI endpoint that feeds live stack health to the team website.",
      ],
      techs: ['Python', 'InfluxDB 3', 'Docker', 'FastAPI', 'CAN', 'Grafana'],
      printLimit: 4,
      homeLimit: 3,
      page: { href: '/projects/formula-racing-telemetry/', label: 'How the Slack bot and health monitor work' },
    },
    {
      title: 'Information Services Intern, Enterprise Integration',
      org: 'Ontario Securities Commission',
      orgLink: 'https://www.osc.ca',
      location: 'Toronto, ON',
      time: 'May 2024 – Aug 2024',
      bullets: [
        'Built event-driven integration components in Java (Spring Boot) on Azure Functions and Azure Service Bus, automating data exchange between internal OSC systems and the national SEDAR+ platform.',
        'Designed JSON schemas matched to the target database structure to validate data in the cloud before storage.',
        'Delivered work in an Agile (Scrum/Kanban) process in Azure DevOps, testing APIs with Postman and verifying data with DBeaver.',
      ],
      techs: ['Java', 'Spring Boot', 'Azure Functions', 'Azure Service Bus', 'Azure DevOps', 'Postman'],
      printLimit: 2,
      homeLimit: 2,
    },
  ] satisfies ResumeEntry[],

  projects: [
    {
      title: 'AI Desktop Assistant',
      stack: 'Python, FastAPI, pytest, Claude & Gemini APIs',
      time: 'May 2026 – Oct 2026',
      bullets: [
        'Built a Windows desktop agent that carries out plain-English requests (typing, clicking, PowerShell, files, browser) with approval before every action, undo, and a check that the task worked.',
        'Added a FastAPI web UI with live SSE streaming, approval-gated routines and an end-to-end pytest suite.',
      ],
    },
    {
      title: 'Kernel Deadlock Detection',
      stack: 'C, xv6-riscv',
      time: 'Mar 2026 – Apr 2026',
      bullets: [
        'Added deadlock detection to the xv6-riscv kernel by walking the lock-ownership chain before a process blocks, verified with a baseline run and a forced deadlock under load with no false positives.',
      ],
    },
    {
      title: 'Active Aero Desk Wing (prototype)',
      stack: 'Fusion 360 Python API, Arduino C++, ESP32-C3',
      time: 'Sep 2026 – Oct 2026',
      bullets: [
        'Designed a 1:5 Porsche 992 GT3 RS active rear wing: full CAD generated by Python scripts from 132 parameters, plus ESP32-C3 servo firmware tested in the Wokwi simulator.',
      ],
    },
  ] satisfies ResumeProject[],

  education: [
    {
      title: 'Bachelor of Engineering Science, Software Engineering',
      org: 'Western University',
      location: 'London, ON',
      time: 'Sep 2023 – Apr 2028 (expected)',
      detail: 'GPA: 3.7/4.0 | Relevant coursework: Operating Systems, Computer Networks, Microprocessors & Microcomputers',
    },
  ],

  skills: [
    { label: 'Languages', items: 'Python, Java, C, C++, JavaScript/TypeScript, SQL' },
    { label: 'Frameworks & tools', items: 'pandas, NumPy, FastAPI, Spring Boot, pytest, Docker, Git, Azure Functions, Power Platform' },
    { label: 'Data & vehicle', items: 'InfluxDB 3, Grafana, CAN telemetry with DBC decoding, ESP32/Arduino, Claude & Gemini APIs' },
  ],
};
