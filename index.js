// index.js
// Entry point: memuat .env, menghubungkan database, lalu menjalankan server

import 'dotenv/config';
import app from './src/app.js';
import { connectDB } from './src/config/database.js';

const PORT = process.env.PORT || 3000;

try {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`LootTracker API berjalan di http://localhost:${PORT}`);
    });
} catch (err) {
    console.error('Gagal terhubung ke MongoDB:', err.message);
    process.exit(1);
}
