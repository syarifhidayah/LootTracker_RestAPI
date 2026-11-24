// src/models/game.model.js
// Schema & model Mongoose untuk koleksi "games" (loot disimpan embedded di dalam game)

import mongoose from 'mongoose';

// Sub-schema loot: setiap loot otomatis punya _id sendiri
const lootSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Nama loot wajib diisi'],
            trim: true,
        },
        rarity: {
            type: String,
            required: [true, 'Rarity wajib diisi'],
            trim: true,
        },
        quantity: {
            type: Number,
            required: [true, 'Quantity wajib diisi'],
            min: [1, 'Quantity minimal 1'],
            validate: {
                validator: Number.isInteger,
                message: 'Quantity harus bilangan bulat',
            },
        },
    },
    { timestamps: true }
);

const gameSchema = new mongoose.Schema(
    {
        gameName: {
            type: String,
            required: [true, 'Nama game wajib diisi'],
            trim: true,
        },
        loots: [lootSchema],
    },
    { timestamps: true, versionKey: false }
);

// Nama game unik tanpa membedakan huruf besar/kecil
export const caseInsensitive = { locale: 'en', strength: 2 };
gameSchema.index({ gameName: 1 }, { unique: true, collation: caseInsensitive });

const Game = mongoose.model('Game', gameSchema);

export default Game;
