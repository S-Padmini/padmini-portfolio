/**
 * Central portfolio data. Personal profile and homepage content updated for Padmini Swaranam.
 * Remaining sections are intentionally left for their own content-customization tasks.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Padmini Swaranam S',
  displayName: 'Padmini Swaranam',
  firstName: 'PADMINI',
  seriesTag: 'BEYOND THE DATA',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A PADMINI ORIGINAL',
  role: 'Data Science Student | AI/ML Enthusiast',
  tagline: ['Data Science', 'AI / ML', 'Data Analytics'],
  intro:
  'An Integrated M.Sc. Data Science student at Thiagarajar College of Engineering, interested in Machine Learning, Data Analytics, Software Development, and Security. A former AI/ML Intern at ChainSys Software Exports, with hands-on experience in ERP, enterprise data management, and AI/ML development.Beyond technology, I have taken up leadership roles as at IETSC and Student Research Council, while my NCC and sports journey have strengthened my teamwork, sense of responsibility, and communication skills. Always eager to learn, adapt, and take on real-world challenges.',
  location: 'Madurai, Tamil Nadu',
  email: 'padminiswaranams@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/padmini-swaranam-s-9a9888347/',
    github: 'https://github.com/S-Padmini',
  },
  // Public resume PDF served from the Vite public directory.
  resumePdf: '/S_PADMINI_SWARANAM_RESUME.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Padmini Swaranam',
  },
  interests: ['Machine Learning', 'Enterprise Data Management & ERP', 'Data Analysis and Visualization'],
};

export const education = [
  {
    school: 'Thiagarajar College of Engineering',
    place: 'Madurai',
    degree: 'Integrated M.Sc Data Science',
    period: '2023 – 2028',
    score: 'CGPA 8.13',
  },
  {
    school: 'Bell Matric Higher Secondary School',
    place: 'Tirunelveli',
    degree: 'Higher Secondary (XII)',
    period: '2022 – 2023',
    score: '88%',
  },
];

export const experience = [
  {
    company: 'Technical Hub Pvt Ltd',
    role: 'Trainee',
    place: 'Surampalem, AP',
    period: 'May 2025 – June 2026',
    points: [
      'Completed one year of intensive Full-Stack Development (FSD) training covering frontend, backend, database integration, and deployment workflows.',
      'Developed responsive and functional web applications by implementing user interfaces, server-side logic, and database connectivity.',
      'Deployed and managed web applications while applying version control, debugging, and end-to-end development practices.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when the repository isn't public — the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'anomaly-detection-framework',
    title: 'Anomaly Detection Framework',
    year: '5 Months',
    genre: 'AI / ML • Anomaly Detection',
    logline: 'A domain-independent framework for automated anomaly detection, model explainability and AI-driven insights.',
    stack: ['Python', 'PyOD', 'FastAPI', 'React', 'Groq', 'SHAP'],
    build: [
      'Developing a domain-independent anomaly detection framework using Python, PyOD, FastAPI, React, Groq and SHAP.',
      'Building an integrated workflow for automated anomaly detection, model explainability and AI-driven insights.',
    ],
    features: ['Automated anomaly detection', 'Model explainability with SHAP', 'AI-driven insights', 'Domain-independent workflow'],
    metrics: [],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'flow',
  },
  {
    id: 'sanitation-workers-safety',
    title: 'Sanitation Workers Safety Assistance System',
    year: '3 Months',
    genre: 'IoT • Real-Time Monitoring',
    logline: 'A real-time worker safety system that monitors hazardous conditions and provides timely safety alerts.',
    stack: ['IoT Sensors', 'Microcontrollers', 'Wireless Communication', 'Cloud Monitoring'],
    build: [
      'Developed a real-time worker safety system using IoT sensors, microcontrollers, wireless communication and cloud-based monitoring.',
      'Designed the system to detect hazardous conditions and provide timely safety alerts.',
    ],
    features: ['Hazardous-condition detection', 'Real-time monitoring', 'Wireless communication', 'Cloud-based monitoring', 'Safety alerts'],
    metrics: [],
    palette: { from: '#102016', via: '#285c3b', to: '#070d09', accent: '#79d99b' },
    motif: 'shield',
  },
  {
    id: 'goniosafe',
    title: 'Goniosafe – Gonioscopic Lens Disinfection System',
    year: '15 Days',
    genre: 'Healthcare Technology • Embedded Systems',
    logline: 'An ESP32-based timed disinfection system for gonioscopic lenses, with embedded control and visual alerts.',
    stack: ['ESP32', 'Embedded Systems', 'LED Alerts', '3D Printing'],
    build: [
      'Implemented ESP32-based timed disinfection with embedded control and LED alerts.',
      'Designed and integrated a 3D-printed enclosure for the system.',
    ],
    features: ['Timed disinfection', 'ESP32-based embedded control', 'LED alerts', '3D-printed enclosure'],
    metrics: [],
    palette: { from: '#1a1022', via: '#54316e', to: '#09070d', accent: '#c49aff' },
    motif: 'tenants',
  },
  {
    id: 'track2crack',
    title: 'Track2Crack – Placement Readiness Platform',
    year: '4 Months · Ongoing',
    genre: 'Web Development • Database Management',
    logline: 'A web-based platform that organizes senior placement experiences, preparation resources and student interactions to support guided placement readiness.',
    stack: ['Web Development', 'Database Management'],
    build: [
      'Developing a web-based platform that structures senior placement experiences and preparation resources.',
      'Building student interaction features to support guided placement readiness.',
    ],
    features: ['Structured senior placement experiences', 'Placement preparation resources', 'Student interactions', 'Guided placement readiness'],
    metrics: [],
    palette: { from: '#1d1605', via: '#70551a', to: '#0b0905', accent: '#e9c46a' },
    motif: 'flow',
  },



];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  category: 'academic' | 'extracurricular';
};

export const achievements: Achievement[] = [
  {
    id: 'samved-hackathon',
    title: 'Top 5 Finalist – Samved Hackathon 2025',
    org: 'MIT Vishwaprayag University',
    detail: 'Secured a Top 5 finalist position among 70+ participating teams at Samved Hackathon, organized by MIT Vishwaprayag University. Successfully cleared three competitive rounds, demonstrating technical problem-solving, innovation, adaptability and teamwork.',
    laurel: 'Top 5 Finalist',
    category: 'academic',
  },
  {
    id: 'src-spark',
    title: 'Certificate of Appreciation – SPARK Representative, Student Research Council (2025–2026)',
    org: 'Student Research Council • Thiagarajar College of Engineering',
    detail: 'Recognized for contributions to research activities and student engagement as a SPARK Representative of the Student Research Council (SRC), Thiagarajar College of Engineering. Contributed to initiatives that encouraged research participation, collaboration and student involvement.',
    laurel: 'Certificate of Appreciation',
    category: 'academic',
  },
  {
    id: 'treasure-hunt',
    title: 'Third Place – Data Science Treasure Hunt (April 2026)',
    org: 'Association of Data Science',
    detail: 'Secured third place in the Treasure Hunt organized by the Association of Data Science. Demonstrated quick thinking, logical reasoning, strategic problem-solving and effective teamwork in a competitive challenge.',
    laurel: 'Third Place',
    category: 'academic',
  },
  {
    id: 'ietsc-task-force',
    title: 'Certificate of Excellence – Task Force Lead, IETSC – IUCEE EWB TCE Student Chapter',
    org: 'IETSC • IUCEE EWB • TCE Student Chapter',
    detail: 'Received a Certificate of Excellence for serving as Task Force Lead at the IETSC – IUCEE EWB TCE Student Chapter. Recognized for leadership, team coordination, active involvement and contributions to student-led technical initiatives.',
    laurel: 'Certificate of Excellence',
    category: 'academic',
  },
  {
    id: 'hindi-proficiency',
    title: 'Hindi Language Proficiency – All Eight Levels Completed',
    org: 'Dakshina Bharat Hindi Prachar Sabha (DBHPS)',
    detail: 'Successfully completed all eight levels of Hindi language examinations conducted by the Dakshina Bharat Hindi Prachar Sabha (DBHPS), achieving good grades throughout the examinations. Demonstrated consistent dedication, linguistic proficiency and commitment through the successful completion of all eight examination levels.',
    laurel: 'Eight Levels Completed',
    category: 'academic',
  },
  {
    id: 'ncc-certificates',
    title: 'NCC – B and C Certificate Holder | Grade A | Sergeant',
    org: 'National Cadet Corps (NCC)',
    detail: 'Successfully completed both NCC B and C Certificate Examinations with Grade A and served as a Sergeant, attending two training camps at Idayapatti, Madurai. Demonstrated leadership, discipline, responsibility and teamwork through structured training, camp activities and cadet responsibilities.',
    laurel: 'B & C Certificates • Grade A',
    category: 'extracurricular',
  },
  {
    id: 'basketball-zone-winner',
    title: 'Zone Winner – Anna University Zonal Basketball Tournament (2024–2025)',
    org: 'Thiagarajar College of Engineering',
    detail: 'Represented Thiagarajar College of Engineering in the Anna University Zonal Basketball Tournament, competing against 10+ teams across Madurai. Our college team secured the Zone Winner title, reflecting dedication, coordination, competitive spirit and strong teamwork.',
    laurel: 'Zone Winner',
    category: 'extracurricular',
  },
];

export type Certification = {
  issuer: string;
  name: string;
  date: string;
  detail: string;
};

export const certifications: Certification[] = [
  {
    issuer: 'NVIDIA',
    name: 'Introduction to Networking',
    date: 'November 2026',
    detail: 'Gained foundational knowledge of computer networking concepts, communication protocols and network architecture. Developed an understanding of how network systems enable connectivity and data communication.',
  },
  {
    issuer: 'NVIDIA',
    name: 'AI for All: From Basics to GenAI Practice',
    date: 'November 2026',
    detail: 'Explored the fundamentals of Artificial Intelligence and Generative AI, including their practical applications. Strengthened understanding of AI-driven solutions and emerging technologies shaping modern industries.',
  },
  {
    issuer: 'Infosys Springboard',
    name: 'Data Science',
    date: 'May 2025',
    detail: 'Developed foundational knowledge of Data Science concepts, analytical approaches and data-driven problem-solving. Strengthened the ability to understand and interpret data for meaningful insights.',
  },
  {
    issuer: 'University of California, Irvine • Coursera',
    name: 'Human Resources Analytics',
    date: 'January 2024',
    detail: 'Explored the application of data analytics in Human Resource Management, focusing on workforce-related insights and analytical decision-making. Gained an understanding of how data supports strategic HR planning.',
  },
  {
    issuer: 'Deloitte • Forage',
    name: 'Cyber Job Simulation',
    date: 'March 2026',
    detail: 'Completed practical, industry-oriented cybersecurity simulation tasks, gaining exposure to real-world cybersecurity challenges. Developed an understanding of security analysis and structured problem-solving in a professional environment.',
  },
  {
    issuer: 'IBM • Coursera',
    name: 'Generative AI: Introduction and Applications',
    date: 'March 2024',
    detail: 'Explored Generative AI fundamentals, its underlying concepts and applications across different domains. Gained insights into how generative models can support content creation, automation and intelligent solutions.',
  },
  {
    issuer: 'IBM',
    name: 'Getting Started with Enterprise Data Science',
    date: 'June 2024',
    detail: 'Gained exposure to the role of Data Science in enterprise environments and its application to business-oriented challenges. Developed an understanding of how data-driven approaches contribute to organizational decision-making.',
  },
  {
    issuer: 'Infosys Springboard',
    name: 'Database Management System – Science Graduates',
    date: 'June 2025',
    detail: 'Strengthened foundational knowledge of Database Management Systems, data organization, storage and retrieval concepts. Developed an understanding of how structured databases support efficient information management.',
  },
  {
    issuer: 'University of Michigan • Coursera',
    name: 'Leading Teams',
    date: 'March 2024',
    detail: 'Developed an understanding of effective team leadership, collaboration and team management principles. Strengthened skills in coordinating people, fostering teamwork and achieving shared objectives.',
  },
  {
    issuer: 'University of Michigan • Coursera',
    name: 'Influencing People',
    date: 'March 2024',
    detail: 'Explored strategies for effective communication, interpersonal influence and building professional relationships. Developed an understanding of how to communicate ideas, engage stakeholders and influence collaborative outcomes.',
  },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Java is the primary language',
    skills: [
      { name: 'Java', mono: 'Jv', note: 'Primary' },
      { name: 'Python', mono: 'Py' },
      { name: 'C', mono: 'C' },
      { name: 'C++', mono: 'C+' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interfaces & the web platform',
    skills: [
      { name: 'React', mono: 'Re' },
      { name: 'HTML', mono: 'Ht' },
      { name: 'CSS', mono: 'Cs' },
      { name: 'JavaScript', mono: 'Js' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Server-side logic',
    skills: [
      { name: 'Node.js', mono: 'No' },
      { name: 'Express.js', mono: 'Ex' },
    ],
  },
  {
    id: 'infra',
    title: 'Infra & Tools',
    subtitle: 'Shipping & architecture',
    skills: [
      { name: 'Docker', mono: 'Dk' },
      { name: 'Docker Compose', mono: 'Dc' },
      { name: 'REST APIs', mono: 'Ap' },
      { name: 'Microservices', mono: 'Ms' },
      { name: 'JWT Auth', mono: 'Jw' },
      { name: 'Git / GitHub', mono: 'Gt' },
      { name: 'Postman', mono: 'Pm' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Indexing • Normalization',
    skills: [
      { name: 'PostgreSQL', mono: 'Pg' },
      { name: 'MongoDB', mono: 'Mg' },
      { name: 'MySQL', mono: 'My' },
    ],
  },
  {
    id: 'fundamentals',
    title: 'CS Fundamentals',
    subtitle: 'The foundations',
    skills: [
      { name: 'DSA', mono: 'Ds' },
      { name: 'OS', mono: 'Os' },
      { name: 'CN', mono: 'Cn' },
      { name: 'DBMS', mono: 'Db' },
      { name: 'OOPs', mono: 'Oo' },
      { name: 'Collections', mono: 'Co' },
      { name: 'Multithreading', mono: 'Mt' },
    ],
  },
  {
    id: 'interests',
    title: 'Interests',
    subtitle: 'Coming soon to the series',
    skills: [
      { name: 'System Design', mono: 'Sd' },
      { name: 'Cloud Computing (AWS)', mono: 'Aw' },
      { name: 'Machine Learning', mono: 'Ml' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the projects, certifications or achievements on the resume.
 */
