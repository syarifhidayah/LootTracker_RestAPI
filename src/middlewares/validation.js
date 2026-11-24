// src/middlewares/validation.js
// Validasi body request sebelum diteruskan ke controller

const isNonEmptyString = (v) => typeof v === 'string' && v.trim() !== '';

// Validasi body untuk membuat game
export function validateGame(req, res, next) {
    const { gameName } = req.body ?? {};
    if (!isNonEmptyString(gameName)) {
        return res.status(400).json({ pesan: 'Field "gameName" wajib diisi' });
    }
    next();
}

// Validasi body loot (POST & PUT): semua field wajib dan valid
export function validateLoot(req, res, next) {
    const { name, rarity, quantity } = req.body ?? {};
    const errors = [];

    if (!isNonEmptyString(name)) errors.push('Field "name" wajib diisi');
    if (!isNonEmptyString(rarity)) errors.push('Field "rarity" wajib diisi');
    if (!Number.isInteger(quantity) || quantity < 1) {
        errors.push('Field "quantity" wajib berupa bilangan bulat >= 1');
    }

    if (errors.length > 0) {
        return res.status(400).json({ pesan: 'Data loot tidak valid', errors });
    }
    next();
}
