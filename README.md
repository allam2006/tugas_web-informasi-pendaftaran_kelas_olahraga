# UMPRI Gym — Web Profil & Jadwal Kelas

Website pusat kebugaran berbasis HTML, CSS, Bootstrap 5 (via CDN), dan Vanilla JavaScript dengan fitur filter jadwal, profil instruktur, dark mode, dan simulasi pendaftaran via LocalStorage.

## Pembagian Tugas Tim
- **Anggota 1:** Design System (`style.css`), Global Layout & Dark Mode (`main.js`), Beranda (`index.html`), Manajemen Git.
- **Anggota 2:** Data Simulasi (`data.js`), Halaman & Logika Filter/Pencarian Jadwal (`jadwal.html`, `jadwal.js`).
- **Anggota 3:** Profil Instruktur & Galeri (`instruktur.html`, `instruktur.js`), Aset Gambar (`assets/`).
- **Anggota 4:** Paket Harga, Validasi Form & LocalStorage (`daftar.html`, `daftar.js`).
- **Anggota 5:** Tentang, Peta, FAQ & Kontak (`kontak.html`, `kontak.js`), QA Responsivitas, Dokumentasi & Presentasi.

## Cara Menjalankan
1. Buka folder proyek di VS Code.
2. Jalankan `index.html` menggunakan ekstensi **Live Server** (atau buka langsung di browser).

## Publikasi ke GitHub Pages
Proyek ini berupa situs statis dan dapat di-host gratis melalui GitHub Pages.

1. Buat repositori **publik** baru di GitHub (agar bisa dipakai gratis).
2. Unggah seluruh isi proyek ke repositori, termasuk folder `.github/workflows`.
   Cara termudah untuk menyertakan folder workflow tersembunyi adalah GitHub
   Desktop atau Git dari komputer.
3. Pada repositori, buka **Settings → Pages** lalu pilih **GitHub Actions**
   sebagai sumber deployment.
4. Push ke branch `main` atau `master`. Workflow akan menerbitkan situs secara
   otomatis; status dan alamatnya dapat dilihat di tab **Actions**.
5. Alamat situs akan berbentuk
   `https://NAMA-AKUN.github.io/NAMA-REPOSITORI/`.

Situs dapat dibuka dari HP melalui jaringan internet setelah deployment berhasil.
URL GitHub Pages tersedia selama repositori dan layanan GitHub Pages tetap aktif;
domain khusus memerlukan domain yang dikonfigurasi terpisah. Formulir dan riwayat
pendaftaran saat ini hanya simulasi: data riwayat tersimpan di browser perangkat
masing-masing (LocalStorage), bukan disinkronkan antarperangkat atau dikirim ke
server.