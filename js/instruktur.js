const instList = document.getElementById("instruktur-list");
const filterBtns = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("modal-instruktur");
const modalBody = document.getElementById("modal-inst-body");

function renderInstruktur(kat = "Semua") {
  const filtered = kat === "Semua"
    ? instrukturData
    : instrukturData.filter(i => i.kategori === kat);

  instList.innerHTML = filtered.map(i => `
    <div class="card">
      <img src="${i.foto}" alt="${i.nama}" class="inst-img" onerror="this.src='https://placehold.co/400x300?text=${encodeURIComponent(i.nama)}'">
      <span class="badge">${i.kategori}</span>
      <h3>${i.nama}</h3>
      <p style="color:var(--muted); margin-bottom:14px;">${i.sertifikasi}</p>
      <button class="btn btn-outline" onclick="openBio(${i.id})">Bio & Jadwal</button>
    </div>
  `).join("");
}

function openBio(id) {
  const inst = instrukturData.find(i => i.id === id);
  const jadwalMengajar = kelasData.filter(k => k.instruktur === inst.nama);
  const listJadwal = jadwalMengajar.length
    ? jadwalMengajar.map(k => `<li>${k.nama} — ${k.hari} (${k.jam})</li>`).join("")
    : "<li>Belum ada jadwal minggu ini.</li>";

  modalBody.innerHTML = `
    <span class="badge">${inst.kategori}</span>
    <h2>${inst.nama}</h2>
    <p><strong>Sertifikasi:</strong> ${inst.sertifikasi}</p>
    <p style="margin:12px 0;">${inst.bio}</p>
    <h4>Jadwal Mengajar:</h4>
    <ul style="padding-left:18px; margin-top:6px;">${listJadwal}</ul>
  `;
  modal.classList.add("open");
}

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderInstruktur(btn.dataset.kat);
  });
});

document.getElementById("close-inst-modal").addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", e => { if (e.target === modal) modal.classList.remove("open"); });

renderInstruktur();
