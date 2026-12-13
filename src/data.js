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
  { value: 15, suffix: '+', label: 'Onsite programming contests' },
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

// Clubs, teaching and mentoring, shown under "Leadership and teaching".
export const LEADERSHIP = [
  {
    when: 'Jan 2023 – Dec 2024',
    title: 'Lead programmer',
    org: 'IT Society, Comilla University',
    points: ['Led the programming side of the university IT club.'],
  },
  {
    when: '2021 – 2022',
    title: 'Robotics and programming teacher',
    org: 'Robot Niko, government robotics project',
    points: ['Taught school children robotics and programming as part of the project.'],
  },
  {
    when: '2019 – 2023',
    title: 'Programming guide',
    org: 'Department of ICT, Comilla University',
    points: ['Guided juniors in the department through programming and contest problems, from 2019 to the end of my bachelor.'],
  },
  {
    when: '2018 – 2023',
    title: 'Member',
    org: 'Science Club, Comilla University',
    points: ['Worked on science club projects and activities throughout my bachelor.'],
  },
];

export const HOBBIES = ['Guitar', 'Ukulele', 'Singing', 'Reading', 'Photography', 'Aesthetic video', 'Vlogging', 'Travel'];

export const EDUCATION = [
  { when: 'Oct 2026 – now', degree: 'M.Sc. Web and Data Science', school: 'Universität Koblenz, Germany' },
  { when: '2023 – 2024', degree: 'M.Sc. Information and Communication Technology', school: 'Comilla University, Bangladesh' },
  { when: 'Apr 2018 – Oct 2023', degree: 'B.Sc. Information and Communication Technology', school: 'Comilla University, Bangladesh' },
];

export const LANGUAGES = [
  // hello: a greeting in the language's own script. steps: 1 basic, 2 conversational, 3 fluent.
  { name: 'Bangla', code: 'bn', hello: 'নমস্কার', level: 'Native', steps: 3 },
  { name: 'English', code: 'en', hello: 'Hello', level: 'Fluent', steps: 3 },
  { name: 'Hindi', code: 'hi', hello: 'नमस्ते', level: 'Fluent', steps: 3 },
  { name: 'German', code: 'de', hello: 'Hallo', level: 'A2 · learning', steps: 1 },
];

// From LinkedIn, newest first. url: the public credential link (none when it isn't public).
export const CERTIFICATIONS = [
  { name: 'AI Agents Fundamentals', by: 'Hugging Face', date: 'Apr 2025', url: 'https://huggingface.co/datasets/agents-course/certificates/resolve/main/certificates/Double-Zero/2025-04-06.png' },
  { name: 'SQL (Basic)', by: 'HackerRank', date: 'Sep 2023', url: 'https://www.hackerrank.com/certificates/d483aae8ca86' },
  { name: 'NDG Linux Unhatched', by: 'Cisco Networking Academy', date: 'Apr 2023', url: 'https://github.com/Anikcb/My_Documents/blob/main/Certificates/Linux.png?raw=true' },
  { name: 'Applied Machine Learning in Python', by: 'Coursera', date: 'Apr 2022', url: 'https://coursera.org/share/c1cb76bc565929ef47e2b976f8c817be' },
  { name: 'Machine Learning', by: 'aiQuest Intelligence', date: 'Dec 2021' },
  { name: 'Mujib 100 Idea Contest', by: 'Mujib 100 Idea Contest 2021', date: 'Nov 2021', url: 'https://github.com/Anikcb/My_Documents/blob/main/Certificates/idea1.jpg' },
  { name: 'Interfacing with the Arduino', by: 'Coursera', date: 'Oct 2021', url: 'https://www.coursera.org/account/accomplishments/certificate/TTSNVDKLSCWW' },
  { name: 'The Arduino Platform and C Programming', by: 'Coursera', date: 'Sep 2021', url: 'https://www.coursera.org/account/accomplishments/certificate/VXG53H2CJA6L' },
  { name: 'Data Visualization with Python', by: 'Cognitive Class', date: 'Aug 2021', url: 'https://courses.cognitiveclass.ai/certificates/f882dff8b9d64a33bb0461c04a84a617' },
  { name: 'Python for Data Science', by: 'Cognitive Class', date: 'Jul 2021', url: 'https://courses.cognitiveclass.ai/certificates/b52db90c5b7a44b5bf224d911c94a7ec' },
];

export const PROJECTS = [
  {
    kind: 'Government robotics project · 2021–22',
    name: 'Robot Niko',
    desc: "A one-year government project: a humanoid robot built to assist people at the Cumilla Deputy Commissioner's office. I built its face detection, face recognition and voice recognition, wrote the movement control, and deployed it all on Raspberry Pi and Arduino. We also used it to teach school children robotics and programming.",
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
  { kind: 'Android', name: 'Bengali', desc: 'Android app cataloguing Bengali history, heritage sites and nearby hotels.', tags: 'Android · Java' },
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
];

// My Bangla vlog channel, shown in "Off duty".
export const VLOG = { name: 'Oboruddho', url: 'https://www.youtube.com/@oboruddho00' };

export const TRAVEL = [
  { src: 'img/trip1-web.jpg', alt: 'Riding a scooter along a palm-lined beach in Vietnam', caption: 'Vietnam coast, on two wheels' },
  { src: 'img/trip2.jpg', alt: 'By the Panorama View Point sign in Ghandruk, Nepal', caption: 'Ghandruk, Annapurna, Nepal' },
];
