// Resume content for /resume. The on-screen layouts (Modern and Traditional), the
// one-page PDF (PrintResume, used by "Save as PDF") and the homepage's Experience
// section all read from here, so edit it once.
//
// **Double asterisks** make a phrase bold on the resume; the homepage drops them.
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
  /** Left out of the resume when missing */
  time?: string;
  bullets: string[];
  /** Bullets to keep in the one-page PDF (default: all) */
  printLimit?: number;
}

/** Splits "plain **bold** plain" into parts; odd positions are the bold ones */
export const boldParts = (text: string) => text.split('**');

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
        'Built an SME Knowledge Exchange platform as the sole developer (Power Apps, SharePoint, Power Automate), with an MVP in two weeks; **now used by 60 power system engineers**, with hundreds of questions answered.',
        "Building a Python tool (pandas, NumPy, matplotlib) to replace the team's Excel/VBA workflow for generator excitation and governor test results; **projected to make each study 30% faster**.",
        "Rebuilt the IESO's public Technical Feasibility Study application in JavaScript, **replacing three static forms with one dynamic PDF**, and wrote its applicant guide and developer manual.",
      ],
      techs: ['Power Apps', 'SharePoint', 'Power Automate', 'Microsoft Teams', 'Acrobat JavaScript', 'Python', 'pandas'],
    },
    {
      title: 'Assistant Lead, DAQ Infrastructure & Software',
      org: 'Western Formula Racing',
      orgLink: 'https://westernformularacing.org',
      location: 'London, ON',
      time: 'Sep 2025 – Present',
      bullets: [
        'Built a Slack bot that answers plain-English questions with InfluxDB 3 queries and charts, running LLM-written Python in an isolated Docker sandbox; **engineers pull car data without writing SQL**.',
        "Wrote the Python service that monitors the team's telemetry server, **checking the database and data pipeline every minute, 24/7**, for downtime, restarts, disk and latency issues.",
        "Helped set up the car's **wireless CAN telemetry link** and visualized DBC-decoded CAN data in Grafana dashboards.",
      ],
      techs: ['Python', 'InfluxDB 3', 'Docker', 'FastAPI', 'CAN', 'Grafana'],
      page: { href: '/projects/formula-racing-telemetry/', label: 'How the Slack bot and health monitor work' },
    },
    {
      title: 'Information Services Intern, Enterprise Integration',
      org: 'Ontario Securities Commission',
      orgLink: 'https://www.osc.ca',
      location: 'Toronto, ON',
      time: 'May 2024 – Aug 2024',
      bullets: [
        'Built event-driven integration components in Java (Spring Boot) on Azure Functions and Azure Service Bus, **automating data exchange** between internal OSC systems and the national SEDAR+ platform.',
        'Designed JSON schemas matched to the target database structure to **validate data in the cloud before storage**.',
      ],
      techs: ['Java', 'Spring Boot', 'Azure Functions', 'Azure Service Bus', 'Azure DevOps', 'Postman'],
    },
  ] satisfies ResumeEntry[] as ResumeEntry[],

  projects: [
    {
      title: 'huntr',
      stack: 'Python, AWS Lambda, DynamoDB, Terraform, React, GitHub Actions',
      bullets: [
        'Built a serverless job-posting monitor that **reads 484 company job boards four times a day**, filters by term, field and region, and emails only new internships, for **under $1 a month** in AWS costs.',
        '**Cut a timed full check from 230 to 135 seconds** by narrowing slow searches and starting the slowest boards first; fixed an out-of-memory crash that only happened in Lambda.',
        'Set up CI/CD that runs **about 350 automated tests**, then deploys with Terraform on merge using short-lived AWS credentials instead of stored keys.',
      ],
    },
    {
      title: 'AI Desktop Assistant',
      stack: 'Python, FastAPI, pytest, Claude & Gemini APIs',
      bullets: [
        'Built a Windows agent that does computer tasks from plain-English requests; it previews file changes for approval, checks its own work and **can undo a run in one click**.',
        'Wrote an LLM fallback chain that **switches providers mid-task** when one hits its quota, keeping the conversation.',
      ],
    },
    {
      title: 'Kernel Deadlock Detection',
      stack: 'C, xv6-riscv',
      bullets: [
        'Added deadlock detection to the xv6-riscv kernel in a team of four, walking the lock-ownership chain before a process blocks; **catches a forced two-process deadlock**.',
      ],
    },
  ] satisfies ResumeProject[],

  education: [
    {
      title: 'Bachelor of Engineering Science, Software Engineering',
      org: 'Western University',
      location: 'London, ON',
      time: 'Sep 2023 – Apr 2028',
      detail: 'Relevant coursework: Operating Systems, Computer Networks, Microprocessors & Microcomputers',
    },
  ],

  skills: [
    { label: 'Languages', items: 'Python, Java, C, C++, JavaScript/TypeScript, SQL' },
    { label: 'Frameworks', items: 'pandas, NumPy, FastAPI, Spring Boot, React, Angular, pytest' },
    { label: 'Developer Tools', items: 'Git, Docker, AWS, Azure Functions, Terraform, GitHub Actions, InfluxDB 3, Grafana, Claude & Gemini APIs' },
  ],
};
