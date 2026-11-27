import 'dotenv/config';
import express from 'express';
import { connectDB } from './db.js';
import gameRoute from './game/game.route.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// cek status server
app.get('/', (req, res) => {
    res.status(200).json({ pesan: 'LootTracker API berjalan!' });
});

app.use('/api/games', gameRoute);

// status 404 untuk endpoint URL yang tidak terdaftar
app.use((req, res) => {
    res.status(404).json({ pesan: `Endpoint ${req.method} ${req.originalUrl} tidak ditemukan` });
});

// error handler global
app.use((err, req, res, next) => {
    // jika sintaks JSON pada request body rusak/salah
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({ pesan: 'Format JSON pada body tidak valid' });
    }
    // jika data tidak lolos validasi schema Mongoose
    if (err.name === 'ValidationError') {
        const errors = Object.values(err.errors).map(e => e.message);
        return res.status(400).json({ pesan: 'Data tidak valid', errors });
    }
    // jika format ID / tipe data tidak sesuai
    if (err.name === 'CastError') {
        return res.status(400).json({ pesan: `Nilai '${err.value}' tidak valid untuk ${err.path}` });
    }
    // jika duplikat unique index (mis. nama game sudah ada)
    if (err.code === 11000) {
        return res.status(409).json({ pesan: 'Data sudah ada', detail: err.keyValue });
    }
    // jika terjadi kesalahan tak terduga pada server
    console.error(err);
    res.status(500).json({ pesan: 'Terjadi kesalahan pada server' });
});

try {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`LootTracker API berjalan di http://localhost:${PORT}`);
    });
} catch (err) {
    console.error('Gagal terhubung ke MongoDB:', err.message);
    process.exit(1);
}
