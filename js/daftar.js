const billingToggle = document.getElementById("billing-toggle");
const periodeInput = document.getElementById("periode");
const periodeField = document.getElementById("periode-field");
const paketInput = document.getElementById("paket");
const durasiHarianField = document.getElementById("durasi-harian-field");
const durasiHarianInput = document.getElementById("durasi-harian");
const metodePembayaranInput = document.getElementById("metode-pembayaran");
const paymentInstructions = document.getElementById("payment-instructions");
const tanggalMulaiInput = document.getElementById("tanggal-mulai");
const priceVals = document.querySelectorAll(".price-val");
const form = document.getElementById("form-daftar");
const errEl = document.getElementById("form-error");
const buktiEl = document.getElementById("bukti-booking");
const riwayatEl = document.getElementById("riwayat-list");

// Toggle Bulanan vs Tahunan
billingToggle.addEventListener("change", () => {
  periodeInput.value = billingToggle.checked ? "Tahunan" : "Bulanan";
  priceVals.forEach(el => {
    el.textContent = billingToggle.checked ? el.dataset.year : el.dataset.month;
  });
});

periodeInput.addEventListener("change", () => {
  billingToggle.checked = periodeInput.value === "Tahunan";
  priceVals.forEach(el => {
    el.textContent = billingToggle.checked ? el.dataset.year : el.dataset.month;
  });
});

function updatePeriodeField() {
  const isPaketHarian =
    paketInput.value === "Paket Harian" ||
    paketInput.value === "Trial Kelas Harian";

  periodeField.style.display = isPaketHarian ? "none" : "";
  durasiHarianField.style.display = isPaketHarian ? "" : "none";
}

function getNominal(paket, periode, durasiHarian) {
  if (paket === "Paket Harian" || paket === "Trial Kelas Harian") {
    const nominalHarian = {
      "2 hari": "Rp 50.000",
      "5 hari": "Rp 75.000",
      "7 hari": "Rp 100.000"
    };

    return nominalHarian[durasiHarian] || "";
  }

  const price = Array.from(priceVals).find(el => el.dataset.package === paket);
  if (!price) return "";

  return periode === "Tahunan" ? price.dataset.year : price.dataset.month;
}

paketInput.addEventListener("change", updatePeriodeField);

function formatTanggal(tanggal) {
  if (!tanggal) return "-";
  return new Date(`${tanggal}T00:00:00`).toLocaleDateString("id-ID");
}

// Load & Render Riwayat dari LocalStorage
function getRiwayat() {
  return JSON.parse(localStorage.getItem("gym_bookings") || "[]");
}

function renderRiwayat() {
  const data = getRiwayat();
  if (!data.length) {
    riwayatEl.innerHTML = `
      <p style="color: var(--muted);">Belum ada pendaftaran.</p>
    `;
    return;
  }

  riwayatEl.innerHTML = data.map(item => `
    <div style="padding: 10px 0; border-bottom: 1px solid var(--border); font-size: 0.9rem;">
      <strong>${item.kode}</strong> — ${item.nama}<br>
      <span>
        ${item.paket} (${item.periode}) &bull; ${item.metodePembayaran || "-"}
        &bull; Mulai: ${formatTanggal(item.tanggalMulai)} &bull; Daftar: ${item.tanggal}
      </span>
    </div>
  `).join("");
}

// Validasi & Simpan Pendaftaran
form.addEventListener("submit", e => {
  e.preventDefault();
  const nama = document.getElementById("nama").value.trim();
  const email = document.getElementById("email").value.trim();
  const hp = document.getElementById("hp").value.trim();
  const paket = paketInput.value;
  const isPaketHarian =
    paket === "Paket Harian" ||
    paket === "Trial Kelas Harian";
  const periode = isPaketHarian ? durasiHarianInput.value : periodeInput.value;
  const metodePembayaran = metodePembayaranInput.value;
  const tanggalMulai = tanggalMulaiInput.value;
  const nominal = getNominal(paket, periodeInput.value, durasiHarianInput.value);

  if (nama.length < 3) return errEl.textContent = "Nama minimal 3 karakter.";
  if (!email.includes("@")) return errEl.textContent = "Format email tidak valid.";
  if (!/^[0-9]{10,14}$/.test(hp)) return errEl.textContent = "Nomor HP harus 10–14 digit angka.";
  if (!tanggalMulai) return errEl.textContent = "Tanggal dimulai wajib diisi.";
  if (!nominal) return errEl.textContent = "Nominal paket tidak ditemukan.";
  errEl.textContent = "";

  const paymentDetails = paymentInstructions.content.cloneNode(true);
  const selectedPaymentDetails = Array.from(paymentDetails.querySelectorAll("[data-payment-method]"))
    .find(el => el.dataset.paymentMethod === metodePembayaran);
  if (!selectedPaymentDetails) return errEl.textContent = "Instruksi metode pembayaran tidak ditemukan.";

  const nominalEl = selectedPaymentDetails.querySelector("[data-nominal]");
  if (!nominalEl) return errEl.textContent = "Nominal metode pembayaran tidak tersedia.";

  nominalEl.textContent = nominal;

  const booking = {
    kode: "IP-" + Math.floor(10000 + Math.random() * 90000),
    nama, email, hp, paket,
    periode, metodePembayaran, tanggalMulai, nominal,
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
    <p><strong>Metode Pembayaran:</strong> ${booking.metodePembayaran}</p>
    <p><strong>Tanggal Dimulai:</strong> ${formatTanggal(booking.tanggalMulai)}</p>
    <p><strong>Tanggal:</strong> ${booking.tanggal}</p>
  `;

  paymentDetails.querySelectorAll("[data-payment-method]").forEach(el => {
    if (el.dataset.paymentMethod !== booking.metodePembayaran) el.remove();
  });
  buktiEl.append(paymentDetails);

  form.reset();
  billingToggle.checked = false;
  updatePeriodeField();
  priceVals.forEach(el => {
    el.textContent = el.dataset.month;
  });
  renderRiwayat();
});

updatePeriodeField();
renderRiwayat();
