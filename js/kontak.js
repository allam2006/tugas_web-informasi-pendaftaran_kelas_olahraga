// Akordeon FAQ
document.querySelectorAll(".faq-question").forEach(btn => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    item.classList.toggle("open");
    btn.querySelector("span").textContent = item.classList.contains("open") ? "−" : "+";
  });
});

// Form Kontak
document.getElementById("form-kontak").addEventListener("submit", e => {
  e.preventDefault();
  const status = document.getElementById("kontak-status");
  status.textContent = "Pesan berhasil dikirim. Tim kami akan membalas via email.";
  e.target.reset();
});
