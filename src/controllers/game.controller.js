// src/controllers/game.controller.js
// Handler untuk resource game

import { games } from '../data/data.js';

// Cari game berdasarkan nama (case-insensitive)
export function findGame(gameName) {
    return games.find(g => g.gameName.toLowerCase() === gameName.toLowerCase());
}

// GET /api/games
export function getAllGames(req, res, next) {
    try {
        res.status(200).json(games);
    } catch (err) {
        next(err);
    }
}

// POST /api/games
export function createGame(req, res, next) {
    try {
        const gameName = req.body.gameName.trim();
        if (findGame(gameName)) {
            return res.status(409).json({ pesan: `Game '${gameName}' sudah ada` });
        }
        const newGame = { gameName, loots: [] };
        games.push(newGame);
        res.status(201).json({ pesan: 'Game berhasil dibuat', data: newGame });
    } catch (err) {
        next(err);
    }
}
