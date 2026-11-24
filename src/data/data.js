// src/data/data.js
// Data seed game & loot item (penyimpanan sementara sebelum migrasi ke MongoDB)

export let games = [
  {
    gameName: "Elden Ring",
    loots: [
      { id: 1, name: "Sword of Night and Flame", rarity: "Legendary", quantity: 1 },
      { id: 2, name: "Golden Rune", rarity: "Common", quantity: 5 }
    ]
  },
  {
    gameName: "Stardew Valley",
    loots: [
      { id: 1, name: "Prismatic Shard", rarity: "Legendary", quantity: 2 },
      { id: 2, name: "Iridium Ore", rarity: "Epic", quantity: 45 }
    ]
  }
];
