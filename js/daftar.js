const billingToggle = document.getElementById("billing-toggle");
const priceVals = document.querySelectorAll(".price-val");
const form = document.getElementById("form-daftar");
const errEl = document.getElementById("form-error");
const buktiEl = document.getElementById("bukti-booking");
const riwayatEl = document.getElementById("riwayat-list");

// Toggle Bulanan vs Tahunan
billingToggle.addEventListener("change", () => {
  priceVals.forEach(el => {
    el.textContent = billingToggle.checked ? el.dataset.year : el.dataset.month;
  });
});

// Load & Render Riwayat dari LocalStorage
function getRiwayat() {
  return JSON.parse(localStorage.getItem("gym_bookings") || "[]");
}

function renderRiwayat() {
  const data = getRiwayat();
  if (!data.length) {
    riwayatEl.innerHTML = "<p style='color:var(--muted)'>Belum ada pendaftaran.</p>";
    return;
  }
  riwayatEl.innerHTML = data.map(item => `
    <div style="padding:10px 0; border-bottom:1px solid var(--border); font-size:0.9rem;">
      <strong>${item.kode}</strong> — ${item.nama}<br>
      <span>${item.paket} (${item.periode}) &bull; ${item.tanggal}</span>
    </div>
  `).join("");
}

// Validasi & Simpan Pendaftaran
form.addEventListener("submit", e => {
  e.preventDefault();
  const nama = document.getElementById("nama").value.trim();
  const email = document.getElementById("email").value.trim();
  const hp = document.getElementById("hp").value.trim();
  const paket = document.getElementById("paket").value;

  if (nama.length < 3) return errEl.textContent = "Nama minimal 3 karakter.";
  if (!email.includes("@")) return errEl.textContent = "Format email tidak valid.";
  if (!/^[0-9]{10,14}$/.test(hp)) return errEl.textContent = "Nomor HP harus 10–14 digit angka.";
  errEl.textContent = "";

  const booking = {
    kode: "IP-" + Math.floor(10000 + Math.random() * 90000),
    nama, email, hp, paket,
    periode: billingToggle.checked ? "Tahunan" : "Bulanan",
    tanggal: new Date().toLocaleDateString("id-ID")
  };

  const list = getRiwayat();
  list.unshift(booking);
  localStorage.setItem("gym_bookings", JSON.stringify(list));

  buktiEl.style.display = "block";
  buktiEl.innerHTML = `
    <span class="badge">Booking Berhasil</span>
    <h3>Bukti Pendaftaran: ${booking.kode}</h3>
    <p><strong>Nama:</strong> ${booking.nama}</p>
    <p><strong>Paket:</strong> ${booking.paket} (${booking.periode})</p>
    <p><strong>Tanggal:</strong> ${booking.tanggal}</p>
  `;

  form.reset();
  renderRiwayat();
});

renderRiwayat();
