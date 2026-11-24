import readlineSync from 'readline-sync';
import { findGame, createGame, addItem, readItem, searchItemByName, updateItem, deleteItem } from './functions.js';
import { games } from './data.js';

function showSplashScreen() {
    console.clear();
    console.log("\x1b[35m========================================================");
    console.log(" \x1b[31m _                _ \x1b[32m_______             _             ");
    console.log(" \x1b[31m| |              | |\x1b[32m__   __|           | |            ");
    console.log(" \x1b[31m| |     ___  ___ | |_ \x1b[32m| |_ __ __ _  ___| | _____ _ __ ");
    console.log(" \x1b[31m| |    / _ \\/ _ \\| __|\x1b[32m| | '__/ _` |/ __| |/ / _ \\ '__|");
    console.log(" \x1b[31m| |___| (_)| (_) | |_ \x1b[32m| | | | (_| | (__|   <  __/ |   ");
    console.log(" \x1b[31m|______\\___/\\___/ \\__|\x1b[32m|_|_|  \\__,_|\\___|_|\\_\\___|_| \x1b[0m  ");
    console.log("                                                       ");
    console.log("                   \x1b[33m Dibuat oleh Muhammad Syarif Hidayah");
    console.log("\x1b[35m========================================================\x1b[0m\n");
    readlineSync.question("Tekan Enter untuk mulai...");
}

function mainMenu() {
    while (true) {
        console.clear();
        console.log("===================================");
        console.log("|\x1b[34m            MAIN MENU            \x1b[0m|");
        console.log("===================================");
        console.log("1. Pilih Game");
        console.log("2. Buat Game Baru");
        console.log("3. Lihat Semua Game");
        console.log("4. Keluar");
        const choice = readlineSync.question("Pilih menu (1-4): ");

        if (choice === '1') {
            const gameName = readlineSync.question("\nMasukkan nama game: ");
            const game = findGame(gameName);
            if (game) {
                gameMenu(game);
            } else {
                console.log(`\x1b[33mGame '${gameName}' belum ada. Silakan buat list game baru terlebih dahulu.\x1b[0m`);
                readlineSync.question("\nTekan Enter untuk kembali...");
            }
        } else if (choice === '2') {
            const gameName = readlineSync.question("\nMasukkan nama game baru: ");
            const listGame = findGame(gameName);
            if (listGame) {
                console.log(`\x1b[33mGame '${gameName}' sudah ada di dalam list!\x1b[0m`);
            } else {
                createGame(gameName);
            }
            readlineSync.question("\nTekan Enter untuk kembali...");
        } else if (choice === '3') {
            console.log("\n===================================");
            console.log("|\x1b[34m           Daftar Game           \x1b[0m|");
            console.log("===================================");
            if (games.length === 0) {
                console.log("\x1b[33mBelum ada game.\x1b[0m");
            } else {
                games.forEach(g => console.log(`- ${g.gameName}`));
            }
            readlineSync.question("\nTekan Enter untuk kembali...");
        } else if (choice === '4') {
            console.log("\x1b[34mKeluar dari LootTracker....\x1b[0m");
            break;
        }
    }
}

function gameMenu(game) {
    while (true) {
        console.log("\n======================================");
        console.log(`\x1b[34m   Menu LootTracker: ${game.gameName}\x1b[0m`);
        console.log("======================================");
        console.log("1. Tambah Item");
        console.log("2. Lihat Semua Item");
        console.log("3. Cari Item");
        console.log("4. Update Item");
        console.log("5. Hapus Item");
        console.log("6. Kembali ke Menu Utama");
        const choice = readlineSync.question("Pilih menu (1-6): ");

        if (choice === '1') {
            const name = readlineSync.question("Nama Item: ");
            const rarity = readlineSync.question("Rarity (Common/Rare/Epic/dll): ");
            const quantity = parseInt(readlineSync.question("Jumlah: "));
            addItem(game, name, rarity, isNaN(quantity) ? 1 : quantity);
        } else if (choice === '2') {
            readItem(game);
        } else if (choice === '3') {
            const searchName = readlineSync.question("Masukkan nama item yang dicari: ");
            searchItemByName(game, searchName);
        } else if (choice === '4') {
            readItem(game);
            if (game.items.length > 0) {
                const id = parseInt(readlineSync.question("Masukkan ID Item yang ingin diupdate: "));
                const newName = readlineSync.question("Nama Item Baru: ");
                const newRarity = readlineSync.question("Rarity Baru: ");
                const newQuantity = parseInt(readlineSync.question("Jumlah Baru: "));
                updateItem(game, id, newName, newRarity, isNaN(newQuantity) ? 1 : newQuantity);
            }
        } else if (choice === '5') {
            readItem(game);
            if (game.items.length > 0) {
                const id = parseInt(readlineSync.question("Masukkan ID Item yang ingin dihapus: "));
                deleteItem(game, id);
            }
        } else if (choice === '6') {
            break;
        }
    }
}

showSplashScreen();
mainMenu();
