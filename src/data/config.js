// src/data/config.js

export const SITE = {
  name:        'Hero Wars Guide',
  tagline:     'The Ultimate Community Resource',
  description: 'Hero Wars Calendar, News, Hero Guides, Tier Lists & more — updated daily.',
  url:         'https://herowarsguide.com',
  discord:     'https://discord.gg/wtWb9U4',
  youtube:     '',
  playUrl:     'https://herowars.com/',
  playLabel:   'Play Free',
};

export const NAV = [
  {
    label: 'Heroes',
    path:  '/heroes',
    children: [
      { label: 'All Heroes', path: '/heroes' },
      { label: 'Titans',     path: '/titans' },
      { label: 'Pets',       path: '/pets' },
    ],
  },
  { label: 'Tier List', path: '/tier-list' },
  { label: 'Events',    path: '/events' },
  { label: 'Guides',    path: '/guides' },
  { label: 'News',      path: '/news' },
  { label: 'Items',     path: '/items' },
];

export const FOOTER_COLS = [
  {
    title: 'Heroes',
    links: [
      { label: 'All Heroes', path: '/heroes' },
      { label: 'Tier List',  path: '/tier-list' },
      { label: 'Titans',     path: '/titans' },
      { label: 'Pets',       path: '/pets' },
    ],
  },
  {
    title: 'Guides',
    links: [
      { label: 'All Guides', path: '/guides' },
      { label: 'Events',     path: '/events' },
      { label: 'News',       path: '/news' },
      { label: 'Items',      path: '/items' },
    ],
  },
  {
    title: 'Site',
    links: [
      { label: 'About',          path: '/about' },
      { label: 'Contact',        path: '/contact' },
      { label: 'Privacy Policy', path: '/privacy' },
      { label: 'Disclaimer',     path: '/disclaimer' },
    ],
  },
];
