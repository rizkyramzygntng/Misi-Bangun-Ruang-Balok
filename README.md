# Misi Bangun Ruang Balok

Media pembelajaran matematika interaktif untuk memahami **bangun ruang balok** melalui eksplorasi 3D, misi bertahap, dan Tutor AI.

<p align="center">
  <a href="https://rizkyramzygntng.github.io/Misi-Bangun-Ruang-Balok/"><strong>🚀 Buka Aplikasi</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/rizkyramzygntng/Misi-Bangun-Ruang-Balok">Repository</a>
</p>

---

## 📖 Tentang Aplikasi

**Misi Bangun Ruang Balok** adalah aplikasi pembelajaran berbasis web untuk siswa SMP kelas VIII. Siswa mempelajari materi balok melalui pengalaman yang lebih interaktif: memutar balok 3D, membongkar jaring-jaringnya, mengubah ukurannya, dan menyelesaikan soal cerita.

Aplikasi ini dirancang agar siswa **memahami konsep**, bukan sekadar menghafal rumus.

## ✨ Fitur Utama

| Fitur | Deskripsi |
|---|---|
| 🧊 **Visualisasi 3D** | Putar, perbesar, dan jelajahi balok secara langsung di layar. |
| 🎯 **5 Misi Pembelajaran** | Dari unsur balok, jaring-jaring, volume, luas permukaan, hingga diagonal ruang. |
| 🕵️ **Detektif Soal Cerita** | Latihan menentukan apa yang ditanyakan dan rumus yang tepat. |
| 🐉 **Boss Level: Master Balok** | Ujian akhir dengan 3 nyawa dan petunjuk bertingkat. |
| 🤖 **Tutor AI** | Asisten belajar berbasis Groq AI untuk bertanya dan berlatih. |
| 🏆 **Progres & Papan Peringkat** | Menyimpan kemajuan belajar dan skor di perangkat masing-masing. |

## 🗺️ Materi yang Dipelajari

1. **Unsur balok**: sisi, rusuk, titik sudut, dan diagonal ruang.
2. **Jaring-jaring balok**: membongkar dan menyusun kembali balok.
3. **Volume balok**: `V = p × l × t`
4. **Luas permukaan balok**: `L = 2(pl + pt + lt)`
5. **Diagonal bidang dan diagonal ruang**: menggunakan Pythagoras bertahap.

## 🧰 Teknologi

- HTML, CSS, dan JavaScript
- [Three.js](https://threejs.org/) untuk visualisasi 3D
- [Groq API](https://groq.com/) untuk Tutor AI
- Netlify Functions sebagai backend Tutor AI
- GitHub Pages untuk hosting

## 🚀 Menjalankan Secara Lokal

Aplikasi utama bisa dibuka langsung dengan membuka `index.html` di browser. Namun, fitur **Tutor AI** membutuhkan Netlify Functions, sehingga untuk menguji fitur tersebut gunakan:

```bash
npm install -g netlify-cli
netlify dev
```

## 🔐 Konfigurasi Groq API

1. Buat API key di [Groq Console](https://console.groq.com/keys).
2. Buat file `.env` di folder project, lalu isi:

   ```env
   GROQ_API_KEY=masukkan_api_key_groq_di_sini
   ```

3. Jangan pernah mengunggah file `.env` atau API key ke GitHub.
4. Untuk deployment di Netlify, tambahkan `GROQ_API_KEY` pada **Site configuration → Environment variables**, lalu deploy ulang.

## 📄 Lisensi

Dibuat untuk keperluan pembelajaran matematika di sekolah.

---

<p align="center">
  <sub>© Misi Bangun Ruang Balok · Matematika SMP Kelas VIII</sub>
</p>
