// Akordeon FAQ (Bootstrap Collapse) — memperbarui ikon + / −
document.querySelectorAll(".faq-question").forEach((btn) => {
  const panel = document.querySelector(btn.dataset.bsTarget);
  const icon = btn.querySelector("span");
  if (!panel || !icon) return;
  panel.addEventListener("show.bs.collapse", () => { icon.textContent = "−"; });
  panel.addEventListener("hide.bs.collapse", () => { icon.textContent = "+"; });
});

// Form Kontak
const formKontak = document.getElementById("form-kontak");
if (formKontak) {
  formKontak.addEventListener("submit", (e) => {
    e.preventDefault();

    const status = document.getElementById("kontak-status");
    const nama = document.getElementById("k-nama").value.trim();
    const email = document.getElementById("k-email").value.trim();
    const pesan = document.getElementById("k-pesan").value.trim();

    status.classList.remove("text-danger", "text-success");

    if (nama.length < 3) {
      status.textContent = "Nama minimal 3 karakter.";
      status.classList.add("text-danger");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = "Format email tidak valid.";
      status.classList.add("text-danger");
      return;
    }

    if (pesan.length < 10) {
      status.textContent = "Pesan minimal 10 karakter.";
      status.classList.add("text-danger");
      return;
    }

    status.textContent = "Pesan berhasil dikirim. Tim kami akan membalas via email.";
    status.classList.add("text-success");
    e.target.reset();
  });
}
