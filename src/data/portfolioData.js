import {
  SiReact, SiPython, SiDjango, SiFastapi, SiFirebase,
  SiMongodb, SiPostgresql, SiMysql, SiTailwindcss,
  SiJavascript, SiHtml5, SiCss, SiNodedotjs, SiExpress,
  SiDigitalocean, SiRender, SiOpenai,
} from 'react-icons/si';
import {
  FiCloud, FiCpu, FiDatabase, FiLayout, FiServer, FiTool,
  FiMail, FiPhone, FiMapPin, FiLinkedin, FiGithub,
} from 'react-icons/fi';

export const personalInfo = {
  name: 'Chinraj P',
  title: 'Full Stack Developer',
  titleHighlight: '(AI-Powered)',
  subtitle: 'AI-Powered Python Full Stack Developer with 2.5+ years of experience building scalable web applications, REST APIs, and agentic AI systems.',
  email: 'chinraj1438@gmail.com',
  phone: '6381086064',
  location: 'Rajapalayam, India',
  linkedin: 'https://www.linkedin.com/in/chinraj75fsd/',
  github: 'https://github.com/7schinraj?tab=repositories',
  resumePath: '/assets/CHINRAJ.P.pdf',
};

export const aboutData = {
  description: 'AI-Powered Python Full Stack Developer with 2.5+ years of experience building scalable web applications, REST APIs, and agentic AI systems. Specialized in Django, FastAPI, React, and multi-LLM integrations (OpenAI, Claude, Azure). Strong focus on clean architecture, performance optimization, and rapid solution delivery.',
  stats: [
    { value: '2.5+', label: 'Years Experience' },
    { value: '4+', label: 'Projects Built' },
    { value: '6+', label: 'Tech Stacks' },
  ],
  currentRole: 'Full Stack Python Developer',
  currentCompany: 'Datinfi Private Limited',
  currentLocation: 'Erode, India',
};

export const skillsData = [
  {
    category: 'AI Tools & Platforms',
    icon: FiTool,
    skills: [
      { name: 'Antigravity', icon: FiCpu },
      { name: 'Cursor', icon: FiCpu },
      { name: 'Claude', icon: FiCpu },
    ],
  },
  {
    category: 'AI / LLMs',
    icon: FiCpu,
    skills: [
      { name: 'OpenAI', icon: SiOpenai },
      { name: 'Claude', icon: FiCpu },
      { name: 'Ollama', icon: FiCpu },
    ],
  },
  {
    category: 'Front-End',
    icon: FiLayout,
    skills: [
      { name: 'HTML5', icon: SiHtml5 },
      { name: 'CSS3', icon: SiCss },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'React', icon: SiReact },
    ],
  },
  {
    category: 'Back-End',
    icon: FiServer,
    skills: [
      { name: 'Python', icon: SiPython },
      { name: 'FastAPI', icon: SiFastapi },
      { name: 'Django', icon: SiDjango },
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express.js', icon: SiExpress },
    ],
  },
  {
    category: 'Cloud & Deployment',
    icon: FiCloud,
    skills: [
      { name: 'Microsoft Azure', icon: FiCloud },
      { name: 'DigitalOcean', icon: SiDigitalocean },
      { name: 'Render', icon: SiRender },
      { name: 'Firebase', icon: SiFirebase },
    ],
  },
  {
    category: 'Database Management',
    icon: FiDatabase,
    skills: [
      { name: 'MySQL', icon: SiMysql },
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'FAISS (Vector DB)', icon: FiDatabase },
    ],
  },
];

