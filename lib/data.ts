export const siteConfig = {
  name: "Muhammed Ashique K",
  shortName: "Muhammed Ashique",
  email: "ashiquess2121@gmail.com",
  github: "https://github.com/ashique21",
  linkedin: "https://linkedin.com/in/muhammed-ashique-k-818b2b237",
  location: "Nilambur, Kerala, India",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Expertise", href: "#expertise" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const aboutContent = {
  paragraphs: [
    "I'm a Software Developer with a B.Voc. in Software Development from Farook College. I've built a live website with Next.js and Sanity CMS, trained deep learning models in Python, and spent an internship working on Java and Spring Boot in a fintech environment.",
    "Outside the code, I enjoy organising people and plans. I co-led the Skilla tech fest and have planned and led six trips, and I'm looking for roles in software development and project coordination.",
  ],
  highlights: [
    {
      label: "Client work",
      title: "Live website for a real business",
      detail:
        "Built the Right Architects website with Next.js and Sanity CMS, so the client can manage their own content.",
      href: "https://therightarchitects.com",
    },
    {
      label: "Internship",
      title: "Fintech engineering at M2H Infotech",
      detail:
        "Worked on the UAB WPS and UAB FTS projects with Java and Spring Boot, and documented the legacy FTS system.",
    },
    {
      label: "Leadership",
      title: "Co-led a national-level tech fest",
      detail:
        "Skilla at Farook College: 500+ participants, an INR 1.5 lakh budget, sponsorships and vendor coordination.",
    },
  ],
  education: {
    degree: "B.Voc. in Software Development",
    school: "Farook College (Autonomous), Kozhikode",
    university: "University of Calicut",
    grade: "CGPA 9.07",
  },
  languages: "Malayalam (Native) · English (Professional) · Hindi (Conversational)",
};

export type Project = {
  title: string;
  year?: string;
  description: string;
  tags: string[];
  href?: string;
  image?: string;
};

export const projects: Project[] = [
    {
    title: "Right Architects",
    description:
      "A company website built with Next.js and a Sanity CMS backend, so the client can manage their own content. Live and publicly deployed for a real business.",
    tags: ["Next.js", "Sanity CMS"],
    href: "https://therightarchitects.com",
    image: "/images/projects/project1.png",
  },
  {
    title: "Time-Series Bitcoin Price Predictor",
    year: "2025",
    description:
      "An LSTM deep learning model that forecasts Bitcoin prices from historical data, evaluated with RMSE, MAE and R² metrics.",
    tags: ["Python", "TensorFlow", "Keras", "LSTM", "Pandas", "Matplotlib"],
  },
  {
    title: "FC Assistant",
    year: "2024",
    description:
      "An AI virtual assistant that automates student queries at Farook College, using the OpenAI GPT API and speech recognition.",
    tags: ["Python", "OpenAI GPT API", "NLP"],
  },
  {
    title: "AI Verse",
    year: "2023",
    description:
      "A web application that aggregates AI tools, integrating the OpenAI and Unsplash APIs and browser speech synthesis.",
    tags: ["HTML", "CSS", "JavaScript", "OpenAI API", "Unsplash API"],
  },
];

export type ExpertiseArea = {
  title: string;
  icon: "web" | "python" | "ai" | "java" | "data" | "coordination";
  description: string;
  skills: string[];
  dark?: boolean;
};

export const expertise: ExpertiseArea[] = [
  {
    title: "Next.js & React",
    icon: "web",
    description:
      "Modern, content-managed websites, including a live site for a real business client.",
    skills: ["Next.js", "React.js", "JavaScript", "HTML", "CSS", "Sanity CMS"],
  },
  {
    title: "Python",
    icon: "python",
    description:
      "Data work and AI-powered applications, from forecasting models to assistants.",
    skills: ["Python", "Pandas", "Matplotlib"],
  },
  {
    title: "AI & Machine Learning",
    icon: "ai",
    description:
      "Deep learning for time-series forecasting and language-based applications.",
    skills: ["TensorFlow", "Keras", "LSTM", "NLP", "OpenAI API"],
  },
  {
    title: "Java & Spring Boot",
    icon: "java",
    description:
      "Backend development in a fintech environment during my internship at M2H Infotech.",
    skills: ["Java", "Spring Boot", "REST APIs"],
  },
  {
    title: "Databases & APIs",
    icon: "data",
    description:
      "Storing content and data, and integrating third-party APIs into applications.",
    skills: ["MySQL", "MongoDB", "Sanity CMS", "REST APIs", "Postman"],
  },
  {
    title: "Coordination & Delivery",
    icon: "coordination",
    description:
      "Planning, organising and delivering with groups, from the Skilla tech fest to six self-planned trips.",
    skills: [
      "Planning & budgeting",
      "Group coordination",
      "Vendor & operator coordination",
      "On-the-spot problem solving",
    ],
    dark: true,
  },
];

export const alsoUse = [
  "Dart",
  "Flutter",
  "C",
  "Git",
  "GitHub",
  "VS Code",
  "Android Studio",
];

export type ExperienceItem = {
  period: string;
  kind: "Internship" | "Leadership" | "Education";
  title: string;
  organisation: string;
  points: string[];
};

export const experience: ExperienceItem[] = [
  {
    period: "Jan 2026 – Mar 2026",
    kind: "Internship",
    title: "Software Development Intern",
    organisation: "M2H Infotech, Kozhikode, Kerala",
    points: [
      "Contributed to the UAB WPS and UAB FTS projects in a fintech software environment using Java and Spring Boot.",
      "Documented the legacy FTS system, capturing its structure and functionality to support maintenance and future development.",
      "Completed as part of the B.Voc. Software Development curriculum.",
    ],
  },
  {
    period: "2025",
    kind: "Leadership",
    title: "Event & Finance Coordinator",
    organisation: "Skilla Tech Fest, Farook College",
    points: [
      "Co-led a national-level technical fest with 500+ participants.",
      "Managed an INR 1.5 lakh budget, including sponsorships and vendor coordination.",
    ],
  },
  {
    period: "Graduated",
    kind: "Education",
    title: "B.Voc. in Software Development",
    organisation: "Farook College (Autonomous), Kozhikode · University of Calicut",
    points: ["CGPA 9.07"],
  },
];