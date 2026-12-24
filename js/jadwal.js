const listEl = document.getElementById("jadwal-list");
const searchEl = document.getElementById("search-kelas");
const filterBtns = document.querySelectorAll(".filter-btn");
const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById("modal-kelas"));
const modalBody = document.getElementById("modal-body");

let activeKat = "Semua";

function renderJadwal() {
  const keyword = searchEl.value.trim().toLowerCase();
  const filtered = kelasData.filter((k) => {
    const matchKat = activeKat === "Semua" || k.kategori === activeKat;
    const matchText = (k.nama + " " + k.hari + " " + k.instruktur + " " + k.kategori)
      .toLowerCase()
      .includes(keyword);

    return matchKat && matchText;
  });

  if (!filtered.length) {
    listEl.innerHTML = '<div class="col-12"><p class="text-muted-custom text-center py-4">Kelas tidak ditemukan.</p></div>';
    return;
  }

  listEl.innerHTML = filtered.map((k) => `
    <div class="col">
      <div class="card h-100 border-0 shadow-sm rounded-4">
        <div class="card-body d-flex flex-column p-4">
          <div><span class="badge badge-brand rounded-pill fw-normal mb-2 px-3 py-1">${k.kategori}</span></div>
          <h3 class="h5 fw-bold mb-2">${k.nama}</h3>
          <p class="mb-1"><strong>${k.hari}</strong> &bull; ${k.jam}</p>
          <p class="text-body-secondary small mb-3">Instruktur: ${k.instruktur}</p>
          <div class="mt-auto">
            <button type="button" class="btn btn-outline-primary btn-sm rounded-pill px-3" onclick="openDetail(${k.id})">Lihat Detail</button>
          </div>
        </div>
      </div>
    </div>
  `).join("");
}

function openDetail(id) {
  const k = kelasData.find((item) => item.id === id);
  if (!k) return;
  modalBody.innerHTML = `
    <span class="badge badge-brand rounded-pill fw-normal mb-2 px-3 py-1">${k.kategori}</span>
    <h2 class="h4 fw-bold mb-3">${k.nama}</h2>
    <p class="mb-1"><strong>Jadwal:</strong> ${k.hari}, ${k.jam}</p>
    <p class="mb-1"><strong>Instruktur:</strong> ${k.instruktur}</p>
    <p class="mb-1"><strong>Kuota:</strong> ${k.kuota} peserta</p>
    <p class="my-3 text-body-secondary">${k.deskripsi}</p>
    <a href="daftar.html" class="btn btn-primary rounded-pill px-4">Daftar Kelas Ini</a>
  `;
  modal.show();
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeKat = btn.dataset.kat;
    renderJadwal();
  });
});

searchEl.addEventListener("input", renderJadwal);
renderJadwal();
