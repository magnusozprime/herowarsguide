// src/data/posts.js
// Static posts — replace with API/CMS calls later if needed

export const POSTS = [
  {
    id: 1,
    slug: 'lumira-best-team',
    title: 'Lumira Best Team Guide — Dominion Era',
    excerpt: 'The definitive guide to building the best team around Lumira, the light titan summoner.',
    category: 'Guides',
    date: '2025-04-20',
    author: 'Olympus Alliance',
    img: null,
    featured: true,
  },
  {
    id: 2,
    slug: 'drayne-meta-team',
    title: 'Drayne Meta Team Guide 2025',
    excerpt: 'Why Drayne is dominating the current meta and exactly how to build around her.',
    category: 'Guides',
    date: '2025-04-15',
    author: 'Olympus Alliance',
    img: null,
    featured: true,
  },
  {
    id: 3,
    slug: 'hero-wars-tier-list',
    title: 'Hero Wars Web Tier List — April 2025',
    excerpt: 'Updated tier list covering every hero in the Dominion Era meta.',
    category: 'Tier List',
    date: '2025-04-10',
    author: 'Olympus Alliance',
    img: null,
    featured: false,
  },
  {
    id: 4,
    slug: 'byrna-best-synergy',
    title: 'Byrna Best Synergy Heroes',
    excerpt: 'Complete synergy breakdown for Byrna — who to pair her with and why.',
    category: 'Guides',
    date: '2025-04-05',
    author: 'Olympus Alliance',
    img: null,
    featured: false,
  },
  {
    id: 5,
    slug: 'jade-flame-event',
    title: 'Jade Flame Event Guide — Full Breakdown',
    excerpt: 'Everything you need to know about the Jade Flame event, rewards, and strategy.',
    category: 'Events',
    date: '2025-03-28',
    author: 'Olympus Alliance',
    img: null,
    featured: false,
  },
  {
    id: 6,
    slug: 'corvus-counters',
    title: 'How to Counter Corvus in Hero Wars',
    excerpt: 'The best heroes and strategies to counter the Corvus tank meta.',
    category: 'Guides',
    date: '2025-03-20',
    author: 'Olympus Alliance',
    img: null,
    featured: false,
  },
];

export const CATEGORIES = [...new Set(POSTS.map(p => p.category))].sort();

export const getPostBySlug   = (slug) => POSTS.find(p => p.slug === slug);
export const getPostsByCategory = (cat) => POSTS.filter(p => p.category === cat);
export const getFeaturedPosts   = ()    => POSTS.filter(p => p.featured);
