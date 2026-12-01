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
        'Designed and built an SME Knowledge Exchange platform from scratch (Power Apps, SharePoint Lists, Power Automate, Teams), now used across my engineering department to share expert knowledge.',
        'Architected the data model, role-based screens, automated email flows and a duplicate-question merge, shipping a working MVP about two weeks after the first process map.',
        'Led a four-person team and regularly presented the app to managers and senior managers through rollout.',
        "Rebuilt the IESO's public Technical Feasibility Study application as one dynamic PDF in Acrobat JavaScript, replacing three static forms.",
        "Building a Python tool (pandas, NumPy, matplotlib) to replace the team's Excel/VBA workflow for TSAT generator excitation and governor test results, automating assessment-criteria checks.",
        "Wrote architecture decision records weighing complexity, cost and scalability, including ruling out in-app video upload because of Power Apps' 10 MB attachment limit.",
      ],
      techs: ['Power Apps', 'SharePoint', 'Power Automate', 'Microsoft Teams', 'Acrobat JavaScript', 'Python', 'pandas'],
      printLimit: 4,
    },
    {
      title: 'Assistant Lead, DAQ Infrastructure & Software',
      org: 'Western Formula Racing (Formula SAE / Formula Hybrid + Electric)',
      orgLink: 'https://westernformularacing.org',
      location: 'London, ON',
      time: 'Sep 2025 – Present',
      bullets: [
        "Wrote the DAQ stack's health-monitoring service in Python. Every 60 seconds it records InfluxDB's uptime, restarts, disk usage and write latency, plus the data scanner's throughput and errors.",
        'Built an AI Slack bot for car data: members ask in plain English, Cohere writes a Python query-and-plot script against InfluxDB 3, and it runs in its own Docker sandbox container, retrying with the error if it fails.',
        "Set up the car's wireless CAN telemetry link with the DAQ team, attaching the antenna to the ECU and running a laptop base station with its own antenna.",
        "Pulled CAN data decoded with the team's DBC file and visualized it in Grafana dashboards.",
      ],
      techs: ['Python', 'InfluxDB 3', 'Cohere', 'Docker', 'CAN', 'Grafana'],
      printLimit: 3,
      page: { href: '/projects/formula-racing-telemetry/', label: 'How the Slack bot and health monitor work' },
    },
    {
      title: 'Information Services Intern, Enterprise Integration',
      org: 'Ontario Securities Commission',
      orgLink: 'https://www.osc.ca',
      location: 'Toronto, ON',
      time: 'May 2024 – Aug 2024',
      bullets: [
        'Built event-driven integration components in Java (Spring Boot, Maven) on Azure Functions and Azure Service Bus, automating data exchange between internal OSC systems and the national SEDAR+ platform.',
        'Designed JSON schemas matched to the target database structure, validating data in the cloud before storage.',
        'Delivered work in an Agile (Scrum/Kanban) process in Azure DevOps, testing APIs with Postman and verifying data with DBeaver.',
      ],
      techs: ['Java', 'Spring Boot', 'Azure Functions', 'Azure Service Bus', 'Azure DevOps', 'Postman'],
      printLimit: 2,
    },
  ] satisfies ResumeEntry[],

  projects: [
    {
      title: 'AI Desktop Assistant',
      stack: 'Python, Gemini API, FastAPI, Playwright, pytest',
      time: 'May 2026 – Oct 2026',
      bullets: [
        'Built a Windows desktop agent that completes tasks from plain-English requests (typing, clicking, PowerShell, files, browser automation) and verifies the result before reporting back.',
        'Added a FastAPI web UI with live SSE streaming, an approval-gated routines engine and an end-to-end test suite.',
      ],
    },
    {
      title: 'Kernel Deadlock Detection',
      stack: 'C, xv6-riscv',
      time: 'Mar 2026 – Apr 2026',
      bullets: [
        'Implemented deadlock detection in the xv6-riscv kernel: before a process blocks on a sleeplock, the kernel walks the lock-ownership chain to catch cycles, exposed through a new system call.',
        'Tested it with a no-deadlock baseline and a forced deadlock under load, with no false positives.',
      ],
      printLimit: 1,
    },
    {
      title: 'Kogbucks Real-Time Auction Platform',
      stack: 'Angular, TypeScript, Firebase',
      time: 'Jan 2026 – Apr 2026',
      bullets: [
        "Built a real-time auction platform for an industry client's sales reps, with live bidding, balance holds and chat.",
      ],
    },
    {
      title: 'Active Aero Desk Wing',
      stack: 'Python (Fusion 360 API), Arduino C++, ESP32-C3, three.js',
      time: 'Sep 2026 – Present',
      bullets: [
        'Generated the full CAD of a 1:5 Porsche 992 GT3 RS rear wing from one parameter set with Python scripts, checked by a dry-run harness that stands in for the Fusion 360 API.',
        'Wrote the ESP32-C3 servo firmware (eased motion, battery monitoring, test mode), mirrored in an interactive three.js model.',
      ],
      printLimit: 1,
    },
  ] satisfies ResumeProject[],

  education: [
    {
      title: 'Bachelor of Engineering Science, Software Engineering',
      org: 'Western University',
      location: 'London, ON',
      time: 'Sep 2023 – Apr 2028 (expected)',
      detail: 'Relevant coursework: Operating Systems, Computer Networks, Microprocessors & Microcomputers, Software Design',
    },
  ],

  skills: [
    { label: 'Languages', items: 'Python, Java, C, C++, TypeScript/JavaScript, SQL' },
    { label: 'Frameworks & tools', items: 'FastAPI, Spring Boot, React, Angular, pytest, Docker, Git, Azure Functions, Firebase/GCP' },
    { label: 'Data', items: 'pandas, NumPy, matplotlib, InfluxDB 3, Grafana' },
    { label: 'Vehicle & embedded', items: 'CAN telemetry, DBC files, ESP32, ARM Cortex-A9 (bare metal), xv6 kernel' },
  ],
};
