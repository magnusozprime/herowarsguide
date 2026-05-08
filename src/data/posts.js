// src/data/posts.js

export const NEWS_TABS = [
  { key: 'all',    label: 'All',    slug: 'all' },
  { key: 'guides', label: 'Guides', slug: 'guides' },
  { key: 'news',   label: 'News',   slug: 'news' },
  { key: 'events', label: 'Events', slug: 'events' },
  { key: 'tier',   label: 'Tier Lists', slug: 'tier' },
];

export const POSTS = [
  { id: 1, slug: 'drayne-meta-team-guide',     title: 'Drayne Meta Team Guide — Best Teams & Synergies',           category: 'Guides', cat_slug: 'guides', excerpt: 'Drayne has shaken up the meta. Here are the best team compositions to run her in both PvP and PvE.',              date: '1 May 2026',  image: null },
  { id: 2, slug: 'drayne-talisman-guide',      title: 'Drayne Talisman Guide: Rebirth vs Swordmaster',             category: 'Guides', cat_slug: 'guides', excerpt: 'A full breakdown of both talisman options for Drayne — which one you should choose and why.',                    date: '28 April 2026', image: null },
  { id: 3, slug: 'byrna-synergy-guide',        title: 'Byrna Best Synergy Heroes & Counter Guide',                  category: 'Guides', cat_slug: 'guides', excerpt: "Everything you need to know about Byrna's best team partners, pet choices, and how to counter her.",              date: '22 April 2026', image: null },
  { id: 4, slug: 'jade-flame-skins',           title: 'Jade Flame Skins — Morrigan, Electra, Drayne, Tempus',      category: 'News',   cat_slug: 'news',   excerpt: "The Jade Flame event is live. Here's a full breakdown of every new skin and whether they're worth it.",           date: '18 April 2026', image: null },
  { id: 5, slug: 'lumira-titan-guide',         title: 'Lumira Titan Guide — Skills, Artifacts & Best Teams',       category: 'Guides', cat_slug: 'guides', excerpt: "The ultimate breakdown of Lumira the Light Titan — skills, best artifact setup, and best hero partners.",         date: '12 April 2026', image: null },
  { id: 6, slug: 'alecto-build-guide',         title: 'Alecto Build & Team Guide for Dominion Era',                category: 'Guides', cat_slug: 'guides', excerpt: "Alecto is a powerhouse warrior. Here's the optimal build, glyph priorities, and team setups.",                  date: '8 April 2026',  image: null },
];

export const EVENTS = [
  { id: 1, slug: 'jade-flame-event',          title: 'Jade Flame Event',           type: 'Skin Event',   endDate: '2026-05-20T00:00:00Z', image: null },
  { id: 2, slug: 'wardens-of-time-season',    title: 'Wardens of Time Season',     type: 'Season',       endDate: '2026-05-31T00:00:00Z', image: null },
  { id: 3, slug: 'ancient-awakening',         title: 'Ancient Awakening',          type: 'Resource',     endDate: '2026-05-15T00:00:00Z', image: null },
  { id: 4, slug: 'cosmic-battle-chest',       title: 'Cosmic Battle Chest',        type: 'Limited',      endDate: '2026-05-12T00:00:00Z', image: null },
];
