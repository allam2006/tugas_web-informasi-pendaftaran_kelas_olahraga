// UMPRI GYM - JavaScript bersama (mode gelap + menu seluler). Pakai di semua halaman.
const root = document.documentElement;
const tombolTema = document.getElementById('tema');

function perbaruiLabelTema() {
  tombolTema.textContent = root.classList.contains('dark') ? 'Mode terang' : 'Mode gelap';
}
perbaruiLabelTema();

tombolTema.addEventListener('click', () => {
  root.classList.toggle('dark');
  try {
    localStorage.setItem('tema', root.classList.contains('dark') ? 'gelap' : 'terang');
  } catch (e) { /* penyimpanan tidak tersedia, abaikan */ }
  perbaruiLabelTema();
});

const tombolMenu = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
tombolMenu.addEventListener('click', () => {
  const tertutup = menu.classList.toggle('hidden');
  tombolMenu.setAttribute('aria-expanded', String(!tertutup));
});

// ---- Kelas hari ini (data contoh, samakan dengan halaman Jadwal Kelas) ----
const namaHari = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const jadwal = {
  0: [['08.00', 'Kardio'], ['16.00', 'Yoga']],
  1: [['06.30', 'Strength'], ['16.00', 'Kardio'], ['18.30', 'Boxing']],
  2: [['07.00', 'Yoga'], ['17.00', 'Strength'], ['19.00', 'Kardio']],
  3: [['06.30', 'Kardio'], ['16.30', 'Boxing'], ['18.30', 'Yoga']],
  4: [['07.00', 'Strength'], ['17.00', 'Yoga'], ['19.00', 'Boxing']],
  5: [['06.30', 'Boxing'], ['16.00', 'Strength'], ['18.00', 'Kardio']],
  6: [['08.00', 'Yoga'], ['09.30', 'Strength'], ['16.00', 'Boxing']]
};

const sekarang = new Date();
const menitSekarang = sekarang.getHours() * 60 + sekarang.getMinutes();
document.getElementById('nama-hari').textContent = namaHari[sekarang.getDay()];

const daftar = document.getElementById('kelas-hari-ini');
jadwal[sekarang.getDay()].forEach(([jam, nama]) => {
  const [j, m] = jam.split('.').map(Number);
  const sudahLewat = j * 60 + m < menitSekarang;
  const li = document.createElement('li');
  li.className = 'flex justify-between py-0,5' + (sudahLewat ? ' kelas-lewat' : '');
  li.innerHTML = `<span class="font-semibold">${nama}</span><span>${jam} WIB</span>`;
  daftar.appendChild(li);
});
