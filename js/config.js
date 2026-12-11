/* =========================================================
   config.js — namespace global MB + konfigurasi aplikasi.
   File ini HARUS dimuat paling pertama (sebelum js lainnya).
   ========================================================= */
window.MB = window.MB || {};
window.MB.actions = window.MB.actions || {}; // aksi tombol (data-action)
window.MB.onEnter = window.MB.onEnter || {}; // fungsi yang dijalankan saat layar dibuka

/* Konfigurasi umum */
MB.CONFIG = {
  PASSWORD_MIN: 4,               // panjang minimal kata sandi
  POINTS_PER_TASK: 10,           // poin tiap misi / soal cerita
  POINTS_PER_BOSS_STAGE: 8,      // poin tiap level boss
  BOSS_LIVES: 3,                 // nyawa boss
  BOSS_HINTS: 2,                 // jumlah petunjuk boss
  BOSS_REQUIRED_MISSIONS: 3,     // misi minimal sebelum boss terbuka
  BGM_FILES: {
    chill: "",                   // isi path mp3 jika ingin musik sendiri, kosong = musik sintetis
    boss: "",
  },
};

/* Daftar misi & urutan tugas */
MB.MISSIONS = ["misi1", "misi2", "misi3", "misi4", "misi5"];
MB.TASKS = [...MB.MISSIONS, "story"];
MB.BOSS_STAGES = 5;
MB.MAX_SCORE = MB.TASKS.length * MB.CONFIG.POINTS_PER_TASK + MB.BOSS_STAGES * MB.CONFIG.POINTS_PER_BOSS_STAGE;

/* Metadata kartu di peta misi */
MB.MISSION_META = [
  { id: "misi1", tag: "Misi 1", color: "var(--primary)", icon: "fa-cube", title: "Kenali Balok", sub: "Unsur-unsur balok", desc: "Putar balok 3D dan kenali sisi, rusuk, titik sudut, serta diagonal ruang.", cta: "Mulai misi" },
  { id: "misi2", tag: "Misi 2", color: "#a78bfa", icon: "fa-box-open", title: "Bongkar Balok", sub: "Jaring-jaring balok", desc: "Buka balok menjadi jaring-jaring 2D dan cari yang bisa dilipat kembali.", cta: "Mulai misi" },
  { id: "misi3", tag: "Misi 3", color: "var(--blue)", icon: "fa-vector-square", title: "Math Lab Volume", sub: "Volume balok", desc: "Ubah panjang, lebar, dan tinggi, lalu lihat jumlah kubus satuannya.", cta: "Mulai misi" },
  { id: "misi4", tag: "Misi 4", color: "var(--amber)", icon: "fa-palette", title: "Bedah Luas Permukaan", sub: "Luas permukaan balok", desc: "Pelajari pasangan sisi yang berhadapan dan asal angka 2 pada rumus.", cta: "Mulai misi" },
  { id: "misi5", tag: "Misi 5", color: "var(--rose)", icon: "fa-bolt", title: "Diagonal Challenge", sub: "Diagonal bidang & ruang", desc: "Bedakan dua jenis diagonal dan hitung panjangnya dengan Pythagoras bertahap.", cta: "Mulai misi" },
  { id: "story", tag: "Spesial", color: "var(--green)", icon: "fa-magnifying-glass", title: "Detektif Soal Cerita", sub: "Soal cerita balok", desc: "Tandai kata kunci pada soal cerita agar tidak salah memilih rumus.", cta: "Mulai misi" },
];

/* URL backend Tutor AI.
   Jika frontend di-host di GitHub Pages, isi dengan URL Netlify Function milikmu, contoh:
   "https://NAMA-SITUS.netlify.app/.netlify/functions/tutor"
   Jika frontend dan function sama-sama di Netlify, biarkan kosong. */
window.TUTOR_API_URL = "";
