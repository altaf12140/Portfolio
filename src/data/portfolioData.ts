import {
  SkillItem,
  ServiceItem,
  ProjectItem,
  EducationItem,
  ExperienceItem,
} from "../types";

export const PERSONAL_INFO = {
  name: "Altaf Ahmed",
  tagline: "MERN Stack Developer | AI Agentic Developer",
  headline: "Building intelligent AI Agentic solutions and modern MERN stack web applications.",
  email: "altafahmedpitafi7@gmail.com",
  phone: "03132356165",
  profileImage: "/altaf_profile.jpg",
  location: "Karachi, Pakistan",
  institution: "MITE TMUC",
  degree: "Bachelor of Science in Computer Science (BSCS)",
  careerObjective: "Seeking internship and junior software development opportunities in MERN stack and AI agentic development to apply my skills and build impactful software products.",
  about: `I am Altaf Ahmed, a BSCS student at MITE TMUC with a strong focus on MERN Stack Development and AI Agentic Workflows.

I specialize in building modern web applications with MongoDB, Express, React, and Node.js, combined with cutting-edge AI Agent capabilities to automate workflows and deliver intelligent user experiences.

I believe in clean code, continuous learning, and crafting scalable software that solves real-world challenges.`,
  socials: {
    github: "https://github.com/altafahmed-dev",
    linkedin: "https://linkedin.com/in/altafahmed-dev",
    facebook: "https://facebook.com/altafahmed",
    instagram: "https://instagram.com/altafahmed.dev",
    twitter: "https://x.com/altafahmed_dev",
  },
  stats: [
    { label: "Projects Developed", value: "12+" },
    { label: "Core Skills Mastered", value: "30+" },
    { label: "AI Models Integrated", value: "5+" },
    { label: "Education Status", value: "BSCS at MITE TMUC" },
  ],
};

