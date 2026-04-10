/* ==============================================
   SOAL 4: Validasi JavaScript Form
   SOAL 5: DOM Manipulation — Katalog Dinamis
   StyleHub - Toko Fashion Online
   ============================================== */

/* =============================================
   SOAL 5: Data produk awal (array of objects)
   ============================================= */
let produkList = [
  { id:  1, nama: "Blazer Wanita Elegan",         kategori: "Wanita",   harga: 499000, emoji: "🥼" },
  { id:  2, nama: "Sneakers Chunky Retro",         kategori: "Unisex",   harga: 545000, emoji: "👟" },
  { id:  3, nama: "Tas Selempang Mini Kulit",      kategori: "Aksesori", harga: 299000, emoji: "👜" },
  { id:  4, nama: "Cardigan Rajut Oversize",       kategori: "Wanita",   harga: 235000, emoji: "🧶" },
  { id:  5, nama: "Celana Chino Slim Pria",        kategori: "Pria",     harga: 315000, emoji: "👖" },
  { id:  6, nama: "Rok Mini Pleated Pastel",       kategori: "Wanita",   harga: 189000, emoji: "🩱" },
  { id:  7, nama: "Ikat Pinggang Kulit Premium",   kategori: "Unisex",   harga: 145000, emoji: "🪢" },
  { id:  8, nama: "Dompet Pria Bifold Kulit",      kategori: "Pria",     harga: 175000, emoji: "👛" },
  { id:  9, nama: "Kemeja Batik Modern",           kategori: "Pria",     harga: 319000, emoji: "👔" },
  { id: 10, nama: "Sandal Slide Minimalis",        kategori: "Unisex",   harga: 149000, emoji: "🩴" },
  { id: 11, nama: "Jaket Kulit Biker",             kategori: "Unisex",   harga: 689000, emoji: "🧥" },
  { id: 12, nama: "Dress Midi Floral Chiffon",     kategori: "Wanita",   harga: 289000, emoji: "👗" },
  { id: 13, nama: "Kacamata Retro Oval",           kategori: "Aksesori", harga: 215000, emoji: "🕶️" },
  { id: 14, nama: "Kaos Oversized Graphic",        kategori: "Unisex",   harga: 169000, emoji: "👕" },
  { id: 15, nama: "Celana Kulot Linen",            kategori: "Wanita",   harga: 259000, emoji: "👘" },
  { id: 16, nama: "Sepatu Loafer Pria Kulit",      kategori: "Pria",     harga: 479000, emoji: "👞" },
  { id: 17, nama: "Tas Totebag Canvas Premium",    kategori: "Aksesori", harga: 155000, emoji: "🛍️" },
  { id: 18, nama: "Jam Tangan Analog Klasik",      kategori: "Unisex",   harga: 395000, emoji: "⌚" },
  { id: 19, nama: "Rok Wrap Midi Polkadot",        kategori: "Wanita",   harga: 225000, emoji: "🎀" },
  { id: 20, nama: "Sweater Rajut Turtleneck",      kategori: "Unisex",   harga: 349000, emoji: "🧤" },
];

let idCounter = 21; // counter untuk ID unik produk baru

/* =============================================
   Utilitas: format Rupiah
   ============================================= */
function formatRupiah(angka) {
  return "Rp " + Number(angka).toLocaleString("id-ID");
}

/* =============================================
   SOAL 5: Render katalog dinamis ke DOM
   ============================================= */
function renderKatalog() {
  const container = document.getElementById("dynamicProducts");
  container.innerHTML = ""; // bersihkan dulu

  if (produkList.length === 0) {
    container.innerHTML = `
      <p style="text-align:center; color:#64748b; padding:40px; width:100%;">
        Belum ada produk. Tambahkan produk pertama di atas! 🛒
      </p>`;
    return;
  }

  produkList.forEach(function (item) {
    // Buat elemen kartu secara dinamis
    const card = document.createElement("article");
    card.className = "product-card";
    card.id = "card-" + item.id;

    card.innerHTML = `
      <div class="product-img">${item.emoji}</div>
      <div class="product-info">
        <span class="product-category">${escapeHTML(item.kategori)}</span>
        <h3 class="product-name">${escapeHTML(item.nama)}</h3>
        <div class="product-footer">
          <span class="product-price">${formatRupiah(item.harga)}</span>
          <button class="delete-btn" onclick="hapusProduk(${item.id})">🗑 Hapus</button>
        </div>
      </div>`;

    container.appendChild(card); // tambahkan ke DOM
  });
}

