// Fungsi untuk menampilkan atau menyembunyikan form edit profil
function toggleEdit() {
  const form = document.getElementById('edit-form'); // Ambil elemen form edit berdasarkan ID
  const isHidden = form.classList.contains('hidden'); // Cek apakah elemen memiliki class 'hidden'

  // Jika form disembunyikan (hidden), maka isi field input dengan data yang tampil saat ini
  if (isHidden) {
    document.getElementById('inputNickname').value = document.getElementById('nickname').textContent; // Isi input nickname
    document.getElementById('inputFullname').value = document.getElementById('fullname').textContent; // Isi input fullname
    document.getElementById('inputPhone').value = document.getElementById('phone').textContent;       // Isi input phone
  }

  // Toggle class 'hidden' untuk menampilkan atau menyembunyikan form
  form.classList.toggle('hidden');
}

// Fungsi untuk menyimpan data dari form ke tampilan dan juga ke localStorage
function saveProfile() {
  // Ambil nilai dari input form dan hilangkan spasi di awal dan akhir
  const nickname = document.getElementById('inputNickname').value.trim();
  const fullname = document.getElementById('inputFullname').value.trim();
  const phone = document.getElementById('inputPhone').value.trim();

  // Jika nickname tidak kosong, tampilkan dan simpan ke localStorage
  if (nickname) {
    document.getElementById('nickname').textContent = nickname;
    localStorage.setItem('nickname', nickname); // Simpan ke localStorage
  }

  // Jika fullname tidak kosong, tampilkan dan simpan ke localStorage
  if (fullname) {
    document.getElementById('fullname').textContent = fullname;
    localStorage.setItem('fullname', fullname);
  }

  // Jika phone tidak kosong, tampilkan dan simpan ke localStorage
  if (phone) {
    document.getElementById('phone').textContent = phone;
    localStorage.setItem('phone', phone);
  }

  // Sembunyikan kembali form edit setelah menyimpan data
  document.getElementById('edit-form').classList.add('hidden');
}

  // Cek apakah ada file yang dipilih
  if (input.files && input.files[0]) {
    const reader = new FileReader(); // Buat objek FileReader untuk membaca file gambar

    // Ketika proses pembacaan selesai
    reader.onload = function (e) {
      img.src = e.target.result; // Tampilkan foto di elemen img
      localStorage.setItem('profilePhoto', e.target.result); // Simpan foto sebagai base64 di localStorage
    };

    reader.readAsDataURL(input.files[0]); // Mulai membaca file gambar dalam format base64
  }


// Fungsi untuk mereset semua data profil ke kondisi awal/default
function resetProfile() {
  // Tampilkan konfirmasi agar user tidak salah klik
  if (confirm("Yakin ingin menghapus semua data profil dan mengembalikannya ke default?")) {
    // Hapus data profil dari localStorage
    localStorage.removeItem('nickname');
    localStorage.removeItem('fullname');
    localStorage.removeItem('phone');
    localStorage.removeItem('profilePhoto');

    // Set kembali tampilan dengan data default
    document.getElementById('nickname').textContent = 'Chi';
    document.getElementById('fullname').textContent = 'Chinatsu Kono';
    document.getElementById('phone').textContent = '037486579865';
    document.getElementById('profilePhoto').src = 'iprofile.png';

    alert("Profil berhasil direset."); // Tampilkan notifikasi
  }
}

// Fungsi yang dijalankan otomatis saat halaman dimuat
window.onload = function () {
  // Ambil data dari localStorage jika ada
  const storedNickname = localStorage.getItem('nickname');
  const storedFullname = localStorage.getItem('fullname');
  const storedPhone = localStorage.getItem('phone');
  const storedPhoto = localStorage.getItem('profilePhoto');

  // Jika data tersedia, tampilkan ke halaman
  if (storedNickname) document.getElementById('nickname').textContent = storedNickname;
  if (storedFullname) document.getElementById('fullname').textContent = storedFullname;
  if (storedPhone) document.getElementById('phone').textContent = storedPhone;
  if (storedPhoto) document.getElementById('profilePhoto').src = storedPhoto;
};
