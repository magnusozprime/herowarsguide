// src/data/heroes.js
// Central hero database — add/edit heroes here

export const HEROES = [
  { id: 1,  name: 'Astaroth',  role: 'Tank',      faction: 'Archdemon', tier: 'S', stat: 'Strength',     stone: 'Soul Stone',    img: null },
  { id: 2,  name: 'Martha',    role: 'Healer',     faction: 'Highlander',tier: 'S', stat: 'Intelligence', stone: 'Soul Stone',    img: null },
  { id: 3,  name: 'Jorgen',    role: 'Support',    faction: 'Undead',    tier: 'S', stat: 'Intelligence', stone: 'Soul Stone',    img: null },
  { id: 4,  name: 'Celeste',   role: 'Healer',     faction: 'Celestial', tier: 'S', stat: 'Intelligence', stone: 'Soul Stone',    img: null },
  { id: 5,  name: "K'arkh",    role: 'Warrior',    faction: 'Dominion',  tier: 'S', stat: 'Agility',      stone: 'Soul Stone',    img: null },
  { id: 6,  name: 'Corvus',    role: 'Tank',       faction: 'Archdemon', tier: 'S', stat: 'Strength',     stone: 'Soul Stone',    img: null },
  { id: 7,  name: 'Nebula',    role: 'Support',    faction: 'Celestial', tier: 'S', stat: 'Intelligence', stone: 'Soul Stone',    img: null },
  { id: 8,  name: 'Orion',     role: 'Mage',       faction: 'Celestial', tier: 'S', stat: 'Intelligence', stone: 'Soul Stone',    img: null },
  { id: 9,  name: 'Fox',       role: 'Assassin',   faction: 'Elves',     tier: 'A', stat: 'Agility',      stone: 'Soul Stone',    img: null },
  { id: 10, name: 'Helios',    role: 'Mage',       faction: 'Celestial', tier: 'A', stat: 'Intelligence', stone: 'Soul Stone',    img: null },
  { id: 11, name: 'Dorian',    role: 'Healer',     faction: 'Undead',    tier: 'A', stat: 'Intelligence', stone: 'Soul Stone',    img: null },
  { id: 12, name: 'Andvari',   role: 'Tank',       faction: 'Northerners',tier:'A', stat: 'Strength',     stone: 'Soul Stone',    img: null },
  { id: 13, name: 'Ishmael',   role: 'Warrior',    faction: 'Highlander',tier: 'A', stat: 'Agility',      stone: 'Soul Stone',    img: null },
  { id: 14, name: 'Lian',      role: 'Support',    faction: 'Elves',     tier: 'A', stat: 'Intelligence', stone: 'Soul Stone',    img: null },
  { id: 15, name: 'Maya',      role: 'Healer',     faction: 'Northerners',tier:'A', stat: 'Intelligence', stone: 'Soul Stone',    img: null },
  { id: 16, name: 'Artemis',   role: 'Marksman',   faction: 'Elves',     tier: 'A', stat: 'Agility',      stone: 'Soul Stone',    img: null },
  { id: 17, name: 'Alvanor',   role: 'Support',    faction: 'Elves',     tier: 'A', stat: 'Intelligence', stone: 'Soul Stone',    img: null },
  { id: 18, name: 'Sebastian', role: 'Support',    faction: 'Undead',    tier: 'A', stat: 'Intelligence', stone: 'Soul Stone',    img: null },
  { id: 19, name: 'Tristan',   role: 'Warrior',    faction: 'Highlander',tier: 'B', stat: 'Strength',     stone: 'Soul Stone',    img: null },
  { id: 20, name: 'Markus',    role: 'Tank',       faction: 'Highlander',tier: 'B', stat: 'Strength',     stone: 'Soul Stone',    img: null },
  { id: 21, name: 'Thea',      role: 'Healer',     faction: 'Highlander',tier: 'B', stat: 'Intelligence', stone: 'Soul Stone',    img: null },
  { id: 22, name: 'Ginger',    role: 'Marksman',   faction: 'Highlander',tier: 'B', stat: 'Agility',      stone: 'Soul Stone',    img: null },
  { id: 23, name: 'Arachne',   role: 'Mage',       faction: 'Dominion',  tier: 'B', stat: 'Intelligence', stone: 'Soul Stone',    img: null },
  { id: 24, name: 'Ziri',      role: 'Tank',       faction: 'Dominion',  tier: 'B', stat: 'Strength',     stone: 'Soul Stone',    img: null },
  { id: 25, name: 'Lysander',  role: 'Warrior',    faction: 'Celestial', tier: 'B', stat: 'Strength',     stone: 'Soul Stone',    img: null },
  { id: 26, name: 'Aurora',    role: 'Tank',       faction: 'Northerners',tier:'B', stat: 'Strength',     stone: 'Soul Stone',    img: null },
  { id: 27, name: 'Morrigan',  role: 'Mage',       faction: 'Archdemon', tier: 'B', stat: 'Intelligence', stone: 'Soul Stone',    img: null },
  { id: 28, name: 'Drayne',    role: 'Warrior',    faction: 'Elves',     tier: 'B', stat: 'Agility',      stone: 'Soul Stone',    img: null },
  { id: 29, name: 'Electra',   role: 'Mage',       faction: 'Highlander',tier: 'B', stat: 'Intelligence', stone: 'Soul Stone',    img: null },
  { id: 30, name: 'Tempus',    role: 'Support',    faction: 'Celestial', tier: 'B', stat: 'Intelligence', stone: 'Soul Stone',    img: null },
  { id: 31, name: 'Daredevil', role: 'Warrior',    faction: 'Highlander',tier: 'C', stat: 'Agility',      stone: 'Soul Stone',    img: null },
  { id: 32, name: 'Chabba',    role: 'Tank',       faction: 'Dominion',  tier: 'C', stat: 'Strength',     stone: 'Soul Stone',    img: null },
  { id: 33, name: 'Yasmine',   role: 'Marksman',   faction: 'Elves',     tier: 'C', stat: 'Agility',      stone: 'Soul Stone',    img: null },
  { id: 34, name: 'Isaac',     role: 'Tank',       faction: 'Northerners',tier:'C', stat: 'Strength',     stone: 'Soul Stone',    img: null },
  { id: 35, name: 'Alecto',    role: 'Warrior',    faction: 'Archdemon', tier: 'C', stat: 'Agility',      stone: 'Soul Stone',    img: null },
  { id: 36, name: 'Byrna',     role: 'Support',    faction: 'Northerners',tier:'A', stat: 'Intelligence', stone: 'Soul Stone',    img: null },
  { id: 37, name: 'Guus',      role: 'Mage',       faction: 'Dominion',  tier: 'A', stat: 'Intelligence', stone: 'Soul Stone',    img: null },
  { id: 38, name: 'Lumira',    role: 'Support',    faction: 'Celestial', tier: 'S', stat: 'Intelligence', stone: 'Soul Stone',    img: null },
];

export const ROLES     = [...new Set(HEROES.map(h => h.role))].sort();
export const FACTIONS  = [...new Set(HEROES.map(h => h.faction))].sort();
export const TIERS     = ['S', 'A', 'B', 'C', 'D'];

export const TIER_COLORS = {
  S: { bg: '#f5a623', text: '#000' },
  A: { bg: '#9b59b6', text: '#fff' },
  B: { bg: '#2980b9', text: '#fff' },
  C: { bg: '#27ae60', text: '#fff' },
  D: { bg: '#7f8c8d', text: '#fff' },
};

export const getHeroById   = (id)   => HEROES.find(h => h.id === id);
export const getHeroesByTier = (tier) => HEROES.filter(h => h.tier === tier);
