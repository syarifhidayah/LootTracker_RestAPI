// routes.js
// Routing dan handler untuk setiap endpoint LootTracker API

import { Router } from 'express';
import {
    getAllGames, findGame, createGame,
    getLoots, addLoot, updateLoot, deleteLoot
} from './functions.js';

const router = Router();

// ---------- Helper ----------

// Middleware: pastikan game pada :gameName ada, simpan ke req.game
function requireGame(req, res, next) {
    const game = findGame(req.params.gameName);
    if (!game) {
        return res.status(404).json({ pesan: `Game '${req.params.gameName}' tidak ditemukan` });
    }
    req.game = game;
    next();
}

// Validasi field loot. partial = true untuk update (field boleh tidak dikirim)
function validateLoot(body, partial = false) {
    const { name, rarity, quantity } = body ?? {};
    if (!partial || name !== undefined) {
        if (typeof name !== 'string' || name.trim() === '') return 'Field "name" wajib berupa teks dan tidak boleh kosong';
    }
    if (rarity !== undefined && (typeof rarity !== 'string' || rarity.trim() === '')) {
        return 'Field "rarity" harus berupa teks';
    }
    if (quantity !== undefined && (!Number.isInteger(quantity) || quantity < 1)) {
        return 'Field "quantity" harus berupa bilangan bulat >= 1';
    }
    return null;
}

// ---------- Root ----------

// GET / - Cek status server
router.get('/', (req, res) => {
    res.status(200).json({ pesan: 'LootTracker API berjalan!' });
});

// ---------- Game ----------

// GET /games - Tampilkan semua game
router.get('/games', (req, res) => {
    res.status(200).json(getAllGames());
});

// POST /games - Buat game baru
router.post('/games', (req, res) => {
    const gameName = req.body?.gameName;
    if (typeof gameName !== 'string' || gameName.trim() === '') {
        return res.status(400).json({ pesan: 'Field "gameName" wajib diisi' });
    }
    if (findGame(gameName.trim())) {
        return res.status(409).json({ pesan: `Game '${gameName.trim()}' sudah ada` });
    }
    const newGame = createGame(gameName.trim());
    res.status(201).json({ pesan: 'Game berhasil dibuat', data: newGame });
});

// ---------- Loot ----------

// GET /games/:gameName/loots?search=nama - Tampilkan / cari loot pada game
router.get('/games/:gameName/loots', requireGame, (req, res) => {
    const { search } = req.query;
    const loots = getLoots(req.game, typeof search === 'string' ? search : undefined);
    res.status(200).json(loots);
});

// POST /games/:gameName/loots - Tambah loot baru
router.post('/games/:gameName/loots', requireGame, (req, res) => {
    const error = validateLoot(req.body);
    if (error) return res.status(400).json({ pesan: error });

    const { name, rarity = 'Common', quantity = 1 } = req.body;
    const newLoot = addLoot(req.game, name.trim(), rarity.trim(), quantity);
    res.status(201).json({ pesan: 'Loot berhasil ditambahkan', data: newLoot });
});

// PUT /games/:gameName/loots/:id - Perbarui loot berdasarkan id
router.put('/games/:gameName/loots/:id', requireGame, (req, res) => {
    const id = Number(req.params.id);
    const error = validateLoot(req.body, true);
    if (error) return res.status(400).json({ pesan: error });

    const { name, rarity, quantity } = req.body;
    const updated = updateLoot(req.game, id, {
        name: name?.trim(),
        rarity: rarity?.trim(),
        quantity
    });
    if (!updated) {
        return res.status(404).json({ pesan: `Loot dengan id ${req.params.id} tidak ditemukan` });
    }
    res.status(200).json({ pesan: 'Loot berhasil diperbarui', data: updated });
});

// DELETE /games/:gameName/loots/:id - Hapus loot berdasarkan id
router.delete('/games/:gameName/loots/:id', requireGame, (req, res) => {
    const deleted = deleteLoot(req.game, Number(req.params.id));
    if (!deleted) {
        return res.status(404).json({ pesan: `Loot dengan id ${req.params.id} tidak ditemukan` });
    }
    res.status(200).json({ pesan: 'Loot berhasil dihapus', data: deleted });
});

// ---------- 404 fallback ----------
router.use((req, res) => {
    res.status(404).json({ pesan: `Endpoint ${req.method} ${req.originalUrl} tidak ditemukan` });
});

export default router;
