# 🎓 UventApp Logo Package

<div align="center">

![UventApp](https://img.shields.io/badge/UventApp-Event%20Management-1ABC9C?style=for-the-badge)
![Version](https://img.shields.io/badge/version-1.0.0-blue?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)

**Logo Modern & Minimalis untuk Aplikasi Manajemen Event Mahasiswa**

*Universitas Andalas*

[Preview](#-preview) • [Download](#-download) • [Documentation](#-documentation) • [Quick Start](#-quick-start)

</div>

---

## 📱 Tentang UventApp

**UventApp** adalah aplikasi mobile untuk mengelola event mahasiswa Universitas Andalas, meliputi:

- 📚 **Seminar** - Acara akademik dan ilmiah
- 🛠️ **Workshop** - Pelatihan dan pengembangan skill
- 💬 **Talkshow** - Diskusi dan sharing session
- 🔬 **Skill Lab** - Praktikum dan laboratorium

---

## 🎨 Preview

### Logo Variations

| Logo 1: Calendar Network | Logo 2: Event Microphone | Logo 3: Network Hub |
|:------------------------:|:------------------------:|:-------------------:|
| ![Logo 1](uvent-logo1-transparent.svg) | ![Logo 2](uvent-logo2-transparent.svg) | ![Logo 3](uvent-logo3-transparent.svg) |
| Manajemen jadwal event | Seminar & talkshow | Kolaborasi mahasiswa |

### Android App Icon

<div align="center">
<img src="uvent-app-icon-android.svg" width="200" alt="Android App Icon">
</div>

### Logo with Text

<div align="center">
<img src="uvent-logo-with-text.svg" width="500" alt="Logo with Text">
</div>

---

## 📦 Package Contents

### 🎨 Logo Files (SVG)
- ✅ `uvent-logo1-transparent.svg` - Calendar Network (Transparent)
- ✅ `uvent-logo1-green.svg` - Calendar Network (Green Background)
- ✅ `uvent-logo2-transparent.svg` - Event Microphone (Transparent)
- ✅ `uvent-logo2-green.svg` - Event Microphone (Green Background)
- ✅ `uvent-logo3-transparent.svg` - Network Hub (Transparent)
- ✅ `uvent-logo3-green.svg` - Network Hub (Green Background)
- ✅ `uvent-app-icon-android.svg` - Android App Icon
- ✅ `uvent-logo-with-text.svg` - Logo + Text + Tagline

### 🌐 Preview & Documentation
- 📄 `uvent-logo.html` - Interactive preview dengan download buttons
- 📖 `UVENT-LOGO-README.md` - Dokumentasi lengkap
- 📋 `FILE-SUMMARY.md` - Ringkasan semua file
- 🚀 `QUICK-START.md` - Panduan cepat
- 📦 `PACKAGE-SUMMARY.txt` - Summary package

### 🛠️ Conversion Tools
- 🔧 `convert-to-png.sh` - Bash script (ImageMagick)
- 🔧 `convert-logo.js` - Node.js script (Sharp)
- ⚙️ `package.json` - NPM configuration

---

## 🚀 Quick Start

### 1. Preview Logo

Buka file HTML di browser:

```bash
open uvent-logo.html
```

atau double-click pada file `uvent-logo.html`

### 2. Download PNG

**Opsi A: Dari Browser**
1. Buka `uvent-logo.html`
2. Klik tombol "Download PNG"
3. File PNG (1024x1024) akan terdownload

**Opsi B: Convert Otomatis**

```bash
# Install dependencies
npm install

# Convert semua logo
npm run convert
```

### 3. Hasil Conversion

Semua file PNG akan tersimpan di folder `output/`:

```
output/
├── android/          # App icons (48-512px)
├── social-media/     # Instagram, Facebook, Twitter
├── web/              # Website icons & favicons
└── *.png             # Logo variations (1024x1024)
```

---

## 🎨 Design Specifications

### Color Palette

```css
/* Primary Colors */
--uvent-green:       #1ABC9C;  /* Main brand color */
--uvent-green-dark:  #16a085;  /* Secondary shade */

/* Accent Colors */
--uvent-white:       #FFFFFF;  /* Clean & modern */
--uvent-gray-light:  #E0E0E0;  /* Subtle accents */
```

### Design Style

- ✅ **Flat Icon** - Modern & minimalist
- ✅ **No 3D Effects** - Clean & professional
- ✅ **Scalable** - SVG format
- ✅ **Responsive** - Works at any size

### Design Concept

Logo menggabungkan 3 elemen utama:

1. 📅 **Calendar** - Manajemen jadwal event
2. 🎤 **Microphone** - Seminar dan talkshow
3. 🔗 **Network** - Kolaborasi mahasiswa

---

## 📱 Usage Guide

### For Android Developers

```bash
# Convert to Android sizes
npm run convert

# Copy to Android project
cp -r output/android/* /path/to/your/android/app/src/main/res/
```

**Android Icon Sizes:**
- mdpi: 48x48 px
- hdpi: 72x72 px
- xhdpi: 96x96 px
- xxhdpi: 144x144 px
- xxxhdpi: 192x192 px
- Play Store: 512x512 px

### For Web Developers

```html
<!-- Favicon -->
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16.png">

<!-- Logo Header -->
<img src="uvent-logo-with-text.svg" alt="UventApp" height="60">
```

### For Designers

- Use **transparent** version for colored backgrounds
- Use **green** version for white/light backgrounds
- Use **SVG** for web (scalable)
- Use **PNG** for mobile apps

---

## 🛠️ Conversion Tools

### Node.js Script (Recommended)

```bash
# Install Sharp library
npm install

# Run converter
npm run convert
```

**Features:**
- ✅ Cross-platform (Windows, Mac, Linux)
- ✅ Fast conversion
- ✅ Multiple sizes
- ✅ High quality output

### Bash Script (Linux/Mac)

```bash
# Install ImageMagick
sudo dnf install ImageMagick  # Amazon Linux / Fedora
# or
sudo apt install imagemagick  # Ubuntu / Debian

# Run converter
./convert-to-png.sh
```

---

## 📐 Recommended Sizes

### Mobile Apps
- **Android Icon**: 512x512 px (Play Store)
- **iOS Icon**: 1024x1024 px (App Store)

### Web
- **Favicon**: 32x32 px, 16x16 px
- **Logo Header**: 256x256 px or SVG
- **Open Graph**: 1200x630 px

### Social Media
- **Instagram Post**: 1080x1080 px
- **Facebook Cover**: 820x312 px
- **Twitter Header**: 1500x500 px

### Print
- **Minimum**: 300 DPI
- **Format**: SVG (recommended) or high-res PNG

---

## ✅ Best Practices

### DO ✅
- Use **transparent** version for colored backgrounds
- Use **green** version for white backgrounds
- Use **SVG** for web (scalable)
- Maintain aspect ratio
- Use high-resolution for print

### DON'T ❌
- Don't change brand colors (#1ABC9C)
- Don't distort or stretch logo
- Don't add excessive shadows
- Don't use low-resolution for print
- Don't modify logo proportions

---

## 📚 Documentation

- 📖 [Full Documentation](UVENT-LOGO-README.md)
- 🚀 [Quick Start Guide](QUICK-START.md)
- 📋 [File Summary](FILE-SUMMARY.md)
- 📦 [Package Summary](PACKAGE-SUMMARY.txt)

---

## 🆘 Troubleshooting

### Error: "Sharp library not found"
```bash
npm install sharp
```

### Error: "ImageMagick not found"
```bash
# Amazon Linux / Fedora
sudo dnf install ImageMagick

# Ubuntu / Debian
sudo apt install imagemagick

# macOS
brew install imagemagick
```

### Logo tidak terlihat di browser
- Pastikan file SVG ada di folder yang sama
- Refresh browser (Ctrl+F5)
- Gunakan browser modern (Chrome, Firefox, Edge)

---

## 📄 License

MIT License - Free to use for UventApp project

---

## 👥 Credits

**Designed for:**
- UventApp Team
- Universitas Andalas

**Design Concept:**
- Modern flat icon design
- Minimalist & professional
- Student-friendly approach

---

## 📞 Contact & Support

- 📧 Email: dev@uvent.app
- 🌐 Website: https://uvent.app
- 📱 Instagram: @uventapp
- 💬 Support: support@uvent.app

---

## 🎯 Recommended Logo

### ⭐ For Android App Icon
**Logo 1: Calendar Network** (`uvent-logo1-transparent.svg`)

**Why?**
- ✅ Paling mencerminkan fungsi manajemen event
- ✅ Mudah dikenali dalam ukuran kecil
- ✅ Kombinasi sempurna antara kalender & network
- ✅ Professional & modern

---

<div align="center">

## 🎉 Logo Package Ready to Use!

**Made with ❤️ for Mahasiswa Universitas Andalas**

🎓 *UventApp - Your Campus Event Hub*

---

![Universitas Andalas](https://img.shields.io/badge/Universitas-Andalas-1ABC9C?style=for-the-badge)

</div>