export const projectsData = [
  {
    title: 'HireIn5 Portal',
    description: 'End-to-end hiring portal enabling seamless workflows from requirement gathering to candidate onboarding. Features AI-powered resume parsing, JD-to-resume comparison, role-based JWT authentication, and Google Meet integration.',
    techStack: ['React', 'Django', 'ChatGPT API', 'JWT', 'Google OAuth', 'Rapid API'],
    period: '12/2023 – Present',
    highlights: [
      'AI-powered resume parsing and JD-to-resume comparison',
      'Role-based login for Companies, Candidates, Value Partners, and Admins',
      'Google Meet integration via OAuth flow',
      'Advanced job search using Rapid API',
    ],
    liveLink: 'https://hirein5.com/',
    githubLink: '',
  },
  {
    title: 'Gromaxx',
    description: 'Agentic AI platform to rapidly create and deploy business problem-solving workflows with modular AI agents supporting sequential and conditional execution flows.',
    techStack: ['OpenAI', 'Claude', 'Azure AI', 'Python', 'React'],
    period: '07/2025 – Present',
    highlights: [
      'Modular AI agents with sequential & conditional execution',
      'Multi-model support (OpenAI, Claude Sonnet, Azure AI)',
      'Central orchestration layer for prompt management',
      'Dynamic model selection and tool calling',
    ],
    liveLink: 'https://agents.gromaxx.ai/',
    githubLink: '',
  },
  {
    title: 'Vijay Connect',
    description: 'Real-time taxi-booking mobile application backend with WebSocket-based ride management, OTP authentication via Exotel, and efficient driver tracking system.',
    techStack: ['Django REST', 'WebSocket', 'Redis', 'Exotel', 'Jio DLT'],
    period: '07/2025 – Present',
    highlights: [
      'Real-time booking allocation and driver tracking',
      'OTP authentication with Jio DLT template registration',
      'WebSocket and Redis for live ride updates',
      'Secure API communication',
    ],
    liveLink: '',
    githubLink: '',
  },
  {
    title: 'Ollama Chat AI Agent',
    description: 'AI-powered chat application leveraging Ollama\'s LLaMA 3.2 model with file upload processing, voice recognition, and advanced conversational capabilities.',
    techStack: ['React.js', 'Ollama', 'LLaMA 3.2', 'Web Speech API'],
    period: '2024',
    highlights: [
      'Advanced conversational AI with LLaMA 3.2',
      'File upload and document content extraction',
      'Voice recognition for speech interaction',
      'Seamless user interaction design',
    ],
    liveLink: '',
    githubLink: '',
  },
];

export const experienceData = [
  {
    role: 'Full Stack Developer - AI Powered',
    company: 'Datinfi Private Limited',
    location: 'Erode, India',
    period: 'Nov 2025 – Present',
    description: 'Building scalable full-stack applications and AI-powered solutions with modern tech stacks.',
    highlights: [
      'Developing full-stack web applications',
      'Implementing AI/ML integrations',
      'Building scalable APIs and microservices',
    ],
  },
  {
    role: 'Full Stack Python Developer',
    company: 'Vimix Technologies LLP',
    location: 'Coimbatore, India',
    period: 'Nov 2023 – Aug 2025',
    description: 'Experienced Full Stack Developer skilled in React, Firebase Storage, Python Django REST APIs, OAuth flows, and AI integrations. Committed to building scalable web applications with clean code, optimized databases, and an enhanced user experience.',
    highlights: [
      'Built scalable web apps with React & Django',
      'Integrated AI/LLM solutions (OpenAI, Claude, Azure)',
      'Implemented OAuth flows & JWT authentication',
      'Optimized database performance & REST API design',
    ],
  },
];

export const educationData = [
  {
    degree: 'Bachelor of Computer Science',
    institution: 'Nazareth Margoschis College',
    location: 'Thoothukudi',
    period: '06/2020 – 05/2023',
  },
  {
    degree: 'Higher Secondary Education',
    institution: 'S.S Hindu Nadar Higher Secondary School',
    location: 'Muhavoor',
    period: '06/2019 – 05/2020',
  },
  {
    degree: 'Secondary Education',
    institution: 'S.S Hindu Nadar Higher Secondary School',
    location: 'Muhavoor',
    period: '06/2017 – 05/2018',
  },
];

export const contactInfo = [
  { icon: FiMail, label: 'Email', value: 'chinraj1438@gmail.com', href: 'mailto:chinraj1438@gmail.com' },
  { icon: FiPhone, label: 'Phone', value: '6381086064', href: 'tel:6381086064' },
  { icon: FiMapPin, label: 'Location', value: 'Rajapalayam, India', href: '#' },
  { icon: FiLinkedin, label: 'LinkedIn', value: 'linkedin.com/in/chinraj75fsd', href: 'https://www.linkedin.com/in/chinraj75fsd/' },
  { icon: FiGithub, label: 'GitHub', value: 'github.com/7schinraj', href: 'https://github.com/7schinraj?tab=repositories' },
];

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];
