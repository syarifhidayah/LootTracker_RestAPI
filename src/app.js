// src/app.js
// Konfigurasi aplikasi Express: middleware, routes, dan error handler

import express from 'express';
import gameRoutes from './routes/game.routes.js';

const app = express();

// Middleware untuk membaca body JSON
app.use(express.json());

// Cek status server
app.get('/', (req, res) => {
    res.status(200).json({ pesan: 'LootTracker API berjalan!' });
});

// Daftarkan routes
app.use('/api/games', gameRoutes);

// 404 untuk endpoint yang tidak terdaftar
app.use((req, res) => {
    res.status(404).json({ pesan: `Endpoint ${req.method} ${req.originalUrl} tidak ditemukan` });
});

// Error handler global
app.use((err, req, res, next) => {
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({ pesan: 'Format JSON pada body tidak valid' });
    }
    console.error(err);
    res.status(500).json({ pesan: 'Terjadi kesalahan pada server' });
});

export default app;
