# Student Management - React UI Implementation Practice

**Asynchronous 14: Frontend Individual Challenge**  
Program Studi / Mitra: Studi Independen Celerates

---

## 📋 Deskripsi Proyek
Aplikasi web sederhana berbasis **ReactJS** yang dibuat untuk menampilkan daftar data mahasiswa dalam bentuk tabel interaktif serta fitur jam digital yang diperbarui secara *real-time*. Proyek ini mengimplementasikan konsep dasar **React Hooks** (`useState` dan `useEffect`) serta teknik *rendering* daftar data menggunakan metode array `.map()`.

Seluruh data mahasiswa menggunakan *dummy data* statis yang dikelola langsung di dalam *state* React tanpa memerlukan koneksi *backend* maupun *database*.

---

## ✨ Fitur Utama
1. **Manajemen & Tampilan Data Mahasiswa (`useState` & `.map()`)**
   - Menyimpan 5 data *dummy* mahasiswa dalam bentuk *array of objects* menggunakan `useState`.
   - Menampilkan informasi total jumlah mahasiswa secara dinamis (`students.length`).
   - Melakukan *looping* data menggunakan `.map()` dengan atribut `key` unik (`nim`) untuk merender baris tabel yang memuat kolom: **NIM, Nama Mahasiswa, No. Hp, Email, Alamat, Program Studi,** dan **Tahun Masuk**.

2. **Jam Digital Real-Time (`useEffect` & `setInterval`)**
   - Menampilkan waktu saat ini yang diperbarui setiap 1 detik (`1000 ms`).
   - Menggunakan `useEffect` untuk menjalankan `setInterval()` setelah komponen dirender.
   - Menerapkan *cleanup function* (`clearInterval()`) saat komponen di-*unmount* untuk mencegah *memory leak*.

3. **Antarmuka Responsif (Vanilla CSS)**
   - Desain tabel bersih dengan efek *zebra-striping* dan *hover state* untuk kenyamanan pembacaan data.

---

## 🛠️ Teknologi yang Digunakan
- **ReactJS** (Vite Template)
- **JavaScript (ES6+)**
- **Vanilla CSS3**

---

## 📁 Struktur Proyek
```text
student-management/
├── public/
├── src/
│   ├── App.jsx         # Komponen utama (useState, useEffect, dan tabel data)
│   ├── App.css         # Styling antarmuka aplikasi
│   └── main.jsx        # Entry point aplikasi React
├── index.html
├── package.json
└── README.md
```text

Cara Menjalankan Proyek Secara Lokal
Clone repositori ini:

Bash
git clone [https://github.com/Shafiqusman13/Asynchronous-14-Frontend-Individual-Challenge---React-UI-Implementation-Practice.git](https://github.com/Shafiqusman13/Asynchronous-14-Frontend-Individual-Challenge---React-UI-Implementation-Practice.git)
Masuk ke direktori proyek:

Bash
cd Asynchronous-14-Frontend-Individual-Challenge---React-UI-Implementation-Practice
Instal seluruh dependensi:

Bash
npm install
Jalankan server pengembangan:

Bash
npm run dev
Buka browser dan akses tautan lokal yang muncul (umumnya http://localhost:5173/).

Preview Tampilan Aplikasi
(Opsional: Tambahkan screenshot hasil tampilan web kamu di sini dengan mengunggah gambar ke folder proyek atau menariknya langsung saat mengedit README di GitHub)

Identitas Pembuat
Nama: Shafiq Usman

GitHub: @Shafiqusman13


---

### Cara Menambahkan `README.md` ke GitHub
Setelah membuat dan menyimpan file `README.md` di VS Code, jalankan perintah berikut di terminal untuk mengunggahnya ke repositori GitHub:

```bash
git add README.md
git commit -m "Menambahkan dokumentasi README.md untuk laporan"
git push origin main
