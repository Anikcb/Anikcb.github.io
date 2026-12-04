// All the site's content lives here, so updating the portfolio means editing this file.

export const EMAIL = 'anikchakraborty562@gmail.com';
export const GITHUB = 'https://github.com/Anikcb';
export const LINKEDIN = 'https://www.linkedin.com/in/anikcb';

export const NAME_LINES = ['Anik', 'Chakraborty'];

export const TOOLS = [
  'C#', '.NET', 'Angular', 'TypeScript', 'REST APIs', 'MassTransit', 'RabbitMQ', 'Redis',
  'Python', 'C++', 'PyTorch', 'TensorFlow', 'Scikit-learn', 'OpenCV', 'YOLO', 'Hugging Face',
  'SQL', 'MongoDB', 'Linux', 'Raspberry Pi', 'Arduino',
];

// value + suffix are shown large; CountUp animates the value.
export const STATS = [
  { value: 29, suffix: 'th', label: 'ICPC Asia West Continent Final, 2022' },
  { value: 2, suffix: '×', label: 'Divisional champion, ICPC Dhaka Regional' },
  { value: 6, suffix: '', label: 'Contests placed in, regional to national' },
  { value: 3, suffix: 'yrs', label: 'Professional full-stack .NET and Angular' },
];

export const EXPERIENCE = [
  {
    when: 'Nov 2023 – Sep 2026',
    org: 'Orbitax Bangladesh Limited',
    place: 'Dhaka, Bangladesh',
    // Most recent role first.
    roles: [
      { title: 'Software Engineer', when: 'Mar 2026 – Sep 2026' },
      { title: 'Associate Software Engineer', when: 'Nov 2023 – Feb 2026' },
    ],
    tags: ['C#', '.NET', 'Angular', 'MassTransit', 'RabbitMQ', 'Redis'],
    points: [
      'Developed and maintained full-stack applications using .NET for backend services and Angular for the frontend.',
      'Implemented message-driven communication between backend services with MassTransit and RabbitMQ, contributing to distributed-system workflows and service integration.',
      'Contributed to backend architecture and distributed-system features, working with event sourcing, Redis and real-time communication.',
    ],
  },
];

export const EDUCATION = [
  { when: 'Oct 2026 – now', degree: 'M.Sc. Web and Data Science', school: 'Universität Koblenz, Germany' },
  { when: 'Apr 2018 – Oct 2023', degree: 'B.Sc. Information and Communication Technology', school: 'Comilla University, Bangladesh' },
];

export const LANGUAGES = [
  { name: 'English', level: 'IELTS 7.0', detail: 'Listening C1 · Reading C1 · Writing B2 · Speaking B2' },
  { name: 'German', level: 'A1', detail: 'Basic user, learning' },
];

export const CERTIFICATIONS = [
  { name: 'AI Agents Fundamentals', by: 'Hugging Face', year: 2025 },
  { name: 'SQL (Basic)', by: 'HackerRank', year: 2023 },
  { name: 'Applied Machine Learning in Python', by: 'Coursera', year: 2022 },
  { name: 'Python, Pandas', by: 'Kaggle', year: 2021 },
];

export const PROJECTS = [
  {
    kind: 'Robotics · 2021–22',
    name: 'Robot Niko',
    desc: "Humanoid robot built to assist people at the Cumilla Deputy Commissioner's office. I built its face detection, face recognition and voice recognition, wrote the movement control, and deployed it all on Raspberry Pi and Arduino.",
    tags: 'YOLOv4 · OpenCV · Python · C++',
    url: 'https://github.com/Anikcb/Robot-Niko',
  },
  {
    kind: 'ML + IoT · 2022–23',
    name: 'Smart Bin',
    desc: 'IoT waste-management system that sorts waste into paper, glass, metal, plastic and trash. I trained and compared DenseNet, ResNet and KNN models and added bin-fill-level monitoring.',
    tags: 'Python · OpenCV · Arduino',
    url: 'https://github.com/Anikcb/Waste-detection',
  },
  {
    kind: 'Desktop',
    name: 'Arix',
    desc: 'Voice-driven PyQt assistant that opens apps, finds files, controls browser tabs and handles everyday tasks.',
    tags: 'Python · PyQt · Voice',
    url: 'https://github.com/Anikcb/Arix-Personal_Computer_Assistant',
  },
  { kind: 'Concept', name: 'Modern City', desc: 'Zero-waste city concept that ties municipal revenue to citizen activity.', tags: 'Systems design' },
  { kind: 'Android', name: 'Bengali', desc: 'Android app cataloguing Bengali history, heritage sites and nearby hotels.', tags: 'Android · Java' },
  { kind: 'Web', name: 'Super Cars', desc: 'An early e-commerce concept for browsing and selling cars.', tags: 'HTML · CSS · JS' },
];

export const CONTESTS = [
  {
    rank: '29th',
    name: 'ICPC Asia West Continent Final',
    year: 2022,
    detail: '6th among Bangladeshi teams, against the top teams of six countries.',
    url: 'https://clist.by/standings/icpc-asia-west-continent-final-contest-2022-43787408/',
  },
  {
    rank: '1st',
    name: 'ICPC Asia Dhaka Regional',
    year: 2021,
    detail: 'Chittagong division champion and 15th nationally. Qualified the team for the continent final.',
    url: 'https://icpc.global/regionals/finder/Dhaka-2022/standings',
  },
  {
    rank: '1st',
    name: 'ICPC Asia Dhaka Regional',
    year: 2022,
    detail: 'Divisional champion for the second year running, 28th nationally.',
  },
  {
    rank: '17th',
    name: 'BUET Inter-University Programming Contest',
    year: 2023,
    detail: 'National ranking.',
    url: 'https://toph.co/c/buet-inter-university-2023/standings',
  },
  {
    rank: '3rd',
    name: 'CUET CSE Fest Programming Contest',
    year: 2022,
    detail: 'Divisional ranking.',
    url: 'https://toph.co/c/cuet-cse-fest-2022-inter-university-divisional/standings',
  },
  {
    rank: 'Top 30',
    name: 'Mujib 100 Ideas Contest',
    year: 2021,
    detail: 'Top 30 nationally, run by the University Grants Commission.',
    url: 'https://www.du.ac.bd/du_post_details/Mujib-100-Idea-Contest-15030',
  },
];

// Channels: where I write and make videos.
export const CHANNELS = [
  {
    platform: 'YouTube',
    name: 'Brain Station',
    lang: 'Programming',
    desc: 'Codeforces contest problem walkthroughs and project builds. Starting up again, with new videos on the way.',
    cta: 'Watch on YouTube',
    url: 'https://www.youtube.com/@brain_station4048/videos',
  },
  {
    platform: 'Medium',
    name: 'Double Zero',
    lang: 'Writing',
    desc: 'Articles and notes on what I am building and learning.',
    cta: 'Read on Medium',
    url: 'https://medium.com/@double_zero',
  },
  {
    platform: 'YouTube',
    name: 'Oboruddho',
    lang: 'Bangla vlogs',
    desc: 'Vlogs in Bangla: travel, everyday life and the places I go.',
    cta: 'Watch on YouTube',
    url: 'https://www.youtube.com/@oboruddho00',
  },
];

export const TRAVEL = [
  { src: 'img/trip1-web.jpg', alt: 'Riding a scooter along a palm-lined beach in Vietnam', caption: 'Vietnam coast, on two wheels' },
  { src: 'img/trip2.jpg', alt: 'By the Panorama View Point sign in Ghandruk, Nepal', caption: 'Ghandruk, Annapurna, Nepal' },
];
