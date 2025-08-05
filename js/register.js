// Jalankan kode ini saat seluruh konten HTML sudah dimuat
document.addEventListener("DOMContentLoaded", () => {
  // Ambil elemen tombol Register berdasarkan ID
  const registerBtn = document.getElementById("registerBtn");

  // Tambahkan event listener ketika tombol Register diklik
  registerBtn.addEventListener("click", () => {
    // Ambil nilai input dari form dan hilangkan spasi berlebih
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // Validasi: Pastikan semua field diisi
    if (!username || !email || !password) {
      error.textContent = "Harap isi semua field!"; // Tampilkan pesan jika ada yang kosong
      return; // Hentikan proses registrasi
    }

    // Ambil daftar user yang sudah tersimpan di localStorage (jika ada)
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Cek apakah email sudah terdaftar sebelumnya
    const emailExists = users.some(user => user.email === email);
    if (emailExists) {
      error.textContent = "Email sudah terdaftar."; // Tampilkan pesan kesalahan
      return; // Hentikan proses registrasi
    }

    // Tambahkan user baru ke dalam array users
    users.push({ username, email, password });

    // Simpan kembali array users ke localStorage dalam bentuk string JSON
    localStorage.setItem("users", JSON.stringify(users));

    // Tampilkan notifikasi bahwa registrasi berhasil
    alert("Registrasi berhasil! Silakan login.");

    // Redirect pengguna ke halaman login
    window.location.href = "Login.html";
  });
});
