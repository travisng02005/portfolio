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
  email: 'you@example.com',
  github: 'https://github.com/your-username',
  linkedin: 'https://linkedin.com/in/your-username',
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
