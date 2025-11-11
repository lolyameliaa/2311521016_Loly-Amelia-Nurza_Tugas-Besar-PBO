#!/usr/bin/env node

/**
 * UventApp Logo Converter
 * Convert SVG logos to PNG in various sizes
 * 
 * Usage: node convert-logo.js
 * 
 * Requirements: npm install sharp
 */

const fs = require('fs');
const path = require('path');

console.log('🎨 UventApp Logo Converter (Node.js)');
console.log('=====================================\n');

// Check if sharp is available
let sharp;
try {
    sharp = require('sharp');
    console.log('✅ Sharp library loaded\n');
} catch (error) {
    console.log('❌ Sharp library not found!');
    console.log('📦 Install with: npm install sharp\n');
    console.log('Alternative: Use convert-to-png.sh with ImageMagick\n');
    process.exit(1);
}

// Create output directories
const dirs = [
    'output/android/mdpi',
    'output/android/hdpi',
    'output/android/xhdpi',
    'output/android/xxhdpi',
    'output/android/xxxhdpi',
    'output/social-media',
    'output/web'
];

dirs.forEach(dir => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
});

console.log('📁 Output folders created\n');

// Android App Icon sizes
const androidSizes = [
    { size: 48, density: 'mdpi', path: 'output/android/mdpi/ic_launcher.png' },
    { size: 72, density: 'hdpi', path: 'output/android/hdpi/ic_launcher.png' },
    { size: 96, density: 'xhdpi', path: 'output/android/xhdpi/ic_launcher.png' },
    { size: 144, density: 'xxhdpi', path: 'output/android/xxhdpi/ic_launcher.png' },
    { size: 192, density: 'xxxhdpi', path: 'output/android/xxxhdpi/ic_launcher.png' },
    { size: 512, density: 'playstore', path: 'output/android/ic_launcher_playstore.png' }
];

// Social Media sizes
const socialSizes = [
    { width: 1080, height: 1080, name: 'Instagram Post', path: 'output/social-media/instagram-post.png' },
    { width: 820, height: 312, name: 'Facebook Cover', path: 'output/social-media/facebook-cover.png' },
    { width: 1500, height: 500, name: 'Twitter Header', path: 'output/social-media/twitter-header.png' }
];

// Web sizes
const webSizes = [
    { size: 512, path: 'output/web/logo-512.png' },
    { size: 256, path: 'output/web/logo-256.png' },
    { size: 128, path: 'output/web/logo-128.png' },
    { size: 64, path: 'output/web/logo-64.png' },
    { size: 32, path: 'output/web/favicon-32.png' },
    { size: 16, path: 'output/web/favicon-16.png' }
];

// Convert function
async function convertSVG(inputPath, outputPath, width, height = null) {
    try {
        const h = height || width;
        await sharp(inputPath)
            .resize(width, h, {
                fit: 'contain',
                background: { r: 0, g: 0, b: 0, alpha: 0 }
            })
            .png()
            .toFile(outputPath);
        return true;
    } catch (error) {
        console.error(`  ❌ Error: ${error.message}`);
        return false;
    }
}

// Main conversion process
async function main() {
    // Android Icons
    console.log('🤖 Generating Android App Icons...');
    for (const config of androidSizes) {
        const success = await convertSVG(
            'uvent-app-icon-android.svg',
            config.path,
            config.size
        );
        if (success) {
            console.log(`  ✓ ${config.density} (${config.size}x${config.size})`);
        }
    }
    console.log('');

    // Social Media
    console.log('📱 Generating Social Media Assets...');
    for (const config of socialSizes) {
        const success = await convertSVG(
            'uvent-logo1-green.svg',
            config.path,
            config.width,
            config.height
        );
        if (success) {
            console.log(`  ✓ ${config.name} (${config.width}x${config.height})`);
        }
    }
    console.log('');

    // Web Assets
    console.log('🌐 Generating Web Assets...');
    for (const config of webSizes) {
        const success = await convertSVG(
            'uvent-logo1-transparent.svg',
            config.path,
            config.size
        );
        if (success) {
            console.log(`  ✓ Logo ${config.size}x${config.size}`);
        }
    }
    console.log('');

    // All logo variations
    console.log('🎨 Generating All Logo Variations (1024x1024)...');
    const logoFiles = fs.readdirSync('.')
        .filter(file => file.startsWith('uvent-logo') && file.endsWith('.svg'));
    
    for (const logoFile of logoFiles) {
        const outputName = logoFile.replace('.svg', '.png');
        const success = await convertSVG(
            logoFile,
            `output/${outputName}`,
            1024
        );
        if (success) {
            console.log(`  ✓ ${outputName}`);
        }
    }
    console.log('');

    console.log('✅ All files generated successfully!');
    console.log('📂 Check the "output/" folder for results\n');
    console.log('Folder structure:');
    console.log('  output/');
    console.log('  ├── android/          (App icons for Android)');
    console.log('  ├── social-media/     (Social media assets)');
    console.log('  ├── web/              (Website icons)');
    console.log('  └── *.png             (Logo variations 1024x1024)\n');
    console.log('🎉 Done!');
}

// Run
main().catch(error => {
    console.error('❌ Error:', error.message);
    process.exit(1);
});
