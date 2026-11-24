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

app.listen(PORT, () => {
    console.log(`LootTracker API berjalan di http://localhost:${PORT}`);
});
