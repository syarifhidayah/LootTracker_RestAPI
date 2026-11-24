# LootTracker REST API — Game Item Management System

Final Project **Study Club Backend Basic — KSM Veterantech UPNVJ 2026**.

## Identitas Pembuat

- **Nama:** `<ISI NAMA LENGKAP DI SINI>`
- **NIM:** `<ISI NIM DI SINI>`

---

## Deskripsi Proyek

**LootTracker REST API** adalah layanan backend berbasis **ExpressJS** dan **MongoDB (Mongoose)** untuk mencatat serta mengelola koleksi *loot item* pada berbagai judul *game*. Proyek ini menerapkan arsitektur modular (pemisahan *config*, *model*, *routes*, *controllers*, dan *middlewares*), operasi **CRUD** lengkap menggunakan *Path Parameter* & *Query Parameter*, serta penanganan *error* terpusat dengan HTTP status code yang sesuai.

## Teknologi yang Digunakan

- **Runtime:** Node.js (ES Modules)
- **Framework Web:** Express.js v5
- **Database & ODM:** MongoDB & Mongoose
- **Environment Variable:** dotenv
- **Dev Tooling:** Nodemon, Postman

---

## Struktur Folder

```text
LootTracker_RestAPI/
├── postman/
│   └── LootTracker_API.postman_collection.json  # Koleksi pengujian Postman
├── src/
│   ├── config/
│   │   └── database.js          # Koneksi ke MongoDB via Mongoose
│   ├── controllers/
│   │   ├── game.controller.js   # Handler async/await untuk resource Game
│   │   └── loot.controller.js   # Handler async/await untuk resource Loot
│   ├── data/
│   │   ├── data.js              # Data awal (seed) Game & Loot
│   │   └── seed.js              # Script pengisian data awal ke MongoDB
│   ├── middlewares/
│   │   └── validation.js        # Middleware validasi request body
│   ├── models/
│   │   └── game.model.js        # Schema & Model Mongoose (Game + embedded Loot)
│   ├── routes/
│   │   ├── game.routes.js       # Routing /api/games
│   │   └── loot.routes.js       # Routing /api/games/:gameName/loots
│   └── app.js                   # Inisialisasi Express, middleware, routes & error handler
├── .env.example                 # Contoh konfigurasi environment variable
├── .gitignore                   # Mengabaikan node_modules/ dan .env
├── index.js                     # Entry point: koneksi DB lalu menjalankan server
├── package.json
└── README.md
```

---

## Cara Instalasi & Konfigurasi

1. **Clone repositori** dan masuk ke direktori proyek:
   ```bash
   git clone <URL_REPOSITORY_GITHUB>
   cd LootTracker_RestAPI
   ```

2. **Pasang seluruh dependencies:**
   ```bash
   npm install
   ```

3. **Siapkan file `.env`:**
   Salin file `.env.example` menjadi `.env`, lalu sesuaikan nilainya:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://127.0.0.1:27017/loottracker
   ```
   > Jika menggunakan **MongoDB Atlas**, ganti `MONGODB_URI` dengan connection string cluster Atlas Anda:
   > `mongodb+srv://<username>:<password>@<cluster>.mongodb.net/loottracker`

### Environment Variables

| Variabel | Deskripsi | Contoh Nilai |
|---|---|---|
| `PORT` | Port tempat server Express berjalan | `3000` |
| `MONGODB_URI` | Connection string database MongoDB | `mongodb://127.0.0.1:27017/loottracker` |

---

## Menjalankan Server

Pastikan layanan MongoDB lokal sudah aktif (atau koneksi internet tersedia jika memakai MongoDB Atlas).

- **(Opsional) Mengisi database dengan data awal (*seed*):**
  ```bash
  npm run seed
  ```
- **Mode pengembangan (auto-restart dengan Nodemon):**
  ```bash
  npm run dev
  ```
- **Mode normal:**
  ```bash
  npm start
  ```

Server akan berjalan di `http://localhost:3000`.

---

## Daftar Endpoint API

