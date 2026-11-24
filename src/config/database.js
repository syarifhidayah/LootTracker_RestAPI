// src/config/database.js
// Koneksi ke MongoDB menggunakan Mongoose

import mongoose from 'mongoose';

export async function connectDB() {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
        throw new Error('MONGODB_URI belum diisi di file .env');
    }
    await mongoose.connect(uri);
    console.log(`MongoDB terhubung: ${mongoose.connection.host}/${mongoose.connection.name}`);
}
