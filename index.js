// index.js
// Entry point: inisialisasi Express, middleware, routes, dan menjalankan server

import express from 'express';
import router from './routes.js';

const app = express();
const PORT = 3000;

// Middleware untuk membaca body JSON
app.use(express.json());

// Daftarkan semua routes
app.use('/', router);

// Penanganan error (mis. body JSON tidak valid)
app.use((err, req, res, next) => {
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({ pesan: 'Format JSON pada body tidak valid' });
    }
    console.error(err);
    res.status(500).json({ pesan: 'Terjadi kesalahan pada server' });
});

app.listen(PORT, () => {
    console.log(`LootTracker API berjalan di http://localhost:${PORT}`);
});
