<h1 align="center">🧊 Misi Bangun Ruang Balok</h1>

<p align="center">
  <strong>Belajar bangun ruang balok lewat eksplorasi 3D, misi bertahap, dan Tutor AI.</strong>
</p>

<p align="center">
  <a href="https://misi-bangun-ruang-balok.netlify.app/">
    <img src="https://img.shields.io/badge/🚀_Buka_Aplikasi-Klik_di_sini-2563eb?style=for-the-badge" alt="Buka Aplikasi">
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Matematika-SMP_Kelas_VIII-22c55e?style=flat-square" alt="Kelas VIII">
  <img src="https://img.shields.io/badge/Platform-Web-f59e0b?style=flat-square" alt="Web">
  <img src="https://img.shields.io/badge/AI-Groq-f97316?style=flat-square" alt="Groq AI">
  <img src="https://img.shields.io/badge/Hosting-Netlify-00C7B7?style=flat-square" alt="Netlify">
</p>

---

## 🧭 Menu Cepat

| 🚀 Aplikasi | 📖 Informasi | 🛠️ Pengembang |
|:---:|:---:|:---:|
| [Buka Aplikasi](https://misi-bangun-ruang-balok.netlify.app/) | [Tentang](#-tentang-aplikasi) | [Teknologi](#-teknologi) |
| [Tutor AI](https://misi-bangun-ruang-balok.netlify.app/) | [Fitur](#-fitur-utama) | [Jalankan Lokal](#-jalankan-secara-lokal) |
| [Materi](#-materi-yang-dipelajari) | [Cara Belajar](#-cara-belajar) | [Repository](https://github.com/rizkyramzygntng/Misi-Bangun-Ruang-Balok) |

> 💡 **Tips:** Buka aplikasi, buat akun atau masuk sebagai tamu, lalu mulai dari **Misi 1**. Boss Level terbuka setelah 3 misi selesai.

---

## 📖 Tentang Aplikasi

**Misi Bangun Ruang Balok** adalah media pembelajaran matematika interaktif untuk siswa SMP kelas VIII. Siswa bisa memutar balok 3D, membongkar jaring-jaringnya, mengubah ukurannya, dan menyelesaikan soal cerita.

Tujuannya sederhana: siswa **memahami konsep**, bukan sekadar menghafal rumus.

## ✨ Fitur Utama

| Fitur | Deskripsi |
|---|---|
| 🧊 **Visualisasi 3D** | Putar, perbesar, dan jelajahi balok langsung di layar. |
| 🎯 **5 Misi Pembelajaran** | Unsur balok, jaring-jaring, volume, luas permukaan, dan diagonal ruang. |
| 🕵️ **Detektif Soal Cerita** | Latihan menentukan apa yang ditanyakan dan rumus yang tepat. |
| 🐉 **Boss Level: Master Balok** | Ujian akhir dengan 3 nyawa dan petunjuk bertingkat. |
| 🤖 **Tutor AI** | Asisten belajar berbasis Groq AI untuk bertanya dan berlatih. |
| 🏆 **Progres & Peringkat** | Menyimpan kemajuan dan skor di perangkat masing-masing. |

## 🗺️ Cara Belajar

1. **Masuk** atau daftar akun, atau pilih **Main sebagai Tamu**.
2. Kerjakan **Misi 1 sampai 5** dan **Detektif Soal Cerita**.
3. Setelah 3 misi selesai, **Boss Level** terbuka.
4. Kalikan semua pemahamanmu di Boss Level untuk mendapatkan skor akhir.

## 📚 Materi yang Dipelajari

<details>
<summary><b>📘 Misi 1 — Kenali Balok</b></summary>

<br>

Unsur-unsur balok: **6 sisi**, **12 rusuk**, **8 titik sudut**, dan **4 diagonal ruang**.
</details>

<details>
<summary><b>📗 Misi 2 — Bongkar Balok</b></summary>

<br>

Membuka balok menjadi jaring-jaring 2D. Sisi yang berhadapan selalu sama ukurannya.
</details>

<details>
<summary><b>📙 Misi 3 — Math Lab Volume</b></summary>

<br>

Volume balok dihitung dengan rumus:

```
V = p × l × t
```

Ubah ukuran panjang, lebar, dan tinggi, lalu lihat jumlah kubus satuannya.
</details>

<details>
<summary><b>📕 Misi 4 — Bedah Luas Permukaan</b></summary>

<br>

Luas permukaan balok dihitung dengan rumus:

```
L = 2(pl + pt + lt)
```

Angka 2 muncul karena setiap pasang sisi yang berhadapan memiliki luas yang sama.
</details>

<details>
<summary><b>📓 Misi 5 — Diagonal Challenge</b></summary>

<br>

Membedakan **diagonal bidang** dan **diagonal ruang**, lalu menghitungnya dengan Pythagoras bertahap:

```
d_alas  = √(p² + l²)
d_ruang = √(d_alas² + t²)
```
</details>

<details>
<summary><b>📖 Detektif Soal Cerita</b></summary>

<br>

Menandai kata kunci pada soal cerita, menentukan apa yang ditanyakan, lalu memilih rumus yang tepat.
</details>

## 🧰 Teknologi

- HTML, CSS, dan JavaScript
- [Three.js](https://threejs.org/) untuk visualisasi 3D
- [Groq API](https://groq.com/) untuk Tutor AI
- [Netlify](https://www.netlify.com/) untuk hosting dan Netlify Functions
- [Font Awesome](https://fontawesome.com/) untuk ikon

## 🚀 Jalankan Secara Lokal

Aplikasi utama bisa dibuka dengan membuka `index.html` di browser. Fitur **Tutor AI** membutuhkan Netlify Functions, jadi untuk menjalankannya di komputer:

```bash
npm install -g netlify-cli
netlify dev
```

Buat file `.env` di folder project berisi:

```env
GROQ_API_KEY=isi_api_key_kamu
```

> ⚠️ Jangan pernah mengunggah file `.env` atau API key ke GitHub.

## 📄 Lisensi

Dibuat untuk keperluan pembelajaran matematika di sekolah.

---

<p align="center">
  <a href="#-misi-bangun-ruang-balok">⬆️ Kembali ke atas</a>
  <br><sub>© Misi Bangun Ruang Balok · Matematika SMP Kelas VIII</sub>
</p>
