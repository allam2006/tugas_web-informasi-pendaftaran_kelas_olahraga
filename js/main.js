document.addEventListener("DOMContentLoaded", () => {
  const page = location.pathname.split("/").pop() || "index.html";

  // Inject Navbar (Bootstrap navbar + offcanvas)
  const nav = document.getElementById("navbar");
  if (nav) {
    const link = (href, label) => `
          <li class="nav-item"><a href="${href}" class="nav-link ${page === href ? 'active' : ''}"${page === href ? ' aria-current="page"' : ''}>${label}</a></li>`;

    nav.className = "navbar sticky-top border-bottom";
    nav.innerHTML = `
      <div class="container">
        <a href="index.html" class="navbar-brand d-inline-flex align-items-center gap-2 fw-bolder fs-5 m-0 p-0" aria-label="UMPRI GYM">
          <img src="asset/img.png" alt="" width="38" height="38" class="object-fit-contain">
          <span class="logo-name">UMPRI GYM</span>
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#primary-navigation" aria-controls="primary-navigation" aria-label="Buka menu navigasi">
          <span class="navbar-toggler-icon"></span>
        </button>
      </div>`;

    // Offcanvas diletakkan di luar navbar sticky agar tidak tertutup backdrop
    const drawer = document.createElement("div");
    drawer.className = "offcanvas offcanvas-end";
    drawer.id = "primary-navigation";
    drawer.tabIndex = -1;
    drawer.setAttribute("aria-labelledby", "primary-navigation-label");
    drawer.innerHTML = `
      <div class="offcanvas-header">
        <h5 class="offcanvas-title" id="primary-navigation-label">Menu</h5>
        <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Tutup menu navigasi"></button>
      </div>
      <div class="offcanvas-body">
        <ul class="navbar-nav gap-1">${link("index.html", "Beranda")}${link("jadwal.html", "Jadwal")}${link("instruktur.html", "Instruktur")}${link("daftar.html", "Paket & Daftar")}${link("kontak.html", "Kontak")}
        </ul>
      </div>`;
    nav.after(drawer);
  }

  // Inject Footer
  const footer = document.getElementById("footer");
  if (footer) {
    footer.className = "footer border-top py-4 text-center mt-4";
    footer.innerHTML = `
      <div class="container">
        <p>&copy; 2026 UMPRI GYM.</p>
      </div>`;
  }

  // Carousel keunggulan di Beranda kini memakai Bootstrap Carousel (lihat index.html)

  document.documentElement.removeAttribute("data-theme");
  localStorage.removeItem("theme");
});