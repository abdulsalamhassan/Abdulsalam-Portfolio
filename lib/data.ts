export const SITE_CONFIG = {
  name: "Abdulsalam H. Shiikhow",
  /** Other names used in the press and online, for search engines. */
  alternateNames: ["Abdulsalam Hassan Shiikhow", "Abdulsalam Hassan"],
  role: "AI Product Engineer & CTO",
  roleSubline: "AI · Backend · Institutional Systems",
  tagline:
    "I design and build AI and operational systems for universities, health programs and businesses in Somalia.",
  availability: "Open to select projects and collaborations",
  location: "Mogadishu, Somalia",

  description:
    "Abdulsalam H. Shiikhow is a young AI product engineer and CTO from Somalia, building AI and operational systems for universities, health programs and businesses.",
  /** Longer summary for structured data and llms.txt. Keep every claim backed by the page. */
  profile:
    "Abdulsalam Hassan Shiikhow is a young, self-taught AI product engineer from Somalia. He started Computer Science at SIMAD University in 2024, became a professional full-stack developer in his first year, and was CTO and Managing Director of Techpoint Solutions by September 2026, while still a student. He led the exam moderation and staff appraisal systems used by SIMAD University, the second built for more than 700 staff on three campuses. SIMAD University has featured his story twice, in a video interview in November 2025 and an article in July 2026.",

  email: "abdulsalam.shiikhow@gmail.com",
  github: "https://github.com/abdulsalamhassan",
  linkedin: "https://www.linkedin.com/in/abdulsalamhassan11/",
  facebook: "https://www.facebook.com/abdulsalam.shiikhow",

  profileImage: "/profile.jpg",
  shareImage: "/og.png",

  /** Used for canonical links, the sitemap and structured data. No trailing slash. */
  siteUrl: "https://www.abdulsalam.site",
};

export const ABOUT = {
  title: "From self-taught developer to CTO.",
  identity: "self-taught engineer",
  intro:
    "who learned to code from online courses, documentation and a lot of practice, while studying Computer Science in Mogadishu.",
  today:
    "What I learned on my own became my work. Today I lead a technology company as CTO, build AI products at SIMAD AI Institute, and I'm still a student.",
  journey: [
    {
      date: "2024",
      title: "Started Computer Science",
      text: "At SIMAD University, where I taught myself full-stack development alongside my courses.",
    },
    {
      date: "Nov 2025",
      title: "Full-stack developer",
      text: "Building web applications at DevLink, working remotely.",
    },
    {
      date: "May 2026",
      title: "AI Engineer",
      text: "Joined SIMAD AI Institute as AI Product Engineer, and DirectAid Somalia as a contract engineer.",
    },
    {
      date: "Sep 2026",
      title: "Leading a company",
      text: "CTO & Managing Director at Techpoint Solutions.",
    },
  ],
};

export type DiagramLayer = {
  label: string;
  nodes: string[];
  /** The layer that carries the main design decision. */
  highlight?: boolean;
};

export type Project = {
  title: string;
  slug: string;
  description: string;
  status: "Live" | "In Development" | "Completed";
  context: string;
  /** Page title and description for search results and share previews. */
  seo: { title: string; description: string };
  /** Short version for the home page. `background` fills the space around the image. */
  card: {
    title: string;
    summary: string;
    tags: string[];
    image: string;
    imageAlt: string;
    background: string;
  };
  tags: string[];
  problem: string;
  role: string;
  decisions: string[];
  diagram: DiagramLayer[];
  tradeoff: string;
};

