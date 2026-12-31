/* ==========================================================
   TEKS PENJELASAN GRAFIK
   Ubah judul, keterangan, atau insight di file ini.
   Nomor kartu (01, 02, ...) dibuat otomatis.
   ========================================================== */
const PENJELASAN = {

  // ---------- A. ANALISIS PENDAPATAN HOTEL ----------
  pendapatan: [
    {
      judul: "Tren Total Pendapatan Berdasarkan Tahun dan Bulan Check-in",
      keterangan: "Menampilkan perubahan total pendapatan hotel berdasarkan bulan check-in selama periode 2021 hingga 2026. Grafik ini memperlihatkan pergerakan pendapatan setiap bulan pada masing-masing tahun pengamatan.",
      insight: "Pendapatan hotel mengalami fluktuasi dari bulan ke bulan selama periode pengamatan. Secara umum, pendapatan bulanan berada pada kisaran sekitar €7,5 juta hingga €12 juta. Data tahun 2026 masih mencakup sebagian periode pengamatan sehingga belum dapat dibandingkan secara keseluruhan dengan tahun-tahun sebelumnya."
    },
    {
      judul: "Total Pendapatan Berdasarkan Hotel",
      keterangan: "Membandingkan total pendapatan yang dihasilkan oleh tiga hotel, yaitu Atlantico, Jacaranda, dan Tirma selama periode pengamatan.",
      insight: "Hotel Jacaranda memperoleh pendapatan tertinggi sebesar €239.684.221,06, diikuti oleh Atlantico sebesar €212.407.313,39. Sementara itu, Tirma menghasilkan pendapatan sebesar €183.112.439,10. Hal ini menunjukkan bahwa Jacaranda memberikan kontribusi pendapatan terbesar dibandingkan kedua hotel lainnya."
    },
    {
      judul: "Total Pendapatan Berdasarkan Booking Source",
      keterangan: "Menampilkan perbandingan total pendapatan hotel berdasarkan sumber pemesanan, yaitu B2B, Direct, dan Web. Grafik ini bertujuan untuk mengetahui sumber pemesanan yang memberikan kontribusi pendapatan terbesar.",
      insight: "Sumber pemesanan B2B menghasilkan pendapatan tertinggi sebesar €284.268.550,96. Selanjutnya, pemesanan melalui Web menghasilkan €222.420.288,72, sedangkan Direct menghasilkan €128.515.133,87. Hasil ini menunjukkan bahwa saluran B2B menjadi sumber pendapatan terbesar bagi ketiga hotel."
    },
    {
      judul: "Total Pendapatan Berdasarkan Kategori Kamar",
      keterangan: "Menampilkan perbandingan total pendapatan berdasarkan lima kategori kamar, yaitu Deluxe Ocean, Junior Suite, Standard, Suite, dan Superior.",
      insight: "Kategori kamar Standard menghasilkan pendapatan tertinggi sebesar €241.718.380,41, diikuti kategori Superior sebesar €186.812.818,99. Sementara itu, kategori Suite menghasilkan pendapatan terendah sebesar €48.211.695,46. Temuan ini menunjukkan bahwa kamar Standard memberikan kontribusi pendapatan paling besar dibandingkan kategori kamar lainnya."
    },
    {
      judul: "Rata-rata Pendapatan Berdasarkan Hotel",
      keterangan: "Membandingkan rata-rata pendapatan yang diperoleh masing-masing hotel, yaitu Atlantico, Jacaranda, dan Tirma.",
      insight: "Hotel Atlantico memiliki rata-rata pendapatan tertinggi sebesar €3.192,03, diikuti Jacaranda sebesar €3.180,48 dan Tirma sebesar €3.151,89. Meskipun total pendapatan Jacaranda paling tinggi, rata-rata pendapatan Atlantico sedikit lebih unggul. Perbedaan rata-rata pendapatan ketiga hotel relatif kecil."
    }
  ],

  // ---------- B. ANALISIS RESERVASI HOTEL ----------
  reservasi: [
    {
      judul: "Jumlah Reservasi Berdasarkan Hotel",
      keterangan: "Menampilkan perbandingan jumlah reservasi pada tiga hotel, yaitu Atlantico, Jacaranda, dan Tirma. Grafik juga memperlihatkan persentase kontribusi masing-masing hotel terhadap keseluruhan reservasi.",
      insight: "Hotel Jacaranda memiliki jumlah reservasi tertinggi sebanyak 75.361 reservasi atau 37,68%. Selanjutnya, Atlantico mencatat 66.543 reservasi atau 33,27%, sedangkan Tirma memiliki 58.096 reservasi atau 29,05%. Hal ini menunjukkan bahwa Jacaranda menjadi hotel dengan jumlah reservasi paling tinggi selama periode pengamatan."
    },
    {
      judul: "Jumlah Reservasi Berdasarkan Booking Source",
      keterangan: "Memperlihatkan distribusi jumlah reservasi berdasarkan tiga sumber pemesanan, yaitu B2B, Web, dan Direct. Grafik ini digunakan untuk mengetahui saluran pemesanan yang paling banyak digunakan pelanggan.",
      insight: "Pemesanan melalui B2B mendominasi dengan jumlah 89.670 reservasi atau 44,84%. Selanjutnya, Web menyumbang 69.989 reservasi atau 34,99%, sedangkan Direct mencatat 40.341 reservasi atau 20,17%. Hasil ini menunjukkan bahwa B2B merupakan sumber reservasi terbesar dibandingkan saluran pemesanan lainnya."
    },
    {
      judul: "Rata-rata Lama Menginap Berdasarkan Hotel",
      keterangan: "Membandingkan rata-rata lama waktu menginap tamu pada masing-masing hotel, yaitu Jacaranda, Atlantico, dan Tirma.",
      insight: "Hotel Jacaranda memiliki rata-rata lama menginap tertinggi, yaitu 6,21 hari, diikuti Atlantico dengan rata-rata 6,18 hari. Perbedaan rata-rata lama menginap kedua hotel tersebut relatif kecil. Hal ini menunjukkan bahwa durasi menginap tamu pada kedua hotel cukup serupa."
    },
    {
      judul: "Tren Reservasi Check-in per Bulan",
      keterangan: "Menampilkan perubahan jumlah reservasi berdasarkan bulan check-in selama periode 2021 hingga 2026. Grafik memperlihatkan pola reservasi bulanan pada ketiga hotel sehingga pergerakan aktivitas pemesanan dapat dibandingkan dari waktu ke waktu.",
      insight: "Jumlah reservasi mengalami fluktuasi setiap bulannya. Pada grafik terlihat jumlah reservasi tertinggi mencapai sekitar 1.249 reservasi, sedangkan beberapa titik terendah berada di sekitar 781 reservasi. Hotel Jacaranda menunjukkan jumlah reservasi bulanan yang cenderung lebih tinggi dibandingkan hotel lainnya. Hal ini menggambarkan adanya perbedaan tingkat aktivitas reservasi pada masing-masing hotel."
    },
    {
      judul: "Jumlah Tamu Berdasarkan Negara Asal",
      keterangan: "Menampilkan persebaran jumlah tamu berdasarkan negara asal menggunakan visualisasi peta geografis. Warna pada peta menggambarkan distribusi jumlah tamu dari berbagai negara yang tercatat dalam data reservasi hotel.",
      insight: "Visualisasi menunjukkan bahwa tamu hotel berasal dari berbagai negara, terutama yang terlihat di kawasan Eropa, seperti Prancis, Spanyol, Inggris, Swedia, dan Norwegia. Hal ini memberikan gambaran mengenai jangkauan pasar internasional hotel dan persebaran asal tamu berdasarkan data reservasi."
    }
  ]
};
