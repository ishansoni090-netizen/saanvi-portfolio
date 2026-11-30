export const navItems = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['certifications', 'Certificates'],
  ['achievements', 'Achievements'],
  ['workshops', 'Events'],
  ['education', 'Education'],
  ['contact', 'Contact'],
] as const;

export const programmingSkills = ['C', 'C++', 'Python', 'HTML', 'MS Office'];
export const peopleSkills = ['Project Management', 'Teamwork', 'Leadership', 'Critical Thinking'];

export const certificates = [
  { title: 'Scanning Electron Microscopy (SEM) Workshop', date: 'March 2026', path: '/images/certificates/sem-certificate.jpg', image: '/images/certificates/sem-certificate.jpg' },
  { title: 'CS 105: Introduction to Python', date: 'March 2026', path: '/images/certificates/python-certificate.jpg', image: '/images/certificates/python-certificate.jpg' },
  { title: 'Astitwa Prompt Builder Hackathon', date: 'February 2026', path: '/images/certificates/hackathon-certificate.jpg', image: '/images/certificates/hackathon-certificate.jpg' },
  { title: 'ESL002: Intermediate English Communication Skills', date: 'January 2026', path: '/images/certificates/english-certificate.jpg', image: '/images/certificates/english-certificate.jpg' },
  { title: 'C++ Programming', date: 'November 2026', path: '/images/certificates/cpp-certificate.jpg', image: '/images/certificates/cpp-certificate.jpg' },
  { title: 'Cyber Security – Deloitte (Forage)', date: 'August 2025', path: '/images/certificates/cyber-security-certificate.jpg', image: '/images/certificates/cyber-security-certificate.jpg' },
];

export const achievements = [
  { title: 'Science Exhibition', place: 'Lovely Professional University', detail: '1st Prize', path: '/images/achievements/science-exhibition.jpg', image: '/images/achievements/science-exhibition.jpg' },
  { title: 'Inter Hostel Cricket Tournament', place: 'Lovely Professional University', detail: '1st Runner-up', path: '/images/achievements/inter-hostel-sports-tournament.jpg', image: '/images/achievements/inter-hostel-sports-tournament.jpg' },
  { title: 'District Level Kho-Kho Tournament', place: 'Mainpuri, U.P.', detail: '1st Prize', path: '/images/achievements/kho-kho-medal.jpg', image: '/images/achievements/kho-kho-medal.jpg' },
];

export const workshops = [
  {
    title: 'Advanced Research With Field Emission Scanning Electron Microscopy',
    detail: 'SEM operation/imaging, sample preparation, surface morphology and microstructural data.',
    path: '/images/events/sem-workshop.jpg',
    image: '/images/events/sem-workshop.jpg',
    video: '/videos/sem-research-work.mp4',
    videoPoster: '/images/events/sem-research-poster.jpg',
  },
  {
    title: 'Event Management – One World',
    detail: 'Event coordination, team collaboration, time management.',
    path: '/images/events/one-world-recognition.jpg',
    image: '/images/events/one-world-recognition.jpg',
    video: undefined,
    videoPoster: undefined,
  },
  {
    title: 'Event Management – International Bio Innovate Conference 2025',
    detail: 'Core Event Management Team member assisting coordination, participant management, and event planning.',
    path: '/images/events/bioinnovate-conference-portrait.jpg',
    image: '/images/events/bioinnovate-conference-portrait.jpg',
    video: undefined,
    videoPoster: undefined,
  },
];

export const experienceImage = '/images/events/community-development.jpg';
export const projectImage = '/images/projects/heartbeat-project.jpg';
export const profileImage = '/images/profile/profile.png';

export const education = [
  {
    school: 'Lovely Professional University, Punjab, India',
    qualification: 'Bachelor of Technology, Biotechnology',
    period: 'Since August 2025',
    score: 'CGPA 7.00',
    current: true,
  },
  {
    school: 'Jan Kalyan Inter College, Mainpuri, India',
    qualification: 'Intermediate',
    period: 'April 2024 – March 2025',
    score: '70%',
    current: false,
  },
  {
    school: 'Dr. Kiran Saujiya Ser. Sec. Edu. Academy, Mainpuri, India',
    qualification: 'Matriculation',
    period: 'April 2020 – March 2021',
    score: '69%',
    current: false,
  },
];