export const PROJECTS: Project[] = [
  {
    title: "AI Examination Moderation Platform",
    slug: "simad-ai-exam-moderation",
    seo: {
      title: "AI Exam Moderation for Universities",
      description:
        "An AI platform that helps SIMAD University review exam papers. AI gathers the evidence, code checks it against the source, and people decide.",
    },
    card: {
      title: "Exam Moderation",
      summary: "AI gathers the evidence, code checks it against the source, and the committee makes every decision.",
      tags: ["LLM", "Document AI", "NestJS"],
      image: "/projects/simad-ai-exam-moderation.svg",
      imageAlt: "Illustration: a document line matched to its source and approved",
      background: "#263258",
    },
    context: "SIMAD University",
    description:
      "Helps SIMAD University's exam moderation committee review exam papers. AI gathers the evidence, code checks it against the source, and the committee makes every decision.",
    status: "Live",
    tags: ["LLM", "Document AI", "NestJS", "Next.js", "PostgreSQL"],
    problem:
      "Reviewing exam papers for quality takes careful reading against many criteria. AI can speed that up, but a model that invents a quote or quietly makes an academic decision would be worse than no AI at all.",
    role: "Led architecture and development, from the moderation workflow to the AI evidence pipeline and the committee's workspace.",
    decisions: [
      "Treat model output as untrusted. Backend code, not the model, decides how reliable a finding is.",
      "Require a source for every claim. A finding without a verified quote is marked as insufficient evidence.",
      "Treat uploaded documents as data, never as instructions, and flag text that tries to steer the model.",
      "Keep people accountable. Reviewers confirm or override each finding and write their own rationale.",
      "Give each role its own workspace, with access limited to the papers it is responsible for.",
    ],
    diagram: [
      { label: "Input", nodes: ["Exam paper", "Marking scheme", "Course context"] },
      { label: "AI", nodes: ["Criteria-based review", "Structured evidence"] },
      { label: "Verification", nodes: ["Quote matching", "Reliability rules", "Audit trail"], highlight: true },
      { label: "People", nodes: ["Committee review", "Final decision"] },
    ],
    tradeoff:
      "The platform is stricter than it needs to be for a demo: it would rather say \"not enough evidence\" than give a confident answer it cannot support. That costs some convenience, but reviewers never have to guess where a finding came from.",
  },
  {
    title: "MissionCare",
    slug: "missioncare",
    seo: {
      title: "MissionCare: Health Program Software",
      description:
        "MissionCare plans and runs DirectAid's humanitarian health programs in the field, even offline, in English, Arabic and French. See how it works.",
    },
    card: {
      title: "MissionCare",
      summary: "Runs humanitarian health programs in the field, even where there is no signal.",
      tags: ["Offline", "Multi-tenant", "NestJS"],
      image: "/projects/missioncare.svg",
      imageAlt: "Illustration: a phone sending saved registrations to three separate country spaces",
      background: "#ece7da",
    },
    context: "DirectAid Somalia",
    description:
      "Plans and runs humanitarian health programs in the field, from registration to follow-up. Live in Somalia and built for multi-country rollout, with five health programs in English, Arabic and French.",
    status: "Live",
    tags: ["NestJS", "Next.js", "PostgreSQL", "Offline", "Multi-tenant"],
    problem:
      "Health teams work across regions where the connection comes and goes, in more than one language, on programs with very different steps. Paper and separate tools make it hard to see what is happening, or to expand to another country.",
    role: "Software Engineer on contract, leading the move from a single-country application to a multi-country platform.",
    decisions: [
      "Separate each country's data in the application and again in the database, so one missed check cannot expose another country's records.",
      "Limit offline work to new registrations. They cannot conflict with anyone else's changes, so syncing stays simple and safe.",
      "Encrypt waiting registrations on the device and erase them when the user signs out.",
      "Model every program as campaigns and regional missions, so eye care, immunization and surgery share one structure.",
      "Give cross-country offices totals and indicators by default, not personal records.",
    ],
    diagram: [
      { label: "Field", nodes: ["Installable web app", "Encrypted offline queue"] },
      { label: "Service", nodes: ["NestJS API", "Roles & permissions"] },
      { label: "Country wall", nodes: ["Per-country access", "Database row security"], highlight: true },
      { label: "Oversight", nodes: ["Country dashboards", "Cross-country indicators"] },
    ],
    tradeoff:
      "Countries share one database with strict separation instead of each having its own. It is simpler to run and update, and the design leaves room to move a country out if its data must stay local.",
  },
  {
    title: "Staff Performance Appraisal",
    slug: "simad-staff-appraisal",
    seo: {
      title: "Staff Appraisal System for Universities",
      description:
        "A staff appraisal system for 700+ SIMAD University staff on three campuses, linking attendance, evidence of work and reviews on web and mobile.",
    },
    card: {
      title: "Staff Appraisal",
      summary: "One appraisal system for 700+ staff on three campuses, on web and mobile.",
      tags: ["React Native", "Geofencing", "NestJS"],
      image: "/projects/simad-staff-appraisal.svg",
      imageAlt: "Illustration: a phone entering a campus boundary, beside a review sheet",
      background: "#dde4f1",
    },
    context: "SIMAD University",
    description:
      "One appraisal system for 700+ SIMAD University staff across three campuses, linking attendance, evidence of work and formal reviews on web and mobile.",
    status: "Live",
    tags: ["NestJS", "Next.js", "React Native", "PostgreSQL", "Geofencing"],
    problem:
      "Paper sign-in sheets and manual HR steps give no reliable picture of attendance or contribution. Lecturers, administrators and support staff also cannot be judged fairly against the same form.",
    role: "Led architecture and development across the backend, web dashboard and mobile app.",
    decisions: [
      "Use campus geofencing in the mobile app, so attendance needs no daily action from staff.",
      "Give each role its own appraisal framework rather than one form for everyone.",
      "Let reviews read evidence from a single ledger that they cannot change.",
      "Lock final scores when an appraisal closes, so later edits cannot rewrite the result.",
      "Separate duties: supervisors decide and HR audits, and nobody approves their own case.",
    ],
    diagram: [
      { label: "Staff", nodes: ["Mobile app", "Campus geofence", "Work evidence"] },
      { label: "Evidence ledger", nodes: ["Attendance", "Verified achievements"], highlight: true },
      { label: "Appraisal", nodes: ["Role-based framework", "Supervisor review", "Locked score"] },
      { label: "Oversight", nodes: ["HR audit", "Leadership dashboard"] },
    ],
    tradeoff:
      "Staff do daily tasks on the phone and managers do detailed work on the web. Two clients cost more to maintain, but each stays simple for the people who use it.",
  },
  {
    title: "Dersify",
    slug: "dersify",
    seo: {
      title: "Dersify: AI English Learning Platform",
      description:
        "Dersify is an English learning platform for universities and language institutes, with lessons, live classes and an AI speaking coach.",
    },
    card: {
      title: "Dersify",
      summary: "English learning with live classes and an AI speaking coach.",
      tags: ["Speech AI", "LLM", "Next.js"],
      image: "/projects/dersify.svg",
      imageAlt: "Illustration: a spoken conversation beside four separate skill bars",
      background: "#f6ded8",
    },
    context: "Education technology",
    description:
      "An English learning platform for universities and language institutes. It connects lessons, live classes and AI speaking practice, and shows progress skill by skill.",
    status: "In Development",
    tags: ["LLM", "Speech AI", "NestJS", "Next.js", "PostgreSQL"],
    problem:
      "Language programs often split teaching across a textbook, a classroom and unrelated apps. Teachers cannot see what students practised, and students get one overall grade instead of knowing which skill to work on.",
    role: "Leading product design, architecture and development.",
    decisions: [
      "Track reading, writing, listening and speaking separately, never as one flat score.",
      "Send all AI work through one gateway, with fallback models, usage records and spending alerts.",
      "Never let the person who generated a lesson approve it.",
      "Keep AI speaking practice ungraded, so students can make mistakes freely.",
      "Compute level progression from released marks, then have staff confirm it.",
      "Support many institutions, each with its own branding, calendar and grading rules.",
    ],
    diagram: [
      { label: "Learning", nodes: ["Lessons", "Live class", "Speaking practice"] },
      { label: "AI gateway", nodes: ["Model routing", "Fallbacks", "Cost control"] },
      { label: "Human approval", nodes: ["Content review", "Instructor marks"], highlight: true },
      { label: "Institution", nodes: ["Gradebook", "Progression", "Email & WhatsApp"] },
    ],
    tradeoff:
      "Requiring human approval makes publishing slower than fully automatic generation. In exchange, institutions can stand behind every lesson their students see.",
  },
  {
    title: "UniMind",
    slug: "unimind",
    seo: {
      title: "UniMind: AI Study Assistant",
      description:
        "UniMind turns lecture files into grounded answers, summaries, quizzes and mind maps. Built by a team of three with RAG and FastAPI.",
    },
    card: {
      title: "UniMind",
      summary: "Turns lecture files into answers, quizzes and mind maps.",
      tags: ["RAG", "FastAPI", "PGVector"],
      image: "/projects/unimind.svg",
      imageAlt: "Illustration: a lecture file branching into a mind map",
      background: "#e8e7e2",
    },
    context: "AI learning",
    description: "Turns lecture documents into grounded answers, summaries, quizzes and mind maps.",
    status: "Completed",
    tags: ["RAG", "FastAPI", "PGVector"],
    problem:
      "Students have long lecture files and little help studying from them. A general chatbot can answer their questions, but not always from what their lecturer actually taught.",
    role: "Co-developed in a team of three.",
    decisions: [
      "Split documents into overlapping chunks of about 400 to 500 tokens for more precise retrieval.",
      "Return answers with a confidence level and references to the source material.",
      "Support more than one AI provider across answers, summaries and quizzes.",
    ],
    diagram: [
      { label: "Documents", nodes: ["Lecture PDF", "Text chunks"] },
      { label: "Retrieval", nodes: ["Embeddings", "PGVector", "Semantic search"], highlight: true },
      { label: "Generation", nodes: ["Grounded answers", "Summaries", "Quizzes & mind maps"] },
    ],
    tradeoff:
      "AI work runs in its own FastAPI service rather than inside the NestJS application. It adds a service to operate, and lets the two parts change independently.",
  },
];

