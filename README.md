# QAF Coffee & Eatery ☕

Selamat datang di repositori website **QAF Coffee & Eatery**. Proyek ini adalah *landing page* (website satu halaman) premium dan responsif yang dirancang khusus untuk mempresentasikan bisnis kedai kopi dengan elegan dan profesional.

## ✨ Fitur Utama

- **Desain Premium & Modern**: Tampilan visual yang menawan dengan skema warna yang memberikan kesan hangat (kombinasi *warm white*, *brown*, dan aksen *gold*).
- **Efek Paralaks & Animasi Interaktif**: Menyertakan animasi "biji kopi melayang", efek paralaks pada *hero section*, dan elemen yang muncul perlahan (*reveal on scroll*).
- **Navigasi Glassmorphism**: Navbar interaktif yang beradaptasi saat di-scroll dengan efek *blur* gaya *glassmorphism*.
- **Menu Dinamis**: Sistem filter kategori menu (Semua, Kopi, Non-Kopi, Makanan, Dessert) dengan transisi mulus tanpa harus memuat ulang halaman.
- **Pemesanan via WhatsApp**: Tombol pemesanan yang terintegrasi langsung dan membuka modal pemesanan otomatis ke nomor WhatsApp admin.
- **Form Reservasi Responsif**: Desain form reservasi UI/UX yang *clean* dengan interaksi *toast notification* saat data berhasil dikirim.
- **Responsive Web Design (RWD)**: Tampilan dioptimalkan untuk berbagai ukuran layar mulai dari desktop (monitor besar), tablet, hingga *smartphone*.

## 🛠️ Teknologi yang Digunakan

Website ini dibangun menggunakan teknologi dasar web (Vanilla) untuk performa yang optimal dan tanpa dependensi eksternal yang berat:

- **HTML5**: Penulisan struktur semantik.
- **CSS3**: Pengaturan gaya, *Custom Properties* (Variabel CSS), Flexbox/Grid, serta transisi dan animasi.
- **JavaScript (ES6+)**: Logika *scroll events*, modal, *filtering menu*, form *submission*, dan interaksi *hamburger menu* pada mobile.
- **Google Fonts**: Menggunakan kombinasi font **Playfair Display** untuk judul (*display/serif*), **Inter** untuk teks (*body/sans-serif*), dan **Dancing Script** untuk aksen.

## 📂 Struktur File

```text
QAF Coffee & Eatery/
├── index.html       # Struktur HTML utama
├── style.css        # File styling CSS dan animasi
├── script.js        # File JavaScript untuk interaksi
└── README.md        # Dokumentasi proyek (file ini)
```

## 🚀 Cara Menjalankan Secara Lokal

Anda tidak memerlukan proses *build* atau instalasi paket khusus. Cukup gunakan ekstensi server lokal atau Python bawaan untuk melihat halaman web.

### Opsi 1: Menggunakan Python (Tersedia secara bawaan di Mac/Linux & umum di Windows)
1. Buka Terminal / Command Prompt.
2. Arahkan direktori ke folder proyek ini.
   ```bash
   cd "C:\QAF Coffee & Eatery"
   ```
3. Jalankan perintah server HTTP bawaan Python:
   ```bash
   python -m http.server 8080
   ```
4. Buka browser dan kunjungi: `http://localhost:8080`

### Opsi 2: Menggunakan Visual Studio Code
1. Buka folder proyek ini di **Visual Studio Code**.
2. Install ekstensi **Live Server** (oleh Ritwick Dey).
3. Klik kanan pada file `index.html` lalu pilih **"Open with Live Server"**.
4. Browser akan otomatis terbuka menampilkan website Anda.

## 🎨 Penyesuaian (Kustomisasi)

Jika Anda ingin mengubah tema warna, Anda bisa mengubah nilai variabel pada `style.css` di bagian `:root`:

```css
:root {
  --clr-cream: #FBF6EF;
  --clr-brown-500: #8B5E2D;
  --clr-gold: #D4A848;
  /* ...variabel lainnya... */
}
```

---

*Dibuat dengan ❤️ dan ☕ untuk memberikan pengalaman kopi terbaik.*
