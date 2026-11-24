// src/controllers/loot.controller.js
// Handler untuk resource loot yang tersimpan di dalam dokumen game

import mongoose from 'mongoose';
import { findGame } from './game.controller.js';

// Helper: ambil game dari :gameName, kirim 404 jika tidak ada
async function getGameOr404(req, res) {
    const game = await findGame(req.params.gameName);
    if (!game) {
        res.status(404).json({ pesan: `Game '${req.params.gameName}' tidak ditemukan` });
        return null;
    }
    return game;
}

// Helper: pastikan :id berupa ObjectId yang valid, kirim 400 jika tidak
function isValidIdOr400(req, res) {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        res.status(400).json({ pesan: `ID '${req.params.id}' tidak valid` });
        return false;
    }
    return true;
}

const notFound = (res, id) => res.status(404).json({ pesan: `Loot dengan id ${id} tidak ditemukan` });

// GET /api/games/:gameName/loots?search=nama
export async function getLoots(req, res, next) {
    try {
        const game = await getGameOr404(req, res);
        if (!game) return;

        const search = typeof req.query.search === 'string' ? req.query.search.trim().toLowerCase() : '';
        const loots = search
            ? game.loots.filter(l => l.name.toLowerCase().includes(search))
            : game.loots;

        res.status(200).json(loots);
    } catch (err) {
        next(err);
    }
}

// GET /api/games/:gameName/loots/:id
export async function getLootById(req, res, next) {
    try {
        if (!isValidIdOr400(req, res)) return;
        const game = await getGameOr404(req, res);
        if (!game) return;

        const loot = game.loots.id(req.params.id);
        if (!loot) return notFound(res, req.params.id);

        res.status(200).json(loot);
    } catch (err) {
        next(err);
    }
}

// POST /api/games/:gameName/loots
export async function createLoot(req, res, next) {
    try {
        const game = await getGameOr404(req, res);
        if (!game) return;

        const { name, rarity, quantity } = req.body;
        game.loots.push({ name, rarity, quantity });
        await game.save();

        const newLoot = game.loots[game.loots.length - 1];
        res.status(201).json({ pesan: 'Loot berhasil ditambahkan', data: newLoot });
    } catch (err) {
        next(err);
    }
}

// PUT /api/games/:gameName/loots/:id
export async function updateLoot(req, res, next) {
    try {
        if (!isValidIdOr400(req, res)) return;
        const game = await getGameOr404(req, res);
        if (!game) return;

        const loot = game.loots.id(req.params.id);
        if (!loot) return notFound(res, req.params.id);

        const { name, rarity, quantity } = req.body;
        loot.set({ name, rarity, quantity });
        await game.save();

        res.status(200).json({ pesan: 'Loot berhasil diperbarui', data: loot });
    } catch (err) {
        next(err);
    }
}

// DELETE /api/games/:gameName/loots/:id
export async function deleteLoot(req, res, next) {
    try {
        if (!isValidIdOr400(req, res)) return;
        const game = await getGameOr404(req, res);
        if (!game) return;

        const loot = game.loots.id(req.params.id);
        if (!loot) return notFound(res, req.params.id);

        const deleted = loot.toJSON();
        loot.deleteOne();
        await game.save();

        res.status(200).json({ pesan: 'Loot berhasil dihapus', data: deleted });
    } catch (err) {
        next(err);
    }
}
