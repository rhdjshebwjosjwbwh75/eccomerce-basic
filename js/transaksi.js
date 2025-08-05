document.addEventListener("DOMContentLoaded", () => {
  // Ambil daftar item dari localStorage
  const checkoutItems = JSON.parse(localStorage.getItem("checkoutItems")) || [];

  // Hitung total harga
  let total = 0;
  const container = document.createElement("div");
  container.className = "mt-6 text-left space-y-4 text-sm text-gray-800";

  // Render setiap item di dalam keranjang
  checkoutItems.forEach(item => {
    const subtotal = parseFloat(item.price) * parseInt(item.quantity);
    total += subtotal;

    container.innerHTML += `
      <div class="border p-3 rounded bg-gray-50">
        <div class="flex justify-between">
          <div>
            <div class="font-semibold">${item.title}</div>
            <div>Qty: ${item.quantity} x ${formatUSD(item.price)}</div>
          </div>
          <div class="font-semibold text-green-700">${formatUSD(subtotal)}</div>
        </div>
      </div>
    `;
  });

  // Tampilkan total ke elemen HTML
  const totalAmountElement = document.getElementById("total-amount");
  const biayaPembelianElement = document.getElementById("biaya-pembelian");
  if (totalAmountElement) totalAmountElement.textContent = formatUSD(total);
  if (biayaPembelianElement) biayaPembelianElement.textContent = formatUSD(total);

  // Sisipkan daftar produk ke dalam halaman
  const mainBox = document.querySelector(".bg-white.rounded-xl");
  const backButton = mainBox?.querySelector("button.mt-6");
  if (mainBox && backButton) {
    mainBox.insertBefore(container, backButton);
  }

  // Tampilkan data lokal jika tersedia
  const metodeElement = document.getElementById("metode");
  const alamatElement = document.getElementById("alamat");

  if (metodeElement) {
    metodeElement.textContent = localStorage.getItem("metodePembayaran") || "COD (Bayar Di Tempat)";
  }

  if (alamatElement) {
    alamatElement.textContent = localStorage.getItem("alamatPengiriman") || "-";
  }

  // Atur nomor transaksi
  const noTransaksiElement = document.getElementById("no-transaksi");
  let noTransaksi = localStorage.getItem("noTransaksi");

  if (!noTransaksi) {
    noTransaksi = "TRX" + Date.now();
    localStorage.setItem("noTransaksi", noTransaksi);
  }

  if (noTransaksiElement) {
    noTransaksiElement.textContent = noTransaksi;
  }
});

// Format angka ke bentuk USD
function formatUSD(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(parseFloat(amount));
}

// Simpan input dan tampilkan ke elemen
function simpanCheckoutData() {
  const metodeInput = document.getElementById("metode");
  const alamatInput = document.getElementById("alamat");

  const metode = metodeInput?.value.trim();
  const alamat = alamatInput?.value.trim();

  if (!metode || !alamat) {
    alert("Silakan isi metode pembayaran dan alamat terlebih dahulu.");
    return;
  }

  // Simpan ke localStorage
  localStorage.setItem("metodePembayaran", metode);
  localStorage.setItem("alamatPengiriman", alamat);

  // Tampilkan ke elemen tampilan
  const metodeDisplay = document.getElementById("metode");
  const alamatDisplay = document.getElementById("alamat");

  if (metodeDisplay) metodeDisplay.textContent = metode;
  if (alamatDisplay) alamatDisplay.textContent = alamat;
}
