# JastipKu 🛍️

Aplikasi jasa titip, pesan makanan, belanja barang, dan antar pulang. Dibuat dengan HTML, CSS, dan JavaScript vanilla, tanpa build tool.

## Manfaat

**Untuk pemesan**
- Hemat waktu dan tenaga, tidak perlu antre atau keluar rumah.
- Biaya terlihat sebelum memesan, dan bisa memberi batas harga.
- Bisa chat langsung dengan kurir dan memantau status pesanan.

**Untuk kurir**
- Pesanan, lokasi, dan rincian biaya terkumpul di satu tempat.
- Foto struk menjadi bukti harga, sehingga mengurangi salah paham.

**Untuk pemilik usaha**
- Kurir dan pesanan mudah dikelola admin.
- Bisa dimulai dengan paket gratis Firebase untuk skala kecil.

## Fitur

- Empat layanan: Jastip, Makanan, Barang, dan Antar Pulang
- Rincian biaya transparan: harga barang, fee jastip, dan ongkir
- Pin lokasi di peta dengan hitung jarak otomatis
- Login, pesanan, dan chat per pesanan lewat Firebase
- Unggah foto struk dan hitung selisih pembayaran
- Koreksi jarak oleh kurir dengan persetujuan pemesan
- Panel admin untuk menambah dan mencabut kurir
- Kirim rincian pesanan ke WhatsApp

## Struktur file

| File | Fungsi |
|---|---|
| `index.html` | Seluruh aplikasi |
| `firestore.rules` | Aturan keamanan database |
| `worker.js` | Opsional, membuka link pendek Google Maps |

## Cara menjalankan

```bash
python -m http.server 8000
```

Lalu buka `http://localhost:8000`. Jangan membuka file langsung (`file://`), karena peta dan login bisa gagal.

## Setup Firebase

> Repo ini memakai nilai contoh. Ganti `ISI_…`, `admin@example.com`, dan `6280000000000` dengan milik Anda sebelum dipakai.

1. Buat proyek dan aplikasi web, lalu salin `firebaseConfig` ke `index.html`.
2. Di **Authentication**, aktifkan **Google** dan **Email/Password**.
3. Tambahkan domain Anda di **Authorized domains**.
4. Buat **Firestore Database**, tempel isi `firestore.rules`, lalu **Publish**.
5. Sesuaikan email admin di `CFG.EMAIL_ADMIN` **dan** di `firestore.rules`. Email harus terverifikasi (login Google).

## Konfigurasi

Ubah `CFG` di `index.html`:

| Kunci | Keterangan |
|---|---|
| `NOMOR_ADMIN` | Nomor WhatsApp, format `628…` |
| `FEE_JASTIP_MIN` | Fee minimum |
| `FEE_JASTIP_PERSEN` | Persentase fee |
| `TARIF` | Tarif dasar dan per km untuk motor dan mobil |
| `RESOLVER` | Alamat Cloudflare Worker (opsional) |

> Jika tarif atau fee diubah, ubah juga angkanya di `firestore.rules`. Kalau tidak, pesanan bisa ditolak.

## Peran pengguna

| Peran | Akses |
|---|---|
| Pemesan | Membuat pesanan, chat, menyetujui harga dan koreksi |
| Kurir | Mengambil pesanan, ubah status, unggah struk |
| Admin | Mengelola semua pesanan dan kurir |

## Alur pesanan

Menunggu → Dikonfirmasi → Dibeli → Diantar → Selesai

Antar Pulang melewati tahap Dibeli.

## Catatan

- Login Google di APK dinonaktifkan sementara. Gunakan email dan password.
- Server peta OpenStreetMap dan rute OSRM gratis hanya untuk pemakaian ringan. Lihat [aturan peta](https://operations.osmfoundation.org/policies/tiles/).
- Belum ada notifikasi pesanan baru di dalam aplikasi.
