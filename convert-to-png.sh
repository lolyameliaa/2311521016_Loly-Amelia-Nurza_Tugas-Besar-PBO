#!/bin/bash

# Script untuk convert SVG ke PNG dalam berbagai ukuran untuk Android
# Memerlukan ImageMagick atau Inkscape

echo "🎨 UventApp Logo Converter"
echo "=========================="
echo ""

# Check if convert command exists (ImageMagick)
if ! command -v convert &> /dev/null; then
    echo "❌ ImageMagick tidak ditemukan!"
    echo "Install dengan: sudo dnf install ImageMagick"
    exit 1
fi

echo "✅ ImageMagick ditemukan"
echo ""

# Create output directories
mkdir -p output/android/{mdpi,hdpi,xhdpi,xxhdpi,xxxhdpi}
mkdir -p output/social-media
mkdir -p output/web

echo "📁 Membuat folder output..."
echo ""

# Android App Icon sizes
echo "🤖 Generating Android App Icons..."
convert uvent-app-icon-android.svg -resize 48x48 output/android/mdpi/ic_launcher.png
convert uvent-app-icon-android.svg -resize 72x72 output/android/hdpi/ic_launcher.png
convert uvent-app-icon-android.svg -resize 96x96 output/android/xhdpi/ic_launcher.png
convert uvent-app-icon-android.svg -resize 144x144 output/android/xxhdpi/ic_launcher.png
convert uvent-app-icon-android.svg -resize 192x192 output/android/xxxhdpi/ic_launcher.png
convert uvent-app-icon-android.svg -resize 512x512 output/android/ic_launcher_playstore.png

echo "  ✓ mdpi (48x48)"
echo "  ✓ hdpi (72x72)"
echo "  ✓ xhdpi (96x96)"
echo "  ✓ xxhdpi (144x144)"
echo "  ✓ xxxhdpi (192x192)"
echo "  ✓ Play Store (512x512)"
echo ""

# Social Media sizes
echo "📱 Generating Social Media Assets..."
convert uvent-logo1-green.svg -resize 1080x1080 output/social-media/instagram-post.png
convert uvent-logo1-green.svg -resize 820x312 output/social-media/facebook-cover.png
convert uvent-logo1-green.svg -resize 1500x500 output/social-media/twitter-header.png

echo "  ✓ Instagram Post (1080x1080)"
echo "  ✓ Facebook Cover (820x312)"
echo "  ✓ Twitter Header (1500x500)"
echo ""

# Web sizes
echo "🌐 Generating Web Assets..."
convert uvent-logo1-transparent.svg -resize 512x512 output/web/logo-512.png
convert uvent-logo1-transparent.svg -resize 256x256 output/web/logo-256.png
convert uvent-logo1-transparent.svg -resize 128x128 output/web/logo-128.png
convert uvent-logo1-transparent.svg -resize 64x64 output/web/logo-64.png
convert uvent-logo1-transparent.svg -resize 32x32 output/web/favicon-32.png
convert uvent-logo1-transparent.svg -resize 16x16 output/web/favicon-16.png

echo "  ✓ Logo 512x512"
echo "  ✓ Logo 256x256"
echo "  ✓ Logo 128x128"
echo "  ✓ Logo 64x64"
echo "  ✓ Favicon 32x32"
echo "  ✓ Favicon 16x16"
echo ""

# Generate all logo variations in standard sizes
echo "🎨 Generating All Logo Variations (1024x1024)..."
for logo in uvent-logo*.svg; do
    filename=$(basename "$logo" .svg)
    convert "$logo" -resize 1024x1024 "output/${filename}.png"
    echo "  ✓ ${filename}.png"
done

echo ""
echo "✅ Semua file berhasil di-generate!"
echo "📂 Cek folder 'output/' untuk melihat hasilnya"
echo ""
echo "Struktur folder:"
echo "  output/"
echo "  ├── android/          (App icons untuk Android)"
echo "  ├── social-media/     (Assets untuk social media)"
echo "  ├── web/              (Icons untuk website)"
echo "  └── *.png             (Logo variations 1024x1024)"
echo ""
echo "🎉 Selesai!"