/* =============================================
   SOAL 5: Tambah produk baru (tanpa reload)
   ============================================= */
function tambahProduk() {
  const nama      = document.getElementById("newNama").value.trim();
  const kategori  = document.getElementById("newKategori").value.trim();
  const harga     = parseFloat(document.getElementById("newHarga").value);
  const emoji     = document.getElementById("newEmoji").value.trim() || "🛍️";
  const errEl     = document.getElementById("addError");

  // Validasi sederhana
  if (!nama) {
    errEl.textContent = "⚠ Nama produk wajib diisi.";
    return;
  }
  if (!kategori) {
    errEl.textContent = "⚠ Kategori wajib diisi.";
    return;
  }
  if (isNaN(harga) || harga <= 0) {
    errEl.textContent = "⚠ Harga harus berupa angka positif.";
    return;
  }

  errEl.textContent = "";

  // Tambahkan objek baru ke array
  const produkBaru = { id: idCounter++, nama, kategori, harga, emoji };
  produkList.push(produkBaru);

  // Bersihkan input
  document.getElementById("newNama").value     = "";
  document.getElementById("newKategori").value = "";
  document.getElementById("newHarga").value    = "";
  document.getElementById("newEmoji").value    = "";

  // Render ulang tampilan
  renderKatalog();
  tampilkanToast("✅ Produk \"" + nama + "\" berhasil ditambahkan!");
}

/* =============================================
   SOAL 5: Hapus produk dari array (tanpa reload)
   ============================================= */
function hapusProduk(id) {
  const item = produkList.find(function (p) { return p.id === id; });
  if (!item) return;

  // Filter: buat array baru tanpa item yang dihapus
  produkList = produkList.filter(function (p) { return p.id !== id; });

  // Render ulang
  renderKatalog();
  tampilkanToast("🗑 Produk \"" + item.nama + "\" telah dihapus.");
}

/* =============================================
   SOAL 4: Validasi Form Pembelian
   ============================================= */
function setError(fieldId, errId, pesan) {
  const field = document.getElementById(fieldId);
  const err   = document.getElementById(errId);
  if (field) {
    field.classList.add("is-invalid");
    field.classList.remove("is-valid");
  }
  if (err) err.textContent = pesan;
}

function setValid(fieldId, errId) {
  const field = document.getElementById(fieldId);
  const err   = document.getElementById(errId);
  if (field) {
    field.classList.remove("is-invalid");
    field.classList.add("is-valid");
  }
  if (err) err.textContent = "";
}

function clearValidasi(fieldId, errId) {
  const field = document.getElementById(fieldId);
  const err   = document.getElementById(errId);
  if (field) {
    field.classList.remove("is-invalid", "is-valid");
  }
  if (err) err.textContent = "";
}