### 1. Status Server

| Method | Endpoint | Deskripsi | Status Code |
|---|---|---|---|
| `GET` | `/` | Mengecek apakah API berjalan | `200` |

### 2. Manajemen Game

| Method | Endpoint | Deskripsi | Status Code |
|---|---|---|---|
| `GET` | `/api/games` | Menampilkan seluruh game beserta daftar loot-nya | `200` |
| `POST` | `/api/games` | Membuat direktori game baru | `201`, `400`, `409` |
| `DELETE` | `/api/games/:gameName` | Menghapus game beserta seluruh item loot yang terdaftar di dalamnya | `200`, `404` |

**Contoh Body `POST /api/games`:**
```json
{
  "gameName": "Hollow Knight"
}
```

### 3. CRUD Loot Item

> Pencarian nama game (`:gameName`) bersifat *case-insensitive*. Gunakan URL encoding jika nama game mengandung spasi (misalnya `Hollow%20Knight` — Postman melakukannya otomatis).

| Method | Endpoint | Deskripsi | Status Code |
|---|---|---|---|
| `GET` | `/api/games/:gameName/loots` | Menampilkan semua loot pada game tertentu | `200`, `404` |
| `GET` | `/api/games/:gameName/loots?search=nama` | Mencari loot pada game berdasarkan nama (*case-insensitive*) | `200`, `404` |
| `GET` | `/api/games/:gameName/loots/:id` | Menampilkan satu loot spesifik berdasarkan `_id` | `200`, `400`, `404` |
| `POST` | `/api/games/:gameName/loots` | Menambahkan item loot baru ke dalam game | `201`, `400`, `404` |
| `PUT` | `/api/games/:gameName/loots/:id` | Memperbarui data item loot secara lengkap berdasarkan `_id` | `200`, `400`, `404` |
| `DELETE` | `/api/games/:gameName/loots/:id` | Menghapus item loot berdasarkan `_id` | `200`, `400`, `404` |

**Contoh Body `POST /api/games/:gameName/loots`:**
```json
{
  "name": "Pale Ore",
  "rarity": "Rare",
  "quantity": 3
}
```

**Contoh Body `PUT /api/games/:gameName/loots/:id`:**
```json
{
  "name": "Pale Ore",
  "rarity": "Epic",
  "quantity": 5
}
```

### Keterangan HTTP Status Code

- `200 OK` — Permintaan berhasil diproses (GET, PUT, DELETE).
- `201 Created` — Data game atau loot baru berhasil dibuat (POST).
- `400 Bad Request` — Body JSON tidak valid, field wajib kosong/salah tipe, atau format ObjectId `:id` tidak valid.
- `404 Not Found` — Game, ID loot, atau endpoint tidak ditemukan.
- `409 Conflict` — Nama game yang didaftarkan sudah ada.
- `500 Internal Server Error` — Kesalahan tak terduga pada sisi server.

---

## Pengujian dengan Postman

Koleksi pengujian lengkap sudah disertakan di dalam repositori pada file:
`postman/LootTracker_API.postman_collection.json`

**Langkah penggunaan:**
1. Jalankan server (`npm run dev`) dan opsional jalankan `npm run seed`.
2. Buka **Postman** → klik **Import** → pilih file `postman/LootTracker_API.postman_collection.json`.
3. Jalankan request secara berurutan pada folder:
   - **0. Cek Server**
   - **1. Manajemen Game** (`GET` semua game, `POST` buat game `Hollow Knight`, serta `DELETE /api/games/:gameName` untuk menghapus game beserta seluruh item loot-nya — jalankan `DELETE` game setelah selesai menguji folder CRUD Loot Item)
   - **2. CRUD Loot Item** (`POST` tambah loot otomatis menyimpan `_id` ke variabel koleksi `{{lootId}}`, lalu uji `GET`, `GET ?search=`, `GET /:id`, `PUT /:id`, dan `DELETE /:id`)
   - **3. Pengujian Error (Negative Cases)** (menguji respons `400`, `404`, dan `409`)
