// Nama: Muhammad Ihsan Ansori
// NIM: 2400409
// Kelas: 4A
// BAGIAN A - PERBAIKI KODE JAVASCRIPT
// Soal A1 – Tombol Navbar Tidak Bisa Diklik
// sesuaiin nama class nya btnNav jangan btn-nav-salah
const btnNav = document.querySelector('.btn-nav');
btnNav.addEventListener('click', function(e) {
  e.preventDefault();
  alert('Selamat datang di TaskFlow!');
});

// Soal A2 - Teks Heading Tidak Berubah
const heading = document.querySelector('.hero-text h1');

heading.innerText = 'TaskFlow – Solusi Tim Modern';

// Soal A3 - Logika Hitung Fitur Tidak Benar
// Perbaikan 1: logika perulangan untuk menghitung jumlah fitur dengan benar
const cards = document.querySelectorAll('.feature-card');
// Perbaikan 2: gunakan < jangan <= untuk menghindari out of bounds
let total = 0;
for (let i = 0; i < cards.length; i++) {
  total++;
}
console.log('Jumlah fitur: ' + total);

// BAGIAN B : Building
// Soal B1 – Tombol 'Coba Gratis' Dinamis
const btnHero = document.querySelector('.hero-buttons .btn-primary');

btnHero.addEventListener('click', function(e) {
  e.preventDefault();
  
  const originalText = btnHero.innerText;
  const originalBg = '#6366f1';
  
  btnHero.innerText = 'Mendaftar...';
  btnHero.style.backgroundColor = '#94a3b8';
  
  setTimeout(function() {
    btnHero.innerText = originalText;
    btnHero.style.backgroundColor = originalBg;
  }, 2000);
});


// Soal B2 – Highlight Kartu Fitur Saat Diklik
const featureCards = document.querySelectorAll('.feature-card');
featureCards.forEach(function(card) {
  card.addEventListener('click', function() {
    // Hapus class active dari semua kartu
    featureCards.forEach(function(c) {
      c.classList.remove('active');
    });
    
    // Tambahin class active ke kartu yang di klik
    card.classList.add('active');
  });
});


// Soal B3 – Validasi dan Hitung Karakter Input
const reviewInput = document.getElementById('review-input');
const reviewBtn = document.getElementById('review-btn');
const reviewMsg = document.getElementById('review-msg');
reviewBtn.addEventListener('click', function() {
  const content = reviewInput.value.trim();
  const len = content.length;
  if (len === 0) {
    reviewMsg.innerText = 'Ulasan tidak boleh kosong.';
    reviewMsg.style.color = '#ef4444';
  } else if (len < 10) {
    reviewMsg.innerText = 'Ulasan terlalu singkat. Minimal 10 karakter.';
    reviewMsg.style.color = '#f97316';
  } else {
    reviewMsg.innerText = 'Ulasan berhasil dikirim! Terima kasih.';
    reviewMsg.style.color = '#22c55e';
    reviewInput.value = '';
  }
});