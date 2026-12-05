document.addEventListener("DOMContentLoaded", () => {
  const page = location.pathname.split("/").pop() || "index.html";

  // Inject Navbar
  const nav = document.getElementById("navbar");
  if (nav) {
    nav.className = "navbar";
    nav.innerHTML = `
      <div class="container nav-wrap">
        <a href="index.html" class="logo">IRONPULSE GYM</a>
        <ul class="nav-links">
          <li><a href="index.html" class="${page === 'index.html' ? 'active' : ''}">Beranda</a></li>
          <li><a href="jadwal.html" class="${page === 'jadwal.html' ? 'active' : ''}">Jadwal</a></li>
          <li><a href="instruktur.html" class="${page === 'instruktur.html' ? 'active' : ''}">Instruktur</a></li>
          <li><a href="daftar.html" class="${page === 'daftar.html' ? 'active' : ''}">Paket & Daftar</a></li>
          <li><a href="kontak.html" class="${page === 'kontak.html' ? 'active' : ''}">Kontak</a></li>
          <li><button id="theme-toggle" class="btn btn-outline">Mode Gelap</button></li>
        </ul>
      </div>`;
  }

  // Inject Footer
  const footer = document.getElementById("footer");
  if (footer) {
    footer.className = "footer";
    footer.innerHTML = `
      <div class="container">
        <p>&copy; 2026 IronPulse Gym. Semua hak dilindungi.</p>
      </div>`;
  }

  // Dark / Light Mode Toggle
  const toggleBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  if (toggleBtn) {
    toggleBtn.textContent = savedTheme === "dark" ? "Mode Terang" : "Mode Gelap";
    toggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
      toggleBtn.textContent = next === "dark" ? "Mode Terang" : "Mode Gelap";
    });
  }
});