export const SKILLS_DATA: SkillItem[] = [
  // Programming Languages
  { name: "JavaScript", level: 92, category: "languages", featured: true },
  { name: "Python", level: 88, category: "languages", featured: true },
  { name: "C++", level: 82, category: "languages" },
  { name: "SQL", level: 86, category: "languages" },

  // Frontend
  { name: "HTML5", level: 95, category: "frontend" },
  { name: "CSS3 / Tailwind CSS", level: 92, category: "frontend" },
  { name: "JavaScript (ES6+)", level: 92, category: "frontend" },
  { name: "React", level: 88, category: "frontend", featured: true },
  { name: "Responsive Design", level: 94, category: "frontend" },

  // Backend
  { name: "Node.js", level: 88, category: "backend", featured: true },
  { name: "Express.js", level: 86, category: "backend" },
  { name: "REST APIs", level: 92, category: "backend", featured: true },
  { name: "Authentication", level: 86, category: "backend" },
  { name: "JWT (JSON Web Tokens)", level: 88, category: "backend" },
  { name: "API Integration", level: 90, category: "backend" },

  // Databases
  { name: "MongoDB", level: 85, category: "databases", featured: true },
  { name: "MySQL", level: 86, category: "databases", featured: true },

  // AI & Modern Technologies
  { name: "AI Agents", level: 92, category: "ai_tech", featured: true },
  { name: "Agentic AI", level: 90, category: "ai_tech", featured: true },
  { name: "Prompt Engineering", level: 95, category: "ai_tech", featured: true },
  { name: "AI Automation", level: 88, category: "ai_tech" },
  { name: "LLM Integration", level: 90, category: "ai_tech" },
  { name: "OpenAI / Gemini APIs", level: 92, category: "ai_tech" },

  // Tools
  { name: "Git", level: 88, category: "tools" },
  { name: "GitHub", level: 90, category: "tools" },
  { name: "VS Code", level: 95, category: "tools" },
  { name: "Postman", level: 92, category: "tools" },
  { name: "Docker (Learning)", level: 68, category: "tools" },
  { name: "Linux Basics", level: 78, category: "tools" },

  // Testing
  { name: "Manual Testing", level: 86, category: "testing" },
  { name: "API Testing", level: 90, category: "testing" },
  { name: "Postman Testing", level: 92, category: "testing" },
  { name: "Debugging", level: 94, category: "testing" },
  { name: "Bug Fixing", level: 92, category: "testing" },
  { name: "Performance Testing Basics", level: 75, category: "testing" },

  // Other Skills
  { name: "Problem Solving", level: 94, category: "other" },
  { name: "Object-Oriented Programming", level: 90, category: "other" },
  { name: "Data Structures", level: 88, category: "other" },
  { name: "Team Collaboration", level: 92, category: "other" },
  { name: "Communication", level: 90, category: "other" },
  { name: "Continuous Learning", level: 96, category: "other" },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "ai-agents",
    title: "AI Agent Development",
    description: "Building autonomous AI agents and smart LLM workflows capable of multi-step reasoning, tool execution, and context-aware responses.",
    iconName: "Bot",
    features: [
      "Custom Agentic AI Systems",
      "LLM Function Calling & Tool Integration",
      "Context Memory Management",
      "Automated AI Decision Workflows",
    ],
  },
  {
    id: "full-stack",
    title: "Full Stack Web Development",
    description: "Designing end-to-end modern web applications with clean React frontends and scalable Node.js/Express backends.",
    iconName: "Globe",
    features: [
      "MERN / Full Stack Web Apps",
      "Interactive React Dashboards",
      "State Management & Custom Hooks",
      "Tailwind CSS Modern Styling",
    ],
  },
  {
    id: "backend-api",
    title: "Backend API Development",
    description: "Architecting high-performance, resilient RESTful microservices and API gateways built with Express and Node.js.",
    iconName: "Server",
    features: [
      "Scalable Express Server Architecture",
      "Robust Middleware Systems",
      "Error Handling & Input Validation",
      "Microservices & Endpoint Routing",
    ],
  },
  {
    id: "rest-integration",
    title: "REST API Integration",
    description: "Connecting frontend applications seamlessly with third-party APIs, payment gateways, and cloud endpoints.",
    iconName: "Zap",
    features: [
      "Third-Party SDK & REST Wiring",
      "Asynchronous Data Fetching",
      "Response Parsing & Error Boundaries",
      "Webhooks & Event Handlers",
    ],
  },
  {
    id: "database-design",
    title: "Database Design",
    description: "Designing optimized relational and document databases with clean schemas, indexing, and data security.",
    iconName: "Database",
    features: [
      "MongoDB NoSQL Collections",
      "MySQL Relational Schemas",
      "Query Optimization & Indexing",
      "ORM & Driver Integrations",
    ],
  },
  {
    id: "website-dev",
    title: "Website Development",
    description: "Crafting visually striking, lightning-fast personal, corporate, and product websites tailored for recruiters and clients.",
    iconName: "Layout",
    features: [
      "SEO Friendly Structure",
      "High Conversion UI Layouts",
      "Cross-Browser Compatibility",
      "Fast Page Load Optimization",
    ],
  },
  {
    id: "bug-fixing",
    title: "Bug Fixing & Code Maintenance",
    description: "Troubleshooting complex codebases, isolating bugs, refactoring legacy code, and enforcing clean architecture.",
    iconName: "Wrench",
    features: [
      "Syntax & Runtime Error Fixes",
      "State & Lifecycle Debugging",
      "Backend Exception Tracing",
      "Code Cleanup & Modernization",
    ],
  },
  {
    id: "responsive-design",
    title: "Responsive Website Design",
    description: "Ensuring flawless user experience across desktop ultra-wide screens, tablets, and mobile devices.",
    iconName: "Smartphone",
    features: [
      "Mobile-First Responsive Layouts",
      "Touch Friendly Control Elements",
      "Fluid Typography & Flexbox/Grid",
      "Adaptive Navigation Components",
    ],
  },
  {
    id: "testing-debugging",
    title: "Testing & Debugging",
    description: "Conducting thorough API testing using Postman, manual functional testing, and baseline performance auditing.",
    iconName: "CheckCircle",
    features: [
      "Postman API Automation Suites",
      "Endpoint Edge Case Verification",
      "Console & Payload Monitoring",
      "Security & Header Audits",
    ],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "ai-chat-assistant",
    title: "AI Chat Assistant",
    category: "AI & Agentic",
    shortDescription: "An intelligent conversational AI agent built with LLM APIs, custom system prompts, and context retention.",
    fullDescription: "The AI Chat Assistant is a cutting-edge conversational interface featuring real-time response generation, custom system persona switching, prompt engineering controls, and token-aware context management. Built with Node.js and Gemini API.",
    techStack: ["React", "TypeScript", "Node.js", "Express", "Gemini API", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
    githubUrl: "https://github.com/altafahmed-dev/ai-chat-assistant",
    liveDemoUrl: "#ai-agent-section",
    featured: true,
    keyFeatures: [
      "Real-time streaming response handling",
      "Custom system persona configuration",
      "Context history retention & clearing",
      "Code block syntax highlighting & copying",
    ],
    architectureOverview: "Client UI -> Express API Route Proxy -> Gemini 3.6 Flash -> Structured JSON Stream -> UI Render",
    demoType: "chat",
  },
  {
    id: "mern-portfolio",
    title: "MERN Stack Portfolio Website",
    category: "Full Stack",
    shortDescription: "A high-performance personal portfolio website built with modern full-stack web architecture and glassmorphism styling.",
    fullDescription: "Designed to showcase software projects, core technical skills, and career achievements. Features an interactive contact server API, dark theme with electric blue accents, animated skill bars, and a responsive mobile layout.",
    techStack: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Motion"],
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop",
    githubUrl: "https://github.com/altafahmed-dev/mern-portfolio",
    liveDemoUrl: "#",
    featured: true,
    keyFeatures: [
      "Glassmorphism dark UI theme with blue accents",
      "Server-side contact form handler",
      "Filtered project showcase with modal previews",
      "Fully responsive mobile-first architecture",
    ],
    architectureOverview: "React SPA Frontend -> Express Router -> MongoDB Database / In-Memory Store",
    demoType: "portfolio",
  },
  {
    id: "auth-system",
    title: "Authentication System",
    category: "Backend",
    shortDescription: "Secure authentication & authorization service implementing JWT tokens, password hashing, and protected routes.",
    fullDescription: "A bulletproof security backend providing registration, login, JWT token verification, role-based access control (RBAC), and session invalidation. Designed following security best practices.",
    techStack: ["Node.js", "Express", "JWT", "Bcrypt", "MySQL", "Postman"],
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop",
    githubUrl: "https://github.com/altafahmed-dev/jwt-auth-system",
    liveDemoUrl: "#",
    featured: true,
    keyFeatures: [
      "JSON Web Token (JWT) stateless auth",
      "Salted Bcrypt password hashing",
      "Protected middleware route guards",
      "Comprehensive Postman API test collection",
    ],
    architectureOverview: "Client Request -> Bearer Token Middleware -> Authorization Guard -> Express Route Handler",
    demoType: "auth",
  },
  {
    id: "task-management",
    title: "Task Management System",
    category: "Full Stack",
    shortDescription: "A collaborative task organizer with kanban boards, priority tagging, drag-and-drop state, and REST API backend.",
    fullDescription: "A productivity web application empowering teams to create, organize, assign, and track tasks in real time. Features status filters, deadline alerts, and persistent storage.",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=800&auto=format&fit=crop",
    githubUrl: "https://github.com/altafahmed-dev/task-management-system",
    liveDemoUrl: "#",
    featured: false,
    keyFeatures: [
      "Interactive task boards (Todo, In Progress, Completed)",
      "Priority badges and status filters",
      "CRUD operations synced with backend REST API",
      "Optimistic UI updates for fast interactions",
    ],
    architectureOverview: "React Kanban Grid -> Express Controller -> MongoDB Collection",
    demoType: "task",
  },
  {
    id: "rest-api-backend",
    title: "REST API Backend",
    category: "Backend",
    shortDescription: "A robust scalable REST backend microservice built with Express.js, MySQL queries, and comprehensive error handling.",
    fullDescription: "A clean microservice backend featuring modular routing, parameterized SQL queries against MySQL databases, centralized error handling middleware, and rate limiting.",
    techStack: ["Node.js", "Express.js", "MySQL", "Postman", "REST API"],
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop",
    githubUrl: "https://github.com/altafahmed-dev/express-mysql-rest-api",
    liveDemoUrl: "#",
    featured: false,
    keyFeatures: [
      "Modular MVC architecture (Models, Controllers, Routes)",
      "MySQL Connection Pooling & Prepared Queries",
      "Centralized Exception Handling Middleware",
      "Automated API testing scripts in Postman",
    ],
    architectureOverview: "Express Router -> Controller Layer -> MySQL Pool Connection",
    demoType: "api",
  },
  {
    id: "ai-automation-project",
    title: "AI Automation Project",
    category: "AI Automation",
    shortDescription: "An automated workflow engine connecting LLM intelligence with backend webhooks and automated task dispatching.",
    fullDescription: "Built to demonstrate Agentic AI concepts in action: automatically ingesting text data, categorizing inquiries via LLM function calling, and generating automated email/slack dispatches.",
    techStack: ["Python", "JavaScript", "OpenAI / Gemini API", "Webhooks", "JSON"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop",
    githubUrl: "https://github.com/altafahmed-dev/ai-automation-engine",
    liveDemoUrl: "#",
    featured: true,
    keyFeatures: [
      "Automated payload ingestion & processing",
      "LLM Function Calling for intent classification",
      "Automated notification & webhook dispatch",
      "Execution logs and retry mechanism",
    ],
    architectureOverview: "Webhook Receiver -> AI Agent Classifier -> Action Executor -> Response Payload",
    demoType: "automation",
  },
];

export const EDUCATION_DATA: EducationItem = {
  degree: "Bachelor of Science in Computer Science (BSCS)",
  institution: "MITE TMUC",
  location: "Karachi, Pakistan",
  duration: "Currently Pursuing",
  status: "Undergraduate Student",
  description: "Pursuing a comprehensive Computer Science curriculum focusing on core software development principles, artificial intelligence, database architecture, and full-stack engineering.",
  focusAreas: [
    "Artificial Intelligence & Agentic AI",
    "Software Engineering & Clean Code",
    "Backend Systems & Microservices",
    "Full Stack Web Technologies",
    "Data Structures & Algorithms",
    "Database Management Systems",
  ],
};

export const EXPERIENCE_DATA: ExperienceItem = {
  role: "Fresher / Aspiring AI & Full Stack Developer",
  period: "2024 - Present",
  type: "Project-Based & Continuous Learning",
  summary: "Actively building real-world software applications, mastering modern technologies, creating open-source repositories, and honing practical engineering skills.",
  activities: [
    "Developed multiple AI agentic workflows and LLM-powered applications using Gemini & OpenAI APIs.",
    "Built robust backend services with Node.js, Express, and REST APIs backed by MongoDB and MySQL databases.",
    "Engineered responsive React single-page applications with clean component architecture and Tailwind CSS.",
    "Practiced rigorous API testing and debugging using Postman and Linux command-line tools.",
    "Maintained clean Git version control workflows and published projects on GitHub.",
  ],
};
