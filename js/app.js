/* ==========================================================
   LOGIKA HALAMAN
   1. Ambil pengaturan dari config.js
   2. Tampilkan dashboard Tableau di dalam <iframe>
   3. Jalankan tombol-tombol interaktif
   ========================================================== */

// ---------- 1. Ambil pengaturan ----------
const data = DASHBOARDS[document.body.dataset.dashboard];

const panel    = document.getElementById("panel");
const viewport = document.getElementById("viewport");
const stage    = document.getElementById("stage");
const loader   = document.getElementById("loader");
const btnPas   = document.getElementById("btnPas");
const btnAsli  = document.getElementById("btnAsli");
const btnReset = document.getElementById("btnReset");
const btnPenuh = document.getElementById("btnPenuh");
const btnBuka  = document.getElementById("btnBuka");

document.getElementById("judul").textContent = data.judul;
document.getElementById("deskripsi").textContent = data.deskripsi;

// Buat satu kartu untuk setiap grafik
data.grafik.forEach((g) => {
  const kartu = document.createElement("article");
  kartu.className = "kartu";
  const judul = document.createElement("h3");
  const isi = document.createElement("p");
  judul.textContent = g.nama;
  isi.textContent = g.penjelasan;
  kartu.append(judul, isi);
  document.getElementById("daftarGrafik").appendChild(kartu);
});

let mode = "pas";   // "pas" = diperkecil sesuai layar, "asli" = 100%
let iframe = null;

// ---------- 2. Tampilkan dashboard ----------
function buatDashboard() {
  // Kalau link belum diisi, tampilkan petunjuk
  if (!data.url) {
    loader.hidden = true;
    stage.innerHTML = `
      <div class="kosong">
        <h2>Dashboard belum dipasang</h2>
        <p>Buka <code>js/config.js</code>, lalu isi bagian <code>url</code>.</p>
      </div>`;
    [btnPas, btnAsli, btnReset, btnPenuh].forEach(b => b.disabled = true);
    btnBuka.hidden = true;
    return;
  }

  btnBuka.href = data.url;

  iframe = document.createElement("iframe");
  iframe.title = data.judul;
  iframe.allowFullscreen = true;
  // Sembunyikan spinner setelah dashboard selesai dimuat
  iframe.addEventListener("load", () => loader.hidden = true);
  // Parameter tambahan agar Tableau tampil sebagai embed
  iframe.src = data.url + "?:embed=yes&:showVizHome=no&:toolbar=yes&:tabs=no&:language=en-US";

  stage.appendChild(iframe);
  aturUkuran();
}

// ---------- Atur ukuran agar pas dengan layar ----------
function aturUkuran() {
  if (!iframe) return;

  // Di HP: ikuti lebar layar supaya Tableau memakai tata letak HP
  if (window.innerWidth <= 500) {
    iframe.style.width = "100%";
    iframe.style.height = data.tinggiHP + "px";
    iframe.style.transform = "none";
    stage.style.width = "100%";
    stage.style.height = data.tinggiHP + "px";
    return;
  }

  let skala = 1;
  if (mode === "pas") {
    skala = viewport.clientWidth / data.lebar;
    // Saat layar penuh, tinggi juga harus muat
    if (document.fullscreenElement) {
      skala = Math.min(skala, viewport.clientHeight / data.tinggi);
    }
  }

  iframe.style.width = data.lebar + "px";
  iframe.style.height = data.tinggi + "px";
  iframe.style.transform = `scale(${skala})`;
  stage.style.width = data.lebar * skala + "px";
  stage.style.height = data.tinggi * skala + "px";
}

// ---------- 3. Tombol interaktif ----------
function gantiMode(modeBaru) {
  mode = modeBaru;
  btnPas.classList.toggle("active", mode === "pas");
  btnAsli.classList.toggle("active", mode === "asli");
  aturUkuran();
}

function resetDashboard() {
  if (!iframe) return;
  loader.hidden = false;
  iframe.src = iframe.src;  // muat ulang = filter kembali ke awal
}

function layarPenuh() {
  if (!iframe) return;
  if (document.fullscreenElement) {
    document.exitFullscreen();
  } else if (panel.requestFullscreen) {
    panel.requestFullscreen();
  }
}

btnPas.addEventListener("click", () => gantiMode("pas"));
btnAsli.addEventListener("click", () => gantiMode("asli"));
btnReset.addEventListener("click", resetDashboard);
btnPenuh.addEventListener("click", layarPenuh);

// Jalan pintas keyboard: F = layar penuh, R = reset
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key.toLowerCase() === "f") layarPenuh();
  if (e.key.toLowerCase() === "r") resetDashboard();
});

// Hitung ulang ukuran saat jendela berubah
window.addEventListener("resize", aturUkuran);
document.addEventListener("fullscreenchange", () => {
  btnPenuh.innerHTML = document.fullscreenElement
    ? "&#10005; Keluar"
    : "&#9974; Layar Penuh";
  setTimeout(aturUkuran, 100);
});

buatDashboard();
