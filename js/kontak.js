// Akordeon FAQ (Bootstrap Collapse) — hanya memperbarui ikon + / −
document.querySelectorAll(".faq-question").forEach(btn => {
  const panel = document.querySelector(btn.dataset.bsTarget);
  const icon = btn.querySelector("span");
  panel.addEventListener("show.bs.collapse", () => { icon.textContent = "−"; });
  panel.addEventListener("hide.bs.collapse", () => { icon.textContent = "+"; });
});

// Form Kontak
document.getElementById("form-kontak").addEventListener("submit", e => {
  e.preventDefault();

  const status = document.getElementById("kontak-status");
  const nama = document.getElementById("k-nama").value.trim();
  const email = document.getElementById("k-email").value.trim();
  const pesan = document.getElementById("k-pesan").value.trim();

  if (nama.length < 3) {
    status.textContent = "Nama minimal 3 karakter.";
    status.style.color = "var(--primary)";
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    status.textContent = "Format email tidak valid.";
    status.style.color = "var(--primary)";
    return;
  }

  if (pesan.length < 10) {
    status.textContent = "Pesan minimal 10 karakter.";
    status.style.color = "var(--primary)";
    return;
  }

  status.textContent = "Pesan berhasil dikirim. Tim kami akan membalas via email.";
  status.style.color = "";
  e.target.reset();
});