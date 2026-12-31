/* ==========================================================
   PENGATURAN DASHBOARD
   Cukup ubah file ini untuk mengganti judul atau dashboard.
   ========================================================== */
const DASHBOARDS = {
  dashboard1: {
    judul: "Analisis Pendapatan Hotel",
    deskripsi: "Klik grafik atau gunakan filter di dalam dashboard untuk melihat detail data.",
    // Penjelasan grafik: ganti nama & isinya, boleh ditambah/dikurangi
    grafik: [
      { nama: "Grafik 1", penjelasan: "Belum diisi. Tulis apa yang ditampilkan grafik ini dan kesimpulannya." },
      { nama: "Grafik 2", penjelasan: "Belum diisi. Tulis apa yang ditampilkan grafik ini dan kesimpulannya." },
      { nama: "Grafik 3", penjelasan: "Belum diisi. Tulis apa yang ditampilkan grafik ini dan kesimpulannya." }
    ],
    url: "https://public.tableau.com/shared/7NRY77JBF",
    lebar: 1657,   // ukuran asli dashboard (piksel)
    tinggi: 1025,  // 998 + ruang untuk toolbar Tableau
    tinggiHP: 1877 // tinggi khusus layar HP
  },

  dashboard2: {
    judul: "Dashboard Analisis Reservasi Hotel",
    deskripsi: "Klik grafik atau gunakan filter di dalam dashboard untuk melihat detail data.",
    // Penjelasan grafik: ganti nama & isinya, boleh ditambah/dikurangi
    grafik: [
      { nama: "Grafik 1", penjelasan: "Belum diisi. Tulis apa yang ditampilkan grafik ini dan kesimpulannya." },
      { nama: "Grafik 2", penjelasan: "Belum diisi. Tulis apa yang ditampilkan grafik ini dan kesimpulannya." },
      { nama: "Grafik 3", penjelasan: "Belum diisi. Tulis apa yang ditampilkan grafik ini dan kesimpulannya." }
    ],
    url: "https://public.tableau.com/views/RioRamadanHardiansyahKelompok1_VisualisasiUAS/Dashboard1",
    lebar: 1657,
    tinggi: 1025,
    tinggiHP: 1877
  }
};
