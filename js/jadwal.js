const listEl = document.getElementById("jadwal-list");
const searchEl = document.getElementById("search-kelas");
const filterBtns = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("modal-kelas");
const modalBody = document.getElementById("modal-body");

let activeKat = "Semua";

function renderJadwal() {
  const keyword = searchEl.value.toLowerCase();
  const filtered = kelasData.filter(k => {
    const matchKat = activeKat === "Semua" || k.kategori === activeKat;
    const matchText = (k.nama + k.hari + k.instruktur).toLowerCase().includes(keyword);
    return matchKat && matchText;
  });

  if (!filtered.length) {
    listEl.innerHTML = "<p>Kelas tidak ditemukan.</p>";
    return;
  }

  listEl.innerHTML = filtered.map(k => `
    <div class="card">
      <span class="badge">${k.kategori}</span>
      <h3>${k.nama}</h3>
      <p><strong>${k.hari}</strong> &bull; ${k.jam}</p>
      <p style="color:var(--muted); margin-bottom:14px;">Instruktur: ${k.instruktur}</p>
      <button class="btn btn-outline" onclick="openDetail(${k.id})">Lihat Detail</button>
    </div>
  `).join("");
}

function openDetail(id) {
  const k = kelasData.find(item => item.id === id);
  modalBody.innerHTML = `
    <span class="badge">${k.kategori}</span>
    <h2>${k.nama}</h2>
    <p><strong>Jadwal:</strong> ${k.hari}, ${k.jam}</p>
    <p><strong>Instruktur:</strong> ${k.instruktur}</p>
    <p><strong>Kuota:</strong> ${k.kuota} peserta</p>
    <p style="margin:14px 0;">${k.deskripsi}</p>
    <a href="daftar.html" class="btn btn-primary">Daftar Kelas Ini</a>
  `;
  modal.classList.add("open");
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
document.getElementById("close-modal").addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", e => { if (e.target === modal) modal.classList.remove("open"); });

renderJadwal();
