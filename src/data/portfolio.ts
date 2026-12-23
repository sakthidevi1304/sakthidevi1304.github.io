import infosysPdf from "@/assets/infosys.pdf";
import nptelPdf from "@/assets/NPTEL.pdf";
import ieeePdf from "@/assets/IEEE.pdf";
import deSecShareImg from "@/assets/project/DeSecShare.png";
import ccp from "@/assets/project/CCP.png";
import RT from "@/assets/project/RT.png";
import Patient from "@/assets/project/Patient.png";
export const profile = {
  name: "Sakthidevi S",
  displayName: "SAKTHIDEVI S",
  roles: ["Software Engineer", "Java Backend Developer", "AI & Data Science Graduate"],
  location: "Karur, Tamil Nadu, India",
  phone: "+91 94438 49818",
  email: "sakthidevi.1304@gmail.com",
  linkedin: "https://www.linkedin.com/in/sakthidevi-s/",
  github: "https://github.com/Sakthidevi1304",
  summary:
    "Not just writing code — building solutions that make sense. My journey in software engineering combines analytical thinking, Java backend development, and a constant drive to explore better ways of building technology. I believe great software starts with thoughtful problem-solving.",
};

export const stats = [
  { label: "Projects Completed", value: 4, suffix: "+" },
  { label: "Internships", value: 2, suffix: "" },
  { label: "Technologies", value: 17, suffix: "+" },
  { label: "Certifications", value: 4, suffix: "" },
];

export const about = {
  paragraphs: [
    "A B.Tech graduate in Artificial Intelligence & Data Science with a foundation in software engineering and problem-solving.",
    "Gained practical development experience through internships, working with real-world technologies and development workflows.",
    "Built projects that combine programming, database management, application development, and practical implementation.",
    "Continuously expanding my technical knowledge and exploring new technologies to build better solutions.",
  ],
};

export type SkillGroup = {
  title: string;
  icon: string;
  skills: { name: string; level: number }[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming Languages",
    icon: "Code2",
    skills: [
      { name: "Java ", level: 90 },
      { name: "Python", level: 70 },
    ],
  },
  {
    title: "Backend",
    icon: "Server",
    skills: [
      { name: "Spring Boot", level: 85 },
      { name: "REST APIs", level: 89 },
      { name: "Maven", level: 75 },
    ],
  },
  {
    title: "Frontend",
    icon: "LayoutTemplate",
    skills: [
      { name: "HTML5", level: 90 },
      { name: "CSS3", level: 85 },
      { name: "JavaScript", level: 75 },
      { name: "Bootstrap", level: 72 },
    ],
  },
  {
    title: "Databases",
    icon: "Database",
    skills: [
      { name: "MySQL", level: 82 },
      { name: "H2 Database", level: 80 },
      { name: "SQL", level: 85 },
    ],
  },
  {
    title: "Tools",
    icon: "Wrench",
    skills: [
      { name: "Git", level: 80 },
      { name: "Postman", level: 85 },
      { name: "JUnit", level: 78 },
      { name: "Apache NetBeans", level: 75 },
    ],
  },
  {
    title: "Core Concepts",
    icon: "Braces",
    skills: [
      { name: "OOP", level: 95 },
      { name: "CRUD Operations", level: 90 },
      { name: "SDLC", level: 80 },
      { name: "API Development", level: 85 },
      { name: "Database Integration", level: 82 },
    ],
  },
];

export const education = [
  {
    degree: "B.Tech — Artificial Intelligence and Data Science",
    org: "K.S.Rangasamy College of Technology",
    period: "2022 – 2026",
    detail:
      "My Undergraduate journey in Artificial Intelligence and Data Science shaped a strong academic foundation, encouraged curiosity, and inspired a continuous passion for learning and innovation.",
    cgpa: "8.56 / 10",
  },
];

export const experience = [
  {
    role: "Trainee Associate Software Engineer Intern",
    org: "Mphasis Limited",
    period: "Jan 2026 – Apr 2026 ",
    location: " On-site, Pune",
    points: [
      "Built backend modules for a Patient Medical Records Management System using Java, Spring Boot and Maven.",
      "Designed and integrated RESTful APIs with database operations and CRUD flows.",
      "Validated endpoints with Postman and unit tests with JUnit, following clean coding standards.",
    ],
    stack: ["Java", "Spring Boot", "REST APIs", "H2 Database", "Maven", "Postman", "JUnit"],
  },
  {
    role: "Web Developer Intern",
    org: "CodeSpeedy Technology Private Limited",
    period: "Jan 2025 – Mar 2025 ",
    location: "Remote",
    points: [
      "Developed responsive web applications supporting both frontend and backend work.",
      "Implemented database connectivity and CRUD operations for application features.",
      "Collaborated on feature enhancements that improved functionality and user experience.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Java", "CRUD", "Database Connectivity"],
  },
];

