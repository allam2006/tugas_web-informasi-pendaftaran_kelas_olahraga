const instList = document.getElementById("instruktur-list");
const filterBtns = document.querySelectorAll(".filter-btn");
const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById("modal-instruktur"));
const modalBody = document.getElementById("modal-inst-body");

function renderInstruktur(kat = "Semua") {
  const filtered = kat === "Semua"
    ? instrukturData
    : instrukturData.filter(i => i.kategori === kat);

  instList.innerHTML = filtered.map(i => `
    <div class="col">
      <div class="card h-100">
        <div class="card-body">
          <img
            src="${i.foto}"
            alt="${i.nama}"
            class="w-100 rounded object-fit-cover bg-secondary-subtle mb-3"
            style="aspect-ratio: 4 / 3;"
            onerror="this.src='https://placehold.co/400x300?text=${encodeURIComponent(i.nama)}'"
          >
          <span class="badge rounded-pill fw-normal mb-2">${i.kategori}</span>
          <h3>${i.nama}</h3>
          <p class="text-body-secondary mb-3">${i.sertifikasi}</p>
          <button class="btn btn-outline-secondary" onclick="openBio(${i.id})">Bio & Jadwal</button>
        </div>
      </div>
    </div>
  `).join("");
}

function openBio(id) {
  const inst = instrukturData.find(i => i.id === id);
  if (!inst) return;
  const jadwalMengajar = kelasData.filter(k => k.instruktur === inst.nama);

  const listJadwal = jadwalMengajar.length
    ? jadwalMengajar.map(k => `<li>${k.nama} — ${k.hari} (${k.jam})</li>`).join("")
    : "<li>Belum ada jadwal minggu ini.</li>";

  modalBody.innerHTML = `
    <span class="badge rounded-pill fw-normal mb-2">${inst.kategori}</span>
    <h2>${inst.nama}</h2>
    <p><strong>Sertifikasi:</strong> ${inst.sertifikasi}</p>
    <p class="my-3">${inst.bio}</p>
    <h4>Jadwal Mengajar:</h4>
    <ul class="ps-3 mt-1 mb-0">${listJadwal}</ul>
  `;
  modal.show();
}

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderInstruktur(btn.dataset.kat);
  });
});

renderInstruktur();