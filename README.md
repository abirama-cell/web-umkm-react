# 🍗 Ayam Bakar Djokdja — Web UMKM React

Aplikasi web pemesanan makanan untuk UMKM Ayam Bakar Djokdja. Dibangun dengan **React + Vite** (frontend) dan **Node.js + Express** (backend), menggunakan **MySQL** sebagai database.

---

## 🧰 Persiapan Software

| Software | Download |
|---|---|
| Node.js (v18+) | https://nodejs.org |
| XAMPP (MySQL) | https://www.apachefriends.org |
| Git | https://git-scm.com |

---

## 📥 Langkah 1 — Clone Project

```bash
git clone https://github.com/abirama-cell/web-umkm-react.git
cd web-umkm-react
```

---

## 🗄️ Langkah 2 — Setup Database

1. Jalankan **XAMPP** → Start **Apache** dan **MySQL**
2. Buka `http://localhost/phpmyadmin`
3. Buat database baru bernama: **`umkm_toko`**
4. Klik tab **Import** → pilih file `backend/umkm_toko.sql` → klik **Go**

---

## ⚙️ Langkah 3 — Setup Backend

```bash
cd backend
npm install
```

Buat file `.env` dari template:
```bash
copy .env.example .env
```

Edit file `.env` sesuai setting MySQL kamu:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=     ← kosongkan jika tidak ada password XAMPP
DB_NAME=umkm_toko
PORT=5000
```

Jalankan backend:
```bash
node server.js
```

✅ Berhasil jika muncul: `Server jalan di http://localhost:5000`

---

## 🌐 Langkah 4 — Setup Frontend

Buka **terminal baru**:

```bash
cd UTS_WEB_KEMITRAAN
npm install
npm run dev
```

✅ Berhasil jika muncul: `Local: http://localhost:5173/`

---

## 🚀 Akses Aplikasi

| Halaman | URL |
|---|---|
| 🏠 Beranda | http://localhost:5173 |
| 🍽️ Menu | http://localhost:5173/menu |
| 🛒 Keranjang | http://localhost:5173/cart |
| 📋 Status Pesanan | http://localhost:5173/track |
| 🔐 Admin Panel | http://localhost:5173/admin |

---

## 📋 Ringkasan Cepat

```bash
# Terminal 1 — Backend
cd backend && npm install
copy .env.example .env   # lalu edit .env
node server.js

# Terminal 2 — Frontend
cd UTS_WEB_KEMITRAAN && npm install
npm run dev
```
