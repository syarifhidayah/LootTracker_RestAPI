// src/data/seed.js
// Mengisi ulang koleksi games dengan data awal dari data.js
// Jalankan: npm run seed  (PERINGATAN: menghapus semua data game yang ada)

import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/database.js';
import Game from '../models/game.model.js';
import { games } from './data.js';

try {
    await connectDB();
    await Game.deleteMany({});
    await Game.syncIndexes();
    const result = await Game.insertMany(games);
    console.log(`Seed berhasil: ${result.length} game dimasukkan`);
} catch (err) {
    console.error('Seed gagal:', err.message);
    process.exitCode = 1;
} finally {
    await mongoose.disconnect();
}
