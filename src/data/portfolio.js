/**
 * Centralized portfolio data.
 * Update this file to change any content on the website.
 * Leave link fields empty ('' or null) to hide/disable the corresponding buttons.
 */

export const personal = {
  name: 'Gokul S',
  role: 'Aspiring Full Stack Developer | MERN Stack Developer',
  tagline:
    "I'm passionate about building responsive web applications, solving problems and exploring modern technologies.",
  email: 'gokul.s2024lcse@sece.ac.in',
  phone: '9342541040',
  location: 'Tamil Nadu, India',
  availability: 'Open to Opportunities',
  about: `I am Gokul S, a Computer Science Engineering student at Sri Eshwar College of Engineering. I have a Diploma in Electrical and Electronics Engineering and an interest in full-stack web development, Java programming, cloud technologies and AI-based applications.

I enjoy developing practical applications using modern technologies and continuously improving my technical skills through projects and learning.`,
  // Set these to real URLs when available. Leave empty to hide the buttons/links.
  github: '',
  linkedin: '',
};

export const highlights = [
  {
    title: 'MERN Stack Development',
    description: 'Building full-stack applications with MongoDB, Express, React and Node.js.',
    icon: 'Layers',
  },
  {
    title: 'Java Programming',
    description: 'Strong fundamentals in object-oriented programming and problem solving.',
    icon: 'Code2',
  },
  {
    title: 'AI & Machine Learning',
    description: 'Exploring NLP and machine learning for practical applications.',
    icon: 'BrainCircuit',
  },
  {
    title: 'Cloud & DevOps',
    description: 'Working with AWS, Docker and modern deployment workflows.',
    icon: 'CloudCog',
  },
];

export const skills = [
  {
    category: 'Programming',
    icon: 'Terminal',
    items: [
      { name: 'Java', icon: 'Coffee' },
    ],
  },
  {
    category: 'Frontend',
    icon: 'Monitor',
    items: [
      { name: 'HTML5', icon: 'Html5' },
      { name: 'CSS3', icon: 'Css3' },
      { name: 'JavaScript', icon: 'Javascript' },
      { name: 'React.js', icon: 'React' },
    ],
  },
  {
    category: 'Backend',
    icon: 'Server',
    items: [
      { name: 'Node.js', icon: 'Nodejs' },
      { name: 'Express.js', icon: 'Server' },
      { name: 'NestJS', icon: 'Nest' },
    ],
  },
  {
    category: 'Database',
    icon: 'Database',
    items: [
      { name: 'MongoDB', icon: 'Mongodb' },
      { name: 'MySQL', icon: 'Mysql' },
      { name: 'Mongoose', icon: 'Mongodb' },
    ],
  },
  {
    category: 'Cloud & DevOps',
    icon: 'Cloud',
    items: [
      { name: 'AWS', icon: 'Aws' },
      { name: 'Vercel', icon: 'Triangle' },
      { name: 'Netlify', icon: 'Net' },
      { name: 'Docker', icon: 'Docker' },
      { name: 'Linux', icon: 'Linux' },
    ],
  },
  {
    category: 'Tools',
    icon: 'Wrench',
    items: [
      { name: 'Git', icon: 'GitBranch' },
      { name: 'Power BI', icon: 'BarChart3' },
      { name: 'Canva', icon: 'Palette' },
    ],
  },
];

export const projects = [
  {
    title: 'Exam Preparation Planner',
    year: 2025,
    description:
      'A full-stack MERN application that enables users to create, view, update and delete study plans and exam schedules. It uses MongoDB for storing and managing study plan information.',
    technologies: ['React.js', 'HTML5', 'CSS3', 'JavaScript', 'Node.js', 'MongoDB'],
    github: '', // set to repo URL when available
    demo: '', // set to live demo URL when available
    color: 'purple',
    emoji: '📓',
  },
  {
    title: 'AI Book Summarizer',
    year: 2025,
    description:
      'A machine learning-based application that generates concise summaries from book or document text using Natural Language Processing techniques. It helps users understand important information from lengthy content.',
    technologies: ['Python', 'Streamlit', 'Machine Learning', 'NLP'],
    github: '',
    demo: '',
    color: 'blue',
    emoji: '📚',
  },
  {
    title: 'Event Management System',
    year: 2025,
    description:
      'A full-stack MERN application that allows users to create, view, update and delete event details through a responsive interface. Event data is stored in MongoDB.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST API', 'JWT Authentication'],
    github: '',
    demo: '',
    color: 'purple',
    emoji: '🎪',
  },
  {
    title: 'Pet Store Website',
    year: 2026,
    description:
      'A MERN-based pet store web application that allows users to purchase pets, purchase pet foods and sell pets. It provides pet management functionality and stores application data using MongoDB Atlas.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB Atlas', 'REST API', 'JWT Authentication', 'React Router', 'Vercel', 'Render'],
    github: '',
    demo: '',
    color: 'blue',
    emoji: '🐾',
  },
];

export const education = [
  {
    degree: 'B.E Computer Science and Engineering',
    institution: 'Sri Eshwar College of Engineering',
    period: '2025 – 2028',
    detail: 'CGPA: 7.50 (Lateral Entry)',
  },
  {
    degree: 'Diploma in Electrical and Electronics Engineering',
    institution: 'Shri Krishna Polytechnic College',
    period: '2023 – 2025',
    detail: 'Percentage: 85%',
  },
  {
    degree: 'HSLC',
    institution: 'Sri Saraswathy Matriculation Higher Secondary School',
    period: '2022 – 2023',
    detail: 'Percentage: 80%',
  },
];

export const certifications = [
  {
    title: 'SQL Basic',
    issuer: 'HackerRank',
    year: 2025,
    icon: 'Database',
  },
  {
    title: 'Java Fundamentals Badge',
    issuer: 'Oracle Java Foundation',
    year: 2025,
    icon: 'Coffee',
  },
  {
    title: 'Java Beginners',
    issuer: 'Udemy',
    year: 2025,
    icon: 'GraduationCap',
  },
  {
    title: 'Node JS From Beginners',
    issuer: 'Udemy',
    year: 2026,
    icon: 'Nodejs',
  },
  {
    title: 'MERN Stack',
    issuer: 'Algo Tutor',
    year: 2025,
    icon: 'Layers',
  },
  {
    title: 'AWS Cloud Practitioner',
    issuer: 'AWS',
    year: 2026,
    icon: 'Cloud',
  },
];

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];
