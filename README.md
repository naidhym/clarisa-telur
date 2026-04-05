# 🥚 Clarissa Telur — Panduan

Website katalog + order via WhatsApp untuk Toko Sembako Clarissa Telur.

---

## 📁 File

```
clarissa-app/
├── index.html   ← Halaman utama
├── style.css    ← Tampilan
├── app.js       ← Data produk & logic
└── vercel.json  ← Config Vercel
```

---

## 🚀 Deploy ke Vercel

1. Buka **[vercel.com](https://vercel.com)** → login / daftar gratis
2. Klik **Add New Project** → drag folder `clarissa-app`
3. Klik **Deploy** → selesai! ✅

Link otomatis seperti: `clarissa-telur.vercel.app`

---

## ✏️ Edit Produk

Buka `app.js`, cari array `PRODUK`. Setiap item punya format:

```js
{
  id: 1,
  nama: "Telur Ayam",
  deskripsi: "Telur segar per butir/papan",
  harga: null,           // null = harga konfirmasi ke seller
  harga: 5000,           // atau isi angka jika harga tetap
  satuan: "butir",
  kategori: "Telur",
  emoji: "🥚",
  habis: false           // true = tampil badge "Habis"
}
```

---

## 💡 Fitur Khusus

- **Jajanan & Minuman Dingin**: Pelanggan ketik sendiri nama + jumlah → masuk keranjang
- **Harga null**: Produk tanpa harga tetap akan tampil "Tanya harga ↓" dan di pesan WA tertulis _(harga konfirmasi)_
- **Notes**: Pelanggan bisa tambah catatan bebas sebelum kirim
- **Pembayaran**: Pilih Cash / Transfer / QRIS — masuk otomatis ke pesan WA

---

## 📱 Contoh Pesan WA

```
Halo kak! Mau pesan dari Clarissa Telur 🥚

👤 Nama: Kak Dewi
📍 Alamat: Jl. Melati No. 5
💳 Pembayaran: Transfer
🕐 Waktu: 5 April 2025 pukul 10.30

🛒 Daftar Belanja:
  • Telur Ayam × 3 butir (harga konfirmasi)
  • Beras Premium × 1 5kg (harga konfirmasi)
  • Kecap Bango × 2 botol (harga konfirmasi)
  • Chitato Original — 2 pcs (harga konfirmasi)
  • Es Teh Botol — 3 botol (harga konfirmasi)

💰 Total: mohon konfirmasi harga

📝 Catatan: telurnya yang besar ya kak

Terima kasih kak! 🙏
```

---

Selamat berjualan Clarissa Telur! 🥚💚
