// src/data/heroes.js

export const ROLE_META = {
  tank:     { color: '#3b82f6', icon: '🛡' },
  healer:   { color: '#22c55e', icon: '💚' },
  support:  { color: '#a855f7', icon: '⚙'  },
  mage:     { color: '#ec4899', icon: '🔮' },
  warrior:  { color: '#f5a623', icon: '⚔'  },
  marksman: { color: '#06b6d4', icon: '🏹' },
  assassin: { color: '#ef4444', icon: '🗡'  },
};

export const HEROES = [
  { id: 1,  name: 'Astaroth',  role: 'tank',     stat: 'strength',     tier: 'S', faction: 'Dark Star', pvp: 9.5, pve: 8.0, overall: 9.2, image: null },
  { id: 2,  name: 'Martha',    role: 'healer',   stat: 'intelligence', tier: 'S', faction: 'Nature',   pvp: 9.0, pve: 9.5, overall: 9.3, image: null },
  { id: 3,  name: 'Jorgen',    role: 'support',  stat: 'intelligence', tier: 'S', faction: 'Undead',   pvp: 9.8, pve: 7.5, overall: 9.0, image: null },
  { id: 4,  name: 'Celeste',   role: 'healer',   stat: 'intelligence', tier: 'S', faction: 'Light',    pvp: 9.2, pve: 9.0, overall: 9.1, image: null },
  { id: 5,  name: "K'arkh",   role: 'warrior',  stat: 'agility',      tier: 'A', faction: 'Chaos',    pvp: 8.5, pve: 8.0, overall: 8.3, image: null },
  { id: 6,  name: 'Corvus',    role: 'tank',     stat: 'strength',     tier: 'A', faction: 'Undead',   pvp: 8.2, pve: 8.5, overall: 8.4, image: null },
  { id: 7,  name: 'Orion',     role: 'mage',     stat: 'intelligence', tier: 'A', faction: 'Elves',    pvp: 8.0, pve: 9.0, overall: 8.5, image: null },
  { id: 8,  name: 'Fox',       role: 'assassin', stat: 'agility',      tier: 'A', faction: 'Order',    pvp: 8.8, pve: 7.0, overall: 8.0, image: null },
  { id: 9,  name: 'Dorian',    role: 'healer',   stat: 'intelligence', tier: 'A', faction: 'Undead',   pvp: 8.0, pve: 8.5, overall: 8.2, image: null },
  { id: 10, name: 'Nebula',    role: 'support',  stat: 'intelligence', tier: 'A', faction: 'Elves',    pvp: 8.5, pve: 8.0, overall: 8.3, image: null },
  { id: 11, name: 'Ishmael',   role: 'warrior',  stat: 'agility',      tier: 'A', faction: 'Order',    pvp: 8.2, pve: 8.8, overall: 8.5, image: null },
  { id: 12, name: 'Helios',    role: 'mage',     stat: 'intelligence', tier: 'A', faction: 'Elements', pvp: 7.8, pve: 9.2, overall: 8.5, image: null },
  { id: 13, name: 'Lian',      role: 'support',  stat: 'agility',      tier: 'A', faction: 'Order',    pvp: 8.0, pve: 7.5, overall: 7.8, image: null },
  { id: 14, name: 'Andvari',   role: 'tank',     stat: 'strength',     tier: 'A', faction: 'Nature',   pvp: 8.0, pve: 8.0, overall: 8.0, image: null },
  { id: 15, name: 'Aurora',    role: 'tank',     stat: 'strength',     tier: 'A', faction: 'Light',    pvp: 8.5, pve: 8.0, overall: 8.2, image: null },
  { id: 16, name: 'Artemis',   role: 'marksman', stat: 'agility',      tier: 'A', faction: 'Elves',    pvp: 8.0, pve: 8.5, overall: 8.2, image: null },
  { id: 17, name: 'Drayne',    role: 'healer',   stat: 'intelligence', tier: 'S', faction: 'Nature',   pvp: 9.5, pve: 9.0, overall: 9.3, image: null },
  { id: 18, name: 'Byrna',     role: 'warrior',  stat: 'agility',      tier: 'S', faction: 'Chaos',    pvp: 9.8, pve: 8.5, overall: 9.2, image: null },
  { id: 19, name: 'Markus',    role: 'tank',     stat: 'strength',     tier: 'B', faction: 'Light',    pvp: 7.0, pve: 7.5, overall: 7.2, image: null },
  { id: 20, name: 'Thea',      role: 'healer',   stat: 'intelligence', tier: 'B', faction: 'Nature',   pvp: 6.5, pve: 7.0, overall: 6.8, image: null },
  { id: 21, name: 'Yasmine',   role: 'marksman', stat: 'agility',      tier: 'B', faction: 'Order',    pvp: 7.2, pve: 7.0, overall: 7.1, image: null },
  { id: 22, name: 'Morrigan',  role: 'mage',     stat: 'intelligence', tier: 'A', faction: 'Dark Star', pvp: 8.5, pve: 7.5, overall: 8.0, image: null },
  { id: 23, name: 'Electra',   role: 'mage',     stat: 'intelligence', tier: 'A', faction: 'Dark Star', pvp: 8.0, pve: 8.0, overall: 8.0, image: null },
  { id: 24, name: 'Alecto',    role: 'warrior',  stat: 'agility',      tier: 'A', faction: 'Chaos',    pvp: 8.5, pve: 8.0, overall: 8.2, image: null },
  { id: 25, name: 'Alvanor',   role: 'support',  stat: 'intelligence', tier: 'A', faction: 'Elves',    pvp: 8.0, pve: 8.5, overall: 8.2, image: null },
  { id: 26, name: 'Guus',      role: 'support',  stat: 'intelligence', tier: 'B', faction: 'Chaos',    pvp: 7.0, pve: 7.0, overall: 7.0, image: null },
  { id: 27, name: 'Mojo',      role: 'mage',     stat: 'intelligence', tier: 'B', faction: 'Nature',   pvp: 6.5, pve: 7.5, overall: 7.0, image: null },
  { id: 28, name: 'Maya',      role: 'healer',   stat: 'intelligence', tier: 'B', faction: 'Nature',   pvp: 6.5, pve: 7.2, overall: 6.9, image: null },
  { id: 29, name: 'Daredevil', role: 'warrior',  stat: 'agility',      tier: 'C', faction: 'Chaos',    pvp: 5.0, pve: 5.5, overall: 5.2, image: null },
  { id: 30, name: 'Chabba',    role: 'tank',     stat: 'strength',     tier: 'B', faction: 'Chaos',    pvp: 6.8, pve: 7.0, overall: 6.9, image: null },
];

export const ROLES    = ['tank','healer','support','warrior','mage','marksman','assassin'];
export const FACTIONS = ['Order','Nature','Chaos','Undead','Light','Elves','Dark Star','Elements'];
export const TIERS    = ['S','A','B','C'];
