/** Everything written on the home page. Edit the text here. */

export const tagline =
  'Senior software engineer in Pune, building AI and data systems for freight at Truckx.';

export const bio =
  'I’m a senior software engineer in Pune. At Truckx I build the backend, data and AI systems behind a freight platform for truck drivers and dispatchers, most recently an AI phone agent that answers broker calls, negotiates within set price limits and books loads. Before that I worked on lending and risk tools for small-business credit at Crediwatch. I care about systems that stay reliable and make people’s work easier.';

/** Add a full URL to turn that word in the bio into a link. */
export const bioLinks: Record<string, string> = {
  Truckx: '',
  Crediwatch: '',
};

export interface Role {
  title: string;
  company: string;
  place?: string;
  /** Shown exactly as written. */
  dates: string;
  /** Short label on the mobile time strip. */
  short: string;
  /** Drives the year counter while scrolling. Decimals are allowed; leave out `to` for the current role. */
  years: { from: number; to?: number };
  summary: string;
  points: string[];
}

/** Newest first. */
export const experience: Role[] = [
  {
    title: 'Senior Software Engineer',
    company: 'Truckx',
    place: 'Pune',
    dates: 'Now',
    short: 'Truckx · AI',
    // The promotion date isn't stated anywhere on the page. 2024.5 only splits the scroll between the two Truckx roles.
    years: { from: 2024.5 },
    summary:
      'I build AI helpers for truckers, including a phone agent that answers broker calls and books loads, so carriers don’t lose work to missed calls.',
    points: [
      'The agent negotiates only within set price limits, with safeguards against wrong quotes, false confirmations and double-booking a truck.',
      'It replies fast enough to feel like a real conversation, in under 300 milliseconds.',
      'An email reader I built turns brokers’ emails into bookable loads in under 3 seconds: 2.5 million+ loads captured in 15 months.',
    ],
  },
  {
    title: 'Software Engineer (Backend)',
    company: 'Truckx',
    place: 'Pune',
    dates: 'From Jan 2023',
    short: 'Truckx · Backend',
    years: { from: 2023, to: 2024.5 },
    summary:
      'I built the systems that gather freight jobs from many sources and keep fleet data in sync, so people can find and act on loads quickly.',
    points: [
      'Started the service that takes in 50,000+ freight loads a day and makes them searchable.',
      'Kept drivers, trucks and locations in sync across 7 tracking providers and 300+ fleets.',
      'When a reporting database failed, moved 1 billion+ rows to a new one (BigQuery) and kept reports running.',
    ],
  },
  {
    title: 'Associate Product Engineer (Backend)',
    company: 'Crediwatch',
    place: 'Bengaluru',
    dates: 'Dec 2021 — Dec 2022',
    short: 'Crediwatch',
    years: { from: 2021.9, to: 2022.9 },
    summary:
      'I worked on a lending platform that helps banks decide how much credit to give small businesses.',
    points: [
      'Built pipelines that gather companies’ financial data for analysis.',
      'Built early-warning risk signals so banks could spot lending problems sooner.',
      'Moved older services to simpler, faster Python services on AWS.',
    ],
  },
  {
    title: 'B.Tech, Computer Science & IT',
    company: 'IET, MJP Rohilkhand University',
    dates: '2018 — 2022',
    short: 'Studying',
    years: { from: 2018, to: 2021.9 },
    summary: 'Studied computer science and information technology, alongside competitive programming.',
    points: [
      'Solved 1,200+ algorithm problems across CodeChef, Codeforces and others.',
      'Google Hash Code all-India rank 632; CodeChef rating 1710.',
      'Graduated with a GPA of 8.19 / 10.',
    ],
  },
];

export interface Project {
  name: string;
  description: string;
  /** Full URL. The project becomes a link once this is filled in. */
  url: string;
}

export const projects: Project[] = [
  {
    name: '8Bends',
    description:
      'Shows brands how visible they are in AI answers from ChatGPT, Gemini, Perplexity and Claude, and how they compare to competitors.',
    url: '',
  },
  {
    name: '36parts',
    description:
      'Helps buyers find spare parts for heavy-duty equipment, with 1,000+ active users a month.',
    url: '',
  },
];
