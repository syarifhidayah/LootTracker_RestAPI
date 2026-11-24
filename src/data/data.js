// src/data/data.js
// Data awal (seed) game & loot yang dimasukkan ke MongoDB lewat `npm run seed`

export const games = [
  {
    gameName: "Elden Ring",
    loots: [
      { name: "Sword of Night and Flame", rarity: "Legendary", quantity: 1 },
      { name: "Golden Rune", rarity: "Common", quantity: 5 }
    ]
  },
  {
    gameName: "Stardew Valley",
    loots: [
      { name: "Prismatic Shard", rarity: "Legendary", quantity: 2 },
      { name: "Iridium Ore", rarity: "Epic", quantity: 45 }
    ]
  }
];
