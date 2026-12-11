// @ts-nocheck

// Edit the schedule and registration destination here.
// Source of truth: incursion-2027-content.md & EVENT TIMELINE & MILESTONES ROADMAP
export const REGISTER_URL =
  process.env.NEXT_PUBLIC_REGISTER_URL ||
  'https://unstop.com/o/ZpWmr7H?lb=AmqFZlYX&utm_medium=Share&utm_source=online_coding_challenge&utm_campaign=Tejasnal6847';

export const TIMELINE = [
  {
    t: 'Round 0: Registration & Team Formation',
    phase: 'R1 · Registration',
    tag: 'No Fee',
    live: true,
    d: '11 Nov 26, 10:00 PM IST – 12 Dec 26, 10:00 PM IST',
    x: 'Free national student registration & team formation (2 to 4 members).',
    img: { f: 0 },
    ic: { f: 0, z: '420%', p: '4% 45%' },
  },
  {
    t: 'Round 1: PPT Submission',
    phase: 'R2 · Ideation',
    tag: 'Official PPT Template',
    live: true,
    d: '06 Dec 26, 10:00 PM IST – 20 Dec 26, 10:00 PM IST',
    x: 'Submit your solution PowerPoint presentation using the official PPT template only.',
    img: { f: 1 },
    ic: { f: 1, z: '420%', p: '56% 46%' },
  },
  {
    t: 'Online PPT Evaluation & Expert Review',
    phase: 'R3 · Shortlist',
    tag: 'Expert Review',
    live: false,
    d: '21 Dec 26, 10:00 PM IST – 26 Dec 26, 10:01 PM IST',
    x: 'Online evaluation by industry professionals and faculty judges on problem understanding & innovation.',
    img: { f: 2 },
    ic: { f: 2, z: '420%', p: '50% 50%' },
  },
  {
    t: 'Round 2: Working Prototype Submission',
    phase: 'R4 · Prototyping',
    tag: 'Working Demo',
    live: false,
    d: '27 Dec 26, 10:00 PM IST – 31 Dec 26, 10:01 PM IST',
    x: 'Shortlisted teams submit a 3–5 minute working prototype demo video & GitHub repository.',
    img: { f: 3 },
    ic: { f: 3, z: '420%', p: '50% 52%' },
  },
  {
    t: 'Online Prototype Evaluation & Technical Assessment',
    phase: 'R5 · Shortlist',
    tag: 'Technical Audit',
    live: false,
    d: '01 Jan 27, 10:00 PM IST – 05 Jan 27, 10:00 PM IST',
    x: 'In-depth technical assessment of submitted working prototypes and GitHub repositories.',
    img: { f: 1 },
    ic: { f: 1, z: '420%', p: '50% 50%' },
  },
  {
    t: 'Round 3: Grand Finale – 24-Hour National Hackathon',
    phase: 'R6 · Grand Finale',
    tag: '24H National Finale',
    live: false,
    d: '30 Jan 27, 09:00 AM IST – 31 Jan 27, 09:00 AM IST · DYPIT Campus, Pune',
    x: 'Selected finalist teams from across India compete in the 24-hour on-campus hackathon at DYPIT Pune.',
    img: { url: '/media/doom-throne.webp', z: '190%', p: '50% 58%' },
    ic: { url: '/media/doom-closeup.webp', z: '390%', p: '52% 38%' },
  },
];

export const STILLS = ["/media/timeline-1.webp", "/media/timeline-2.webp", "/media/timeline-3.webp", "/media/timeline-4.webp"];

export function imageStyle(image) {
  const sources = { w: '/media/doom-throne.webp', c: '/media/doom-closeup.webp' };
  return {
    backgroundImage: `url(${image.url || (image.f != null ? STILLS[image.f] : sources[image.s])})`,
    backgroundSize: image.z || (image.f != null ? '125%' : 'cover'),
    backgroundPosition: image.p || (image.f != null ? '0% 35%' : '50% 50%'),
  };
}

export function jag(seed) {
  let r = seed * 9301 + 49297; const R = () => (r = (r * 9301 + 49297) % 233280) / 233280, P = [];
  for (let i = 0; i <= 14; i++)P.push(`${(R() * 3).toFixed(1)}% ${(i * 100 / 14).toFixed(1)}%`);
  for (let i = 1; i <= 9; i++)P.push(`${(i * 100 / 9).toFixed(1)}% ${(100 - R() * 3).toFixed(1)}%`);
  for (let i = 13; i >= 0; i--)P.push(`${(100 - R() * 3).toFixed(1)}% ${(i * 100 / 14).toFixed(1)}%`);
  for (let i = 8; i >= 1; i--)P.push(`${(i * 100 / 9).toFixed(1)}% ${(R() * 3).toFixed(1)}%`);
  return `polygon(${P.join(',')})`
}
