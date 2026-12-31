# Dashboard Hotel (Tableau + HTML)

## Cara menjalankan di Visual Studio Code
1. Ekstrak file zip.
2. Buka VS Code > **File > Open Folder** > pilih folder `dashboard-hotel`.
3. Pasang ekstensi **Live Server** (Ritwick Dey) dari menu Extensions.
4. Klik kanan `index.html` > **Open with Live Server**.

Perlu koneksi internet karena dashboard dimuat dari Tableau Public.

## Struktur folder
| File | Fungsi |
|---|---|
| `index.html` | Halaman Dashboard 1 |
| `dashboard2.html` | Halaman Dashboard 2 |
| `css/style.css` | Warna dan tampilan |
| `js/config.js` | Judul, link, dan ukuran dashboard |
| `js/penjelasan.js` | Teks penjelasan grafik |
| `js/app.js` | Menampilkan dashboard dan fungsi tombol |

## Mengganti dashboard
Buka `js/config.js`, lalu ubah `url` pada bagian `dashboard1` atau `dashboard2`.
Lihat kode embed dari Tableau:

- Jika ada `name='path' value='shared&#47;ABC123'`
  maka url = `https://public.tableau.com/shared/ABC123`
- Jika ada `name='name' value='NamaWorkbook&#47;Dashboard2'`
  maka url = `https://public.tableau.com/views/NamaWorkbook/Dashboard2`

Sesuaikan juga `judul`, `deskripsi`, `lebar`, dan `tinggi`
(ambil dari `width` dan `height` di kode embed, tinggi ditambah 27).

## Mengubah penjelasan grafik
Teksnya ada di `js/penjelasan.js`.
Teks "Tentang Proyek" ada di bagian atas `index.html`.

## Tombol
- **Pas Layar / Ukuran Asli**: mengatur skala dashboard
- **Reset** (R): memuat ulang dashboard, filter kembali ke awal
- **Layar Penuh** (F): untuk presentasi
- **Buka di Tableau**: membuka dashboard di tab baru

Catatan: tombol R dan F tidak aktif saat kursor baru saja diklik di dalam
dashboard. Klik area di luar dashboard terlebih dahulu.
