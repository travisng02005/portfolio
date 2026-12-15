// ✏️ ALL of your site's content lives here. Everything below is PLACEHOLDER —
// replace it with the real you. The pages just loop over these arrays.

export const profile = {
  name: 'Travis Ngo',
  epithet: 'The Fluffy Summoner', // your summoner title / nickname
  tagline: 'Software developer. Traveler. Fueled by poro snax.',
  intro:
    'I build websites, mobile apps, and the occasional over-engineered side project. Replace this with one or two sentences on what you do and what you care about.',
  location: 'Your City, Country',
  bio: [
    'Write a few sentences about who you are here. Where you are from, what you do, what you care about.',
    'A second paragraph works well for what you are learning right now and what you want to build next.',
  ],
  email: 'travisngo.business@gmail.com',
  github: 'https://github.com/your-username',
  linkedin: 'https://linkedin.com/in/travis-ngo-cse',
};

// Ranks are A (best) to E (worst), like a champion's ability sheet.
export type Rank = 'A' | 'B' | 'C' | 'D' | 'E';

export const poroStats: { label: string; rank: Rank }[] = [
  { label: 'Fluff', rank: 'A' },
  { label: 'Cuteness', rank: 'A' },
  { label: 'Speed', rank: 'B' },
  { label: 'Loyalty', rank: 'A' },
  { label: 'Appetite', rank: 'B' },
  { label: 'Mischief', rank: 'C' },
];

export const facts = [
  { k: 'Origin', v: 'Your hometown' },
  { k: 'Occupation', v: 'Your job / school' },
  { k: 'Fuel', v: 'Poro snax' },
  { k: 'Catchphrase', v: 'Poro poro poro!' },
];

export const projects = [
  {
    name: 'Project One',
    grade: 'Challenger',
    blurb: 'One or two sentences on what it does and why you built it.',
    tech: ['React', 'TypeScript'],
    link: 'https://github.com/your-username/project-one',
  },
  {
    name: 'Project Two',
    grade: 'Grandmaster',
    blurb: 'Describe the problem it solves and what you learned building it.',
    tech: ['Node', 'PostgreSQL'],
    link: 'https://github.com/your-username/project-two',
  },
  {
    name: 'Project Three',
    grade: 'Diamond',
    blurb: 'Something creative or experimental. Side projects count!',
    tech: ['React Native', 'Expo'],
    link: 'https://github.com/your-username/project-three',
  },
  {
    name: 'This Website',
    grade: 'Poro Tier',
    blurb: 'A Poro-themed portfolio built from scratch to learn React and React Native.',
    tech: ['Expo', 'React Native Web', 'Expo Router'],
    link: 'https://github.com/your-username/portfolio',
  },
];

export const trips = [
  {
    place: 'Tokyo, Japan',
    year: '2024',
    note: 'Add what you did and saw. Bonus points if there was snow.',
  },
  {
    place: 'Naples, Italy',
    year: '2023',
    note: 'Replace with your real trips.',
  },
  {
    place: 'Cairo, Egypt',
    year: '2022',
    note: 'Another placeholder. Add a favorite memory.',
  },
];

export const hobbies = [
  { name: 'Snow Adventures', icon: '❄️', note: 'Hiking, skiing, or just staring at snowfall.' },
  { name: 'Reading Manga', icon: '📚', note: 'Currently reading: add yours.' },
  { name: 'Photography', icon: '📷', note: 'Capturing cute things. Poros mostly.' },
  { name: 'Collecting Cute Things', icon: '🐾', note: 'Plushies, stickers, and anything fluffy.' },
  { name: 'Cooking', icon: '🍜', note: 'Add something specific you love making.' },
  { name: 'Gaming', icon: '🎮', note: 'Favorite games, current obsession, etc.' },
  { name: 'Working Out', icon: '💪', note: 'Gotta stay fit for the Howling Abyss.' },
  { name: 'Music', icon: '🎧', note: 'Tell us what is on repeat.' },
];

// ---------------------------------------------------------------------------
// Resume. The page shows this content, and offers a "Download PDF" button if you
// drop your resume at public/resume.pdf (it is served from the site root).
// ---------------------------------------------------------------------------
export const resume = {
  file: '/resume.pdf',
  education: [
    {
      title: 'University of Texas at Arlington',
      sub: 'Bachelor of Science in Computer Science',
      date: 'Expected June 2028',
      place: 'Arlington, TX',
      bullets: [
        'Relevant coursework: Database Systems & File Structures, Algorithms & Data Structures, Computer Organization, Object-Oriented Programming, Operating Systems',
      ],
    },
  ],
  skills: [
    { label: 'Languages', items: ['C', 'C++', 'Python', 'Java', 'SQL', 'TypeScript', 'R', 'JavaScript', 'HTML', 'CSS'] },
    { label: 'Frameworks & Libraries', items: ['React', 'React Native', 'Next.js', 'Flask', 'FastAPI', 'OpenCV', 'YOLO'] },
    { label: 'Databases', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite'] },
    { label: 'Tools', items: ['Linux/Unix', 'Git', 'GitHub', 'AWS', 'Copilot', 'Claude Code', 'NVIDIA Jetson', 'Cube Orange', 'LiDAR', 'Agile/Scrum'] },
  ],
  experience: [
    {
      title: 'Raytheon Autonomous Vehicle Competition',
      sub: 'Software Engineer',
      date: 'August 2026 – Current',
      place: 'Arlington, TX',
      bullets: [
        'Led Agile sprint planning and product backlog prioritization for a 6-member Computer Science team developing a collaborative UAV-UGV autonomous system for GPS-denied navigation and target identification.',
        'Coordinated cross-functional development efforts across computer vision, natural-language processing, embedded systems, and autonomous vehicle control by assigning sprint tasks, tracking progress, and addressing blockers.',
        'Managed sprint goals, task estimates, burndown charts, and technical documentation to monitor deliverables and maintain alignment with Raytheon competition requirements and project milestones.',
      ],
    },
    {
      title: 'Koicha DTX',
      sub: 'Software Engineer',
      date: 'June 2025 – September 2025',
      place: 'Dallas, TX',
      bullets: [
        "Developed and maintained the business's website, updating it according to new events and information and creating a responsive page that brought in new customers.",
        'Collaborated with the business owner and partners to translate branding and marketing goals into functional website features.',
        'Landing page that increased online presence and search engine optimization, contributing to a 10% increase in customer turnout at pop-up events based on customer surveys.',
      ],
    },
  ],
  leadership: [
    {
      title: 'Society of Asian Scientists and Engineers',
      sub: 'House Leader',
      date: 'Aug 2025 – May 2026',
      place: 'Arlington, TX',
      bullets: [
        'Led a group of 20 students, fostering community and engagement by organizing monthly social and academic activities throughout the school year.',
        'Planned and coordinated group events including hiking, bowling, potlucks, and study sessions, managing scheduling and communication to encourage consistent participation.',
      ],
    },
  ],
};
