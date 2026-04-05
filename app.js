// =============================================
// ⚙️  KONFIGURASI
// =============================================
const CONFIG = {
  namaWarung: "Clarissa Telur",
  nomorWA: "6283865531532",
};

// =============================================
// 📦  DATA PRODUK
// Untuk kategori "Jajanan" dan "Minuman Dingin":
//   type: "custom" → pelanggan ketik sendiri nama + harga
// =============================================
const PRODUK = [

  // ── TELUR ──────────────────────────────────
  { id: 1,  nama: "Telur Ayam",          deskripsi: "Telur ayam segar, per butir/per papan",         harga: null, satuan: "butir/papan", kategori: "Telur",         emoji: "🥚", habis: false },
  { id: 2,  nama: "Telur Ayam Kampung",  deskripsi: "Telur kampung organik, lebih gurih",             harga: null, satuan: "butir",       kategori: "Telur",         emoji: "🥚", habis: false },
  { id: 3,  nama: "Telur Puyuh",         deskripsi: "Telur puyuh segar per pack",                    harga: null, satuan: "pack",        kategori: "Telur",         emoji: "🥚", habis: false },

  // ── BERAS ──────────────────────────────────
  { id: 4,  nama: "Beras Premium",       deskripsi: "Beras pulen kualitas premium 5kg",              harga: null, satuan: "5kg",         kategori: "Beras",         emoji: "🌾", habis: false },
  { id: 5,  nama: "Beras Medium",        deskripsi: "Beras medium ekonomis 5kg",                     harga: null, satuan: "5kg",         kategori: "Beras",         emoji: "🌾", habis: false },
  { id: 6,  nama: "Beras Kiloan",        deskripsi: "Beras per kilogram, bisa eceran",               harga: null, satuan: "kg",          kategori: "Beras",         emoji: "🌾", habis: false },

  // ── MINYAK ─────────────────────────────────
  { id: 7,  nama: "Minyak Goreng 2L",    deskripsi: "Minyak goreng sawit kemasan 2 liter",           harga: null, satuan: "botol",       kategori: "Minyak",        emoji: "🫙", habis: false },
  { id: 8,  nama: "Minyak Goreng 1L",    deskripsi: "Minyak goreng sawit kemasan 1 liter",           harga: null, satuan: "botol",       kategori: "Minyak",        emoji: "🫙", habis: false },
  { id: 9,  nama: "Minyak Goreng Refill",deskripsi: "Minyak goreng plastik/refill",                  harga: null, satuan: "kg",          kategori: "Minyak",        emoji: "🫙", habis: false },

  // ── BUMBU DAPUR ────────────────────────────
  { id: 10, nama: "Gula Merah",          deskripsi: "Gula merah / gula jawa asli",                   harga: null, satuan: "kg",          kategori: "Bumbu Dapur",   emoji: "🍫", habis: false },
  { id: 11, nama: "Gula Putih Kiloan",   deskripsi: "Gula pasir putih per kilogram",                 harga: null, satuan: "kg",          kategori: "Bumbu Dapur",   emoji: "🍬", habis: false },
  { id: 12, nama: "Gula Putih Sachet",   deskripsi: "Gula pasir sachet ukuran kecil",                harga: null, satuan: "sachet",      kategori: "Bumbu Dapur",   emoji: "🍬", habis: false },
  { id: 13, nama: "Ladaku",              deskripsi: "Merica/lada bubuk Ladaku",                      harga: null, satuan: "sachet/botol",kategori: "Bumbu Dapur",   emoji: "🌶️", habis: false },
  { id: 14, nama: "Desaku Marinasi",     deskripsi: "Bumbu marinasi serbaguna Desaku",               harga: null, satuan: "sachet",      kategori: "Bumbu Dapur",   emoji: "🌿", habis: false },
  { id: 15, nama: "Desaku Ketumbar",     deskripsi: "Ketumbar bubuk Desaku",                         harga: null, satuan: "sachet",      kategori: "Bumbu Dapur",   emoji: "🌿", habis: false },
  { id: 16, nama: "Desaku Kunyit",       deskripsi: "Kunyit bubuk Desaku",                           harga: null, satuan: "sachet",      kategori: "Bumbu Dapur",   emoji: "🟡", habis: false },
  { id: 17, nama: "Kecap Bango",         deskripsi: "Kecap manis Bango aneka ukuran",                harga: null, satuan: "botol",       kategori: "Bumbu Dapur",   emoji: "🍶", habis: false },
  { id: 18, nama: "Kecap ABC",           deskripsi: "Kecap manis ABC aneka ukuran",                  harga: null, satuan: "botol",       kategori: "Bumbu Dapur",   emoji: "🍶", habis: false },
  { id: 19, nama: "Santan Bubuk",        deskripsi: "Santan bubuk instan praktis",                   harga: null, satuan: "sachet",      kategori: "Bumbu Dapur",   emoji: "🥥", habis: false },
  { id: 20, nama: "Santan Cair",         deskripsi: "Santan cair kemasan",                           harga: null, satuan: "kotak",       kategori: "Bumbu Dapur",   emoji: "🥥", habis: false },
  { id: 21, nama: "Bumbu Sinti",         deskripsi: "Bumbu lengkap Sinti serbaguna",                 harga: null, satuan: "sachet",      kategori: "Bumbu Dapur",   emoji: "🌿", habis: false },
  { id: 22, nama: "Garam",              deskripsi: "Garam beryodium halus",                          harga: null, satuan: "bungkus",     kategori: "Bumbu Dapur",   emoji: "🧂", habis: false },
  { id: 23, nama: "Penyedap Rasa",       deskripsi: "Mecin / penyedap rasa",                         harga: null, satuan: "bungkus",     kategori: "Bumbu Dapur",   emoji: "✨", habis: false },
  { id: 24, nama: "Royko",               deskripsi: "Kaldu bubuk Royko ayam/sapi",                   harga: null, satuan: "sachet/botol",kategori: "Bumbu Dapur",   emoji: "🥄", habis: false },

  // ── MIE ────────────────────────────────────
  { id: 25, nama: "Mie Instan Goreng",   deskripsi: "Indomie goreng / mie goreng instan",            harga: null, satuan: "pcs",         kategori: "Mie",           emoji: "🍜", habis: false },
  { id: 26, nama: "Mie Instan Kuah",     deskripsi: "Indomie kuah ayam bawang / soto / kari",        harga: null, satuan: "pcs",         kategori: "Mie",           emoji: "🍜", habis: false },
  { id: 27, nama: "Mie Telur",           deskripsi: "Mie telur kering untuk masak",                  harga: null, satuan: "bungkus",     kategori: "Mie",           emoji: "🍜", habis: false },

  // ── SABUN ──────────────────────────────────
  { id: 28, nama: "Sabun Mandi",         deskripsi: "Sabun batang / cair aneka merek",               harga: null, satuan: "pcs",         kategori: "Sabun",         emoji: "🧼", habis: false },
  { id: 29, nama: "Shampoo Sachet",      deskripsi: "Sampo sachet aneka merek",                      harga: null, satuan: "sachet",      kategori: "Sabun",         emoji: "🧴", habis: false },
  { id: 30, nama: "Deterjen Bubuk",      deskripsi: "Deterjen cuci baju bubuk",                      harga: null, satuan: "bungkus",     kategori: "Sabun",         emoji: "🫧", habis: false },
  { id: 31, nama: "Deterjen Cair",       deskripsi: "Deterjen cair / softener pakaian",              harga: null, satuan: "botol",       kategori: "Sabun",         emoji: "🫧", habis: false },
  { id: 32, nama: "Sabun Cuci Piring",   deskripsi: "Sunlight / sabun cuci piring cair",             harga: null, satuan: "botol",       kategori: "Sabun",         emoji: "🍽️", habis: false },

  // ── KECANTIKAN ─────────────────────────────
  { id: 33, nama: "Bedak",               deskripsi: "Bedak tabur / padat aneka merek",               harga: null, satuan: "pcs",         kategori: "Kecantikan",    emoji: "🩷", habis: false },
  { id: 34, nama: "Pelembab / Lotion",   deskripsi: "Pelembab wajah & tubuh aneka merek",            harga: null, satuan: "pcs",         kategori: "Kecantikan",    emoji: "🧴", habis: false },
  { id: 35, nama: "Pembalut",            deskripsi: "Pembalut wanita aneka merek",                   harga: null, satuan: "pack",        kategori: "Kecantikan",    emoji: "🌸", habis: false },
  { id: 36, nama: "Kapas",               deskripsi: "Kapas kecantikan / cotton buds",                harga: null, satuan: "pack",        kategori: "Kecantikan",    emoji: "☁️", habis: false },

  // ── JAJANAN (custom) ───────────────────────
  {
    id: 97, type: "custom",
    nama: "Jajanan",
    deskripsi: "Ketik nama jajanan yang kamu mau + jumlahnya",
    emoji: "🍿",
    kategori: "Jajanan",
  },

  // ── MINUMAN DINGIN (custom) ─────────────────
  {
    id: 98, type: "custom",
    nama: "Minuman Dingin",
    deskripsi: "Ketik nama minuman yang kamu mau + jumlahnya",
    emoji: "🧊",
    kategori: "Minuman Dingin",
  },
];

