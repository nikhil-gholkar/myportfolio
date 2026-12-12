export const profile = {
  name: "Nikhil Gholakar",
  initials: "NG",
  role: "Frontend Developer",
  tagline: "React · TypeScript · Redux",
  email: "nikhil.gholkar76@gmail.com",
  phone: "+91-9921104640",
  phoneHref: "+919921104640",
  location: "Pune, India",
  github: "https://github.com/nikhil-gholkar",
  linkedin: "https://www.linkedin.com/in/nikhil-gholakar/",
  summary:
    "Frontend Developer with 3+ years of experience crafting scalable, high-performance web applications using React, TypeScript, and Redux at Vodafone VOIS. Delivered measurable impact through 30% performance improvements and back-to-back Star Award wins.",
  stats: [
    { value: "3+", label: "Years of experience" },
    { value: "30%", label: "Performance gain" },
    { value: "20%", label: "Fewer UI bugs" },
    { value: "2×", label: "Star Award wins" },
  ],
};

export type SkillGroup = {
  title: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages & Frontend",
    skills: [
      "JavaScript (ES6+)",
      "TypeScript",
      "React.js",
      "React Hooks",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Fluent UI",
    ],
  },
  {
    title: "State Management & APIs",
    skills: [
      "Redux Toolkit",
      "Context API",
      "TanStack Query",
      "REST APIs",
      "Axios",
      "Fetch API",
    ],
  },
  {
    title: "AI & LLM Development",
    skills: [
      "LangChain",
      "LangGraph",
      "LangSmith",
      "OpenAI API",
      "Claude API",
      "OpenRouter",
      "LLM Integration",
    ],
  },
  {
    title: "Tools, Testing & Deployment",
    skills: [
      "Git",
      "Azure DevOps",
      "CI/CD",
      "Jest",
      "React Testing Library",
      "Firebase",
      "Vercel",
      "Netlify",
    ],
  },
];

export type Experience = {
  company: string;
  companyDetail: string;
  role: string;
  period: string;
  location: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    company: "Vodafone Intelligent Solutions (VOIS)",
    companyDetail: "Enterprise technology arm of Vodafone",
    role: "Senior Frontend Developer",
    period: "Aug 2023 — Present",
    location: "Pune, India",
    points: [
      "Developed scalable, responsive enterprise applications using React.js, TypeScript, functional components, and Fluent UI, building reusable UI components.",
      "Optimized Redux Toolkit and Context API state management, reducing UI bugs by 20%. Improved performance by 30% using lazy loading, code splitting, and memoization.",
      "Integrated RESTful APIs using Axios and Fetch API, collaborating with backend teams to ensure seamless frontend-backend integration.",
      "Leveraged GitHub Copilot for AI-assisted code generation, refactoring, debugging, and code exploration to improve developer productivity.",
      "Implemented Graphify to enhance codebase context and component dependency mapping, reducing GitHub Copilot token usage by 57% per prompt.",
      "Applied AI-assisted development and explored agentic coding workflows to optimize prompts, streamline repetitive tasks, and improve engineering efficiency.",
      "Worked in Agile/Scrum teams using Azure DevOps for source control, sprint planning, work tracking, and CI/CD. Received back-to-back Star Awards for project delivery and frontend contributions.",
    ],
  },
];

export type Project = {
  name: string;
  subtitle: string;
  description: string;
  points: string[];
  stack: string[];
};

export const projects: Project[] = [
  {
    name: "MedPOS",
    subtitle: "Medical Point of Sale Web App",
    description:
      "A mobile-only point of sale web app for medical shops that unifies billing, inventory tracking and sales management in one streamlined interface.",
    points: [
      "Serverless architecture with Firebase for authentication, database and hosting.",
      "Real-time POS system with fast load times and a mobile-first workflow.",
    ],
    stack: ["React.js", "TypeScript", "Tailwind CSS", "Material UI", "Firebase"],
  },
  {
    name: "PromptShare",
    subtitle: "AI Prompt Discovery Platform",
    description:
      "A community-driven platform where users publish, explore and share curated AI prompts, accelerating AI adoption across the workflow ecosystem.",
    points: [
      "Real-time feed, user profiles and a crowdsourced prompt library.",
      "Fully responsive UI with Firebase for data sync, auth and hosting.",
    ],
    stack: ["React.js", "TypeScript", "Tailwind CSS", "Material UI", "Firebase"],
  },
];

export const education = {
  school: "D. Y. Patil College of Engineering & Technology",
  location: "Kolhapur, India",
  degree: "Bachelor of Technology — Electronics & Telecommunications",
  period: "2019 — 2023",
};

export type Highlight = {
  icon: "award" | "zap" | "cpu" | "bug";
  value: string;
  title: string;
  description: string;
};

export const highlights: Highlight[] = [
  {
    icon: "award",
    value: "2×",
    title: "Back-to-back Star Awards",
    description:
      "Recognised twice at VOIS for project delivery and frontend contributions.",
  },
  {
    icon: "zap",
    value: "30%",
    title: "Faster UI performance",
    description:
      "Lazy loading, code splitting and memoization cut rendering work.",
  },
  {
    icon: "bug",
    value: "20%",
    title: "Fewer UI bugs",
    description:
      "A cleaner Redux Toolkit and Context API state structure removed defects.",
  },
  {
    icon: "cpu",
    value: "57%",
    title: "Less Copilot token use",
    description:
      "Graphify codebase mapping gave better context per prompt, per team findings.",
  },
];

export const techTicker = [
  "React",
  "TypeScript",
  "Redux Toolkit",
  "Tailwind CSS",
  "JavaScript ES6+",
  "TanStack Query",
  "Fluent UI",
  "REST APIs",
  "Jest",
  "React Testing Library",
  "Azure DevOps",
  "CI/CD",
  "Firebase",
  "LangChain",
  "OpenAI API",
  "Vercel",
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "highlights", label: "Highlights" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
