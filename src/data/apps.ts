import downloadCounts from './download-counts.json';

const countsBySlug: Record<string, { display: string }> = downloadCounts;
const getDownloadCount = (slug: string, fallback = '0') => countsBySlug[slug]?.display ?? fallback;

export type AppProject = {
  slug: string;
  name: string;
  eyebrow: string;
  /** The app's own colour (from its icon and store screenshots) and a deep shade of it for backgrounds. */
  accent: string;
  accentDeep: string;
  shortDescription: string;
  description: string;
  icon: string;
  screenshots: string[];
  status: string;
  downloads: string;
  highlights: string[];
  detailHighlights: string[];
  links: {
    label: string;
    href: string;
  }[];
};

export const apps: AppProject[] = [
  {
    slug: 'pgnify',
    name: 'Pgnify: Chess Analysis & Stats',
    eyebrow: 'Local chess analysis',
    accent: '#f5b83d',
    accentDeep: '#5b2a86',
    shortDescription:
      'Review your games on your device, practice your own mistakes, and explore top players.',
    description:
      'Pgnify turns Chess.com games and PGN files into private, on-device analysis with the Arasan chess engine. Find the moves that cost you, see the engine’s top lines, practice the positions you got wrong, track your accuracy over time, and explore the world’s titled players on iPhone, iPad, and Android.',
    icon: '/assets/pgnify/icon.png',
    screenshots: [
      '/assets/pgnify/screenshot-1-v2.png',
      '/assets/pgnify/screenshot-2-v2.png',
      '/assets/pgnify/screenshot-3-v2.png'
    ],
    status: 'Available on iOS and Android',
    downloads: getDownloadCount('pgnify', '1+'),
    highlights: ['Local engine', 'Practice mistakes', 'Accuracy trend', 'Player stats'],
    detailHighlights: [
      'Sync a public Chess.com username or import a PGN, with no Chess.com password and no account.',
      'Analyze games privately on your device: move ratings, an evaluation bar, the engine’s top lines, and Explore mode.',
      'Practice positions from your own mistakes, follow your accuracy and recurring weaknesses, and browse titled players’ ratings and recent games.'
    ],
    links: [
      {
        label: 'App Store',
        href: 'https://apps.apple.com/us/app/pgnify-chess-analysis-stats/id6823058069'
      },
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.restart.chesscoach'
      },
      {
        label: 'Galaxy Store',
        href: 'https://galaxystore.samsung.com/detail/com.restart.chesscoach'
      }
    ]
  },
  {
    slug: 'nyc-government-jobs',
    name: 'NYC Government Job Tracker',
    eyebrow: 'NYC job search',
    accent: '#f97316',
    accentDeep: '#7c2d12',
    shortDescription: 'Search, save, filter, and track New York City government job opportunities.',
    description:
      'NYC Government Job Tracker helps job seekers explore New York City government openings with focused filters, saved jobs, hiring insights, alerts, reminders, and optional cloud sync.',
    icon: '/assets/nyc-government-jobs/icon-v3.png',
    screenshots: [
      '/assets/nyc-government-jobs/screenshot-1-v2.png',
      '/assets/nyc-government-jobs/screenshot-2-v2.png',
      '/assets/nyc-government-jobs/screenshot-3-v2.png'
    ],
    status: 'Available on iOS and Android',
    downloads: getDownloadCount('nyc-government-jobs', '10+'),
    highlights: ['Focused filters', 'Job alerts', 'Saved jobs', 'Hiring insights'],
    detailHighlights: [
      'Search NYC government openings by keyword, agency, location, career level, salary, posting date, and more.',
      'Save jobs and searches, create alerts, and set reminders for opportunities that are closing soon.',
      'Explore hiring trends and work locations using current NYC Open Data.'
    ],
    links: [
      {
        label: 'App Store',
        href: 'https://apps.apple.com/us/app/nyc-government-job-tracker/id6791472621'
      },
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.restart.nycjobs'
      },
      {
        label: 'Galaxy Store',
        href: 'https://galaxystore.samsung.com/detail/com.restart.nycjobs'
      }
    ]
  },
  {
    slug: 'gsa-auction-finder',
    name: 'USA Federal Auction Tracker',
    eyebrow: 'Federal auction discovery',
    accent: '#f43f5e',
    accentDeep: '#7f1d1d',
    shortDescription: 'Search, save, compare, and monitor public GSA auction listings.',
    description:
      'USA Federal Auction Tracker helps buyers discover public GSA Auctions listings, search and filter by category, state, bid, deadline, agency, and nearby ZIP area, then save listings, compare options, and open the official listing to bid or buy.',
    icon: '/assets/gsa-auction-finder/icon-v2.png',
    screenshots: [
      '/assets/gsa-auction-finder/screenshot-1-v2.png',
      '/assets/gsa-auction-finder/screenshot-2-v2.png',
      '/assets/gsa-auction-finder/screenshot-3-v2.png'
    ],
    status: 'Available on iOS and Android',
    downloads: getDownloadCount('gsa-auction-finder', '1+'),
    highlights: ['Auction search', 'Saved listings', 'Comparisons', 'Alerts'],
    detailHighlights: [
      'Search public GSA Auctions listings with filters for category, state, status, bid range, ending window, bidders, agency, reserve details, and ZIP-area distance.',
      'Save listings, personal notes, searches, and ZIP locations locally, then compare auction details side by side.',
      'Use best-effort daily alerts, notification health, official listing links, and Pro options for more alerts and an ad-free experience.'
    ],
    links: [
      {
        label: 'App Store',
        href: 'https://apps.apple.com/us/app/usa-federal-auction-tracker/id6818754981'
      },
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.restart.gsaauctionfinder'
      },
      {
        label: 'Galaxy Store',
        href: 'https://galaxystore.samsung.com/detail/com.restart.gsaauctionfinder'
      }
    ]
  },
  {
    slug: 'gsa-per-diem',
    name: 'US Per Diem Rates & Calculator',
    eyebrow: 'Travel rate lookup',
    accent: '#10b981',
    accentDeep: '#064e3b',
    shortDescription: 'Look up GSA per diem rates and generate travel expense reports.',
    description:
      'US Per Diem helps travelers look up GSA lodging and meals and incidental expense rates by fiscal year, state, city, county, or ZIP code, then generate per diem expense reports for trips.',
    icon: '/assets/gsa-per-diem/icon.png',
    screenshots: [
      '/assets/gsa-per-diem/screenshot-1-v5.png',
      '/assets/gsa-per-diem/screenshot-2-v5.png',
      '/assets/gsa-per-diem/screenshot-3-v5.png'
    ],
    status: 'Available on iOS and Android',
    downloads: getDownloadCount('gsa-per-diem', '1K+'),
    highlights: ['GSA rates', 'Trip reports', 'M&IE breakdowns', 'Favorites'],
    detailHighlights: [
      'Look up GSA per diem rates by fiscal year, state, city, county, or ZIP code.',
      'Review lodging rates, meals and incidental expenses, and first and last day calculations.',
      'Generate per diem expense reports for travel dates using current GSA rate data.'
    ],
    links: [
      {
        label: 'App Store',
        href: 'https://apps.apple.com/us/app/gsa-per-diem/id6779188397'
      },
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.restart.gsaperdiem'
      },
      {
        label: 'Galaxy Store',
        href: 'https://galaxystore.samsung.com/detail/com.restart.gsaperdiem'
      }
    ]
  },
  {
    slug: 'usajobs',
    name: 'USAJobs - Federal Job Tracker',
    eyebrow: 'Federal job search',
    accent: '#3b82f6',
    accentDeep: '#1e2f6b',
    shortDescription: 'Search, save, filter, and track federal job opportunities with alerts that keep you moving.',
    description:
      'USAJobs helps job seekers explore federal openings with focused filters, saved jobs, alert digests, synced activity, and reminders for jobs that are closing soon.',
    icon: '/assets/usajobs/icon.png',
    screenshots: [
      '/assets/usajobs/screenshot-1-v4.png',
      '/assets/usajobs/screenshot-2-v4.png',
      '/assets/usajobs/screenshot-3-v4.png'
    ],
    status: 'Available on iOS and Android',
    downloads: getDownloadCount('usajobs', '1K+'),
    highlights: ['Advanced filters', 'Job alerts', 'Saved jobs', 'Cloud sync'],
    detailHighlights: [
      'Build precise federal job searches with location, agency, schedule, pay, remote, and hiring path filters.',
      'Save jobs and searches so signed-in users can continue across devices.',
      'Get alert notifications with the newest matching jobs ready to review.'
    ],
    links: [
      {
        label: 'App Store',
        href: 'https://apps.apple.com/us/app/usajobs-federal-job-tracker/id6771679907'
      },
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.restart.usajobs'
      },
      {
        label: 'Galaxy Store',
        href: 'https://galaxystore.samsung.com/detail/com.restart.usajobs'
      }
    ]
  },
  {
    slug: 'iss-tracker',
    name: 'ISS Tracker: Live Map & Passes',
    eyebrow: 'Space station tracking',
    accent: '#38bdf8',
    accentDeep: '#1e3a8a',
    shortDescription: 'Track the International Space Station and see upcoming visible passes from your location.',
    description:
      'ISS Tracker gives space fans a clear way to follow the station, explore current position data, and plan when to look up for visible passes.',
    icon: '/assets/iss-tracker/icon.png',
    screenshots: [
      '/assets/iss-tracker/screenshot-1-v4.png',
      '/assets/iss-tracker/screenshot-2-v4.png',
      '/assets/iss-tracker/screenshot-3-v4.png'
    ],
    status: 'Available on iOS and Android',
    downloads: getDownloadCount('iss-tracker', '10K+'),
    highlights: ['Live tracking', 'Visible passes', 'Location aware', 'Space details'],
    detailHighlights: [
      'Follow the International Space Station with an interface designed around quick, readable tracking.',
      'Check pass timing and viewing context from your current location.',
      'Learn more about the station with supporting mission and astronaut details.'
    ],
    links: [
      {
        label: 'App Store',
        href: 'https://apps.apple.com/us/app/iss-tracker-orbit-passes/id6803000019'
      },
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.restart.spacestationtracker'
      },
      {
        label: 'Galaxy Store',
        href: 'https://galaxystore.samsung.com/detail/com.restart.spacestationtracker'
      }
    ]
  }
];

