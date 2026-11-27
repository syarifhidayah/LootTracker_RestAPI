# LootTracker REST API — Game Item Management System
Final Project **Study Club Backend Basic — KSM Veterantech UPNVJ 2026**.


## Identitas Pembuat
- **Nama:** Muhammad Syarif Hidayah
- **NIM:** `2510512062`


## Deskripsi Proyek
**LootTracker REST API** adalah layanan backend berbasis **ExpressJS** dan **MongoDB (Mongoose)** untuk mencatat serta mengelola koleksi item pada berbagai judul game. Proyek ini menerapkan arsitektur modular (pemisahan per fitur *game*, *item*, *middlewares*, serta koneksi database), operasi **CRUD** lengkap menggunakan *Path Parameter* & *Query Parameter*, serta penanganan *error* terpusat dengan HTTP status code yang sesuai.


## Tools/Stack yang Digunakan
- Node.js
- Express.js v5
- MongoDB & Mongoose
- dotenv
- Nodemon, Postman


## Struktur Folder
```text
LootTracker_RestAPI/
├── src/
│   ├── game/
│   │   ├── game.controller.js   # Handler async/await untuk resource Game
│   │   ├── game.model.js        # Schema & Model Mongoose
│   │   └── game.route.js        # Routing /api/games
│   ├── item/
│   │   ├── item.controller.js   # Handler async/await untuk resource Item
│   │   └── item.route.js        # Routing /api/games/:gameName/items
│   ├── middlewares/
│   │   └── validation.js        # Middleware untuk validasi request body
│   ├── seeding_data/
│   │   ├── data.js              # Data awal (seed) Game & Item
│   │   └── seed.js              # Script pengisian data awal ke MongoDB
│   ├── db.js                    # Koneksi ke MongoDB via Mongoose
│   └── main.js                  # Entry point, konfigurasi Express, routes & error handler
├── .env.example                 # Contoh konfigurasi environment variable
├── .gitignore                   # Mengabaikan node_modules/ dan .env
├── LootTracker_API.postman_collection  # Koleksi pengujian API menggunakan Postman
├── package-lock.json
├── package.json
└── README.md
```

## Cara Instalasi & Konfigurasi
1. **Clone repositori** dan masuk ke direktori proyek

2. **Pasang seluruh dependencies**

3. **Siapkan file `.env`:**
   Salin file `.env.example` menjadi `.env`, lalu sesuaikan nilainya:
   PORT=3000
   MONGODB_URI=mongodb://127.0.0.1:27017/loottracker


### Environment Variables
| Variabel      | Deskripsi                           | Contoh Nilai                            |
|---------------|-------------------------------------|-----------------------------------------|
| `PORT`        | Port tempat server Express berjalan | `3000`                                  |
| `MONGODB_URI` | Connection string database MongoDB  | `mongodb://127.0.0.1:27017/loottracker` |


## Menjalankan Server
Pastikan layanan MongoDB lokal sudah aktif (atau koneksi internet tersedia jika memakai MongoDB Atlas).

- **(Opsional) Mengisi database dengan data awal**
  npm run seed

- **Auto-restart dengan Nodemon**
  npm run dev

- **Mode normal**
  npm start

Server akan berjalan di `http://localhost:3000`.

---

## Daftar Endpoint API

### 1. Status Server
| Method | Endpoint | Deskripsi                    | Status Code |
|--------|----------|------------------------------|-------------|
| `GET`  | `/`      | Mengecek apakah API berjalan | `200`       |

### 2. Manajemen Game
| Method   | Endpoint               | Deskripsi                                                            | Status Code         |
|----------|------------------------|----------------------------------------------------------------------|---------------------|
| `GET`    | `/api/games`           | Menampilkan daftar seluruh nama game                                 | `200`               |
| `GET`    | `/api/games/:gameName` | Menampilkan satu game spesifik berdasarkan nama (*case-insensitive*) | `200`, `404`        |
| `POST`   | `/api/games`           | Membuat direktori game baru                                          | `201`, `400`, `409` |
| `DELETE` | `/api/games/:gameName` | Menghapus game beserta seluruh item yang terdaftar di dalamnya       | `200`, `404`        |

### 3. Management Item
| Method   | Endpoint                                 | Deskripsi                                                    | Status Code                |
|----------|------------------------------------------|--------------------------------------------------------------|----------------------------|
| `GET`    | `/api/games/:gameName/items`             | Menampilkan semua item pada game tertentu                    | `200`, `404`               |
| `GET`    | `/api/games/:gameName/items?search=nama` | Mencari item pada game berdasarkan nama (*case-insensitive*) | `200`, `404`               |
| `GET`    | `/api/games/:gameName/items/:id`         | Menampilkan satu item spesifik berdasarkan `_id`             | `200`, `400`, `404`        |
| `POST`   | `/api/games/:gameName/items`             | Menambahkan item baru ke dalam game                          | `201`, `400`, `404`, `409` |
| `PUT`    | `/api/games/:gameName/items/:id`         | Memperbarui data item secara lengkap berdasarkan `_id`       | `200`, `400`, `404`, `409` |
| `DELETE` | `/api/games/:gameName/items/:id`         | Menghapus item berdasarkan `_id`                             | `200`, `400`, `404`        |

### 4. Testing Error
| Method | Endpoint                                | Deskripsi                                                          | Status Code |
|--------|-----------------------------------------|--------------------------------------------------------------------|-------------|
| `POST` | `/api/games/`                           | Menambahkan game dengan field gameName kosong                      | `400`       |
| `POST` | `/api/games/`                           | Menambahkan game dengan field gameName yang sudah ada (elden ring) | `409`       |
| `POST` | `/api/games/elden ring/items`           | Menambah item dengan salah satu field dikosongkan                  | `400`       |
| `POST` | `/api/games/elden ring/items`           | Menambahkan item yang sama (Golden Rune)                           | `409`       |
| `GET`  | `/api/games/zelda`                      | Mencari game yang belum ada (zelda)                                | `404`       |
| `GET`  | `/api/games/elden ring/items/0`         | Mencari item dengan id tidak valid                                 | `400`       |
| `GET`  | `/api/games/elden ring/items?search=bow`| Mencari item yang belum ada (bow)                                  | `404`       |
| `PUT`  | `/api/games/elden ring/items/:id`       | Update item dengan mengkosongkan salah satu fieldnya               | `400`       |
---

