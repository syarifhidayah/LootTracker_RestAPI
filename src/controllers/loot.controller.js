// src/controllers/loot.controller.js
// Handler untuk resource loot di dalam sebuah game

import { findGame } from './game.controller.js';

// Helper: ambil game dari :gameName, kirim 404 jika tidak ada
function getGameOr404(req, res) {
    const game = findGame(req.params.gameName);
    if (!game) {
        res.status(404).json({ pesan: `Game '${req.params.gameName}' tidak ditemukan` });
        return null;
    }
    return game;
}

// Helper: ambil id numerik dari :id, kirim 400 jika tidak valid
function getIdOr400(req, res) {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
        res.status(400).json({ pesan: `ID '${req.params.id}' tidak valid` });
        return null;
    }
    return id;
}

const notFound = (res, id) => res.status(404).json({ pesan: `Loot dengan id ${id} tidak ditemukan` });

// GET /api/games/:gameName/loots?search=nama
export function getLoots(req, res, next) {
    try {
        const game = getGameOr404(req, res);
        if (!game) return;

        const { search } = req.query;
        const loots = typeof search === 'string' && search.trim() !== ''
            ? game.loots.filter(l => l.name.toLowerCase().includes(search.trim().toLowerCase()))
            : game.loots;

        res.status(200).json(loots);
    } catch (err) {
        next(err);
    }
}

// GET /api/games/:gameName/loots/:id
export function getLootById(req, res, next) {
    try {
        const game = getGameOr404(req, res);
        if (!game) return;
        const id = getIdOr400(req, res);
        if (id === null) return;

        const loot = game.loots.find(l => l.id === id);
        if (!loot) return notFound(res, id);

        res.status(200).json(loot);
    } catch (err) {
        next(err);
    }
}

// POST /api/games/:gameName/loots
export function createLoot(req, res, next) {
    try {
        const game = getGameOr404(req, res);
        if (!game) return;

        const { name, rarity, quantity } = req.body;
        const id = game.loots.length > 0 ? game.loots[game.loots.length - 1].id + 1 : 1;
        const newLoot = { id, name: name.trim(), rarity: rarity.trim(), quantity };
        game.loots.push(newLoot);

        res.status(201).json({ pesan: 'Loot berhasil ditambahkan', data: newLoot });
    } catch (err) {
        next(err);
    }
}

// PUT /api/games/:gameName/loots/:id
export function updateLoot(req, res, next) {
    try {
        const game = getGameOr404(req, res);
        if (!game) return;
        const id = getIdOr400(req, res);
        if (id === null) return;

        const index = game.loots.findIndex(l => l.id === id);
        if (index === -1) return notFound(res, id);

        const { name, rarity, quantity } = req.body;
        game.loots[index] = { id, name: name.trim(), rarity: rarity.trim(), quantity };

        res.status(200).json({ pesan: 'Loot berhasil diperbarui', data: game.loots[index] });
    } catch (err) {
        next(err);
    }
}

// DELETE /api/games/:gameName/loots/:id
export function deleteLoot(req, res, next) {
    try {
        const game = getGameOr404(req, res);
        if (!game) return;
        const id = getIdOr400(req, res);
        if (id === null) return;

        const index = game.loots.findIndex(l => l.id === id);
        if (index === -1) return notFound(res, id);

        const [deleted] = game.loots.splice(index, 1);
        res.status(200).json({ pesan: 'Loot berhasil dihapus', data: deleted });
    } catch (err) {
        next(err);
    }
}
