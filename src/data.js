/* All visible copy lives here. Edit this file to update the site. */

export const profile = {
  name: "Nguyễn Phúc An",
  title: "Software Testing Intern • Manual Testing • API Testing • SQL",
  location: "Da Nang, Vietnam",
  email: "nguyenphucan101105@gmail.com",
  github: "https://github.com/annguyenphuc",
  cv: "/CV.pdf",
  avatar: "/avatar.jpg",
  tagline: "Making sure software works the way users expect.",
};

export const hero = {
  eyebrow: "HI, THIS IS",
  availability: "Open to a full-time internship · Da Nang",
  intro: [
    "I am a final-year Information Technology student driven by a simple goal: making sure software works the way users expect. During my QC internship at Kyanon Digital, I worked on web and messaging integration testing under mentor guidance, building a strong foundation in manual testing, API testing, and SQL.",
    "Right now, I am learning test automation to complement my analytical mindset. I am looking for a full-time onsite Software Testing Intern opportunity in Da Nang where I can learn real-world workflows, refine my bug-tracking skills, and help teams ship reliable products.",
  ],
};

export const ui = {
  viewProjects: "View projects",
  github: "GitHub",
  emailMe: "Email me",
  downloadCv: "Download CV",
  viewOnGitHub: "View on GitHub",
};

export const sectionTitles = {
  skills: "Technical skill areas",
  experience: "Experience",
  projects: "Projects",
  education: "Education",
  activities: "Activities & Interests",
  contact: "Contact",
};

export const skillsSubtitle =
  "Organized around test design, hands-on testing, API and data checks, and the tools I use.";

export const capabilities = [
  {
    id: "test-design",
    icon: "clipboard-list",
    title: "Test Design & Techniques",
    badge: "Core",
    description:
      "Designing test cases from requirements, mockups and API specs; raising questions to the BA.",
    chips: [
      "Boundary Value Analysis",
      "Equivalence Partitioning",
      "Decision Table",
      "Error Guessing",
    ],
  },
  {
    id: "manual-testing",
    icon: "monitor-check",
    title: "Manual & Functional Testing",
    badge: "Core",
    description:
      "Web, mobile and messaging integration workflows, regression and end-to-end scenarios.",
    chips: ["GUI", "Functional", "E2E", "Regression"],
  },
  {
    id: "api-testing",
    icon: "plug",
    title: "API Testing",
    badge: "Working",
    description:
      "REST API validation, authentication, authorization, status codes and response bodies.",
    chips: ["Postman", "Validation", "Security basics"],
  },
  {
    id: "bug-reporting",
    icon: "bug",
    title: "Bug Reporting & Collaboration",
    badge: "Working",
    description:
      "Logging and verifying bug fixes with developers; reviewing business flows.",
    chips: ["Bug reporting", "Requirement analysis", "Trello"],
  },
  {
    id: "databases",
    icon: "database",
    title: "Databases & Programming",
    badge: "Working",
    description: "SQL queries, joins and CRUD to verify data; Java core and OOP.",
    chips: ["SQL Server", "Java"],
  },
  {
    id: "automation",
    icon: "bot",
    title: "Test Automation",
    badge: "Learning",
    description: "Building automation fundamentals to complement manual testing.",
    chips: ["Automation (Basic)"],
  },
];

export const toolbox = {
  "Testing & API": ["Postman"],
  Data: ["SQL Server"],
  Programming: ["Java", "Git", "GitHub"],
  Productivity: ["Excel", "Word", "Trello"],
};

export const techStack = [
  { name: "Postman", icon: "Postman" },
  { name: "SQL Server", icon: "Database" },
  { name: "Java", icon: "Java" },
  { name: "Git", icon: "Git" },
  { name: "GitHub", icon: "GitHub" },
  { name: "Excel", icon: "Excel" },
  { name: "Word", icon: "Word" },
  { name: "Trello", icon: "Trello" },
];

export const about =
  "Final-year Information Technology student at the University of Technology and Education – The University of Da Nang (GPA 3.78/4.0), seeking a Software Testing Intern position. Currently a QC Intern at Kyanon Digital, working on web and messaging integration testing under mentor guidance. Experienced in designing manual and API test cases, with a solid foundation in test design techniques and SQL. Currently learning test automation. Available for a full-time internship onsite in Da Nang; eager to learn bug tracking and real-project testing workflows.";

const role = "Independent QA/QC Tester";

export const workExperience = [
  {
    company: "Kyanon Digital",
    location: "Da Nang, Vietnam",
    period: "Oct 2026 – Dec 2026",
    role: "QC Intern (Trainee Program)",
    bullets: [
      "Executed manual testing for web and messaging integration workflows under mentor guidance, ensuring features met functional requirements.",
      "Designed test cases, reviewed business flows, and logged/verified bug fixes in collaboration with developers and team members.",
    ],
    tags: ["Manual Testing", "Test Case Design", "Bug Reporting", "Collaboration"],
  },
];