/**
 * All Square has its legal and support pages here before launch, but no card or app page yet:
 * it isn't in `apps`, so the home page, totals and app pages leave it out.
 */
export const allSquare: AppProject = {
  slug: 'all-square',
  name: 'All Square: Split Group Costs',
  eyebrow: 'Group expenses',
  accent: '#e07a5f',
  accentDeep: '#1b2f5b',
  shortDescription: 'Split costs with friends and see who owes whom.',
  description: 'All Square turns a pile of shared expenses into a few clear payments.',
  icon: '/assets/all-square/icon.svg',
  screenshots: [],
  status: 'Coming soon',
  downloads: '0',
  highlights: [],
  detailHighlights: [],
  links: []
};

/** Salsa Beat, before launch: not in `apps`, so its pages exist without a home-page card. */
export const salsaBeat: AppProject = {
  slug: 'salsa-beat',
  name: 'Salsa Beat: Count the Music',
  eyebrow: 'Salsa practice',
  accent: '#e8453c',
  accentDeep: '#3b0d1a',
  shortDescription: 'Find the 1 in salsa songs, learn steps in 3D and train your ear with games.',
  description:
    'Salsa Beat listens to the salsa music around you and shows the count, 1 to 8, so you always know where the 1 is.',
  icon: '/assets/salsa-beat/icon.svg',
  screenshots: [],
  status: 'Coming soon',
  downloads: '0',
  highlights: [],
  detailHighlights: [],
  links: []
};

