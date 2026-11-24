import { games } from './data.js';

// mencari game yang sudah ada
export function findGame(gameName) {
    return games.find(g => g.gameName.toLowerCase() === gameName.toLowerCase());
}

// buat list game baru
export function createGame(gameName) {
    const newGame = { gameName: gameName, items: [] };
    games.push(newGame);
    console.log(`\nGame '${gameName}' berhasil ditambahkan ke dalam list`);
    return newGame;
}

// tambah item loot baru
export function addItem(game, name, rarity, quantity) {
    const id = game.items.length > 0 ? game.items[game.items.length - 1].id + 1 : 1; //ternary operator
    game.items.push({ id, name, rarity, quantity });
    console.log(`\nBerhasil menambahkan ${quantity}x ${name} (${rarity}) ke game ${game.gameName}.`);
}

// membaca dan menampilkan seluruh item loot
export function readItem(game) {
    console.log('\n=======================================');
    console.log(`\x1b[34m    Daftar Loot: ${game.gameName} \x1b[0m`);
    console.log('=======================================');
    if (game.items.length === 0) {
        console.log("\x1b[33mBelum ada loot yang dicatat.\x1b[0m");
        return;
    }
    game.items.forEach(loot => {
        console.log(`ID: ${loot.id} | Nama: ${loot.name} | Rarity: ${loot.rarity} | Jumlah: ${loot.quantity}`);
    });
}

// mencari item berdasarkan nama
export function searchItemByName(game, itemName) {
    console.log('\n=======================================');
    console.log(`\x1b[34m    Hasil Pencarian: '${itemName}' \x1b[0m`);
    console.log('=======================================');
    const results = game.items.filter(l => l.name.toLowerCase().includes(itemName.toLowerCase()));
    
    if (results.length === 0) {
        console.log(`\x1b[33mItem dengan nama '${itemName}' tidak ditemukan.\x1b[0m`);
    } else {
        results.forEach(loot => {
            console.log(`ID: ${loot.id} | Nama: ${loot.name} | Rarity: ${loot.rarity} | Jumlah: ${loot.quantity}`);
        });
    }
}

// update item loot
export function updateItem(game, id, newName, newRarity, newQuantity) {
    const lootIndex = game.items.findIndex(l => l.id === id);
    if (lootIndex !== -1) {
        game.items[lootIndex] = { id, name: newName, rarity: newRarity, quantity: newQuantity };
        console.log(`\n\x1b[32mData item dengan ID ${id} berhasil diperbarui!\x1b[0m`);
    } else {
        console.log(`\n\x1b[33mItem dengan ID ${id} tidak ditemukan.\x1b[0m`);
    }
}

// hapus item loot
export function deleteItem(game, id) {
    const index = game.items.findIndex(l => l.id === id);
    
    if (index !== -1) {
        game.items.splice(index, 1);
        console.log(`\n\x1b[32mItem dengan ID ${id} berhasil dihapus.\x1b[0m`);
    } else {
        console.log(`\n\x1b[33mItem dengan ID ${id} tidak ditemukan.\x1b[0m`);
    }
}
