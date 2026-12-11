# 🧊 Misi Bangun Ruang Balok

<p align="center">
  <strong>Media pembelajaran matematika interaktif untuk memahami bangun ruang balok.</strong>
  <br>
  Belajar konsep, eksplorasi materi, selesaikan misi, dan diskusikan soal bersama Tutor AI.
</p>

<p align="center">
  <a href="https://github.com/rizkyramzygntng/Misi-Bangun-Ruang-Balok">
    <img src="https://img.shields.io/badge/GitHub-Repository-181717?logo=github" alt="GitHub Repository">
  </a>
  <img src="https://img.shields.io/badge/Platform-Web%20Application-2563eb" alt="Web Application">
  <img src="https://img.shields.io/badge/AI-Groq-f97316" alt="Groq AI">
  <img src="https://img.shields.io/badge/Status-Development-yellow" alt="Development">
</p>

---

## 🌐 Tentang Aplikasi

**Misi Bangun Ruang Balok** adalah aplikasi pembelajaran berbasis web yang dirancang untuk membantu siswa mempelajari materi bangun ruang sisi datar, khususnya balok, melalui pengalaman belajar yang lebih interaktif.

Aplikasi ini menggabungkan penyajian materi, aktivitas atau misi pembelajaran, dan Tutor AI sehingga siswa dapat mempelajari konsep sekaligus memperoleh bantuan ketika mengalami kesulitan.

> **Tujuan:** Membuat pembelajaran bangun ruang balok menjadi lebih menarik, mudah dieksplorasi, dan mendorong siswa untuk memahami proses penyelesaian masalah.

## ✨ Fitur

| Fitur | Deskripsi |
|---|---|
| 📚 Materi Balok | Mengenal konsep dan unsur-unsur bangun ruang balok. |
| 🎯 Misi Pembelajaran | Aktivitas belajar yang dikemas dalam bentuk misi interaktif. |
| 🧠 Latihan Matematika | Membantu siswa memahami dan menyelesaikan persoalan balok. |
| 🤖 Tutor AI | Chatbot berbasis Groq untuk bertanya dan berdiskusi seperti asisten belajar. |
| 🔀 Pilihan Model AI | Memilih model AI Groq yang tersedia pada menu Tutor AI. |
| 💬 Percakapan Lanjutan | Mengirim pertanyaan lanjutan dalam satu sesi percakapan. |

## 🤖 Tutor AI

Tutor AI dirancang sebagai pendamping belajar matematika. Siswa dapat:
- Menanyakan konsep dan rumus balok.
- Meminta penjelasan langkah demi langkah.
- Mendiskusikan volume dan luas permukaan balok.
- Meminta contoh atau latihan soal.
- Memilih model AI yang tersedia pada menu chatbot.

Tutor AI menggunakan **Groq API** melalui Netlify Functions. API key disimpan di environment variable pada sisi server, bukan di kode frontend.

## 🧰 Teknologi

- HTML, CSS, dan JavaScript
- Groq API (chat completions)
- Netlify Functions (backend Tutor AI)
- GitHub Pages (opsi hosting frontend statis)

## 🚀 Menjalankan Secara Lokal

Aplikasi utama dapat dibuka sebagai website statis dengan membuka `index.html`. Namun, fitur Tutor AI membutuhkan backend Netlify Functions sehingga tidak akan bekerja hanya dengan membuka file HTML secara langsung.

Untuk menguji frontend dan fungsi AI secara lokal, diperlukan Node.js dan Netlify CLI:

```bash
npm install -g netlify-cli
netlify dev
```

## 🔐 Konfigurasi Groq API

1. Buat API key melalui [Groq Console](https://console.groq.com/keys).
2. Buat file `.env` di folder project.
3. Isi file tersebut:

```env
GROQ_API_KEY=masukkan_api_key_groq_di_sini
```

4. Jangan membagikan atau mengunggah file `.env` ke GitHub.
5. Untuk deployment Netlify, tambahkan `GROQ_API_KEY` pada **Site configuration → Environment variables**, kemudian deploy ulang.

File `.env.example` disediakan sebagai contoh format konfigurasi.

## 🌍 Deployment: GitHub Pages + Netlify Functions

GitHub Pages hanya meng-host file frontend statis. GitHub Pages **tidak menjalankan** Netlify Functions. Agar website yang di-host di GitHub Pages tetap dapat menggunakan Tutor AI, gunakan Netlify sebagai backend.

### A. Deploy backend Tutor AI ke Netlify

1. Hubungkan repository GitHub ini ke Netlify.
2. Pastikan folder `netlify/functions/tutor.mjs` ikut ter-deploy.
3. Pada pengaturan environment variables Netlify, tambahkan:
   - **Key:** `GROQ_API_KEY`
   - **Value:** API key dari Groq Console
5. Tambahkan environment variable kedua:
   - **Key:** `ALLOWED_ORIGIN`
   - **Value:** alamat GitHub Pages lengkap, misalnya `https://USERNAME.github.io`
6. Deploy situs ke Netlify.
5. Catat URL Netlify, misalnya `https://nama-situs.netlify.app`.

### B. Hubungkan frontend GitHub Pages ke backend Netlify

1. Buka `js/config.js`.
2. Isi URL function Netlify:

```js
window.TUTOR_API_URL = "https://NAMA-SITUS.netlify.app/.netlify/functions/tutor";
```

3. Ganti `NAMA-SITUS` dengan nama situs Netlify milikmu.
4. Simpan perubahan dan push ke GitHub.

### C. Aktifkan GitHub Pages

1. Buka repository GitHub.
2. Pilih **Settings → Pages**.
3. Pada bagian **Build and deployment**, pilih **Deploy from a branch**.
4. Pilih branch `main` dan folder `/ (root)` jika file `index.html` berada di root repository.
5. Klik **Save**.
6. Tunggu proses deployment selesai. GitHub akan menampilkan alamat website dengan format `https://USERNAME.github.io/NAMA-REPOSITORY/`.

> **Catatan penting:** Bila folder project yang di-push adalah folder `misi-balok` dan `index.html` berada di dalamnya, pindahkan isi folder `misi-balok` ke root repository terlebih dahulu agar GitHub Pages dapat menemukan `index.html`.

## 🗂️ Struktur Project

```text
misi-balok/
├── assets/
├── css/
├── js/
│   ├── ai-tutor.js
│   ├── config.js
│   └── ...
├── netlify/
│   └── functions/
│       └── tutor.mjs
├── index.html
├── .env.example
├── .gitignore
└── README.md
```

## 🔒 Keamanan

- Jangan menaruh API key Groq di file HTML, CSS, atau JavaScript frontend.
- Jangan commit file `.env`.
- Simpan API key sebagai environment variable Netlify.
- Gunakan endpoint backend Netlify untuk seluruh permintaan Tutor AI.

## 👨‍💻 Pengembang

**Misi Bangun Ruang Balok**  
Dikembangkan sebagai media pembelajaran matematika berbasis web.

---

<p align="center">
  <strong>Belajar Balok, Selesaikan Misi, Temukan Pemahaman! 🧊</strong>
</p>
