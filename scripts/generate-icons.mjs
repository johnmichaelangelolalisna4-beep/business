import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const svgPath = path.resolve('public/icons/icon.svg');
const outDir = path.resolve('public/icons');

async function generate() {
  const svgBuffer = fs.readFileSync(svgPath);

  console.log('Generating 192x192 icon...');
  await sharp(svgBuffer)
    .resize(192, 192)
    .png()
    .toFile(path.join(outDir, 'icon-192x192.png'));

  console.log('Generating 512x512 icon...');
  await sharp(svgBuffer)
    .resize(512, 512)
    .png()
    .toFile(path.join(outDir, 'icon-512x512.png'));

  console.log('Generating maskable 512x512 icon...');
  // Maskable icon typically has safe area padding
  await sharp(svgBuffer)
    .resize(410, 410)
    .extend({
      top: 51,
      bottom: 51,
      left: 51,
      right: 51,
      background: '#15803d'
    })
    .png()
    .toFile(path.join(outDir, 'icon-maskable-512x512.png'));

  console.log('Successfully generated all PWA icons!');
}

generate().catch(console.error);