export const skillEvidence: Record<string, string[]> = {
  Java: ['Oracle Java Certified Foundations Associate', 'HackerRank 5-star'],
  Python: ['Cisco Python Essentials 1', 'HackerRank 5-star'],
  C: ['HackerRank 5-star'],
  React: [],
  HTML: ['Pearson IT Specialist – HTML and CSS', 'Cisco HTML Essentials'],
  CSS: ['Pearson IT Specialist – HTML and CSS', 'Cisco CSS Essentials'],
  JavaScript: ['Cisco JavaScript Essentials 1 & 2'],
  'Node.js': [],
  'Express.js': [],
  Docker: [],
  'Docker Compose': [],
  'REST APIs': [],
  Microservices: [],
  'JWT Auth': [],
  'Git / GitHub': ['GitHub Foundations'],
  PostgreSQL: [],
  MongoDB: ['MongoDB Certified Associate Developer'],
  DBMS: ['NPTEL Database Management System', 'Oracle Database Foundations'],
  DSA: ['AlgoUniversity Tech Fellow', '850+ problems solved'],
  'Cloud Computing (AWS)': ['AWS Certified AI Practitioner', 'AWS Academy Cloud Foundations'],
  'Machine Learning': ['B.Tech AI & ML', 'NPTEL Deep Learning'],
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'Integrated M.Sc · Data Science',
    lines: ['Thiagarajar College of Engineering, Madurai', '2023 – 2028'],
    chips: ['CGPA 8.13'],
  },
  {
    kicker: 'Areas of Interest',
    title: 'Learning through data.',
    lines: ['Machine Learning · Data Analysis & Visualization', 'Enterprise Data Management · ERP'],
    chips: ['Python', 'C', 'C++', 'MySQL', 'Pandas', 'NumPy'],
  },
  {
    kicker: 'Experience',
    title: 'AI / ML Intern',
    lines: ['ChainSys Software Exports Private Limited', 'ERP · Data Migration · Integration · Anomaly Detection'],
  },
  {
    kicker: 'Projects',
    title: 'Building and exploring.',
    lines: ['Anomaly Detection Framework', 'Sanitation Workers Safety Assistance System', 'Goniosafe · Track2Crack'],
  },
  {
    kicker: 'Leadership',
    title: 'Beyond the classroom.',
    lines: ['NCC Cadet · B & C Certificates · Grade A', 'TCE Basketball Team', 'SPARK Representative · Task Force Lead'],
  },
  {
    kicker: 'Certified',
    title: 'Continuous learning.',
    lines: ['DeepLearning.AI · University of Michigan', 'Deloitte Forage · Infosys Springboard'],
  },
  {
    kicker: 'Current focus',
    title: 'Curious by nature.',
    lines: ['Machine Learning · Enterprise Data Management', 'Data Analysis and Visualization'],
  },
];

export type ProfileId = 'sushmita' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'story' | 'about' | 'skills' | 'originals' | 'moments';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'sushmita',
    name: 'Padmini',
    blurb: 'The complete portfolio, in order',
    color: '#e5132b',
    order: ['story', 'about', 'skills', 'originals', 'moments'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Experience, projects & skills first',
    color: '#4cc9ff',
    order: ['story', 'about', 'skills', 'originals', 'moments'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, technologies & learning first',
    color: '#46e3a8',
    order: ['story', 'about', 'skills', 'originals', 'moments'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['story', 'about', 'skills', 'originals', 'moments'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  story: { nav: 'Complete Story', card: 'My Complete Story', meta: 'Resume • View & download', palette: violet },
  about: { nav: 'About', card: 'About Me', meta: 'Education & background', palette: violet },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  originals: { nav: 'Projects', card: 'My Projects', meta: `${projects.length} Projects`, palette: crimson },
  moments: { nav: 'Achievements', card: 'My Achievements & Certifications', meta: `${achievements.length} Achievements • ${certifications.length} Certifications`, palette: crimson },
};
