// 1. Array Data Produk (Nama, Harga, Deskripsi, Gambar, Kategori)
const products = [
  {
    id: 1,
    nama: "Smartphone X1 Pro",
    harga: 3499000,
    deskripsi: "Smartphone dengan layar AMOLED 120Hz, baterai 5000mAh, dan kamera 108MP.",
    gambar: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=80",
    kategori: "Elektronik"
  },
  {
    id: 2,
    nama: "Kaos Polos Katun Combed 30s",
    harga: 89000,
    deskripsi: "Kaos berbahan katun alami lembut, adem, dan sangat nyaman dipakai sehari-hari.",
    gambar: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80",
    kategori: "Pakaian"
  },
  {
    id: 3,
    nama: "Sepatu Sneakers Casual White",
    harga: 450000,
    deskripsi: "Sneakers kasual warna putih minimalis, sol empuk dan desain trendi.",
    gambar: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80",
    kategori: "Sepatu"
  },
  {
    id: 4,
    nama: "Jam Tangan Digital Sport",
    harga: 299000,
    deskripsi: "Jam tangan tahan air (water resistant) dengan fitur alarm, stopwatch, dan lampu malam.",
    gambar: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=600&q=80",
    kategori: "Aksesoris"
  },
  {
    id: 5,
    nama: "Laptop Slim Ultra 14 Inch",
    harga: 7899000,
    deskripsi: "Laptop tipis bertenaga Intel Core i5, RAM 8GB, SSD 512GB, cocok untuk produktivitas.",
    gambar: "https://images.unsplash.com/photo-1496181130204-755241524eab?auto=format&fit=crop&w=600&q=80",
    kategori: "Elektronik"
  },
  {
    id: 6,
    nama: "Jaket Parka Outdoor Waterproof",
    harga: 275000,
    deskripsi: "Jaket parka tahan angin dan percikan air ringan, dilengkapi banyak saku fungsional.",
    gambar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80",
    kategori: "Pakaian"
  },
  {
    id: 7,
    nama: "Tas Ransel Laptop Anti Maling",
    harga: 199000,
    deskripsi: "Tas ransel berkapasitas besar dengan port USB charging dan kompartemen laptop.",
    gambar: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
    kategori: "Aksesoris"
  },
  {
    id: 8,
    nama: "Sepatu Running Air Cushioned",
    harga: 520000,
    deskripsi: "Sepatu olahraga lari berteknologi bantalan udara, ringan dan anti-slip.",
    gambar: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
    kategori: "Sepatu"
  }
];

// Format Rupiah helper
function formatRupiah(angka) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(angka);
}

// Elemen DOM
const productContainer = document.getElementById('product-container');
const filterContainer = document.getElementById('filter-container');

// 2. Fungsi Looping untuk Menampilkan Produk
function renderProducts(filteredProducts) {
  // Kosongkan container sebelum render ulang
  productContainer.innerHTML = '';

  if (filteredProducts.length === 0) {
    productContainer.innerHTML = `
      <div class="empty-state">
        <i class="fa-regular fa-folder-open"></i>
        <p>Tidak ada produk dalam kategori ini.</p>
      </div>
    `;
    return;
  }

  // Loop menggunakan forEach
  filteredProducts.forEach(product => {
    const productCard = `
      <div class="product-card">
        <div class="img-container">
          <span class="category-badge">${product.kategori}</span>
          <img src="${product.gambar}" alt="${product.nama}" class="product-img" onerror="this.src='https://placehold.co/600x400?text=No+Image'">
        </div>
        <div class="product-info">
          <h3 class="product-name">${product.nama}</h3>
          <p class="product-desc">${product.deskripsi}</p>
          <div class="price-action">
            <span class="product-price">${formatRupiah(product.harga)}</span>
            <button class="buy-btn" onclick="tambahKeKeranjang('${product.nama}')">
              <i class="fa-solid fa-cart-plus"></i> Tambah ke Keranjang
            </button>
          </div>
        </div>
      </div>
    `;
    productContainer.insertAdjacentHTML('beforeend', productCard);
  });
}

// 3. Fungsi Membuat Filter & Mengatur Filter Kategori
function setupFilters() {
  // Ambil daftar kategori unik dari array produk
  const categories = ['Semua', ...new Set(products.map(p => p.kategori))];

  // Buat tombol filter
  categories.forEach(category => {
    const btn = document.createElement('button');
    btn.classList.add('filter-btn');
    if (category === 'Semua') btn.classList.add('active');
    btn.textContent = category;
    
    btn.addEventListener('click', () => {
      // Ganti kelas aktif
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Logika filtering
      if (category === 'Semua') {
        renderProducts(products);
      } else {
        const filtered = products.filter(product => product.kategori === category);
        renderProducts(filtered);
      }
    });

    filterContainer.appendChild(btn);
  });
}

// Fitur Tambahan: Notifikasi Tambah Keranjang
let cartCount = 0;
function tambahKeKeranjang(namaProduk) {
  cartCount++;
  document.querySelector('.cart-btn').innerHTML = `<i class="fa-solid fa-cart-shopping"></i> Keranjang (${cartCount})`;
  alert(`Berhasil menambahkan "${namaProduk}" ke keranjang!`);
}

// Inisialisasi saat halaman dimuat
renderProducts(products);
setupFilters();
