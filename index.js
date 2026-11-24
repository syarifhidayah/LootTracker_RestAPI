// index.js
// Entry point: menjalankan server

import app from './src/app.js';

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`LootTracker API berjalan di http://localhost:${PORT}`);
});
