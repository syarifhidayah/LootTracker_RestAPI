# LootTracker - Game Item Management System

## Gambaran Umum File
Proyek ini menggunakan arsitektur modularisasi (`import`/`export`) dengan 3 file utama:
1. `data.js`: Menyimpan state dan array data secara global (sudah disisipkan data seed dummy).
2. `functions.js`: Berisi logic function untuk manajemen direktori game dan fitur CRUD item loot, termasuk pencarian.
3. `index.js`: Program utama yang menangani tampilan dan input pengguna via CLI interaktif.

## Format Data
Data disimpan dengan struktur Array of Objects bertingkat untuk mengakomodasi banyak game:
games [gameName, items(id,name,rarity,quantity)]

**Keterangan:**
Setiap item loot menyimpan data:
- `id`: Identifier unik.
- `name`: Nama item hasil loot.
- `rarity`: Tingkat kelangkaan item.
- `quantity`: Jumlah item.

## Penjelasan Masing-Masing Function
1. `findGame()`: Memeriksa apakah nama game ada di data array 'games'.
2. `createGame()`: Membuat objek data game baru ke dalam memori array.
3. `addItem()`: Menambah data item loot baru (nama, rarity, jumlah) ke array 'items'.
4. `readItem()`: Menampilkan seluruh data item di suatu game.
5. `searchItemByName()`: Mencari item di dalam array berdasarkan kemiripan string nama menggunaakn 'filter' dan 'include.
6. `updateItem()`: Memperbarui data item berdasarkan 'id'.
7. `deleteItem()`: Menghapus objek item berdasarkan 'id' menggunakan 'splice'.