function validasiForm() {
  let valid = true;

  // --- Validasi Nama (tidak boleh kosong, min 3 karakter) ---
  const nama = document.getElementById("nama").value.trim();
  if (nama === "") {
    setError("nama", "namaError", "⚠ Nama lengkap wajib diisi.");
    valid = false;
  } else if (nama.length < 3) {
    setError("nama", "namaError", "⚠ Nama minimal 3 karakter.");
    valid = false;
  } else {
    setValid("nama", "namaError");
  }

  // --- Validasi Email (tidak boleh kosong + format valid) ---
  const email = document.getElementById("email").value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === "") {
    setError("email", "emailError", "⚠ Alamat email wajib diisi.");
    valid = false;
  } else if (!emailRegex.test(email)) {
    setError("email", "emailError", "⚠ Format email tidak valid. Contoh: nama@domain.com");
    valid = false;
  } else {
    setValid("email", "emailError");
  }

  // --- Validasi Telepon (tidak boleh kosong, harus angka positif) ---
  const telepon = parseFloat(document.getElementById("telepon").value);
  if (document.getElementById("telepon").value.trim() === "") {
    setError("telepon", "teleponError", "⚠ Nomor telepon wajib diisi.");
    valid = false;
  } else if (isNaN(telepon) || telepon <= 0) {
    setError("telepon", "teleponError", "⚠ Nomor telepon harus berupa angka positif.");
    valid = false;
  } else {
    setValid("telepon", "teleponError");
  }

  // --- Validasi Produk (pilih salah satu) ---
  const produk = document.getElementById("produk").value;
  if (!produk) {
    setError("produk", "produkError", "⚠ Silakan pilih produk yang ingin dipesan.");
    valid = false;
  } else {
    setValid("produk", "produkError");
  }

  // --- Validasi Radio Pengiriman ---
  const pengiriman = document.querySelector('input[name="pengiriman"]:checked');
  const pengirimanErr = document.getElementById("pengirimanError");
  if (!pengiriman) {
    if (pengirimanErr) pengirimanErr.textContent = "⚠ Pilih metode pengiriman.";
    valid = false;
  } else {
    if (pengirimanErr) pengirimanErr.textContent = "";
  }

  // --- Validasi Checkbox Persetujuan ---
  const setuju = document.getElementById("setuju").checked;
  if (!setuju) {
    document.getElementById("setujuError").textContent = "⚠ Anda harus menyetujui syarat & ketentuan.";
    valid = false;
  } else {
    document.getElementById("setujuError").textContent = "";
  }

  return valid;
}

/* =============================================
   Event listener: submit form
   ============================================= */
document.addEventListener("DOMContentLoaded", function () {

  const form       = document.getElementById("orderForm");
  const successMsg = document.getElementById("successMsg");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault(); // cegah reload

      if (validasiForm()) {
        // Sembunyikan form, tampilkan pesan sukses
        form.style.display = "none";
        successMsg.style.display = "block";
        tampilkanToast("🎉 Pesanan berhasil! Terima kasih telah berbelanja.");

        // Reset setelah 5 detik
        setTimeout(function () {
          form.reset();
          form.style.display = "flex";
          successMsg.style.display = "none";

          // Bersihkan semua status validasi
          ["nama", "email", "telepon", "produk"].forEach(function (id) {
            clearValidasi(id, id + "Error");
          });
          document.getElementById("pengirimanError").textContent = "";
          document.getElementById("setujuError").textContent = "";
        }, 5000);
      }
    });

    // Live validation: validasi saat pengguna mengetik
    form.addEventListener("input", function (e) {
      const id = e.target.id || e.target.name;
      if (id === "nama")    { if (e.target.value.trim().length >= 3) setValid("nama", "namaError"); }
      if (id === "email")   {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (re.test(e.target.value.trim())) setValid("email", "emailError");
      }
      if (id === "telepon") {
        const val = parseFloat(e.target.value);
        if (!isNaN(val) && val > 0) setValid("telepon", "teleponError");
      }
      if (id === "produk")  { if (e.target.value) setValid("produk", "produkError"); }
    });
  }

  // Hamburger menu
  const hamburger = document.getElementById("hamburger");
  const nav       = document.getElementById("mainNav");
  if (hamburger && nav) {
    hamburger.addEventListener("click", function () {
      nav.classList.toggle("open");
    });
  }

  // Render katalog awal
  renderKatalog();
});

/* =============================================
   Tambah ke keranjang (produk statis)
   ============================================= */
function addToCart(namaProduk) {
  tampilkanToast("🛒 \"" + namaProduk + "\" ditambahkan ke keranjang!");
}

/* =============================================
   Toast notification
   ============================================= */
function tampilkanToast(pesan) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = pesan;
  toast.classList.add("show");

  setTimeout(function () {
    toast.classList.remove("show");
  }, 3000);
}

/* =============================================
   Utilitas: escape HTML untuk mencegah XSS
   ============================================= */
function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}