export function getAppBySlug(slug: string) {
  return apps.find((app) => app.slug === slug);
}

/** Download display strings ("10K+", "1M+", "0") as a number, for sorting and totals. */
export function getDownloadValue(downloads: string) {
  const normalized = downloads.trim().toUpperCase().replace('+', '');
  const multiplier = normalized.endsWith('K') ? 1_000 : normalized.endsWith('M') ? 1_000_000 : 1;
  return Number.parseFloat(normalized.replace(/[KM]/g, '')) * multiplier;
}

/**
 * How an app's store status is shown on cards and its page: "Coming soon" before launch, "New"
 * while it has fewer than 100 downloads, and the download count after that.
 */
export function getAvailability(app: AppProject) {
  const downloads = getDownloadValue(app.downloads);
  if (downloads === 0) return { tone: 'soon', badge: 'Coming soon', value: 'Coming soon', label: 'Store launch' };
  if (downloads < 100) return { tone: 'new', badge: 'New', value: 'New', label: 'On the stores' };
  return { tone: 'live', badge: `${app.downloads} downloads`, value: app.downloads, label: 'Downloads' };
}

/** CSS custom properties that colour a page or tile in an app's own accent. */
export function accentStyle(app: AppProject) {
  return `--app: ${app.accent}; --app-deep: ${app.accentDeep};`;
}

/** Download value as the short display used across the site ("16K+"). */
export function formatDownloads(value: number) {
  if (value >= 1_000_000) return `${Math.floor(value / 1_000_000)}M+`;
  if (value >= 1_000) return `${Math.floor(value / 1_000)}K+`;
  return `${value}+`;
}

/** Apps by downloads, most first; the first is the home page's featured app. */
export const appsByDownloads = [...apps].sort((a, b) => getDownloadValue(b.downloads) - getDownloadValue(a.downloads));

export const totalDownloads = formatDownloads(apps.reduce((sum, app) => sum + getDownloadValue(app.downloads), 0));

/** "iPhone · Android" from an app's store links. */
export function platforms(app: AppProject) {
  const names = new Set(app.links.map((link) => (link.label === 'App Store' ? 'iPhone' : 'Android')));
  return [...names].join(' · ');
}