/* Display order is newest first. */
export const projects = [
  {
    title: "ShopNova Mobile App Testing (E-Commerce)",
    period: "Dec 2026",
    role,
    url: "https://github.com/annguyenphuc/shopnova-mobile-testing",
    summary:
      "Designed manual test cases for a mobile shopping app covering Login, Home Search, Product Detail, Checkout and Order Tracking.",
    bullets: [
      "GUI, functional and database test cases, plus end-to-end scenarios from login to order tracking, including guest and multi-payment flows.",
      "Applied Boundary Value Analysis, Equivalence Partitioning and Error Guessing to login security, voucher and payment handling.",
      "Raised questions about unclear or missing requirements, with suggested answers for the BA.",
    ],
    tags: ["Mobile", "E2E", "GUI", "Functional", "SQL"],
  },
  {
    title: "E-Commerce API Testing",
    period: "Nov 2026 – Dec 2026",
    role,
    url: "https://github.com/annguyenphuc/ecommerce-api-testing",
    summary:
      "Designed a manual test suite for the REST APIs of an online shopping system, based on the API specification.",
    bullets: [
      "API test cases for validation, authentication, authorization and security, each with expected status code and response body.",
      "Security checks: invalid/expired tokens, role-based access, privilege escalation, basic SQL injection and XSS.",
      "Business-logic cases: stock checking, order cancellation, payment webhook signature and duplicate callbacks.",
    ],
    tags: ["REST API", "Postman-style", "Security", "Validation"],
  },
  {
    title: "FA Management System Testing (Class Management Module)",
    period: "Nov 2026 – Dec 2026",
    role,
    url: "https://github.com/annguyenphuc/fa-management-system-testing",
    summary:
      "Designed manual test cases for the Class Listing and Create/Update Class screens of a web system for managing training classes.",
    bullets: [
      "GUI, functional and database test cases, from high-level to detailed.",
      "Applied Equivalence Partitioning, Boundary Value Analysis and Error Guessing to search, pagination, field validation, file upload and budget calculation.",
      "Raised questions about unclear or conflicting requirements, with suggested answers for the BA.",
    ],
    tags: ["Web", "GUI", "Functional", "SQL"],
  },
  {
    title: "AI Chatbot Testing (E-Commerce)",
    period: "Sep 2026 – Present",
    role,
    url: "https://github.com/annguyenphuc/dmx-chatbot-testing",
    summary:
      "Manual test suite for an e-commerce AI chatbot to evaluate NLP behavior, conversation flows and system robustness.",
    bullets: [
      "Black-box techniques (Boundary Value Analysis, Error Guessing) for input validation and unexpected behavior.",
      "Evaluated slot filling, context retention (multi-turn) and multi-intent extraction.",
      "Edge cases: basic XSS payloads, regional dialects and synonyms.",
    ],
    tags: ["AI Chatbot", "NLP", "Black-box"],
  },
];

export const education = {
  school: "University of Technology and Education – The University of Da Nang",
  program: "Information Technology",
  period: "2023 – 2027",
  detail: "GPA 3.78/4.0 (6 semesters)",
  achievement:
    "Academic Encouragement Scholarship – Awarded for outstanding academic performance in Semesters 124, 224 and 225.",
};

export const activities = [
  "Amateur football tournaments at local, class and faculty levels.",
  'Volunteering: post-flood cleanup in Quang Nam province; "Green Sunday" campaign organized by the university.',
  "Active member of university sports clubs and regular participant in faculty team-building activities.",
  "Interests: Football, Chinese Chess (Xiangqi), swimming.",
];

export const activityPhotos = [
  {
    src: "/activities/football-team-1.png",
    alt: "Football team during match",
    label: "Team Strategy",
    caption: "Discussing tactics during Cup FDT-UTE tournament",
  },
  {
    src: "/activities/football-team-2.png",
    alt: "Team photo with trophy",
    label: "Tournament Victory",
    caption: "Class team after winning Cup FDT-UTE 2024",
  },
  {
    src: "/activities/football-team-3.png",
    alt: "Team group photo",
    label: "Faculty Team",
    caption: "Faculty-level football tournament squad",
  },
  {
    src: "/activities/football-team-4.png",
    alt: "Team huddle on field",
    label: "Pre-match Huddle",
    caption: "Team motivation before the game",
  },
];

export const footer = {
  note: "© 2026 Nguyễn Phúc An",
};

export const navigation = [
  { id: "experience", label: "/experience" },
  { id: "projects", label: "/projects" },
  { id: "skills", label: "/skills" },
  { id: "education", label: "/education" },
  { id: "activities", label: "/activities" },
];
