export const PROFILE = {
  name: 'Aditya Sirja',
  firstName: 'Aditya',
  lastName: 'Sirja',
  initials: 'AS',
  role: 'Full-Stack Developer | Software Engineer',
  headline: 'Building Clean, Scalable Web Applications.',
  tagline:
    'Motivated and detail-oriented Full-Stack Web Developer pursuing an MCA at LJ University, Ahmedabad — turning complex requirements into responsive interfaces, secure RESTful APIs, and reliable database-backed software.',
  availability: 'Open to Full-Stack & Web Developer Roles',
  email: 'adityasirja053@gmail.com',
  phoneDisplay: '+91 95123 55750',
  phoneRaw: '9512355750',
  phoneHref: 'tel:+919512355750',
  location: 'Ahmedabad, Gujarat, India',
  hometown: 'Rajkot & Junagadh, Gujarat',
  profileImage: '/assets/aditya-profile.jpg',
  heroImage: '/assets/hero_workspace.png',
  socials: {
    github: 'https://github.com/adityasirja09',
    githubLabel: 'github.com/adityasirja09',
    linkedin: 'https://linkedin.com/in/aditya-sirja',
    linkedinLabel: 'linkedin.com/in/aditya-sirja',
  },
  resumeFileName: 'Aditya_Sirja_Resume.pdf',
};

export const SUMMARY =
  'Motivated and detail-oriented Full-Stack Web Developer pursuing an MCA, with hands-on experience in developing responsive and user-friendly web applications using React.js, JavaScript, Python, Django, PHP, Laravel, and MySQL. Skilled in frontend development, backend programming, RESTful API integration, database management, and building scalable web solutions. Strong understanding of OOP, DBMS, Data Structures, and Git. Passionate about learning new technologies, solving real-world problems, and developing efficient web applications. Seeking a Web Developer or Full-Stack Developer position to apply technical skills and grow professionally.';

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Expertise' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_HIGHLIGHTS = [
  { value: '2027', label: 'MCA Pursuing · LJ Univ.' },
  { value: '7.21', label: 'BCA CGPA · Darshan Univ.' },
  { value: '03', label: 'Featured Full-Stack Apps' },
  { value: '06', label: 'Verified Certifications' },
];

export const ABOUT_PILLARS = [
  'React.js, Django REST, Laravel & Java MVC',
  'RESTful APIs, SimpleJWT & Role-Based Access Control',
  'MySQL, PostgreSQL, MongoDB & Database Normalization',
  'OOP, DSA, Git/GitHub & Agile SDLC Workflows',
];

export const SERVICES = [
  {
    id: 'fullstack',
    number: '01',
    icon: 'layers',
    title: 'Full-Stack Web Apps',
    description:
      'End-to-end web platforms combining responsive React.js frontends with robust Django REST Framework, Laravel (PHP), or Spring MVC backends.',
  },
  {
    id: 'frontend',
    number: '02',
    icon: 'globe',
    title: 'Responsive UI Engineering',
    description:
      'Clean, mobile-first interfaces built with React.js, Tailwind CSS, Bootstrap, and CSS3 — focused on smooth motion, accessibility, and fast load times.',
  },
  {
    id: 'api-security',
    number: '03',
    icon: 'server',
    title: 'RESTful APIs & RBAC',
    description:
      'Secure API architecture featuring SimpleJWT authentication, Role-Based Access Control across multi-user portals, and clean modular business logic.',
  },
  {
    id: 'database',
    number: '04',
    icon: 'database',
    title: 'Database Design & Integration',
    description:
      'Normalized schemas and efficient querying across MySQL, PostgreSQL, and MongoDB using Eloquent ORM, Django ORM, and structured SQL.',
  },
];

export const PROJECTS = [
  {
    id: 'campuserp',
    title: 'College ERP System (CampusERP)',
    shortTitle: 'CampusERP',
    category: 'Full-Stack',
    badge: 'Featured · AI + ERP',
    year: '2026',
    image: '/assets/project_campuserp.png',
    summary:
      'Full-stack academic ERP portal with Role-Based Access Control (Admin, Professor, Student) and an AI facial recognition attendance module backed by Django REST and PostgreSQL.',
    highlights: [
      'Built a full-stack academic ERP portal with Role-Based Access Control (Admin, Professor, Student) to streamline course enrollments, timetables, grading, and campus circulars.',
      'Integrated an AI facial recognition attendance module with an admin approval gate, real-time camera scanning, compliance tracking, and CSV report exports.',
      'Developed secure REST APIs in Python/Django with JWT authentication (SimpleJWT) and a responsive React 19 UI backed by a PostgreSQL database.',
    ],
    tech: ['React 19', 'Django REST Framework', 'PostgreSQL', 'SimpleJWT', 'OpenCV'],
    github: 'https://github.com/adityasirja09',
    live: null,
  },
  {
    id: 'hospital',
    title: 'Smart Hospital Management System',
    shortTitle: 'Smart Hospital',
    category: 'Full-Stack',
    badge: 'Laravel · Healthcare',
    year: '2025',
    image: '/assets/project_hospital_hms.png',
    summary:
      'End-to-end healthcare management platform built with Laravel (PHP), Blade, and MySQL to digitize patient registration, scheduling, prescriptions, and billing.',
    highlights: [
      'Architected an end-to-end hospital management system using Laravel (PHP), Blade, and MySQL to digitize healthcare administrative workflows.',
      'Streamlined patient registration, doctor scheduling, automated appointments, prescription handling, and billing modules.',
      'Secured sensitive electronic health records by enforcing Role-Based Access Control (RBAC) across medical personnel accounts.',
      'Designed relational database structures utilizing Eloquent ORM to improve data retrieval speed and maintain relational integrity.',
    ],
    tech: ['Laravel', 'PHP', 'Blade', 'MySQL', 'Eloquent ORM', 'RBAC'],
    github: 'https://github.com/adityasirja09',
    live: null,
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio Website',
    shortTitle: 'Portfolio Site',
    category: 'Frontend',
    badge: 'React · Vite',
    year: '2026',
    image: '/assets/project_portfolio_showcase.png',
    summary:
      'Responsive, mobile-optimized personal portfolio engineered with React.js, Vite, Bootstrap, and CSS3 to showcase technical projects, certifications, and skills seamlessly.',
    highlights: [
      'Built a responsive, mobile-optimized personal portfolio using React.js, Vite, Bootstrap, and CSS3.',
      'Integrated smooth animations and responsive layouts to showcase technical projects, certifications, and skills seamlessly.',
      'Optimized web performance and asset loading times to deliver an intuitive, high-speed user experience across all screen devices.',
    ],
    tech: ['React.js', 'Vite', 'Bootstrap', 'CSS3'],
    github: 'https://github.com/adityasirja09',
    live: null,
  },
];

