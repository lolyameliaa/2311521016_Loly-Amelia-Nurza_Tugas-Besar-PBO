# 📦 Installation Guide - UventApp Logo Package

## 🚀 Quick Installation

### Step 1: Download Package

Download semua file logo dari repository atau extract dari ZIP file.

### Step 2: Preview Logo

```bash
# Buka preview di browser
open uvent-logo.html

# atau double-click file uvent-logo.html
```

### Step 3: Install Dependencies (Optional)

Jika ingin convert logo ke PNG:

```bash
# Install Node.js dependencies
npm install
```

---

## 🛠️ Installation Methods

### Method 1: Node.js (Recommended)

**Requirements:**
- Node.js 14+ 
- NPM or Yarn

**Steps:**

```bash
# 1. Install dependencies
npm install

# 2. Convert logos to PNG
npm run convert

# 3. Check output folder
ls -la output/
```

**Output:**
```
output/
├── android/          # Android app icons (48-512px)
├── social-media/     # Social media assets
├── web/              # Website icons & favicons
└── *.png             # All logo variations (1024x1024)
```

---

### Method 2: ImageMagick (Linux/Mac)

**Requirements:**
- ImageMagick

**Installation:**

```bash
# Amazon Linux / CentOS / Fedora
sudo dnf install ImageMagick

# Ubuntu / Debian
sudo apt-get install imagemagick

# macOS
brew install imagemagick
```

**Usage:**

```bash
# Make script executable
chmod +x convert-to-png.sh

# Run converter
./convert-to-png.sh

# Check output
ls -la output/
```

---

### Method 3: Manual Download (Browser)

**No installation required!**

1. Open `uvent-logo.html` in browser
2. Click "Download PNG" button
3. PNG file (1024x1024) will download automatically

---

## 📱 Android Project Integration

### Step 1: Generate Icons

```bash
npm install
npm run convert
```

### Step 2: Copy to Android Project

```bash
# Copy all Android icons
cp -r output/android/* /path/to/your/android/app/src/main/res/

# Or copy manually:
# output/android/mdpi/ic_launcher.png    → res/mipmap-mdpi/
# output/android/hdpi/ic_launcher.png    → res/mipmap-hdpi/
# output/android/xhdpi/ic_launcher.png   → res/mipmap-xhdpi/
# output/android/xxhdpi/ic_launcher.png  → res/mipmap-xxhdpi/
# output/android/xxxhdpi/ic_launcher.png → res/mipmap-xxxhdpi/
```

### Step 3: Update AndroidManifest.xml

```xml
<application
    android:icon="@mipmap/ic_launcher"
    android:roundIcon="@mipmap/ic_launcher"
    ...>
</application>
```

---

## 🌐 Web Project Integration

### Step 1: Generate Web Icons

```bash
npm run convert
```

### Step 2: Copy to Web Project

```bash
# Copy favicons
cp output/web/favicon-*.png /path/to/your/web/public/

# Copy logos
cp output/web/logo-*.png /path/to/your/web/public/assets/
```

### Step 3: Update HTML

```html
<!DOCTYPE html>
<html>
<head>
    <!-- Favicon -->
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
    <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16.png">
    
    <!-- Apple Touch Icon -->
    <link rel="apple-touch-icon" sizes="180x180" href="/logo-256.png">
    
    <!-- Open Graph -->
    <meta property="og:image" content="/logo-512.png">
</head>
<body>
    <!-- Logo Header -->
    <img src="/assets/uvent-logo-with-text.svg" alt="UventApp" height="60">
</body>
</html>
```

---

## 📱 Social Media Setup

### Instagram

```bash
# Generate Instagram assets
npm run convert

# Use: output/social-media/instagram-post.png (1080x1080)
```

**Upload to:**
- Profile Picture (circular crop)
- Post Graphics
- Story Highlights

### Facebook

```bash
# Use: output/social-media/facebook-cover.png (820x312)
```

**Upload to:**
- Cover Photo
- Profile Picture
- Page Posts

### Twitter

```bash
# Use: output/social-media/twitter-header.png (1500x500)
```

**Upload to:**
- Header Image
- Profile Picture
- Tweet Graphics

---

## 🖨️ Print Materials

### Step 1: Use SVG Files

For best print quality, use SVG files directly:
- `uvent-logo1-transparent.svg`
- `uvent-logo-with-text.svg`

### Step 2: Or Generate High-Res PNG

```bash
# Edit convert-logo.js to increase size
# Change: .resize(1024, 1024)
# To:     .resize(4096, 4096)  # For 300 DPI at ~13 inches

npm run convert
```

### Step 3: Import to Design Software

- Adobe Illustrator: Import SVG
- Adobe Photoshop: Import PNG (300 DPI)
- Canva: Upload PNG or SVG
- Figma: Import SVG

---

## 🔧 Troubleshooting

### Error: "Cannot find module 'sharp'"

```bash
# Solution:
npm install sharp
```

### Error: "ImageMagick not found"

```bash
# Amazon Linux / Fedora
sudo dnf install ImageMagick

# Ubuntu / Debian
sudo apt-get install imagemagick

# macOS
brew install imagemagick
```

### Error: "Permission denied"

```bash
# Make script executable
chmod +x convert-to-png.sh
chmod +x convert-logo.js
```

### Logo tidak terlihat di browser

1. Pastikan file SVG ada di folder yang sama
2. Refresh browser (Ctrl+F5 atau Cmd+Shift+R)
3. Gunakan browser modern (Chrome, Firefox, Edge)
4. Check console untuk error (F12)

### Output folder tidak terbuat

```bash
# Create manually
mkdir -p output/android/{mdpi,hdpi,xhdpi,xxhdpi,xxxhdpi}
mkdir -p output/social-media
mkdir -p output/web

# Then run converter again
npm run convert
```

---

## 📋 Verification Checklist

After installation, verify:

- [ ] All SVG files present (8 files)
- [ ] HTML preview works
- [ ] Documentation readable
- [ ] Converter scripts executable
- [ ] Output folder created (after conversion)
- [ ] PNG files generated correctly
- [ ] Android icons in correct sizes
- [ ] Web favicons generated
- [ ] Social media assets created

---

## 🆘 Need Help?

### Documentation
- 📖 [README.md](README.md) - Main documentation
- 🚀 [QUICK-START.md](QUICK-START.md) - Quick start guide
- 📋 [FILE-SUMMARY.md](FILE-SUMMARY.md) - File summary
- 🎨 [LOGO-PREVIEW.md](LOGO-PREVIEW.md) - Logo preview

### Support
- 📧 Email: dev@uvent.app
- 🌐 Website: https://uvent.app
- 💬 Support: support@uvent.app

---

## ✅ Post-Installation

After successful installation:

1. ✅ Preview all logos in browser
2. ✅ Choose your favorite design
3. ✅ Generate PNG files
4. ✅ Integrate into your project
5. ✅ Test on different devices
6. ✅ Share with your team!

---

## 🎉 Installation Complete!

Your UventApp logo package is ready to use!

**Next Steps:**
1. Open `uvent-logo.html` to preview
2. Read `QUICK-START.md` for usage guide
3. Run `npm run convert` to generate PNGs
4. Start using the logos in your project!

---

**🎓 UventApp - Your Campus Event Hub**

*Made with ❤️ for Mahasiswa Universitas Andalas*
