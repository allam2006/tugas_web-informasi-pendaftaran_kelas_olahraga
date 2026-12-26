const instList = document.getElementById("instruktur-list");
const filterBtns = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("modal-instruktur");
const modalBody = document.getElementById("modal-inst-body");
const closeModalBtn = document.getElementById("close-inst-modal");

const instrukturList = Array.isArray(globalThis.instrukturData) ? globalThis.instrukturData : [];
const kelasList = Array.isArray(globalThis.kelasData) ? globalThis.kelasData : [];

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeImageUrl(url = "", fallbackName = "Instruktur") {
  const fallback = `https://placehold.co/400x300?text=${encodeURIComponent(fallbackName)}`;
  if (!url) return fallback;

  try {
    const parsed = new URL(url, window.location.origin);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.href;
    }
  } catch {
    // URL tidak valid -> pakai fallback
  }
  return fallback;
}

function renderInstruktur(kat = "Semua") {
  if (!instList) return;

  const filtered = kat === "Semua"
    ? instrukturList
    : instrukturList.filter(i => i.kategori === kat);

  if (!filtered.length) {
    instList.innerHTML = `<p style="color:var(--muted);">Belum ada instruktur untuk kategori ini.</p>`;
    return;
  }

  instList.innerHTML = filtered.map(i => {
    const nama = escapeHtml(i.nama);
    const kategori = escapeHtml(i.kategori);
    const sertifikasi = escapeHtml(i.sertifikasi);
    const foto = escapeHtml(sanitizeImageUrl(i.foto, i.nama));
    const fallbackFoto = escapeHtml(`https://placehold.co/400x300?text=${encodeURIComponent(i.nama || "Instruktur")}`);

    return `
      <div class="card">
        <img src="${foto}" alt="${nama}" class="inst-img" data-fallback="${fallbackFoto}">
        <span class="badge">${kategori}</span>
        <h3>${nama}</h3>
        <p style="color:var(--muted); margin-bottom:14px;">${sertifikasi}</p>
        <button type="button" class="btn btn-outline btn-bio" data-id="${escapeHtml(i.id)}">Bio &amp; Jadwal</button>
      </div>
    `;
  }).join("");
}

function openBio(id) {
  if (!modal || !modalBody) return;

  const inst = instrukturList.find(i => String(i.id) === String(id));
  if (!inst) return;

  const jadwalMengajar = kelasList.filter(k => k.instruktur === inst.nama);
  const listJadwal = jadwalMengajar.length
    ? jadwalMengajar
        .map(k => `<li>${escapeHtml(k.nama)} — ${escapeHtml(k.hari)} (${escapeHtml(k.jam)})</li>`)
        .join("")
    : "<li>Belum ada jadwal minggu ini.</li>";

  modalBody.innerHTML = `
    <span class="badge">${escapeHtml(inst.kategori)}</span>
    <h2>${escapeHtml(inst.nama)}</h2>
    <p><strong>Sertifikasi:</strong> ${escapeHtml(inst.sertifikasi)}</p>
    <p style="margin:12px 0;">${escapeHtml(inst.bio)}</p>
    <h4>Jadwal Mengajar:</h4>
    <ul style="padding-left:18px; margin-top:6px;">${listJadwal}</ul>
  `;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  closeModalBtn?.focus();
}

function closeModal() {
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

instList?.addEventListener("click", e => {
  const btn = e.target.closest(".btn-bio");
  if (btn) openBio(btn.dataset.id);
});

instList?.addEventListener("error", e => {
  const img = e.target;
  if (img instanceof HTMLImageElement && img.classList.contains("inst-img") && img.dataset.fallback) {
    if (img.src !== img.dataset.fallback) img.src = img.dataset.fallback;
  }
}, true);

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderInstruktur(btn.dataset.kat || "Semua");
  });
});

closeModalBtn?.addEventListener("click", closeModal);
modal?.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && modal?.classList.contains("open")) closeModal();
});

renderInstruktur();
