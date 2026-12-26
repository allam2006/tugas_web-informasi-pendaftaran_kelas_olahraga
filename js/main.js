// UMPRI GYM - JavaScript bersama (Navbar Bootstrap 5, Footer, Mode Gelap, & Kelas Hari Ini)
(function () {
  const root = document.documentElement;

  // Tentukan nama file halaman aktif (mendukung root "/" maupun "/nama-repo/")
  const pathParts = window.location.pathname.split("/").filter(Boolean);
  const lastSegment = pathParts[pathParts.length - 1] || "index.html";
  const currentPage = lastSegment.endsWith(".html") ? lastSegment.toLowerCase() : "index.html";

  const navItems = [
    { label: "Beranda", href: "index.html" },
    { label: "Jadwal Kelas", href: "jadwal.html" },
    { label: "Instruktur", href: "instruktur.html" },
    { label: "Paket & Pendaftaran", href: "daftar.html" },
    { label: "Kontak", href: "kontak.html" }
  ];

  // Render Navbar Bootstrap 5 ke <header id="navbar">
  const navbarHost = document.getElementById("navbar");
  if (navbarHost) {
    const linksHtml = navItems.map((item) => {
      const isActive = currentPage === item.href;
      return `
        <li class="nav-item">
          <a class="nav-link${isActive ? " active" : ""}" href="${item.href}"${isActive ? ' aria-current="page"' : ""}>
            ${item.label}
          </a>
        </li>`;
    }).join("");

    navbarHost.innerHTML = `
      <nav class="navbar navbar-expand-lg navbar-dark bg-bar navbar-umpri sticky-top shadow-sm" aria-label="Navigasi utama">
        <div class="container py-1">
          <a class="navbar-brand" href="index.html">UMPRI GYM</a>
          <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
            aria-controls="mainNavbar"
            aria-expanded="false"
            aria-label="Buka menu navigasi"
          >
            <span class="navbar-toggler-icon"></span>
          </button>

          <div class="collapse navbar-collapse" id="mainNavbar">
            <ul class="navbar-nav mx-lg-auto gap-lg-4 my-2 my-lg-0">
              ${linksHtml}
            </ul>
            <div class="d-flex align-items-center gap-3 pt-2 pt-lg-0">
              <button
                id="tema"
                type="button"
                class="btn btn-link text-white text-decoration-underline p-0 small fw-semibold"
              >Mode gelap</button>
              <a href="daftar.html" class="btn btn-lime btn-sm px-3">Daftar</a>
            </div>
          </div>
        </div>
      </nav>
    `;
  }

  // Render Footer Bootstrap 5 ke <footer id="footer">
  const footerHost = document.getElementById("footer");
  if (footerHost) {
    footerHost.className = "border-top border-line mt-auto bg-surface";
    footerHost.innerHTML = `
      <div class="container py-4">
        <div class="d-flex flex-column flex-md-row gap-3 align-items-md-center justify-content-between small text-muted-custom">
          <div>
            <strong class="font-display fs-5" style="color: var(--head);">UMPRI GYM</strong><br>
            Pringsewu, Lampung
          </div>
          <nav class="d-flex flex-wrap gap-3 gap-md-4" aria-label="Menu footer">
            <a class="footer-link" href="index.html">Beranda</a>
            <a class="footer-link" href="jadwal.html">Jadwal</a>
            <a class="footer-link" href="instruktur.html">Instruktur</a>
            <a class="footer-link" href="daftar.html">Paket</a>
            <a class="footer-link" href="kontak.html">Kontak</a>
          </nav>
          <p class="mb-0">&copy; 2026 UMPRI GYM</p>
        </div>
      </div>
    `;
  }

  // Pengaturan Tema (Mode Gelap / Terang) sinkron dengan Bootstrap data-bs-theme
  function terapkanTema(gelap) {
    root.classList.toggle("dark", gelap);
    root.setAttribute("data-bs-theme", gelap ? "dark" : "light");
    const tombolTema = document.getElementById("tema");
    if (tombolTema) {
      tombolTema.textContent = gelap ? "Mode terang" : "Mode gelap";
    }
  }

  let temaAwalGelap = root.classList.contains("dark");
  try {
    temaAwalGelap = localStorage.getItem("tema") === "gelap";
  } catch (e) { /* penyimpanan tidak tersedia */ }
  terapkanTema(temaAwalGelap);

  const tombolTema = document.getElementById("tema");
  if (tombolTema) {
    tombolTema.addEventListener("click", () => {
      const jadiGelap = !root.classList.contains("dark");
      terapkanTema(jadiGelap);
      try {
        localStorage.setItem("tema", jadiGelap ? "gelap" : "terang");
      } catch (e) { /* penyimpanan tidak tersedia */ }
    });
  }

  // Kelas hari ini (khusus halaman Beranda)
  const namaHariEl = document.getElementById("nama-hari");
  const daftarEl = document.getElementById("kelas-hari-ini");
  if (namaHariEl && daftarEl) {
    const namaHari = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
    const jadwalHarian = {
      0: [["08.00", "Sunday Stretch Yoga"], ["16.00", "Kardio Ringan"]],
      1: [["07.00", "HIIT Burn (Cardio)"], ["16.00", "Strength Pemula"], ["18.30", "Boxing"]],
      2: [["07.00", "Morning Yoga"], ["18.00", "Vinyasa Flow (Yoga)"]],
      3: [["06.30", "Cardio Conditioning"], ["19.00", "Power Lifting (Strength)"]],
      4: [["07.00", "Strength Dasar"], ["17.00", "Yoga Mobilitas"], ["19.00", "Boxing"]],
      5: [["06.30", "Morning Cardio"], ["16.00", "Strength"], ["18.00", "Boxing"]],
      6: [["09.00", "Full Body Strength"], ["16.00", "Yoga & Stretching"]]
    };

    const sekarang = new Date();
    const menitSekarang = sekarang.getHours() * 60 + sekarang.getMinutes();
    namaHariEl.textContent = namaHari[sekarang.getDay()];

    const daftarHariIni = jadwalHarian[sekarang.getDay()] || [];
    daftarEl.innerHTML = "";
    daftarHariIni.forEach(([jam, nama]) => {
      const [j, m] = jam.split(".").map(Number);
      const sudahLewat = j * 60 + m < menitSekarang;
      const li = document.createElement("li");
      li.className = "d-flex justify-content-between py-2 border-bottom border-line" + (sudahLewat ? " kelas-lewat" : "");
      li.innerHTML = `<span class="fw-semibold">${nama}</span><span>${jam} WIB</span>`;
      daftarEl.appendChild(li);
    });
  }
})();
