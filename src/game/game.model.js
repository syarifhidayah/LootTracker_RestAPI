import mongoose from 'mongoose';

// setiap item otomatis punya _id sendiri
const itemSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Nama item wajib diisi'],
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
        items: [itemSchema],
    },
    { timestamps: true, versionKey: false }
);

// nama game unik tanpa membedakan huruf besar/kecil
export const caseInsensitive = { locale: 'en', strength: 2 };
gameSchema.index({ gameName: 1 }, { unique: true, collation: caseInsensitive });

const Game = mongoose.model('Game', gameSchema);

export default Game;
