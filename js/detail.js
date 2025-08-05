// Ambil ID dari URL (misal: ?id=3)
const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');
const container = document.getElementById('detail-Produk');

// Jika tidak ada ID produk di URL, tampilkan error
if (!productId) {
  console.error('No product ID provided in URL');
} else {
  // Ambil data produk dari API
  fetch(`https://fakestoreapi.com/products/${productId}`)
    .then(res => res.json())
    .then(product => renderDetail(product))
    .catch(err => {
      console.error('Failed to load product:', err);
      container.innerHTML = `<p class="text-red-500">Gagal memuat data produk.</p>`;
    });
}

// Fungsi untuk merender detail produk ke halaman
function renderDetail(product) {
  container.innerHTML = `
    <div class="grid grid-cols-2 gap-16 px-12 py-12">
      
      <!-- KIRI: Gambar produk -->
      <div class="flex justify-center">
        <img 
          src="${product.image}"
          alt="${product.title}"
          class="object-contain max-h-[60vh]" />
      </div>

      <!-- KANAN: Detail produk -->
      <div class="flex flex-col justify-start">

        <!-- Tombol kembali -->
        <button onclick="history.back()" class="mb-6 self-start hover:opacity-80">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none"
               viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <!-- Nama produk -->
        <h2 class="text-4xl font-bold mb-4">${product.title}</h2>

        <!-- Deskripsi produk -->
        <p class="text-gray-700 mb-6 leading-relaxed">${product.description}</p>

        <!-- Harga -->
        <p class="text-3xl font-semibold text-red-600 mb-8">
          ${new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
          }).format(product.price)}
        </p>

        <!-- Tombol aksi -->
        <div class="mt-auto flex gap-4">
          <button id="btnBuyNow" class="flex-1 bg-black text-white py-3 rounded-lg hover:opacity-90 transition">
            Buy Now
          </button>
          <button id="btnAddToCart" class="flex-1 border-2 border-black text-black py-3 rounded-lg hover:bg-black hover:text-white transition">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  `;

  // Tambahkan event listener ke tombol Add to Cart
  document.getElementById('btnAddToCart')
          .addEventListener('click', () => addToCart(product.id));

  // Tombol Buy Now langsung ke halaman keranjang
  document.getElementById('btnBuyNow')
          .addEventListener('click', () => window.location.href = 'rcart.html');
}

// Fungsi untuk menambahkan produk ke keranjang (localStorage)
async function addToCart(id) {
  try {
    // Ambil ulang data produk berdasarkan ID
    const res = await fetch(`https://fakestoreapi.com/products/${id}`);
    const prod = await res.json();
    prod.id = Number(prod.id); // Pastikan ID adalah angka

    // Ambil data cart yang ada, atau buat array baru jika belum ada
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Cek apakah produk sudah ada dalam keranjang
    const exist = cart.find(item => item.id === prod.id);

    if (exist) {
      exist.quantity += 1; // Tambahkan quantity jika produk sudah ada
    } else {
      prod.quantity = 1;    // Set quantity 1 jika produk baru
      cart.push(prod);      // Tambahkan ke cart
    }

    // Simpan ulang ke localStorage
    localStorage.setItem('cart', JSON.stringify(cart));

    alert('Produk berhasil ditambahkan ke keranjang!');
  } catch (err) {
    console.error('Error addToCart:', err);
    alert('Gagal menambahkan produk ke keranjang');
  }
}
