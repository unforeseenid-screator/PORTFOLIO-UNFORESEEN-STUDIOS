# 📘 PANDUAN LENGKAP KUSTOMISASI KODINGAN UNFORESEEN STUDIO

Panduan ini dibuat agar Anda dapat dengan sangat mudah mencari dan mengubah **Ukuran Teks**, **File Media (Gambar/Video)**, **Warna & Tema**, serta **URL Link & Kontak** di seluruh kodingan proyek ini.

Di dalam seluruh file kodingan telah ditandai dengan tag khusus:
- `[UKURAN_TEKS]` : Pengaturan ukuran huruf / font
- `[FILE_MEDIA]` : Gambar, foto, logo, video showreel
- `[WARNA]` : Warna background, teks, border, dan gradasi
- `[URL_LINK]` : Tautan navigasi, halaman internal, dan media sosial

---

## 1. 🔤 PANDUAN MENGUBAH UKURAN TEKS (`[UKURAN_TEKS]`)

Ukuran teks diatur menggunakan Tailwind CSS. Anda bisa mencari tag `[UKURAN_TEKS]` di setiap file komponen atau langsung mengganti class berikut:

| Class Tailwind | Ukuran Pixel | Contoh Penggunaan |
|---|---|---|
| `text-xs` | 12px | Label badge, keterangan kecil, watermark |
| `text-sm` | 14px | Subtitle sekunder, teks tombol kecil, deskripsi |
| `text-base` | 16px | Paragraf utama, teks navigasi standard |
| `text-lg` | 18px | Sub-judul kartu, highlight paragraf |
| `text-xl` | 20px | Judul kartu layanan, nama founder |
| `text-2xl` | 24px | Judul section sub-halaman |
| `text-3xl` | 30px | Judul paket harga & counter statistik |
| `text-4xl` / `text-5xl` | 36px - 48px | Judul Hero Section tablet/laptop |
| `text-6xl` / `text-7xl` | 60px - 72px | Judul Utama Hero Display Agensi |

### Responsive Font Sizing:
- `text-2xl sm:text-4xl lg:text-5xl` : Teks akan berukuran 24px di HP, 36px di Tablet, dan 48px di Desktop.

---

## 2. 🖼️ PANDUAN MENGUBAH FILE MEDIA (`[FILE_MEDIA]`)

### Cara 1: Mengubah Lewat Admin Panel (Tanpa Koding)
1. Buka halaman Admin di browser: `/admin`
2. Masuk ke tab **"Galeri Media"** untuk upload gambar baru.
3. Masuk ke tab **"Brand & Navbar"** atau **"Halaman Khusus"** untuk memilih logo atau banner baru.

### Cara 2: Mengubah Lewat Kodingan
Cari tag `[FILE_MEDIA]` di file-file berikut:
- **Logo Brand Utama**: `src/components/portfolio/Nav.jsx` & `src/components/portfolio/Footer.jsx`
- **Foto Founder (Alif H)**: `src/components/portfolio/AgencyTopSection.jsx`
- **Banner Layanan & Harga**: `src/pages/ServicesPricingPage.jsx`
- **Banner Komunitas**: `src/pages/CommunityPage.jsx`
- **Showreel Video**: `src/components/portfolio/Showreel.jsx`
- **QRIS Barcode Pembayaran**: `src/pages/PaymentPage.jsx`

---

## 3. 🎨 PANDUAN MENGUBAH WARNA & TEMA (`[WARNA]`)

Warna utama didefinisikan secara terpusat di file **`src/index.css`** dan tag `[WARNA]` di tiap komponen:

### Palet Warna Utama Studio:
- 🌲 **Warna Hijau Utama (Primary)**: `#1D4A2F` (Deep Forest Green)
- ✨ **Warna Emas / Amber (Accent)**: `#F5B301` (Studio Gold)
- ⚪ **Background Light Mode**: `#F6F9F7`
- 🖤 **Background Dark Mode**: `#0B140F` (atau kartu `#112018`)
- 💬 **Warna Hijau WhatsApp**: `#25D366`