export const SKILL_GROUPS = [
  {
    id: 'languages',
    title: 'Languages',
    level: 90,
    accent: 'terracotta',
    skills: ['PHP', 'JavaScript', 'C', 'C++', 'HTML5', 'CSS3'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    level: 88,
    accent: 'teal',
    skills: ['Python', 'Java', 'Spring MVC', 'Laravel', 'Django REST Framework'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    level: 87,
    accent: 'terracotta',
    skills: ['React.js', 'Tailwind CSS', 'Bootstrap', 'jQuery', 'AJAX'],
  },
  {
    id: 'databases-tools',
    title: 'Databases & Tools',
    level: 85,
    accent: 'slate',
    skills: ['SQL', 'MySQL', 'PostgreSQL', 'MongoDB', 'GitHub', 'Vite'],
  },
  {
    id: 'core-concepts',
    title: 'Core Concepts',
    level: 84,
    accent: 'teal',
    skills: [
      'Data Structures & Algorithms (DSA)',
      'Object-Oriented Programming (OOP)',
      'Java Collections',
      'Multithreading',
      'Database Normalization',
      'Agile/SDLC',
      'Software Testing',
      'Machine Learning',
      'Data Science',
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'Master of Computer Application (MCA)',
    institution: 'LJ University',
    location: 'Ahmedabad',
    period: '2027 (Pursuing)',
    score: 'Pursuing',
    current: true,
    description:
      'Advancing expertise in full-stack software engineering, scalable web architectures, cloud fundamentals, database systems, and modern application development.',
  },
  {
    degree: 'Bachelor of Computer Application (BCA)',
    institution: 'Darshan University',
    location: 'Rajkot',
    period: '2025',
    score: '7.21 CGPA',
    current: false,
    description:
      'Built strong foundations in C, C++, Java, PHP, SQL/DBMS, Object-Oriented Programming, Data Structures & Algorithms, and web technologies.',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'G.K. Dholakiya',
    location: 'Rajkot',
    period: '2022',
    score: '68%',
    current: false,
    description:
      'Completed higher secondary education with focus on analytical reasoning and computer fundamentals.',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    institution: 'SSGGIS',
    location: 'Junagadh',
    period: '2020',
    score: '54.33%',
    current: false,
    description:
      'Completed secondary education with foundational coursework in science and mathematics.',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'r-dataviz',
    title: 'Data Visualization with R',
    issuer: 'Coursera',
    year: '2026',
    icon: 'bar-chart',
    description:
      'Exploratory data analysis, visualization design principles, and creating insightful statistical graphics using R.',
  },
  {
    id: 'genai-ibm',
    title: 'Generative AI Fundamentals',
    issuer: 'IBM via Coursera',
    year: '2026',
    icon: 'sparkles',
    description:
      'Core concepts of Generative AI, Large Language Models (LLMs), prompt engineering, and practical AI applications.',
  },
  {
    id: 'git-packt',
    title: 'Git and GitHub Complete Master Class',
    issuer: 'Packt via Coursera',
    year: '2026',
    icon: 'git-branch',
    description:
      'Branching workflows, pull requests, conflict resolution, version history management, and collaborative GitHub practices.',
  },
  {
    id: 'linux-ibm',
    title: 'Hands-on Introduction to Linux Commands and Shell Scripting',
    issuer: 'IBM via Coursera',
    year: '2026',
    icon: 'terminal',
    description:
      'Practical Linux CLI navigation, file permissions, automation tasks, pipes, and Bash shell scripting.',
  },
  {
    id: 'devops-edureka',
    title: 'DevOps Essentials and Version Control with Git',
    issuer: 'Edureka via Coursera',
    year: '2026',
    icon: 'workflow',
    description:
      'Foundations of the DevOps lifecycle, continuous integration workflows, and reliable Git version control.',
  },
  {
    id: 'cloud-ibm',
    title: 'Introduction to Cloud Computing',
    issuer: 'IBM via Coursera',
    year: '2026',
    icon: 'cloud',
    description:
      'Cloud deployment models (IaaS, PaaS, SaaS), hybrid architectures, containers, microservices, and cloud security.',
  },
];
