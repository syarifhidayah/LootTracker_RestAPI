import mongoose from 'mongoose';
import { findGame } from '../game/game.controller.js';

// ambil data game berdasarkan parameter "gameName" dan mengirim status 404 (Not Found) jika game tidak ditemukan
async function getTargetGame(req, res) {
    const game = await findGame(req.params.gameName);
    if (!game) {
        res.status(404).json({ pesan: `Game '${req.params.gameName}' tidak ditemukan` });
        return null;
    }
    return game;
}

// cek apakah parameter :id sesuai format ObjectId MongoDB dan mengirim status 400 (Bad Request) jika format ID tidak valid
function isValidItemId(req, res) {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        res.status(400).json({ pesan: `ID '${req.params.id}' tidak valid` });
        return false;
    }
    return true;
}

// jika item dengan ID tersebut tidak ada
function sendItemNotFound(res, id) {
    return res.status(404).json({ pesan: `Item dengan id ${id} tidak ditemukan` });
}

// cek apakah nama item sudah digunakan pada game yang sama (case insensitive)
function isDuplicateItemName(game, name, excludeId = null) {
    const normalized = name.trim().toLowerCase();
    return game.items.some(
        item => item.name.trim().toLowerCase() === normalized && (!excludeId || !item._id.equals(excludeId))
    );
}

// berisi daftar item (200), atau (404) jika game / hasil pencarian nama item tidak ditemukan
export async function getItems(req, res, next) {
    try {
        const game = await getTargetGame(req, res);
        if (!game) return;

        const rawSearch = typeof req.query.search === 'string' ? req.query.search.trim() : '';
        if (rawSearch) {
            const keyword = rawSearch.toLowerCase();
            const items = game.items.filter(item => item.name.toLowerCase().includes(keyword));

            if (items.length === 0) {
                return res.status(404).json({
                    pesan: `Item dengan nama '${rawSearch}' tidak ditemukan pada game '${game.gameName}'`,
                });
            }

            return res.status(200).json(items);
        }

        res.status(200).json(game.items);
    } catch (err) {
        next(err);
    }
}

// mengirim status 200 jika ditemukan, 400 jika format ID salah, atau 404 jika game/item tidak ditemukan
export async function getItemById(req, res, next) {
    try {
        if (!isValidItemId(req, res)) return;
        const game = await getTargetGame(req, res);
        if (!game) return;

        const item = game.items.id(req.params.id);
        if (!item) return sendItemNotFound(res, req.params.id);

        res.status(200).json(item);
    } catch (err) {
        next(err);
    }
}

// mengirim status 201 saat item berhasil ditambah, 404 jika game tidak ditemukan, atau 409 jika nama item sudah ada
export async function createItem(req, res, next) {
    try {
        const game = await getTargetGame(req, res);
        if (!game) return;

        const { name, rarity, quantity } = req.body;
        const trimmedName = name.trim();
        if (isDuplicateItemName(game, trimmedName)) {
            return res.status(409).json({
                pesan: `Item '${trimmedName}' sudah ada pada game '${game.gameName}'`,
            });
        }

        game.items.push({ name: trimmedName, rarity: rarity.trim(), quantity });
        await game.save();

        const newItem = game.items[game.items.length - 1];
        res.status(201).json({ pesan: 'Item berhasil ditambahkan', data: newItem });
    } catch (err) {
        next(err);
    }
}

// mengirim status 200 saat berhasil diubah, 400 jika ID tidak valid, 404 jika tidak ditemukan, atau 409 jika nama item bentrok
export async function updateItem(req, res, next) {
    try {
        if (!isValidItemId(req, res)) return;
        const game = await getTargetGame(req, res);
        if (!game) return;

        const item = game.items.id(req.params.id);
        if (!item) return sendItemNotFound(res, req.params.id);

        const { name, rarity, quantity } = req.body;
        const trimmedName = name.trim();
        if (isDuplicateItemName(game, trimmedName, item._id)) {
            return res.status(409).json({
                pesan: `Item '${trimmedName}' sudah ada pada game '${game.gameName}'`,
            });
        }

        item.set({ name: trimmedName, rarity: rarity.trim(), quantity });
        await game.save();

        res.status(200).json({ pesan: 'Item berhasil diperbarui', data: item });
    } catch (err) {
        next(err);
    }
}

// mengirim status 200 saat berhasil dihapus, 400 jika ID tidak valid, atau 404 jika tidak ditemukan
export async function deleteItem(req, res, next) {
    try {
        if (!isValidItemId(req, res)) return;
        const game = await getTargetGame(req, res);
        if (!game) return;

        const item = game.items.id(req.params.id);
        if (!item) return sendItemNotFound(res, req.params.id);

        const deleted = item.toJSON();
        item.deleteOne();
        await game.save();

        res.status(200).json({ pesan: 'Item berhasil dihapus', data: deleted });
    } catch (err) {
        next(err);
    }
}
