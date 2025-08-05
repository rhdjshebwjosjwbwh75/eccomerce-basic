// Array kosong untuk user default, bisa diisi manual jika ingin hardcoded user login
const defaultUsers = [
  // Contoh:
  // { email: "admin@mail.com", password: "admin123" }
];

// Tunggu sampai seluruh dokumen HTML selesai dimuat sebelum menjalankan skrip
document.addEventListener("DOMContentLoaded", () => {

  // Ambil elemen tombol login berdasarkan ID
  const loginBtn = document.getElementById("loginBtn");

  // Tambahkan event listener ke tombol login ketika diklik
  loginBtn.addEventListener("click", function () {

    // Ambil nilai dari input email dan password, serta hapus spasi di awal/akhir
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // Ambil elemen untuk menampilkan pesan error
    const error = document.getElementById("error");

    // Ambil data user yang tersimpan di localStorage, jika belum ada, pakai array kosong
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];

    // Gabungkan akun default (jika ada) dan akun dari localStorage
    const allUsers = [...defaultUsers, ...storedUsers];

    // Cari apakah ada user dengan email dan password yang cocok
    const userFound = allUsers.find(
      (user) => user.email === email && user.password === password
    );

    // Jika ditemukan, arahkan ke halaman home
    if (userFound) {
      window.location.href = "rhome.html"; // Redirect ke halaman utama setelah login
    } else {
      // Jika tidak ditemukan, tampilkan pesan kesalahan
      error.textContent = "Email atau password salah, atau akun belum terdaftar.";
    }
  });
});
