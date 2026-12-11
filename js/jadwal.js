const listEl = document.getElementById("jadwal-list");
const searchEl = document.getElementById("search-kelas");
const filterBtns = document.querySelectorAll(".filter-btn");
const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById("modal-kelas"));
const modalBody = document.getElementById("modal-body");

let activeKat = "Semua";

function renderJadwal() {
  const keyword = searchEl.value.trim().toLowerCase();
  const filtered = kelasData.filter(k => {
    const matchKat = activeKat === "Semua" || k.kategori === activeKat;
    const matchText = (k.nama + k.hari + k.instruktur)
      .toLowerCase()
      .includes(keyword);

    return matchKat && matchText;
  });

  if (!filtered.length) {
    listEl.innerHTML = '<div class="col-12"><p>Kelas tidak ditemukan.</p></div>';
    return;
  }

  listEl.innerHTML = filtered.map(k => `
    <div class="col">
      <div class="card h-100">
        <div class="card-body">
          <span class="badge rounded-pill fw-normal mb-2">${k.kategori}</span>
          <h3>${k.nama}</h3>
          <p><strong>${k.hari}</strong> &bull; ${k.jam}</p>
          <p class="text-body-secondary mb-3">Instruktur: ${k.instruktur}</p>
          <button class="btn btn-outline-secondary" onclick="openDetail(${k.id})">Lihat Detail</button>
        </div>
      </div>
    </div>
  `).join("");
}

function openDetail(id) {
  const k = kelasData.find(item => item.id === id);
  if (!k) return;
  modalBody.innerHTML = `
    <span class="badge rounded-pill fw-normal mb-2">${k.kategori}</span>
    <h2>${k.nama}</h2>
    <p><strong>Jadwal:</strong> ${k.hari}, ${k.jam}</p>
    <p><strong>Instruktur:</strong> ${k.instruktur}</p>
    <p><strong>Kuota:</strong> ${k.kuota} peserta</p>
    <p class="my-3">${k.deskripsi}</p>
    <a href="daftar.html" class="btn btn-primary">Daftar Kelas Ini</a>
  `;
  modal.show();
}

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeKat = btn.dataset.kat;
    renderJadwal();
  });
});

searchEl.addEventListener("input", renderJadwal);
renderJadwal();