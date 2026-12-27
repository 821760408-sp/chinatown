/**
 * Every region (sub-project) of the site. This list drives the front door and /sitemap/.
 * To add a region: create src/pages/<slug>/ using RegionLayout, then add an entry here.
 */

export type RegionStatus = 'new' | 'updated' | 'construction' | 'none';

export interface Theme {
  bg: string;
  tile?: string;
  fg: string;
  panelBg: string;
  panelFg: string;
  titlebar: string;
  titlebarFg: string;
  link: string;
  linkVisited: string;
  bannerFg: string;
  bannerShadow: string;
  crumbLink: string;
  metaFg: string;
}

export interface Region {
  slug: string;
  title: string;
  tagline: string;
  blurb: string;
  icon: string;
  status: RegionStatus;
  updated?: string;
  theme: Theme;
}

/** The front door: Win98 teal desktop. */
export const frontDoorTheme: Theme = {
  bg: '#008080',
  fg: '#ffffff',
  panelBg: '#ffffff',
  panelFg: '#000000',
  titlebar: 'linear-gradient(90deg, #000080, #1084d0)',
  titlebarFg: '#ffffff',
  link: '#0000ee',
  linkVisited: '#551a8b',
  bannerFg: '#ffff00',
  bannerShadow: '#000000',
  crumbLink: '#ffffff',
  metaFg: '#555555',
};

export const regions: Region[] = [
  {
    slug: 'music-2026',
    title: '2026 Music Retro',
    tagline: 'records that stayed, sounds that haunted', 
    blurb: 'The records that stayed with me this year, and what they left behind.',
    icon: '♫',
    status: 'new',
    theme: {
      bg: '#07010f',
      tile: 'tiles/kpt-nebula.svg', 
      fg: '#cfc4f5',
      panelBg: '#140826',
      panelFg: '#e3d5b8',
      titlebar:
        'linear-gradient(90deg, #1a0533, #4b0082 30%, #0f4c5c 55%, #7b1e5a 80%, #2a0a4a)',
      titlebarFg: '#f0eaff',
      link: '#5ff2d0',
      linkVisited: '#ff7ad9',
      bannerFg: '#e8e8ff',
      bannerShadow: '#4b0082',
      crumbLink: '#9be8ff',
      metaFg: '#a58fd0',
    },
  },
  {
    slug: 'work',
    title: 'Work',
    tagline: 'portfolio',
    blurb: 'Selected projects and case studies.',
    icon: '▣',
    status: 'construction',
    theme: {
      bg: '#d8cfb8',
      tile: 'tiles/paper.svg',
      fg: '#000000',
      panelBg: '#fffdf5',
      panelFg: '#000000',
      titlebar: 'linear-gradient(90deg, #5a3e1b, #a0743c)',
      titlebarFg: '#ffffff',
      link: '#0000ee',
      linkVisited: '#551a8b',
      bannerFg: '#5a3e1b',
      bannerShadow: '#ffffff',
      crumbLink: '#000080',
      metaFg: '#5f5544',
    },
  },
  {
    slug: 'writing',
    title: 'Writing',
    tagline: 'essays & notes',
    blurb: 'Longer thoughts, notes, and the occasional rant.',
    icon: '✎',
    status: 'construction',
    theme: {
      bg: '#f4ecd8',
      tile: 'tiles/lines.svg',
      fg: '#000000',
      panelBg: '#ffffff',
      panelFg: '#000000',
      titlebar: 'linear-gradient(90deg, #800000, #c04040)',
      titlebarFg: '#ffffff',
      link: '#0000ee',
      linkVisited: '#551a8b',
      bannerFg: '#800000',
      bannerShadow: '#ffffff',
      crumbLink: '#800000',
      metaFg: '#666666',
    },
  },
  {
    slug: 'lab',
    title: 'The Lab',
    tagline: 'small web apps',
    blurb: 'Little tools and experiments that run in your browser.',
    icon: '⚗',
    status: 'construction',
    theme: {
      bg: '#000000',
      tile: 'tiles/grid.svg',
      fg: '#00ff00',
      panelBg: '#0a0a0a',
      panelFg: '#ccffcc',
      titlebar: 'linear-gradient(90deg, #003300, #008000)',
      titlebarFg: '#ffffff',
      link: '#00ffff',
      linkVisited: '#ff99ff',
      bannerFg: '#00ff00',
      bannerShadow: '#003300',
      crumbLink: '#00ffff',
      metaFg: '#66aa66',
    },
  },
];

export function getRegion(slug: string): Region {
  const region = regions.find((r) => r.slug === slug);
  if (!region) throw new Error(`Unknown region: ${slug}`);
  return region;
}

/** "What's new" log on the front door, newest first. */
export const updates: { date: string; text: string; href?: string }[] = [
  { date: '10/18/2026', text: 'Site redesigned. Welcome to the new old web!' },
  { date: '10/18/2026', text: '2026 Music Retro is up (still filling it in).', href: '/music-2026/' },
  { date: '10/18/2026', text: 'Site launched.' },
];