export const projects = [
  {
    title: "E-Commerce Management System",
    tag: "Full-stack Web App",
    description:
      "Developed a full-stack football jersey e-commerce platform with customer and admin features, including secure sign-in, product and inventory management, shopping, order processing, payment verification, and delivery tracking, all connected through an integrated frontend, backend, and database.",
    highlights: [],
    tech: ["React.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Supabase Auth", "Supabase Storage"],
    live: "https://royalthreadline.vercel.app/",
    github: "https://github.com/Sakthidevi1304/E-Commerce-for-Royal-Threadline-",
    documentation: "https://sakthidevi1304.github.io/E-Commerce-for-Royal-Threadline-/",
    image: RT,
    accent: "primary" as const,
  },
  {
    title: "Patient Medical Records Management System",
    tag: "Internship Project",
    description:
      "Worked on backend development of a Patient Medical Records Management System using Java and Spring Boot, with REST API implementation, database integration, API testing, and validation using Postman and JUnit.",
    highlights: [
      "Layered Spring Boot architecture with clean separation of concerns",
      "CRUD endpoints for patients, records and visits",
      "API validation via Postman + JUnit unit tests",
    ],
    tech: ["Java", "Spring Boot", "Maven", "H2", "REST APIs", "Postman", "JUnit"],
    documentation: "https://sakthidevi1304.github.io/Patient-Medical-Records-Management-System/#workflow",
    image: Patient,
    accent: "primary" as const,
  },
  {
    title: "Decentralized Secure File Sharing System",
    tag: "Final Year Project",
    description:
      "Built a secure file-sharing app with Python and Flask, encrypting files, splitting them across simulated storage nodes, and reconstructing them with the original filename and key.",
    highlights: [
      "AES encryption before file distribution",
      "Distributed encrypted chunks across simulated nodes",
      "File visualization is permitted only with the correct filename and encryption key.",
    ],
    tech: ["Python", "Flask","PyCryptodome", "AES Encryption", "HTML", "CSS", "JavaScript"],
    live: "https://desecshare.onrender.com/",
    github: "https://github.com/Sakthidevi1304/DeSecShare",
    documentation: "https://sakthidevi1304.github.io/DeSecShare/",
    image:deSecShareImg,
    accent: "teal" as const,
  },
  {
    title: "Currency Converter",
    tag: "Desktop App",
    description:
  "Developed a Java Swing-based desktop application with an interactive interface, currency selection, and conversion functionality for convenient currency calculations.",
    highlights: [
      "JFrame-based interactive interface",
      "Event-driven conversion logic",
      "Built in Apache NetBeans",
    ],
    tech: ["Java", "Swing (JFrame)", "Event Handling", "AWT", "Apache NetBeans"],

    documentation: "https://sakthidevi1304.github.io/CurrencyConverter-Pro/",

    download:
      "https://github.com/Sakthidevi1304/CurrencyConverter-Pro/releases/download/v1.0.0/CurrencyConverterPro-Windows.zip",

    browserDemo: "",
    github: "https://github.com/Sakthidevi1304/CurrencyConverter-Pro",
    image:ccp,
    accent: "primary" as const,
},
];

export const certifications = [
  {
    title: "Data Structures and Algorithms using Java",
    issuer: "Infosys Springboard",
    detail: "Algorithmic problem solving, complexity analysis and core data structures in Java.",
    link: infosysPdf,
  },
  {
    title: "Introduction to IoT",
    issuer: "NPTEL Online Certifications",
    detail: "Silver Category — connected systems, sensors, protocols and IoT architecture.",
    link: nptelPdf,
  },
  {
    title: "UiPath Automation Developer Associate",
    issuer: "UiPath Academy",
    detail:
      "Earned the UiPath Automation Developer Associate certification, demonstrating skills in robotic process automation, workflow design, and enterprise automation.",
      link: "https://credentials.uipath.com/f1e7e135-f67a-4a23-9b5c-3de34d81df03#acc.SoGgVk50",
  },
  {
    title: "IEEE Conference Paper Presentation",
    issuer: "Saveetha Engineering College",
    detail:
      "Presented the research paper \"DeSecShare\" at the ICSSS 2025 conference, showcasing a secure decentralized file-sharing system using encrypted data chunking.",
      link: ieeePdf,
  },
];

// export const achievements = [
//   {
//     title: "Industry Internship Experience",
//     detail: "Two internships across enterprise backend and web development teams.",
//     icon: "Briefcase",
//   },
//   {
//     title: "Backend Development",
//     detail: "Production-style Spring Boot services with tested REST APIs.",
//     icon: "Server",
//   },
//   {
//     title: "AI & Data Science Graduate",
//     detail: "B.Tech specialisation bridging data thinking with software engineering.",
//     icon: "Brain",
//   },
//   {
//     title: "Java Developer",
//     detail: "Strong Core Java and OOP foundation across web and desktop applications.",
//     icon: "Coffee",
//   },
//   {
//     title: "Software Engineering Projects",
//     detail: "End-to-end projects spanning healthcare records, security and desktop tools.",
//     icon: "Rocket",
//   },
// ];

export const navSections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certificates" },
  { id: "education", label: "Education" },
  // { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];
