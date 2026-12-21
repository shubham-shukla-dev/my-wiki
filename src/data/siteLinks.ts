export const SECTION_ICON_PATHS = {
  overview:
    'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1v-9.5Z',
  topics:
    'M4 5.5A1.5 1.5 0 0 1 5.5 4h5a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 1-1.5 1.5h-5A1.5 1.5 0 0 1 4 10.5v-5Zm9 0A1.5 1.5 0 0 1 14.5 4h5A1.5 1.5 0 0 1 21 5.5v5a1.5 1.5 0 0 1-1.5 1.5h-5a1.5 1.5 0 0 1-1.5-1.5v-5Zm-9 9A1.5 1.5 0 0 1 5.5 13h5a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 1-1.5 1.5h-5A1.5 1.5 0 0 1 4 19.5v-5Zm9 0A1.5 1.5 0 0 1 14.5 13h5a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 1-1.5 1.5h-5a1.5 1.5 0 0 1-1.5-1.5v-5Z',
  logic:
    'M12 3a6 6 0 0 0-3.5 10.9c.6.45 1 1.15 1 1.9V17h5v-1.2c0-.75.4-1.45 1-1.9A6 6 0 0 0 12 3Zm-2.5 17h5m-4 2h3',
  questions:
    'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2m-6 9 2 2 4-4',
  patterns:
    'M16 18l6-6-6-6M8 6l-6 6 6 6M14.5 4l-5 16',
  roadmap:
    'M4 19 8.5 14l3.5 3.5L16.5 10 20 13.5M4 5h16M4 5v14',
  portfolio:
    'M12 21c4.97 0 9-4.03 9-9s-4.03-9-9-9-9 4.03-9 9 4.03 9 9 9Zm0-18c2.2 2.5 3.5 5.6 3.5 9s-1.3 6.5-3.5 9m0-18c-2.2 2.5-3.5 5.6-3.5 9s1.3 6.5 3.5 9M3.5 9h17m-17 6h17',
} as const;

export const SITE_META = {
  brand: 'DSA Atlas',
  subtitle: 'Understanding & Practice Wiki',
  owner: 'Shubham Shukla',
  portfolioUrl: 'https://shubham-shukla-dev.github.io/chronicles/',
  email: 'shubh.tan.shukla.2002@gmail.com',
} as const;

export const SOCIAL_PROFILES = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/shubham-shukla-dev',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/shukla-shubh',
  },
  {
    id: 'codeforces',
    label: 'Codeforces',
    href: 'https://codeforces.com/profile/Avyukt',
  },
  {
    id: 'gfg',
    label: 'GFG',
    href: 'https://www.geeksforgeeks.org/profile/shubham_shukla?tab=activity',
  },
] as const;
