const data = {
  name: 'Harshit Choudhary',
  title: 'Software Engineer',
  location: 'Hyderabad, India',
  email: 'harshitchoudhary5000@gmail.com',
  phone: '+91-7037933368',
  summary:
    'Full-stack developer & AI prompt engineer with 4+ years of experience building systems that scale — from hospitality tech to deep learning.',

  stats: [
    { n: '300+', l: 'Problems Solved' },
    { n: '4+',   l: 'Years Exp' },
    { n: '5',    l: 'Projects' },
    { n: '6',    l: 'Certs' },
  ],

  skills: [
    {
      icon: '⌨️',
      title: 'Languages',
      tags: ['Java', 'Python', 'JavaScript', 'SQL', 'C'],
    },
    {
      icon: '🧩',
      title: 'Frameworks & Libraries',
      tags: ['Spring Boot', 'ReactJS', 'Bootstrap', 'HTML5', 'CSS3', 'Keras', 'OpenCV'],
    },
    {
      icon: '🔧',
      title: 'Tools & Platforms',
      tags: ['Git', 'GitHub', 'GitLab', 'MySQL', 'Apache Tomcat', 'AWS'],
    },
    {
      icon: '🤖',
      title: 'AI & ML',
      tags: ['Prompt Engineering', 'CNN', 'Deep Learning', 'Computer Vision'],
    },
  ],

  experience: [
    {
      period: 'Oct 2025 – Present',
      loc: 'Hyderabad',
      role: 'Prompt Engineer',
      company: 'MBR Informatics',
      bullets: [
        'Designed and optimized AI prompts to improve response quality and task accuracy.',
        'Tested and documented prompt patterns for internal AI workflows.',
      ],
    },
    {
      period: 'Feb – Jul 2025',
      loc: 'Dehradun',
      role: 'Software Development Engineer',
      company: 'Beehive Group of Colleges',
      bullets: [
        'Developed and maintained the official college website using HTML, CSS, JavaScript, and Java Spring.',
        'Handled server administration, hosting, and IT infrastructure.',
        'Provided technical support and managed internal systems.',
      ],
    },
    {
      period: 'Jun 2022 – Jan 2025',
      loc: 'Uttarakhand',
      role: 'IT Manager',
      company: 'The Punarnava Resort',
      bullets: [
        'Built and maintained the guest check-in/check-out system and official resort website.',
        'Designed and managed SQL databases with secure data handling and access control.',
        'Managed servers, network, CCTV, and provided full IT support across departments.',
      ],
    },
    {
      period: 'Oct 2021 – Mar 2022',
      loc: 'Remote',
      role: 'Python Developer Intern',
      company: 'Codespeedy Technology Pvt. Ltd.',
      bullets: [
        'Developed, tested, and debugged Python applications for automation and backend processing.',
        'Contributed to design and maintenance of scalable software modules.',
      ],
    },
  ],

  projects: [
    {
      n: '01',
      title: 'WebCam Motion Detector',
      desc: 'Motion detection system using frame-difference analysis for real-time surveillance and activity logging.',
      tech: ['Python', 'OpenCV', 'Pandas'],
    },
    {
      n: '02',
      title: 'Traffic Sign Recognition',
      desc: 'CNN-based traffic sign classifier with image preprocessing and hyperparameter tuning for high accuracy.',
      tech: ['Python', 'Keras', 'CNN', 'Pandas'],
    },
    {
      n: '03',
      title: 'Digital Library System',
      desc: 'Scalable layered library platform managing books, users, and transactions via entities, repos, and services.',
      tech: ['Java', 'Spring Framework'],
    },
    {
      n: '04',
      title: 'Online Counselling Website',
      desc: 'Secure web platform with authentication, appointment booking, and database-driven storage.',
      tech: ['PHP', 'JavaScript', 'MySQL', 'Apache Tomcat'],
    },
    {
      n: '05',
      title: 'FoodieWe — Restaurant Site',
      desc: 'Responsive restaurant website with interactive UI and modern design components.',
      tech: ['ReactJS', 'Bootstrap', 'HTML', 'CSS'],
    },
  ],

  education: [
    {
      degree: 'B.Tech. Computer Science & Engineering',
      school: 'THDC Institute of Hydropower Engineering & Technology, Tehri',
      year: '2017 – 2021',
      score: '80%',
    },
    {
      degree: 'Higher Secondary (Class XII)',
      school: 'All Saints Convent School, New Tehri',
      year: '2017',
      score: '81%',
    },
    {
      degree: 'Secondary (Class X)',
      school: 'All Saints Convent School, New Tehri',
      year: '2015',
      score: '90%',
    },
  ],

  certs: [
    'Blockchain Basics',
    'SQL for Data Science',
    'Arduino & C Programming',
    'Getting Started with Go',
    'AWS Fundamentals',
    'Ethical Hacking Basics',
  ],
}

export default data
