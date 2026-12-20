/*
 * All site content lives here. Figures are as of December 2026.
 * Public page: no email, no phone. LinkedIn is the only contact.
 * Keep internal RBC figures and Smaked's technical design off this page.
 */

export const site = {
  name: "Donat Ivliev",
  url: "https://donativliev.github.io",
  linkedin: "https://www.linkedin.com/in/donat-ivliev",
  resume: "/resume.pdf",
  role: "Management and Information Technology, University of Toronto",
  statement: "I make AI stick.",
  intro:
    "I study Management and Information Technology at the University of Toronto. Three RBC teams adopted the AI agent I designed, and a campus pilot I supported is now part of a course for 150 students.",
  status: "Open to Summer 2027 internships in technology consulting, AI and strategy.",
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

/* ---------- Three lines of work ---------- */

export type LineId = "rbc" | "uni" | "lead";

export type Line = {
  id: LineId;
  name: string;
  color: string;
  title?: string;
  dates?: string;
};

export const lines: Line[] = [
  {
    id: "rbc",
    name: "RBC",
    color: "var(--line-rbc)",
    title: "Project Delivery Specialist Intern, Customer Engagement and Data",
    dates: "September to December 2026",
  },
  {
    id: "uni",
    name: "University of Toronto",
    color: "var(--line-uni)",
    title: "Bachelor of Business Administration, Management and Information Technology",
    dates: "2024 to 2028",
  },
  {
    id: "lead",
    name: "Leadership and professional development",
    color: "var(--line-lead)",
  },
];

export const lineById = (id: LineId) => lines.find((l) => l.id === id) ?? lines[0];

/* ---------- The interchange where the three lines meet ---------- */

export const hub = {
  label: "Business & Technology",
  note: "Where I sit.",
  x: 500,
  y: 170,
};

/* ---------- Stations ---------- */

export type Photo = "eclipse" | "case" | "flip" | "duolingo";

export type Stop = {
  id: string;
  line: LineId;
  /* short name on the map */
  label: string;
  title: string;
  meta: string;
  lead: string;
  facts: string[];
  photo?: Photo;
  /* position on the map, in a 1200 x 340 box */
  x: number;
  y: number;
  labelAt: "above" | "below";
};

export const stops: Stop[] = [
  /* RBC */
  {
    id: "ai-agents",
    line: "rbc",
    label: "AI agent design",
    title: "AI agent design",
    meta: "",
    lead: "Designed AI agents that remove repetitive work from delivery teams.",
    facts: [
      "A strategy alignment agent maps initiatives to 5 strategic pillars",
      "Adopted by 3 teams across 30 initiatives, with a director's endorsement",
      "A Jira documentation agent is in use by a project team",
    ],
    x: 650, y: 80, labelAt: "above",
  },
  {
    id: "career-pathway",
    line: "rbc",
    label: "Data career pathway",
    title: "Data career pathway",
    meta: "",
    lead: "Contributed to an AI agent that matches learning to each competency and level.",
    facts: [
      "17,000 courses matched across 4 seniority levels",
      "About 150 Data Analysts today, scaling to about 500 data practitioners",
      "Competency model aligned with subject matter experts",
    ],
    x: 790, y: 80, labelAt: "below",
  },
  {
    id: "ai-governance",
    line: "rbc",
    label: "AI governance and ROI",
    title: "AI governance and ROI",
    meta: "",
    lead: "Assessed enterprise AI for risk and for return.",
    facts: [
      "Reviewed AI agents for data privacy and governance risk",
      "Segmented AI usage into 10 use cases for an ROI review of licence spend",
      "Supported the AI Strategy team's value dashboard",
    ],
    x: 930, y: 80, labelAt: "above",
  },
  {
    id: "early-data-talent",
    line: "rbc",
    label: "Early Data Talent",
    title: "Early Data Talent program",
    meta: "",
    lead: "Supported the data organization's intern program from start to finish.",
    facts: ["About 30 interns, from event materials to the closing feedback session", "Built the resume book used by hiring managers"],
    x: 1060, y: 80, labelAt: "below",
  },

  /* University of Toronto, from the interchange outward */
  {
    id: "the-bridge",
    line: "uni",
    label: "The BRIDGE",
    title: "Emerging technology at The BRIDGE",
    meta: "Emerging Technology Assistant, April 2025 to September 2026",
    lead: "Brought new technology into labs and courses.",
    facts: [
      "Managed 30 software tools and onboarded 5, including on device AI",
      "A VR pitching pilot for 15 students was adopted into a course for 150",
      "Expanded 3D printing to 50+ models, with an SOP that kept it running",
    ],
    x: 380, y: 170, labelAt: "below",
  },
  {
    id: "flip",
    line: "uni",
    label: "FLIP mentorship",
    title: "FLIP peer mentor",
    meta: "First Year Learning Integration Program",
    lead: "Mentored first year students through the transition to university.",
    facts: ["300 first year students mentored", "Student Ambassador for Frosh and the Ontario Universities' Fair"],
    photo: "flip",
    x: 255, y: 170, labelAt: "below",
  },
  {
    id: "student-clubs",
    line: "uni",
    label: "Student clubs",
    title: "Management & Technology Association",
    meta: "Program Operations & Internal Strategy Coordinator, September 2024 to present",
    lead: "Runs case competitions, workshops and club finances.",
    facts: [
      "Organized the Data Analytics Case Competition for 50 participants",
      "Managed $10K+ in club finances and secured $200 in additional funding",
      "Named Associate of the Year 2025",
    ],
    photo: "case",
    x: 130, y: 170, labelAt: "below",
  },

  /* Leadership and professional development */
  {
    id: "case-competitions",
    line: "lead",
    label: "Case competitions",
    title: "Case competitions",
    meta: "",
    lead: "First place at ECLIPSE 2026 in the entrepreneurship case.",
    facts: ["The only team of 30 to propose on device AI", "Runner up, YEC Banking Case Competition", "Finalist, Innovators Den"],
    photo: "eclipse",
    x: 650, y: 260, labelAt: "below",
  },
  {
    id: "ey-lead",
    line: "lead",
    label: "EY LEAD",
    title: "EY LEAD and consulting preparation",
    meta: "",
    lead: "Professional development alongside my degree.",
    facts: ["EY LEAD Conference 2026", "Management Consulting Prep Program, 2026 to 2027"],
    x: 790, y: 260, labelAt: "above",
  },
  {
    id: "smaked",
    line: "lead",
    label: "Smaked venture",
    title: "Smaked",
    meta: "Personal venture, in development",
    lead: "A private, subscription free AI appliance for the home.",
    facts: ["Product owner and designer", "Designed 12 enclosure versions, then 3D printed and hand assembled the prototype", "Technical details are private for now"],
    x: 930, y: 260, labelAt: "below",
  },
  {
    id: "languages",
    line: "lead",
    label: "Languages",
    title: "Languages",
    meta: "",
    lead: "Fluent in three languages and learning two more.",
    facts: ["English, Ukrainian and Russian, fluent", "French and Mandarin, intermediate, practised on Duolingo"],
    photo: "duolingo",
    x: 1060, y: 260, labelAt: "above",
  },
];

export const stopsOf = (line: LineId) => stops.filter((s) => s.line === line);
export const stopById = (id: string) => stops.find((s) => s.id === id);

/* Track geometry, drawn outward from the interchange. */
export const tracks: Record<LineId, string> = {
  rbc: "M500 170 L590 80 H1060",
  uni: "M500 170 H130",
  lead: "M500 170 L590 260 H1060",
};

const DIAG = Math.hypot(90, 90);
export const trackLength = (line: LineId) => (line === "uni" ? 370 : DIAG + 470);
export const distanceTo = (s: Stop) => (s.line === "uni" ? hub.x - s.x : DIAG + (s.x - 590));

/* ---------- About ---------- */

export const about = {
  lead: "I started in Computer Science, switched to Management and Information Technology in 2024, and kept building.",
  body:
    "This fall I was a Project Delivery Specialist Intern at RBC. Before that, I spent a year and a half bringing new technology into labs and courses at The BRIDGE. I'm based in Toronto.",
  facts: [
    { term: "Education", detail: "Bachelor of Business Administration, Management and Information Technology. University of Toronto Scarborough, expected August 2028." },
    { term: "Coursework", detail: "Software Design, Databases, Business Data Analytics, Principles of Finance, Management Communications" },
    { term: "Certifications", detail: "CAPM (in progress), Google Project Management, Jira Agile, SAP Activate, Financial Modeling Foundation" },
    { term: "Tools", detail: "Excel with VBA, Power BI, PowerPoint, Python, SQL, Jira, Confluence, AI agent development" },
  ],
};
