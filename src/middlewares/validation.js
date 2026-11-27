// untuk cek apakah nilai berupa string dan tidak kosong setelah dihapus spasinya
function isValidText(value) {
    return typeof value === 'string' && value.trim() !== '';
}

// Validasi body untuk membuat game
export function validateGame(req, res, next) {
    const { gameName } = req.body ?? {};
    if (!isValidText(gameName)) {
        return res.status(400).json({ pesan: 'Field "gameName" wajib diisi' });
    }
    next();
}

// Validasi body item (POST & PUT), semua field wajib dan valid
export function validateItem(req, res, next) {
    const { name, rarity, quantity } = req.body ?? {};
    const errors = [];

    if (!isValidText(name)) errors.push('Field "name" wajib diisi');
    if (!isValidText(rarity)) errors.push('Field "rarity" wajib diisi');
    if (!Number.isInteger(quantity) || quantity < 1) {
        errors.push('Field "quantity" wajib berupa bilangan bulat >= 1');
    }

    if (errors.length > 0) {
        return res.status(400).json({ pesan: 'Data item tidak valid', errors });
    }
    next();
}
