// ===============================================
// app.js - Halaman Pelanggan (Menu + Panggil Pelayan)
// ===============================================

// ✅ 1. Setting Firebase Config kamu
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBk4Jwz54RPSPE1UHy1xdxrymVo-5k7nWA",
  authDomain: "menubarcode-29e06.firebaseapp.com",
  databaseURL: "https://menubarcode-29e06-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "menubarcode-29e06",
  storageBucket: "menubarcode-29e06.appspot.com",
  messagingSenderId: "944382904555",
  appId: "1:944382904555:web:a563bf55abe84d8c5016ae",
  measurementId: "G-41GBSQE6ZW"
};

// ✅ 2. Inisialisasi Firebase (compat)
if (!firebase.apps.length) {
  firebase.initializeApp(FIREBASE_CONFIG);
}
const db = firebase.database();

// ✅ 3. Konfigurasi gambar menu
const IMAGE_COUNT = 22; // Ganti sesuai jumlah gambar yang ada
const IMAGE_PATH = "images/menu_page_"; // Pastikan file ada di /public/images/ saat deploy di Vercel

// Utilitas
function q(selector) { return document.querySelector(selector); }
function showToast(text, time = 2200) {
  const t = q('#toast');
  t.textContent = text;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), time);
}

// Ambil nomor meja dari query string
function getQuery() {
  const params = new URLSearchParams(location.search);
  return { table: params.get('table') || '0' };
}

// Render gambar menu
function renderImages() {
  const container = q('#menuContainer');
  container.innerHTML = '';

  for (let i = 1; i <= IMAGE_COUNT; i++) {
    const card = document.createElement('article');
    card.className = 'menu-card';

    const img = document.createElement('img');
    img.loading = 'lazy';
    img.decoding = 'async';
    img.alt = `Menu halaman ${i}`;
    img.src = `${IMAGE_PATH}${i}.jpg`;

    img.onerror = () => img.closest('.menu-card').style.display = 'none';
    img.onload = () => {
      img.classList.add('fade-in');
    };

    const caption = document.createElement('div');
    caption.className = 'menu-caption';
    caption.innerHTML = `Halaman ${i}`;

    card.appendChild(img);
    card.appendChild(caption);
    container.appendChild(card);
  }
}

// Kirim panggilan pelayan ke Firebase
async function callWaiter() {
  const q = getQuery();
  const payload = {
    meja: q.table,
    waktu: new Date().toISOString(),
    status: 'pending'
  };

  try {
    await db.ref('panggilan').push(payload);
    showToast('Panggilan terkirim. Silakan menunggu pelayan.');
  } catch (err) {
    console.error(err);
    alert('Gagal mengirim panggilan: ' + err.message);
  }
}

// Initial load
window.addEventListener('DOMContentLoaded', () => {
  const qstr = getQuery();
  q('#tableLabel').innerText = 'Meja - ' + qstr.table;
  renderImages();
  q('#callWaiterBtn').addEventListener('click', callWaiter);
});

// --- kode lama untuk load menu, render foto, dll ---
// Misalnya kode sampai di sini

// === Tambahan: Pengecekan menu sarapan ===
function checkBreakfastMenu() {
    const now = new Date();
    const hour = now.getHours();

    const breakfastMenu = document.getElementById('breakfastMenu');
    if (hour >= 7 && hour < 10) {
        breakfastMenu.style.display = 'block';
    } else {
        breakfastMenu.style.display = 'none';
    }
}

// Jalankan setelah DOM siap
document.addEventListener('DOMContentLoaded', () => {
    checkBreakfastMenu();
});
// Tambahkan efek ripple saat klik/tap gambar
function addRippleEffect(el) {
  el.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    const rect = el.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
    el.style.position = 'relative';
    el.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);
  });
}

// Terapkan ripple ke semua gambar menu & sarapan
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.menu-card img, .breakfast-photos img')
    .forEach(img => addRippleEffect(img));
});
