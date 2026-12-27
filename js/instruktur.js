const instList = document.getElementById("instruktur-list");
const filterBtns = document.querySelectorAll(".filter-btn");
const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById("modal-instruktur"));
const modalBody = document.getElementById("modal-inst-body");

function renderInstruktur(kat = "Semua") {
  const filtered = kat === "Semua"
    ? instrukturData
    : instrukturData.filter((i) => i.kategori === kat);

  instList.innerHTML = filtered.map((i) => `
    <div class="col">
      <div class="card h-100 shadow-sm">
        <div class="card-body d-flex flex-column">
          <img
            src="${i.foto}"
            alt="${i.nama}"
            class="w-100 rounded bg-secondary-subtle mb-3"
            style="aspect-ratio: 4 / 5; object-fit: cover; object-position: ${i.nama === "Budi Santoso" ? "center 40%" : i.nama === "Dimas Pratama" ? "center 28%" : "center"};"
            onerror="this.src='https://placehold.co/400x300/1b2f73/ffffff?text=${encodeURIComponent(i.nama)}'"
          >
          <div><span class="badge badge-brand rounded-pill fw-normal mb-2">${i.kategori}</span></div>
          <h3 class="h4">${i.nama}</h3>
          <p class="text-body-secondary mb-3">${i.sertifikasi}</p>
          <div class="mt-auto">
            <button type="button" class="btn btn-outline-primary btn-sm" onclick="openBio(${i.id})">Bio &amp; Jadwal</button>
          </div>
        </div>
      </div>
    </div>
  `).join("");
}

function openBio(id) {
  const inst = instrukturData.find((i) => i.id === id);
  if (!inst) return;
  const jadwalMengajar = kelasData.filter((k) => k.instruktur === inst.nama);

  const listJadwal = jadwalMengajar.length
    ? jadwalMengajar.map((k) => `<li>${k.nama} — ${k.hari} (${k.jam})</li>`).join("")
    : "<li>Belum ada jadwal minggu ini.</li>";

  modalBody.innerHTML = `
    <span class="badge badge-brand rounded-pill fw-normal mb-2">${inst.kategori}</span>
    <h2 class="h3 mb-2">${inst.nama}</h2>
    <p class="mb-2"><strong>Sertifikasi:</strong> ${inst.sertifikasi}</p>
    <p class="my-3">${inst.bio}</p>
    <h4 class="h6 fw-bold">Jadwal Mengajar:</h4>
    <ul class="ps-3 mt-1 mb-0">${listJadwal}</ul>
  `;
  modal.show();
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderInstruktur(btn.dataset.kat);
  });
});

renderInstruktur();