// =============================================
// 🔧  STATE & LOGIC
// =============================================
let keranjang = {};       // id → qty   (produk biasa)
let itemCustom = [];      // [{label, qty}]   (jajanan & minuman dingin)
let kategoryAktif = "Semua";

function getKategori() {
  return ["Semua", ...new Set(PRODUK.map(p => p.kategori))];
}

function rp(n) {
  if (!n && n !== 0) return "Harga tanya seller";
  return "Rp " + n.toLocaleString("id-ID");
}

// ── RENDER TABS ──────────────────────────────
function renderTabs() {
  const wrap = document.getElementById("catTabs");
  wrap.innerHTML = "";
  getKategori().forEach(k => {
    const btn = document.createElement("button");
    btn.className = "cat-tab" + (k === kategoryAktif ? " active" : "");
    btn.textContent = k;
    btn.onclick = () => {
      kategoryAktif = k;
      document.querySelectorAll(".cat-tab").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderGrid();
    };
    wrap.appendChild(btn);
  });
}

// ── RENDER GRID ──────────────────────────────
function renderGrid() {
  const q = document.getElementById("searchInput").value.trim().toLowerCase();
  const grid = document.getElementById("grid");
  const noResult = document.getElementById("noResult");
  grid.innerHTML = "";

  let list = PRODUK;
  if (kategoryAktif !== "Semua") list = list.filter(p => p.kategori === kategoryAktif);
  if (q) list = list.filter(p =>
    p.nama.toLowerCase().includes(q) ||
    (p.deskripsi || "").toLowerCase().includes(q) ||
    p.kategori.toLowerCase().includes(q)
  );

  if (list.length === 0) { noResult.style.display = "block"; return; }
  noResult.style.display = "none";

  list.forEach((item, i) => {
    const card = document.createElement("div");
    card.className = "card" + (item.type === "custom" ? " custom-card" : "");
    card.style.animationDelay = (i * 0.04) + "s";

    if (item.type === "custom") {
      card.innerHTML = buildCustomCard(item);
    } else {
      card.innerHTML = buildNormalCard(item);
    }
    grid.appendChild(card);
  });
}

