# 🚀 Quick Start Guide - UventApp Logo

## 📋 Langkah Cepat

### 1️⃣ Lihat Preview Logo
```bash
# Buka file HTML di browser
open uvent-logo.html
```
atau klik 2x pada file `uvent-logo.html`

---

### 2️⃣ Download PNG dari Browser
1. Buka `uvent-logo.html` di browser
2. Klik tombol **"Download PNG"** di bawah logo yang diinginkan
3. File PNG akan terdownload otomatis (1024x1024 px)

---

### 3️⃣ Convert ke Berbagai Ukuran

#### Opsi A: Menggunakan Node.js (Recommended)
```bash
# Install dependencies
npm install

# Convert semua logo
npm run convert

# Hasil ada di folder output/
```

#### Opsi B: Menggunakan Bash Script
```bash
# Install ImageMagick (jika belum)
sudo dnf install ImageMagick

# Jalankan script
chmod +x convert-to-png.sh
./convert-to-png.sh

# Hasil ada di folder output/
```

---

## 📱 Untuk Developer Android

### Copy App Icon ke Project
```bash
# Setelah convert, copy ke project Android
cp -r output/android/* /path/to/your/android/app/src/main/res/
```

### Struktur File Android
```
res/
├── mipmap-mdpi/ic_launcher.png
├── mipmap-hdpi/ic_launcher.png
├── mipmap-xhdpi/ic_launcher.png
├── mipmap-xxhdpi/ic_launcher.png
└── mipmap-xxxhdpi/ic_launcher.png
```

---

## 🎨 Pilih Logo yang Tepat

### Logo 1: Calendar Network ⭐ **RECOMMENDED**
- ✅ Paling cocok untuk app icon
- ✅ Mencerminkan manajemen event
- ✅ Mudah dikenali dalam ukuran kecil

**File:**
- `uvent-logo1-transparent.svg`
- `uvent-logo1-green.svg`

### Logo 2: Event Microphone
- ✅ Cocok untuk event seminar/talkshow
- ✅ Lebih spesifik untuk audio event

**File:**
- `uvent-logo2-transparent.svg`
- `uvent-logo2-green.svg`

### Logo 3: Network Hub
- ✅ Minimalis dengan huruf "U"
- ✅ Cocok untuk branding sederhana

**File:**
- `uvent-logo3-transparent.svg`
- `uvent-logo3-green.svg`

### Logo 4: Android App Icon
- ✅ Siap pakai untuk Android
- ✅ Gradient background modern

**File:**
- `uvent-app-icon-android.svg`

### Logo 5: With Text
- ✅ Untuk website header
- ✅ Banner dan marketing material

**File:**
- `uvent-logo-with-text.svg`

---

## 🌐 Untuk Website

### Favicon
```html
<!-- Tambahkan di <head> -->
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16.png">
```

### Logo Header
```html
<img src="uvent-logo-with-text.svg" alt="UventApp" height="60">
```

---

## 📱 Untuk Social Media

### Instagram Post (1080x1080)
```bash
# Generate dengan converter
npm run convert

# File: output/social-media/instagram-post.png
```

### Facebook Cover (820x312)
```bash
# File: output/social-media/facebook-cover.png
```

### Twitter Header (1500x500)
```bash
# File: output/social-media/twitter-header.png
```

---

## 🎯 Tips Penggunaan

### ✅ DO
- Gunakan versi **transparent** untuk background berwarna
- Gunakan versi **green** untuk background putih
- Gunakan **SVG** untuk web (scalable)
- Gunakan **PNG** untuk Android/iOS

### ❌ DON'T
- Jangan ubah warna logo (#1ABC9C adalah brand color)
- Jangan distort/stretch logo
- Jangan tambahkan efek shadow berlebihan
- Jangan gunakan logo dengan resolusi rendah untuk print

---

## 📐 Ukuran Standar

### Mobile App
- **Android Icon**: 512x512 px (Play Store)
- **iOS Icon**: 1024x1024 px (App Store)

### Web
- **Favicon**: 32x32 px, 16x16 px
- **Logo Header**: 256x256 px atau SVG
- **Open Graph**: 1200x630 px

### Print
- **Minimum**: 300 DPI
- **Format**: SVG atau PNG high-res

---

## 🆘 Troubleshooting

### Error: "Sharp library not found"
```bash
npm install sharp
```

### Error: "ImageMagick not found"
```bash
# Amazon Linux / CentOS / Fedora
sudo dnf install ImageMagick

# Ubuntu / Debian
sudo apt-get install imagemagick

# macOS
brew install imagemagick
```

### Logo tidak terlihat di browser
- Pastikan file SVG ada di folder yang sama
- Coba refresh browser (Ctrl+F5)
- Buka dengan browser modern (Chrome, Firefox, Edge)

---

## 📚 Dokumentasi Lengkap

Baca file berikut untuk informasi detail:
- `UVENT-LOGO-README.md` - Dokumentasi lengkap
- `FILE-SUMMARY.md` - Ringkasan semua file

---

## 🎉 Selesai!

Logo UventApp siap digunakan! 🚀

**Questions?**
- 📧 Email: dev@uvent.app
- 🌐 Website: https://uvent.app

---

**🎓 UventApp - Your Campus Event Hub**

*Universitas Andalas*
