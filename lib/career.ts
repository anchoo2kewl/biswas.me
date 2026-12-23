// Public career narrative. Keep titles, dates and team sizes the same as lib/profile.json and LinkedIn.
export type CareerChapter = {
  id: string; year: string; period: string; company: string; title: string;
  chapter: string; description: string; highlights: string[]; tags: string[];
  image: string; link?: string; linkLabel?: string; note?: string; current?: boolean;
};

export const career: CareerChapter[] = [
  {
    id: "elastio", year: "2025", period: "Jan 2025 – Present", company: "Elastio", title: "VP of Engineering", chapter: "Security & resilience", current: true,
    description: "Lead about 40 engineers through multiple engineering managers. Build ransomware detection, database security, and data protection, and stay hands-on in architecture and code.",
    highlights: [
      "Lead engineering for Elastio Pursuit, AI agents that find attackers already inside critical systems, and Elastio On-Demand, which brings that protection to any team on demand.",
      "Developed patent-pending database-security technology for detecting database encryption and corruption.",
      "Bring the team-building and hiring experience developed at Veeva to recruiting and developing engineers and engineering managers at Elastio.",
      "Architect malware-scanning engines and AI-powered anomaly detection across enterprise backup and recovery workflows.",
      "Scale AWS and Azure security infrastructure for enterprise platforms with 99.99% uptime SLAs."
    ],
    tags: ["Patent-pending database security", "Hiring & team development", "Cloud resilience"], image: "/work-elastio.svg", link: "https://elastio.com"
  },
  {
    id: "veeva", year: "2024", period: "Mar 2024 – Jan 2025", company: "Veeva Systems", title: "Senior Engineering Manager", chapter: "Secure enterprise software",
    description: "Built the engineering team from scratch, about 15 engineers, and delivered secure contact-center features in Veeva CRM to global enterprises.",
    highlights: [
      "Built access controls, encryption, and vulnerability fixes into contact-center capabilities in Veeva CRM for global enterprise deployments.",
      "Built the team from the ground up through hiring, onboarding, coaching, and manager development.",
      "Owned the full product delivery lifecycle for contact-center capabilities in Veeva CRM across global enterprise deployments.",
      "Carried this hands-on team-building and hiring experience into engineering leadership at Elastio."
    ],
    tags: ["Application security", "Built from scratch", "Hiring & coaching"], image: "/work-veeva.svg", link: "https://veeva.com"
  },
  {
    id: "ibm", year: "2017", period: "Jul 2017 – Mar 2024", company: "IBM Turbonomic", title: "Senior Engineering Manager", chapter: "Vulnerability automation & cloud",
    description: "Grew from software engineer to engineering manager to senior engineering manager, working on vulnerability detection, action automation, and cloud orchestration.",
    highlights: [
      "Worked on automation that detects and fixes CVE vulnerabilities across Turbonomic products.",
      "Led about 70 engineers across global teams through multiple engineering managers, connecting technical direction with product delivery.",
      "Applied Granite LLMs to enterprise threat identification and automated code analysis.",
      "Worked on action automation: probes that collect data from cloud, Kubernetes, and monitoring platforms, then run scaling and placement actions through their APIs.",
      "Worked on a DevOps tool for component tests, the layer between unit and integration tests."
    ],
    note: "Progression: Senior Software Engineer → Engineering Manager (2018) → Senior Engineering Manager (2021).",
    tags: ["CVE detection & fixes", "AI threat identification", "Cloud orchestration"], image: "/04.png", link: "https://developer.ibm.com/articles/understanding-turbonomic-probes/", linkLabel: "Read the IBM article I co-authored"
  },
  {
    id: "trend-micro", year: "2016", period: "2016 – 2017", company: "Trend Micro", title: "Senior Software Engineer", chapter: "Cloud security",
    description: "Built cloud-security systems and tools for online database migrations.",
    highlights: ["Built distributed cloud-security systems for enterprise workloads on AWS.", "Developed online database migration tools that enabled zero-downtime security updates."],
    tags: ["Cloud security", "Database migration"], image: "/03.png", link: "https://trendmicro.com"
  },
  {
    id: "nearest", year: "2012", period: "2012 – 2014", company: "Nearest.com", title: "CTO", chapter: "Location search",
    description: "Led engineering at a location-search startup and built its infrastructure on AWS and OpenStack.",
    highlights: ["Architected fault-tolerant, autoscaling infrastructure on AWS and OpenStack.", "Built location-search systems serving millions of queries."],
    tags: ["Engineering leadership", "Product architecture", "AWS & OpenStack"], image: "/02.png"
  },
  {
    id: "carleton", year: "2011", period: "2011 – 2019", company: "Carleton University", title: "PhD, Electrical & Computer Engineering", chapter: "Cloud performance research",
    description: "Researched machine learning for cloud middleware performance optimization. Completed my PhD in 2019.",
    highlights: ["Completed a PhD in Electrical & Computer Engineering in 2019.", "Researched machine learning for cloud middleware performance optimization.", "Pursued research alongside startup and engineering work; the dates overlap intentionally."],
    tags: ["Machine learning", "Cloud research"], image: "/01.png", link: "https://carleton.scholaris.ca/items/be9fc98a-4d7a-431b-9095-7eccccf8eea3", linkLabel: "Read my PhD dissertation"
  },
  {
    id: "foundations", year: "2007", period: "2007 – 2012", company: "Early engineering roles", title: "TCS · Global Travel Solutions · TwoPiRadian Infotech", chapter: "Where it started",
    description: "Worked on communication systems at TwoPiRadian Infotech, airline reservation software at Global Travel Solutions, and SAP BI at TCS.",
    highlights: ["Built a layered communication protocol stack on an optical physical layer at TwoPiRadian Infotech, with security in mind.", "Built airline reservation software at Global Travel Solutions in 2009.", "Worked on enterprise SAP BI at Tata Consultancy Services from 2009 to 2012."],
    tags: ["Systems foundations", "Enterprise software"], image: "/concept-travel.svg"
  }
];