function buildNormalCard(item) {
  const qty = keranjang[item.id] || 0;

  const imgContent = item.foto
    ? `<img src="${item.foto}" alt="${item.nama}" loading="lazy" />`
    : item.emoji;

  const habisLayer = item.habis
    ? `<div class="habis-overlay"><span class="habis-label">Habis</span></div>` : "";

  const hargaHtml = item.harga !== null
    ? `<div class="card-price">${rp(item.harga)} <span class="per">/ ${item.satuan}</span></div>`
    : `<div class="card-price harga-negosiasi">Tanya harga ↓</div>`;

  const ctaHtml = item.habis
    ? `<span style="font-size:12px;color:#aaa;font-weight:600">Habis</span>`
    : qty === 0
      ? `<button class="btn-plus" onclick="tambah(${item.id})">+</button>`
      : `<div class="qty-ctrl">
           <button onclick="kurang(${item.id})">−</button>
           <span class="qty-n">${qty}</span>
           <button onclick="tambah(${item.id})">+</button>
         </div>`;

  return `
    <div class="card-img">
      ${imgContent}
      <span class="satuan-tag">${item.satuan}</span>
      ${habisLayer}
    </div>
    <div class="card-body">
      <div class="card-name">${item.nama}</div>
      <div class="card-desc">${item.deskripsi}</div>
      <div class="card-foot">
        ${hargaHtml}
        ${ctaHtml}
      </div>
    </div>`;
}

