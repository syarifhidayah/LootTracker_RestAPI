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
    // Data tidak lolos validasi schema Mongoose
    if (err.name === 'ValidationError') {
        const errors = Object.values(err.errors).map(e => e.message);
        return res.status(400).json({ pesan: 'Data tidak valid', errors });
    }
    // Format ID / tipe data tidak sesuai
    if (err.name === 'CastError') {
        return res.status(400).json({ pesan: `Nilai '${err.value}' tidak valid untuk ${err.path}` });
    }
    // Duplikat unique index (mis. nama game sudah ada)
    if (err.code === 11000) {
        return res.status(409).json({ pesan: 'Data sudah ada', detail: err.keyValue });
    }
    console.error(err);
    res.status(500).json({ pesan: 'Terjadi kesalahan pada server' });
});

export default app;
