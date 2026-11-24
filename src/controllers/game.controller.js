// src/controllers/game.controller.js
// Handler untuk resource game

import Game, { caseInsensitive } from '../models/game.model.js';

// Cari game berdasarkan nama (case-insensitive)
export function findGame(gameName) {
    return Game.findOne({ gameName }).collation(caseInsensitive);
}

// GET /api/games
export async function getAllGames(req, res, next) {
    try {
        const games = await Game.find().sort({ gameName: 1 });
        res.status(200).json(games);
    } catch (err) {
        next(err);
    }
}

// POST /api/games
export async function createGame(req, res, next) {
    try {
        const gameName = req.body.gameName.trim();
        if (await findGame(gameName)) {
            return res.status(409).json({ pesan: `Game '${gameName}' sudah ada` });
        }
        const newGame = await Game.create({ gameName, loots: [] });
        res.status(201).json({ pesan: 'Game berhasil dibuat', data: newGame });
    } catch (err) {
        next(err);
    }
}
