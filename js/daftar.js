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
const buktiBodyEl = buktiEl.querySelector(".card-body");
const riwayatEl = document.getElementById("riwayat-list");

function isPaketHarian(paket) {
  return paket === "Paket Harian" || paket === "Trial Kelas Harian";
}

function setPricePeriod(isTahunan) {
  priceVals.forEach((el) => {
    el.textContent = isTahunan ? el.dataset.year : el.dataset.month;
  });
}

billingToggle.addEventListener("change", () => {
  periodeInput.value = billingToggle.checked ? "Tahunan" : "Bulanan";
  setPricePeriod(billingToggle.checked);
});

periodeInput.addEventListener("change", () => {
  billingToggle.checked = periodeInput.value === "Tahunan";
  setPricePeriod(billingToggle.checked);
});

function updatePeriodeField() {
  const showHarian = isPaketHarian(paketInput.value);
  periodeField.style.display = showHarian ? "none" : "";
  durasiHarianField.style.display = showHarian ? "" : "none";
  periodeInput.disabled = showHarian;
  durasiHarianInput.disabled = !showHarian;
}

function getNominal(paket, periode, durasiHarian) {
  if (isPaketHarian(paket)) {
    const nominalHarian = {
      "2 hari": "Rp 25.000",
      "5 hari": "Rp 50.000",
      "7 hari": "Rp 70.000"
    };

    return nominalHarian[durasiHarian] || "";
  }

  const price = Array.from(priceVals).find((el) => el.dataset.package === paket);
  if (!price) return "";

  return periode === "Tahunan" ? price.dataset.year : price.dataset.month;
}

paketInput.addEventListener("change", updatePeriodeField);

function formatTanggal(tanggal) {
  if (!tanggal) return "-";
  const date = new Date(`${tanggal}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? "-"
    : date.toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" });
}

function getRiwayat() {
  try {
    const data = JSON.parse(localStorage.getItem("gym_bookings") || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    localStorage.removeItem("gym_bookings");
    return [];
  }
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderRiwayat() {
  const data = getRiwayat();
  if (!data.length) {
    riwayatEl.innerHTML = `
      <p class="text-body-secondary mb-0">Belum ada pendaftaran.</p>
    `;
    return;
  }

  riwayatEl.innerHTML = data.map((item) => `
    <div class="py-2 border-bottom small">
      <strong>${escapeHtml(item.kode)}</strong> — ${escapeHtml(item.nama)}<br>
      <span>
        ${escapeHtml(item.paket)} (${escapeHtml(item.periode)}) &bull; ${escapeHtml(item.metodePembayaran || "-")}
        &bull; Mulai: ${formatTanggal(item.tanggalMulai)} &bull; Daftar: ${escapeHtml(item.tanggal)}
      </span>
    </div>
  `).join("");
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nama = document.getElementById("nama").value.trim();
  const email = document.getElementById("email").value.trim();
  const hp = document.getElementById("hp").value.trim();
  const paket = paketInput.value;
  const showHarian = isPaketHarian(paket);
  const periode = showHarian ? durasiHarianInput.value : periodeInput.value;
  const metodePembayaran = metodePembayaranInput.value;
  const tanggalMulai = tanggalMulaiInput.value;
  const nominal = getNominal(paket, periodeInput.value, durasiHarianInput.value);

  if (nama.length < 3) return (errEl.textContent = "Nama minimal 3 karakter.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return (errEl.textContent = "Format email tidak valid.");
  if (!/^[0-9]{10,14}$/.test(hp)) return (errEl.textContent = "Nomor HP harus 10–14 digit angka.");
  if (!tanggalMulai) return (errEl.textContent = "Tanggal dimulai wajib diisi.");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const startDate = new Date(`${tanggalMulai}T00:00:00`);
  if (Number.isNaN(startDate.getTime()) || startDate < today) {
    return (errEl.textContent = "Tanggal mulai tidak boleh sebelum hari ini.");
  }
  if (!nominal) return (errEl.textContent = "Nominal paket tidak ditemukan.");
  errEl.textContent = "";

  const paymentDetails = paymentInstructions.content.cloneNode(true);
  const selectedPaymentDetails = Array.from(paymentDetails.querySelectorAll("[data-payment-method]"))
    .find((el) => el.dataset.paymentMethod === metodePembayaran);
  if (!selectedPaymentDetails) return (errEl.textContent = "Instruksi metode pembayaran tidak ditemukan.");

  const nominalEl = selectedPaymentDetails.querySelector("[data-nominal]");
  if (!nominalEl) return (errEl.textContent = "Nominal metode pembayaran tidak tersedia.");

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

  buktiEl.classList.remove("d-none");
  buktiBodyEl.innerHTML = `
    <span class="badge text-bg-success rounded-pill fw-normal mb-2">Booking Berhasil</span>
    <h3 class="h4">Bukti Pendaftaran: ${escapeHtml(booking.kode)}</h3>
    <p class="mb-1"><strong>Nama:</strong> ${escapeHtml(booking.nama)}</p>
    <p class="mb-1"><strong>Paket:</strong> ${escapeHtml(booking.paket)} (${escapeHtml(booking.periode)})</p>
    <p class="mb-1"><strong>Metode Pembayaran:</strong> ${escapeHtml(booking.metodePembayaran)}</p>
    <p class="mb-1"><strong>Tanggal Dimulai:</strong> ${formatTanggal(booking.tanggalMulai)}</p>
    <p class="mb-0"><strong>Tanggal:</strong> ${escapeHtml(booking.tanggal)}</p>
  `;

  paymentDetails.querySelectorAll("[data-payment-method]").forEach((el) => {
    if (el.dataset.paymentMethod !== booking.metodePembayaran) el.remove();
  });
  buktiBodyEl.append(paymentDetails);

  form.reset();
  billingToggle.checked = false;
  updatePeriodeField();
  periodeInput.value = "Bulanan";
  setPricePeriod(false);
  renderRiwayat();
});

const today = new Date();
const localToday = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0")
].join("-");
tanggalMulaiInput.min = localToday;

updatePeriodeField();
renderRiwayat();
