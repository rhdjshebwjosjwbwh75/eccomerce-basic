// Fungsi async untuk mengambil data produk dari API
async function ambilData() {
  try {
    // Fetch data produk dari fakestoreapi
    const response = await fetch('https://fakestoreapi.com/products');

    // Ubah data response menjadi format JSON
    const data = await response.json();

    // Ambil elemen HTML dengan id 'data-product' sebagai container untuk menampilkan produk
    const container = document.getElementById("data-product");

    // Loop setiap produk di dalam data hasil fetch
    data.forEach((product) => {

      // Buat elemen <div> baru untuk satu produk
      const postElement = document.createElement("div");
      postElement.className = "bg-gray-300 p-4 border rounded-lg shadow"; // Styling dengan Tailwind CSS

      // Isi konten elemen produk dengan gambar, nama, deskripsi, dan harga
      postElement.innerHTML = `

        <!-- Gambar produk -->
        <img src="${product.image}" 
             alt="${product.title}" 
             data-id="${product.id}" 
             class="w-32 h-32 object-contain mx-auto mt-2 cursor-pointer hover:scale-105 transition duration-200" />

        <!-- Judul produk -->
        <h3 class="text-lg font-semibold mt-4 text-left">${product.title}</h3>

        <!-- Deskripsi produk -->
        <p class="text-sm text-gray-600 mt-2 line-clamp-2">${product.description}</p>

        <!-- Price produk -->
        <p class="text-md text-red-600 text-left mt-2">$${product.price.toFixed(2)}</p>

        <div class="mt-4 flex gap-2">

      `;

      // Ambil elemen gambar dalam card produk
      const img = postElement.querySelector("img");

      // Tambahkan event klik pada gambar: buka halaman detail dengan membawa ID produk
      img.addEventListener("click", () => {
        window.location.href = `rdetail.html?id=${product.id}`;
      });

      // Tambahkan elemen produk ke dalam container utama
      container.appendChild(postElement);
    });

  } catch (error) {
    // Jika terjadi error saat fetch, tampilkan di konsol
    console.error("Gagal mengambil data:", error);
  }
}

// Jalankan fungsi saat halaman di-load
ambilData();