function buildCustomCard(item) {
  const idStr = "custom_" + item.id;
  return `
    <div class="card-img">
      ${item.emoji}
    </div>
    <div class="card-body">
      <div class="card-name">${item.nama}</div>
      <div class="card-desc">${item.deskripsi}</div>
      <div class="custom-input-wrap" style="margin-top:8px">
        <input type="text" id="${idStr}_nama" placeholder="mis: Chitato Original" />
        <input type="text" id="${idStr}_qty"  placeholder="Jumlah: mis: 2 pcs / 1 bungkus" />
        <button class="btn-add-custom" onclick="tambahCustom(${item.id})">+ Tambah ke Keranjang</button>
      </div>
    </div>`;
}

// ── CART OPERATIONS ──────────────────────────
function tambah(id) {
  keranjang[id] = (keranjang[id] || 0) + 1;
  updateUI();
}
function kurang(id) {
  if (!keranjang[id]) return;
  keranjang[id]--;
  if (keranjang[id] === 0) delete keranjang[id];
  updateUI();
}
function hapus(id) {
  delete keranjang[id];
  updateUI();
}

function tambahCustom(itemId) {
  const idStr = "custom_" + itemId;
  const nama = document.getElementById(idStr + "_nama").value.trim();
  const qty  = document.getElementById(idStr + "_qty").value.trim();
  if (!nama) {
    document.getElementById(idStr + "_nama").focus();
    return;
  }
  const label = nama + (qty ? " — " + qty : "");
  itemCustom.push({ label, itemId });
  document.getElementById(idStr + "_nama").value = "";
  document.getElementById(idStr + "_qty").value = "";
  updateUI();
}
function hapusCustom(idx) {
  itemCustom.splice(idx, 1);
  updateUI();
}

function updateUI() {
  renderGrid();
  renderDrawer();
  updateBadge();
}

function updateBadge() {
  const n = Object.values(keranjang).reduce((a, b) => a + b, 0) + itemCustom.length;
  document.getElementById("fabN").textContent = n;
}

// ── RENDER DRAWER ─────────────────────────────
function renderDrawer() {
  const list = document.getElementById("drawerList");
  const bottom = document.getElementById("drawerBottom");
  const ids = Object.keys(keranjang);
  const total = ids.reduce((acc, id) => {
    const item = PRODUK.find(p => p.id === Number(id));
    return acc + (item.harga || 0) * keranjang[id];
  }, 0);

  const isEmpty = ids.length === 0 && itemCustom.length === 0;

  if (isEmpty) {
    list.innerHTML = `<div class="kosong"><span>🧺</span><p>Keranjang kosong</p></div>`;
    bottom.style.display = "none";
    return;
  }

  bottom.style.display = "block";
  list.innerHTML = "";

  // produk biasa
  ids.forEach(id => {
    const item = PRODUK.find(p => p.id === Number(id));
    const qty = keranjang[id];
    const sub = item.harga ? item.harga * qty : null;

    const el = document.createElement("div");
    el.className = "cart-item";
    el.innerHTML = `
      <span class="ci-emoji">${item.emoji || "📦"}</span>
      <div class="ci-info">
        <div class="ci-name">${item.nama} × ${qty} ${item.satuan}</div>
        <div class="ci-sub">${sub !== null ? rp(sub) : "Harga konfirmasi ke seller"}</div>
      </div>
      <button class="ci-del" onclick="hapus(${item.id})">✕</button>`;
    list.appendChild(el);
  });

  // item custom
  itemCustom.forEach((c, i) => {
    const parentItem = PRODUK.find(p => p.id === c.itemId);
    const el = document.createElement("div");
    el.className = "cart-item";
    el.innerHTML = `
      <span class="ci-emoji">${parentItem ? parentItem.emoji : "🛒"}</span>
      <div class="ci-info">
        <div class="ci-name">${c.label}</div>
        <div class="ci-sub" style="color:var(--ink2)">Harga konfirmasi ke seller</div>
      </div>
      <button class="ci-del" onclick="hapusCustom(${i})">✕</button>`;
    list.appendChild(el);
  });

  const hasFixedPrice = ids.some(id => PRODUK.find(p => p.id === Number(id)).harga !== null);
  const totalLabel = hasFixedPrice && total > 0
    ? rp(total) + (itemCustom.length > 0 || ids.some(id => !PRODUK.find(p => p.id === Number(id)).harga) ? " + item negosiasi" : "")
    : "Konfirmasi ke seller";
  document.getElementById("totalHarga").textContent = totalLabel;
}

