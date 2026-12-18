export interface ExperienceItem {
  id: string;
  company: string;
  location?: string;
  role: string;
  duration: string;
  type: 'Full-Time' | 'Internship';
  technologies: string[];
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'WordPress' | 'Angular';
  badge: string;
  description: string;
  technologies: string[];
  features: string[];
  image: string;
  liveUrl?: string;
  liveLabel?: string;
  githubUrl: string;
  hasInteractiveDemo?: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score: string;
  details: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  iconName: 'Code2' | 'Layout' | 'Server' | 'Database' | 'Layers' | 'Wrench';
  skills: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: 'Certification' | 'Internship' | 'Workshop' | 'Symposium';
}

export const PROFILE = {
  name: 'Hari Marish Eswaran',
  shortName: 'Hari Marish',
  initials: 'HME',
  title: 'Website Developer',
  headlineStack:
    'HTML · CSS · JavaScript · Angular · React · WordPress · Python / Django · MySQL',
  heroIntro:
    'Website Developer crafting responsive, user-friendly web applications and live business & e-commerce websites with React, Angular, WordPress, and Python/Django — combining clean UI execution with analytical thinking.',
  summary:
    'Website Developer who builds responsive, user-friendly websites with WordPress, Angular, React, HTML, CSS and JavaScript, and has shipped live business and e-commerce websites. Also skilled in Excel and Power BI for cleaning data and building dashboards that turn data into clear insights. Combines creativity with analytical thinking to deliver useful digital solutions.',
  careerObjective:
    'Focused on building fast, accessible, and maintainable web experiences — turning Figma designs and product requirements into production-ready interfaces while bridging front-end craft with backend and data-driven insights.',
  location: 'Udumalpet, India',
  phone: '+91 86673 47811',
  email: 'marishhari73@gmail.com',
  linkedinDisplay: 'linkedin.com/hari',
  linkedinUrl: 'https://linkedin.com/hari',
  githubDisplay: 'github.com/harimarisheswaran',
  githubUrl: 'https://github.com/harimarisheswaran',
  resumePath: '/Hari_Marish_Eswaran_Resume.pdf',
  languages: [
    { name: 'English', proficiency: 'Read, Write, Speak' },
    { name: 'Tamil', proficiency: 'Read, Write, Speak' },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    iconName: 'Code2',
    skills: ['C', 'C++', 'Python', 'Java (Basics)', 'JavaScript'],
  },
  {
    id: 'frontend',
    title: 'Frontend Technologies',
    iconName: 'Layout',
    skills: ['HTML5', 'CSS3', 'React.js', 'Angular', 'Bootstrap'],
  },
  {
    id: 'backend',
    title: 'Backend Technologies',
    iconName: 'Server',
    skills: ['Python', 'Django'],
  },
  {
    id: 'databases',
    title: 'Databases',
    iconName: 'Database',
    skills: ['MySQL', 'MongoDB', 'SQLite'],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Libraries',
    iconName: 'Layers',
    skills: ['Angular', 'React.js', 'Django', 'Bootstrap', 'WordPress'],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    iconName: 'Wrench',
    skills: [
      'Git',
      'GitHub',
      'VS Code',
      'Figma',
      'Canva',
      'Power BI',
      'Excel',
      'Eclipse',
      'ChatGPT',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'dezhyne-labs',
    company: 'Dezhyne Labs',
    location: 'Chennai',
    role: 'Website Developer',
    duration: 'Aug 2026 – Present (6 Months)',
    type: 'Full-Time',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Figma'],
    highlights: [
      'Design and develop responsive, client-facing websites using HTML, CSS, JavaScript and React, with a focus on clean UI and fast load times.',
      'Convert Figma designs into pixel-accurate, mobile-friendly pages and maintain and update live client websites.',
    ],
  },
  {
    id: 'control-n',
    company: 'Control N Technology',
    role: 'Website Developer',
    duration: 'Mar 2026 – Jul 2026',
    type: 'Full-Time',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Git'],
    highlights: [
      'Built and maintained company and client websites with reusable layouts, responsive design and cross-browser compatibility.',
      'Worked with the team on fixes, content updates and new features, using Git for version control.',
    ],
  },
  {
    id: 'nandhainfotech',
    company: 'NandhaInfoTech',
    role: 'Python Full-Stack Developer Intern',
    duration: 'Jan 2025 – Feb 2025',
    type: 'Internship',
    technologies: ['Python', 'Django', 'Databases', 'HTML5', 'CSS3'],
    highlights: [
      'Gained hands-on experience developing web applications using Python, Django, databases and frontend technologies, strengthening both technical and problem-solving skills.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'dezhyne-website',
    title: 'Dezhyne Labs — Company Website',
    subtitle: 'Agency Web Presence',
    category: 'WordPress',
    badge: 'WordPress · Production',
    description:
      'Developed the live company website on WordPress with a responsive, mobile-friendly layout and easy-to-update pages.',
    technologies: ['WordPress', 'HTML5', 'CSS3', 'Responsive Design'],
    features: [
      'Responsive, mobile-friendly company layout across viewports',
      "Configured pages, navigation menus, and structured content",
      'Empowered the team to update content smoothly without code changes',
    ],
    image: '/images/project-dezhyne.jpg',
    liveUrl: 'https://dezhyne.com',
    liveLabel: 'dezhyne.com',
    githubUrl: 'https://github.com/harimarisheswaran',
  },
  {
    id: 'blushu',
    title: 'Blushu — Business Website',
    subtitle: 'Brand & Product Showcase',
    category: 'WordPress',
    badge: 'WordPress · Production',
    description:
      'Built and launched a live WordPress website with a clean, responsive design tailored to the brand across devices.',
    technologies: ['WordPress', 'Custom Theme', 'CSS3', 'Responsive UI'],
    features: [
      'Customised theme, layout, and pages to align with brand identity',
      'Clean presentation of business products and services',
      'Consistent cross-device responsive viewing experience',
    ],
    image: '/images/project-blushu.jpg',
    liveUrl: 'https://blushu.in',
    liveLabel: 'blushu.in',
    githubUrl: 'https://github.com/harimarisheswaran',
  },
  {
    id: 'craftloom',
    title: 'Craftloom — E-Commerce Store',
    subtitle: 'Full Online Storefront',
    category: 'WordPress',
    badge: 'WordPress · Production',
    description:
      'Developed a live e-commerce website featuring product listings, product pages, cart, and checkout for online shopping.',
    technologies: ['WordPress', 'E-Commerce', 'HTML5', 'CSS3'],
    features: [
      'Complete shopping flow: product listings, detail pages, cart, and checkout',
      'Organised product catalog into intuitive categories',
      'Responsive storefront optimised for both mobile and desktop shoppers',
    ],
    image: '/images/project-craftloom.jpg',
    liveUrl: 'https://craftloom.store',
    liveLabel: 'craftloom.store',
    githubUrl: 'https://github.com/harimarisheswaran',
  },
  {
    id: 'eventdesk',
    title: 'EventDesk — Event Management SaaS',
    subtitle: 'Multi-Module SaaS Frontend',
    category: 'Angular',
    badge: 'Angular (Frontend)',
    description:
      'Worked on the Angular frontend to build responsive screens, forms, and dashboards for event managers in a multi-module SaaS application.',
    technologies: ['Angular', 'HTML5', 'CSS3', 'JavaScript', 'REST APIs'],
    features: [
      'Responsive screens, interactive forms, and dashboards for event managers',
      'Integrated frontend views seamlessly with backend APIs',
      'Consistent UI built with reusable Angular components',
    ],
    image: '/images/project-eventdesk.jpg',
    liveLabel: 'Interactive Demo',
    githubUrl: 'https://github.com/harimarisheswaran',
    hasInteractiveDemo: true,
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'be-cse',
    degree: 'B.E. Computer Science and Engineering',
    institution: 'Akshaya College of Engineering and Technology',
    period: '2022 – 2026',
    score: 'CGPA: 8.1 / 10',
    details:
      'Undergraduate engineering degree focusing on computer science fundamentals, programming, databases, and full-stack web application development.',
  },
  {
    id: 'class-xii',
    degree: 'Higher Secondary (Class XII)',
    institution: 'Annai Abirami Matric Hr. Sec. School',
    period: 'Completed',
    score: '71%',
    details: 'Completed Higher Secondary education with strong foundational analytical and computing coursework.',
  },
  {
    id: 'class-x',
    degree: 'Secondary School (Class X)',
    institution: 'Sri Kannika Parameshwari Hr. Sec. School',
    period: 'Completed',
    score: '60%',
    details: 'Completed Secondary School education.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'mern-kgisl',
    title: 'MERN Stack',
    issuer: 'KGiSL MicroCollege',
    category: 'Certification',
  },
  {
    id: 'trugo-analytics',
    title: 'Data Analytics Intern',
    issuer: 'Trugo Technologies',
    category: 'Internship',
  },
  {
    id: 'neha-webdev',
    title: 'Web Dev Internship',
    issuer: 'Neha Solutions',
    category: 'Internship',
  },
  {
    id: 'mendix-workshop',
    title: 'Technical Workshop',
    issuer: 'Mendix',
    category: 'Workshop',
  },
  {
    id: 'code-mantra',
    title: 'Symposiums — Code Mantra',
    issuer: 'PA College',
    category: 'Symposium',
  },
];
