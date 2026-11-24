// routes.js
// Routing dan handler untuk setiap endpoint LootTracker API

import { Router } from 'express';

const router = Router();

// GET / - Cek status server
router.get('/', (req, res) => {
    res.status(200).json({ pesan: 'LootTracker API berjalan!' });
});

export default router;