// ── BUKA / TUTUP DRAWER ──────────────────────
function bukaKeranjang() {
  document.getElementById("drawer").classList.add("open");
  document.getElementById("overlay").classList.add("show");
}
function tutupKeranjang() {
  document.getElementById("drawer").classList.remove("open");
  document.getElementById("overlay").classList.remove("show");
}

// ── KIRIM WA ─────────────────────────────────
function kirimWA() {
  const nama = document.getElementById("fNama").value.trim();
  const alamat = document.getElementById("fAlamat").value.trim();
  const notes = document.getElementById("fNotes").value.trim();
  const bayar = document.querySelector('input[name="bayar"]:checked')?.value || "Cash";

  if (!nama) {
    document.getElementById("fNama").focus();
    alert("Isi nama dulu ya kak 😊");
    return;
  }

  const ids = Object.keys(keranjang);
  if (ids.length === 0 && itemCustom.length === 0) {
    alert("Keranjang masih kosong!");
    return;
  }

  const now = new Date().toLocaleString("id-ID", { dateStyle: "long", timeStyle: "short" });
  let totalFixed = 0;
  let adaNegosiasi = false;

  let barisProduk = ids.map(id => {
    const item = PRODUK.find(p => p.id === Number(id));
    const qty = keranjang[id];
    if (item.harga) {
      const sub = item.harga * qty;
      totalFixed += sub;
      return `  • ${item.nama} × ${qty} ${item.satuan} = ${rp(sub)}`;
    } else {
      adaNegosiasi = true;
      return `  • ${item.nama} × ${qty} ${item.satuan} _(harga konfirmasi)_`;
    }
  });

  let barisCustom = itemCustom.map(c => {
    adaNegosiasi = true;
    return `  • ${c.label} _(harga konfirmasi)_`;
  });

  const semuaBaris = [...barisProduk, ...barisCustom];

  let pesan = `Halo kak! Mau pesan dari *${CONFIG.namaWarung}* 🥚\n\n`;
  pesan += `👤 Nama: *${nama}*\n`;
  if (alamat) pesan += `📍 Alamat: ${alamat}\n`;
  pesan += `💳 Pembayaran: *${bayar}*\n`;
  pesan += `🕐 Waktu: ${now}\n\n`;
  pesan += `*🛒 Daftar Belanja:*\n`;
  pesan += semuaBaris.join("\n") + "\n\n";

  if (totalFixed > 0 && !adaNegosiasi) {
    pesan += `💰 *Total: ${rp(totalFixed)}*\n`;
  } else if (totalFixed > 0) {
    pesan += `💰 Total tetap: ${rp(totalFixed)}\n`;
    pesan += `⚡ Beberapa item perlu konfirmasi harga\n`;
  } else {
    pesan += `💰 Total: _mohon konfirmasi harga_\n`;
  }

  if (notes) pesan += `\n📝 Catatan: ${notes}\n`;
  pesan += `\nTerima kasih kak! 🙏`;

  window.open(`https://wa.me/${CONFIG.nomorWA}?text=${encodeURIComponent(pesan)}`, "_blank");
}

// ── INIT ─────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  renderTabs();
  renderGrid();
});