Untuk mengubah warna global:
1. Buka file `src/index.css`.
2. Ubah variabel pada `:root` untuk Light Mode atau `.dark` untuk Dark Mode.
3. Untuk mengubah warna tombol gradient, ubah class `.gradient-green-bg` di `src/index.css`.

---

## 4. 🔗 PANDUAN MENGUBAH URL LINK & KONTAK (`[URL_LINK]`)

Cari tag `[URL_LINK]` di file-file terkait:

### 1. Link Navigasi Internal:
- **Beranda**: `/` (File: `src/pages/Home.jsx`)
- **Paket Layanan & Harga**: `/layanan` (File: `src/pages/ServicesPricingPage.jsx`)
- **Motion Ads**: `/motion-ads` (File: `src/pages/MotionAdsPage.jsx`)
- **Komunitas Kreatif**: `/komunitas` (File: `src/pages/CommunityPage.jsx`)
- **Tim Agency**: `/team` (File: `src/pages/TeamPage.jsx`)
- **Testimoni Klien**: `/testimoni` (File: `src/pages/TestimonialsPage.jsx`)
- **Pusat Bantuan**: `/bantuan` (File: `src/pages/HelpPage.jsx`)
- **Pembayaran QRIS**: `/pembayaran` (File: `src/pages/PaymentPage.jsx`)
- **Dashboard Admin**: `/admin` (File: `src/pages/Admin.jsx`)

### 2. Kontak & Media Sosial:
- **Nomor WhatsApp**: Dapat diubah di Admin Panel atau via `waLink()` di `src/components/portfolio/WhatsAppFloat.jsx` dan `src/components/portfolio/ContactCTA.jsx`.
- **Discord Komunitas**: `src/pages/CommunityPage.jsx` (`discordUrl`)
- **TikTok Komunitas**: `src/pages/CommunityPage.jsx` (`tiktokUrl`)
- **Instagram**: `src/components/portfolio/Footer.jsx` & Admin Panel.

---

## 5. 🔄 PANDUAN INTERAKSI SCROLL & SUB-NAVBAR (`src/components/portfolio/Nav.jsx`)

Navbar dilengkapi dengan efek interaksi dinamis saat pengguna menggulir (*scroll*) layar dan menu sub-navbar bertingkat:
- **Sub-Navbar Komunitas**:
  - Item 1 (Paling Atas): **Tim Agency** (`/team`) — profil tim studio, founder & spesialis visual.
  - Item 2: **Komunitas Kreatif** (`/komunitas`) — ruang kolaborasi, Discord, TikTok, dan brand partners.
- **Sticky Navbar Elevation (Menempel di Atas Layar)**:
  - **Posisi Sticky**: Navbar selalu menempel di posisi atas layar (`top-0 inset-x-0 z-[100]`) sehingga menu navigasi selalu dapat diakses secara instan saat pengguna melakukan scroll.
  - **Efek Scroll Elevasi**: Saat halaman di-scroll (`scrollY > 15px`), navbar secara halus mengaktifkan *backdrop-blur-2xl*, border aksen emas `border-[#F5B301]/25`, dan bayangan elevasi `shadow-2xl` agar kontras dengan konten di bawahnya.

---

## 6. ❓ PANDUAN FAQ & PUSAT BANTUAN (`src/pages/HelpPage.jsx`)

- Seluruh pertanyaan tanya jawab (FAQ) baik seputar layanan agensi maupun komunitas telah disatukan secara terstruktur di halaman **Pusat Bantuan** (`/bantuan`).
- **Batas Tampilan Default**: Hanya **10 pertanyaan teratas** yang ditampilkan pertama kali.
- **Toggle Lihat Pertanyaan Lainnya**: Pengguna dapat mengklik tombol *"Lihat Pertanyaan Lainnya"* untuk membuka seluruh pertanyaan tambahan, atau melakukan pencarian di kotak Search.

---

Semua file telah dirancang modular, bersih, dan mudah diedit kapan saja!
