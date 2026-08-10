# Simple Inventory

Simple Inventory adalah aplikasi inventory sederhana berbasis web yang digunakan untuk mengelola data barang.

Project ini dibuat sebagai project pembelajaran untuk memahami konsep CRUD, database, JavaScript, Supabase, serta penggunaan Git dan GitHub dalam pengembangan aplikasi.

## ✨ Fitur

- 📋 Menampilkan daftar barang
- ➕ Menambahkan barang
- ✏️ Mengedit barang
- 🗑️ Menghapus barang
- 💾 Menyimpan data ke database
- 🔄 Mengambil data secara realtime dari Supabase
- 💰 Menampilkan harga dalam format Rupiah
- 🎨 Tampilan antarmuka sederhana dan responsif

## 🛠️ Teknologi

Project ini dibuat menggunakan:

- HTML
- CSS
- JavaScript
- Supabase
- Git
- GitHub

## 🗄️ Struktur Data

Data inventory disimpan pada tabel `barang` di Supabase.

Field yang digunakan:

| Field         | Tipe    | Keterangan      |
| ------------- | ------- | --------------- |
| `id`          | Integer | ID barang       |
| `nama_barang` | Text    | Nama barang     |
| `kategori`    | Text    | Kategori barang |
| `stok`        | Integer | Jumlah stok     |
| `harga`       | Numeric | Harga barang    |

## 📂 Struktur Project

```text
simple-inventory/
│
├── index.html
├── style.css
├── script.js
└── README.md
```