export const PROJECTS_NOTE = {
  value: "35+",
  text: "projects delivered or in progress across education, healthcare, construction and business.",
};

export type Logo = {
  src: string;
  /** "fill" for icons with their own background, "wide" for wordmarks. */
  fit?: "fill" | "wide";
};

export type ExperienceEntry = {
  role: string;
  company: string;
  url?: string;
  /** Contract, remote and similar, shown after the company name. */
  note?: string;
  period: string;
  summary: string;
  /** Slugs from PROJECTS, shown as links. */
  projects?: string[];
  /** Initials are shown until a logo is added to `public/logos/`. */
  logo?: Logo;
  initials: string;
};

export const EXPERIENCE: ExperienceEntry[] = [
  {
    role: "CTO & Managing Director",
    company: "Techpoint Solutions",
    url: "https://techpoint.so",
    period: "Sep 2026 – Present",
    summary:
      "Leading technology direction, architecture and delivery for business clients in construction, engineering and retail.",
    logo: { src: "/logos/techpoint.svg", fit: "fill" },
    initials: "TP",
  },
  {
    role: "AI Product Engineer",
    company: "SIMAD AI Institute",
    period: "May 2026 – Present",
    summary: "Led the exam moderation and staff appraisal systems used by SIMAD University.",
    projects: ["simad-ai-exam-moderation", "simad-staff-appraisal"],
    logo: { src: "/logos/simad.png" },
    initials: "SU",
  },
  {
    role: "Software Engineer",
    company: "DirectAid Somalia",
    note: "Contract",
    period: "May 2026 – Present",
    summary: "Building MissionCare, the platform for planning and running health programs.",
    projects: ["missioncare"],
    logo: { src: "/logos/directaid.png" },
    initials: "DA",
  },
  {
    role: "Full-Stack Developer",
    company: "DevLink",
    note: "Remote",
    period: "Nov 2025 – Aug 2026",
    summary: "Built web application features across frontend, backend and APIs.",
    initials: "DL",
  },
];

