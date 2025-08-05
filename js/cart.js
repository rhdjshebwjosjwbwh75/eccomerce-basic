// Fungsi untuk memformat angka menjadi format dollar, misalnya 25 → $25.00
function formatDollar(angka) {
  return "$" + Number(angka).toFixed(2);
}

// Fungsi utama untuk menampilkan isi keranjang ke halaman
function showCart() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const cartContainer = document.getElementById('cart-container');
  cartContainer.innerHTML = '';

  // Simpan status checkbox sebelumnya
  const checkedStatus = {};
  document.querySelectorAll('.select-item').forEach(cb => {
    checkedStatus[cb.getAttribute('data-index')] = cb.checked;
  });

  // Tampilkan checkbox "Pilih Semua"
  if (cart.length > 0) {
    cartContainer.innerHTML += `
      <div class="flex items-center gap-2 mb-4">
        <input type="checkbox" id="select-all" />
        <label for="select-all" class="text-sm text-gray-800">Pilih Semua</label>
      </div>
    `;
  }

  // Loop setiap item
  cart.forEach((item, index) => {
    cartContainer.innerHTML += `
      <div class="flex items-center gap-4 bg-white p-4 rounded shadow mb-2">
        <input type="checkbox" class="select-item" data-index="${index}" ${checkedStatus[index] ? 'checked' : ''} />
        <img src="${item.image}" alt="${item.title}" class="w-16 h-16 object-contain"/>
        <div class="flex-1">
          <h3 class="font-semibold text-gray-800">${item.title}</h3>
          <p class="text-green-600">${formatDollar(item.price)}</p>
        </div>
        <div class="flex items-center gap-2">
          <button onclick="Kurang(${item.id})" class="px-2">−</button>
          <span>${item.quantity}</span>
          <button onclick="tambah(${item.id})" class="px-2">+</button>
        </div>
        <button onclick="hapus(${index})" class="text-red-500 px-2">×</button>
      </div>
    `;
  });

  // Checkbox "Pilih Semua"
  const selectAllCheckbox = document.getElementById('select-all');
  if (selectAllCheckbox) {
    selectAllCheckbox.addEventListener('change', function () {
      const itemCheckboxes = document.querySelectorAll('.select-item');
      itemCheckboxes.forEach(cb => {
        cb.checked = selectAllCheckbox.checked;
      });
      updateSummaryFromCheckbox();
    });
  }

  updateSummaryFromCheckbox();
}

showCart();

// Fungsi hapus satu item
function hapus(index) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  showCart();
}

// Fungsi hapus semua item
function ClearAll() {
  if (confirm("Jika anda melanjutkan maka semua produk di keranjang akan dihapus, Lanjutkan?")) {
    localStorage.removeItem("cart");
    showCart();
    alert("Semua Produk sudah dihapus dari keranjang");
  }
}

// Tambah quantity
function tambah(id) {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const idx  = cart.findIndex(item => item.id === id);
  if (idx !== -1) {
    cart[idx].quantity += 1;
    localStorage.setItem("cart", JSON.stringify(cart));
    showCart();
  }
}

// Kurangi quantity
function Kurang(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const idx = cart.findIndex(item => item.id === id);

  if (idx !== -1) {
    if (cart[idx].quantity > 1) {
      cart[idx].quantity -= 1;
    } else {
      if (confirm("Mengurangi lagi akan menghapus produk. Lanjutkan?")) {
        cart.splice(idx, 1);
      } else {
        return;
      }
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    showCart();
  }
}

// Update ringkasan total
function updateSummaryFromCheckbox() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const checkboxes = document.querySelectorAll('.select-item');
  let totalQty = 0;
  let totalPrice = 0;

  checkboxes.forEach(cb => {
    if (cb.checked) {
      const index = parseInt(cb.getAttribute('data-index'));
      const item = cart[index];
      totalQty += item.quantity;
      totalPrice += item.price * item.quantity;
    }
  });

  document.getElementById('total-products').textContent = totalQty;
  document.getElementById('total-price').textContent    = formatDollar(totalPrice);
  document.getElementById('total-all').textContent      = formatDollar(totalPrice);
}

// Checkout item yang dipilih
function checkoutSelected() {
  const checkboxes = document.querySelectorAll('.select-item');
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const selectedItems = [];
  const selectedIndexes = [];

  checkboxes.forEach(checkbox => {
    if (checkbox.checked) {
      const index = parseInt(checkbox.getAttribute('data-index'));
      selectedItems.push(cart[index]);
      selectedIndexes.push(index);
    }
  });

  if (selectedItems.length === 0) {
    alert("Pilih minimal satu produk untuk checkout.");
    return;
  }

  localStorage.setItem('checkoutItems', JSON.stringify(selectedItems));
  selectedIndexes.sort((a, b) => b - a);
  selectedIndexes.forEach(index => {
    cart.splice(index, 1);
  });
  localStorage.setItem('cart', JSON.stringify(cart));
  window.location.href = 'transaksi.html';
}

// Sinkronkan status "Pilih Semua" saat checkbox item diubah
document.addEventListener('change', function (e) {
  if (e.target.classList.contains('select-item')) {
    const allItems = document.querySelectorAll('.select-item');
    const checkedItems = document.querySelectorAll('.select-item:checked');
    const selectAll = document.getElementById('select-all');
    if (selectAll) {
      selectAll.checked = allItems.length === checkedItems.length;
    }
    updateSummaryFromCheckbox();
  }
});
