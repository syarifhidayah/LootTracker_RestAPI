import Game, { caseInsensitive } from './game.model.js';

// untuk mencari game by id dan digunakan sebagai validasi pada function getAllGames (case insensitive)
export function findGame(gameName) {
    return Game.findOne({ gameName }).collation(caseInsensitive);
}

// mengirim status 200 (OK) dan berisi daftar seluruh nama game yang terurut abjad
export async function getAllGames(req, res, next) {
    try {
        const games = await Game.find().select('gameName -_id').sort({ gameName: 1 });
        res.status(200).json(games);
    } catch (err) {
        next(err);
    }
}

// mengirim status 200 (OK) jika game ditemukan, atau 404 (Not Found) jika tidak ada
export async function getGameByName(req, res, next) {
    try {
        const game = await findGame(req.params.gameName);
        if (!game) {
            return res.status(404).json({
                pesan: `Game '${req.params.gameName}' tidak ditemukan`,
            });
        }
        res.status(200).json(game);
    } catch (err) {
        next(err);
    }
}

// mengirim status 201 (Created) saat game berhasil dibuat, atau 409 (Conflict) jika nama game sudah ada
export async function createGame(req, res, next) {
    try {
        const gameName = req.body.gameName.trim();
        if (await findGame(gameName)) {
            return res.status(409).json({ pesan: `Game '${gameName}' sudah ada` });
        }
        const newGame = await Game.create({ gameName, items: [] });
        res.status(201).json({ pesan: 'Game berhasil dibuat', data: newGame });
    } catch (err) {
        next(err);
    }
}

// menghapus game beserta seluruh item di dalamnya
export async function deleteGame(req, res, next) {
    try {
        const deletedGame = await Game.findOneAndDelete({
            gameName: req.params.gameName,
        }).collation(caseInsensitive);

        if (!deletedGame) {
            return res.status(404).json({
                pesan: `Game '${req.params.gameName}' tidak ditemukan`,
            });
        }

        res.status(200).json({
            pesan: `Game '${deletedGame.gameName}' beserta ${deletedGame.items.length} item di dalamnya berhasil dihapus`,
            data: deletedGame,
        });
    } catch (err) {
        next(err);
    }
}
