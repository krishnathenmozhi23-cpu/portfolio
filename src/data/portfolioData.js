// ============================================================
// portfolioData.js — Centralized configuration for the portfolio
// All external links, personal info, and content in one place.
// ============================================================

export const personalInfo = {
  name: "Krishna Kumar M",
  firstName: "Krishna",
  brandName: "Krishna",
  title: "IT Student | Full-Stack Developer",
  location: "India",
  phone: "",
  emails: {
    primary: "",
    secondary: "",
  },
  summary:
    "IT student focused on software development, cybersecurity, mobile applications, backend systems and practical technology solutions.",
  resumeUrl: "#",
};

export const socialLinks = {
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
  instagram: "",
};

export const heroContent = {
  greeting: "Hi, I'm Krishna",
  titleHighlight: "IT Student & Developer",
  subtitle:
    "Focused on software development, cybersecurity, mobile applications, and backend systems.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "#contact",
  },
  ctaResume: { text: "Download Resume", href: "#" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Krishna Kumar M</span>, an IT student focused on software development, cybersecurity, mobile applications, backend systems and practical technology solutions. I am passionate about creating robust applications and exploring the intersection of software engineering and security.`,
  techStack: ["Flutter", "Java", "Spring Boot", "Node.js", "Python", "JavaScript", "React", "MySQL", "AWS"],
  highlights: [
    "⭐ B.Tech Information Technology",
    "⭐ 8.0 CGPA",
    "⭐ Cybersecurity Enthusiast",
    "⭐ Mastermind of Cyber Club",
    "⭐ Winner – 1st Prize, College Pitch Hackathon"
  ]
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I build practical technology solutions",
  description:
    "I combine software engineering principles with security awareness to build reliable and robust digital applications.",
  cards: [
    {
      number: "01",
      title: "Research",
      text: "I start by understanding requirements, constraints, and user needs to shape the solution clearly.",
    },
    {
      number: "02",
      title: "Design",
      text: "I build intuitive interfaces and scalable system structure with maintainability in mind.",
    },
    {
      number: "03",
      title: "Develop",
      text: "I implement full-stack features using modern frameworks, APIs, and database services.",
    },
    {
      number: "04",
      title: "Deploy",
      text: "I focus on performance, reliability, and clean deployment practices for real-world use.",
    },
  ],
  endText: "Ready to build!",
};

export const technicalSkills = {
  categories: [
    {
      title: "Programming Languages",
      skills: [
        { name: "Java", level: 90 },
        { name: "Python", level: 85 },
        { name: "JavaScript", level: 88 },
      ],
    },
    {
      title: "Frontend & Mobile",
      skills: [
        { name: "Flutter", level: 92 },
        { name: "React", level: 85 },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: "Spring Boot", level: 88 },
        { name: "Node.js", level: 85 },
        { name: "REST APIs", level: 90 },
      ],
    },
    {
      title: "Databases & Cloud",
      skills: [
        { name: "MySQL", level: 88 },
        { name: "AWS", level: 80 },
      ],
    },
    {
      title: "Tools & Platforms",
      skills: [
        { name: "Git", level: 90 },
        { name: "GitHub", level: 90 },
        { name: "Postman", level: 88 },
        { name: "FFmpeg", level: 85 },
      ],
    },
  ],
};

export const contentCreation = {
  badge: "Cybersecurity & Development",
  heading: "Building and securing modern applications",
  description: "Expertise in full-stack development, mobile applications, and organizing cybersecurity awareness events.",
  categories: [
    {
      title: "Mobile Development",
      description: "Flutter-based video editing and smart IoT applications with FFmpeg integration.",
      stats: "Flutter / Dart",
      icon: "📱",
    },
    {
      title: "Backend Systems",
      description: "REST APIs, cloud integration, Node.js and Spring Boot applications.",
      stats: "Node.js / Spring Boot",
      icon: "⚙️",
    },
    {
      title: "Cybersecurity",
      description: "Mastermind of Cyber Club, organizing cybersecurity awareness events.",
      stats: "Security & Awareness",
      icon: "🛡️",
    },
    {
      title: "AI & ML Integration",
      description: "AI/ML-based fitness applications using Python, Scikit-learn and TensorFlow.",
      stats: "Python / AI",
      icon: "🧠",
    },
  ],
};

export const leadershipList = [
  {
    title: "Mastermind of Cyber Club",
    description: "Organized cybersecurity awareness events and technical activities.",
    role: "Leader",
    badge: "Leadership",
  },
  {
    title: "College Pitch Hackathon 'Ideathon'",
    description: "Winner – 1st Prize.",
    role: "Winner",
    badge: "Achievement",
  },
];

export const internshipsList = [
  {
    organization: "Sairam Techno Incubator",
    role: "Mobile Application Development Intern",
    type: "Internship",
    duration: "Sep 2025 – Jan 2026",
    skills: ["Flutter", "Mobile App Development", "Cross-Platform Development"],
    tech: ["Flutter"],
  },
];

export const softSkillsList = [
  { name: "Leadership", icon: "👑", desc: "Mastermind of Cyber Club, organizing events and guiding teams." },
  { name: "Problem Solving", icon: "🧩", desc: "Breaking down technical challenges into practical, efficient solutions." },
  { name: "Team Collaboration", icon: "🤝", desc: "Working effectively with peers and building shared momentum across projects." },
  { name: "Adaptability", icon: "🌟", desc: "Quick to learn new tools, frameworks, and development workflows." },
];

export const projects = [
  {
    id: "smart-umpire",
    number: "01",
    badge: "🚀 Featured Project",
    title: "Smart Umpire Cricket App",
    description:
      "A smart cricket replay and third-umpire decision system using Flutter, RTSP cameras, FFmpeg, Node.js and cloud storage.",
    techTags: ["Flutter", "RTSP", "FFmpeg", "Node.js", "Cloud Storage"],
    links: {
      github: "#",
      demo: null,
    },
    isFlagship: true,
  },
  {
    id: "studio-v",
    number: "02",
    badge: null,
    title: "Studio V",
    description:
      "A Flutter-based video editing application using FFmpeg and Hive.",
    techTags: ["Flutter", "FFmpeg", "Hive"],
    links: {
      github: "#",
      demo: null,
    },
    isFlagship: false,
  },
  {
    id: "smart-drainage",
    number: "03",
    badge: null,
    title: "Smart Drainage System",
    description:
      "An innovative IoT system for smart drainage management and monitoring.",
    techTags: ["IoT", "Hardware Integration"],
    links: {
      github: "#",
      demo: null,
    },
    isFlagship: false,
  },
  {
    id: "smart-landslide",
    number: "04",
    badge: null,
    title: "Smart Landslide Detection",
    description:
      "A proactive system to detect and alert about potential landslides.",
    techTags: ["Sensors", "Detection Systems"],
    links: {
      github: "#",
      demo: null,
    },
    isFlagship: false,
  },
  {
    id: "gymfit-pro",
    number: "05",
    badge: null,
    title: "GymFit Pro",
    description:
      "AI/ML-based fitness application using Python, Scikit-learn and TensorFlow.",
    techTags: ["Python", "Scikit-learn", "TensorFlow", "AI/ML"],
    links: {
      github: "#",
      demo: null,
    },
    isFlagship: false,
  },
];

export const certificates = {
  featured: [
    {
      name: "Big Data Computing",
      issuer: "NPTEL",
      icon: "📊",
    },
    {
      name: "Cloud Computing",
      issuer: "NPTEL",
      icon: "☁️",
    },
    {
      name: "Computer Networks",
      issuer: "NPTEL",
      icon: "🌐",
    },
    {
      name: "Python",
      issuer: "NPTEL",
      icon: "🐍",
    },
  ],
  viewAllUrl: "#",
};

export const education = {
  degree: "B.Tech in Information Technology",
  institution: "College/University",
  cgpa: "8.0",
  graduation: "Present",
  twelfth: "",
  tenth: "",
  achievements: [
    "⭐ Winner – 1st Prize, College Pitch Hackathon 'Ideathon'",
    "⭐ Mastermind of Cyber Club",
  ]
};

export const footerContent = {
  taglines: [
    "Software Development & Cybersecurity",
    "Flutter · Java · Spring Boot",
    "Building Practical Technology Solutions",
  ],
  credential: "B.Tech Information Technology · CGPA 8.0",
  copyright: `© ${new Date().getFullYear()} Krishna | Built with React`,
};

export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