/** University features, shown in the hero. */
export type RecognitionEntry = {
  title: string;
  href: string;
  label: string;
  cta: string;
  /** ISO date, for structured data. */
  published: string;
  kind: "video" | "article";
};

export const RECOGNITION: RecognitionEntry[] = [
  {
    title: "From First-Year Student to Full-Stack Developer",
    href: "https://www.facebook.com/reel/842931364840192",
    label: "Video interview, November 2025",
    cta: "Watch the interview",
    published: "2025-11-03",
    kind: "video",
  },
  {
    title: "From Self-Taught Developer to AI Product Engineer",
    href: "https://simad.edu.so/posts/simad-university-abdulsalam-hassan-success-story",
    label: "Article, July 2026",
    cta: "Read the article",
    published: "2026-07",
    kind: "article",
  },
];

type Certification = {
  name: string;
  issuer: string;
  logo?: Logo;
  initials: string;
};

const CERTIFICATIONS: Certification[] = [
  {
    name: "Certified AI Program Manager (CAIPM)",
    issuer: "EC-Council",
    logo: { src: "/logos/ec-council.png", fit: "wide" },
    initials: "EC",
  },
  {
    name: "AI Engineering Specialization",
    issuer: "Coursera",
    logo: { src: "/logos/coursera.svg" },
    initials: "C",
  },
  {
    name: "Full-Stack Development Specialization",
    issuer: "Coursera",
    logo: { src: "/logos/coursera.svg" },
    initials: "C",
  },
];

export const EDUCATION = {
  degree: "Bachelor of Computer Science",
  university: "SIMAD University",
  logo: { src: "/logos/simad.png" },
  initials: "SU",
  period: "2024 – 2028",
  gpa: "3.67 / 4.00",
  level: "Year 3",
  certifications: CERTIFICATIONS,
};
