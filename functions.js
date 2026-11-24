// functions.js
// Logika pengelolaan data game & loot (dipakai oleh handler di routes.js)

import { games } from './data.js';

// Ambil semua game
export function getAllGames() {
    return games;
}

// Cari game berdasarkan nama (case-insensitive)
export function findGame(gameName) {
    return games.find(g => g.gameName.toLowerCase() === gameName.toLowerCase());
}

// Buat game baru
export function createGame(gameName) {
    const newGame = { gameName, loots: [] };
    games.push(newGame);
    return newGame;
}

// Ambil semua loot pada game, opsional difilter berdasarkan nama
export function getLoots(game, search) {
    if (!search) return game.loots;
    return game.loots.filter(l => l.name.toLowerCase().includes(search.toLowerCase()));
}

// Tambah loot baru
export function addLoot(game, name, rarity, quantity) {
    const id = game.loots.length > 0 ? game.loots[game.loots.length - 1].id + 1 : 1;
    const newLoot = { id, name, rarity, quantity };
    game.loots.push(newLoot);
    return newLoot;
}

// Update loot berdasarkan id, mengembalikan loot terbaru atau null jika tidak ada
export function updateLoot(game, id, data) {
    const loot = game.loots.find(l => l.id === id);
    if (!loot) return null;
    if (data.name !== undefined) loot.name = data.name;
    if (data.rarity !== undefined) loot.rarity = data.rarity;
    if (data.quantity !== undefined) loot.quantity = data.quantity;
    return loot;
}

// Hapus loot berdasarkan id, mengembalikan loot yang dihapus atau null jika tidak ada
export function deleteLoot(game, id) {
    const index = game.loots.findIndex(l => l.id === id);
    if (index === -1) return null;
    return game.loots.splice(index, 1)[0];
}
