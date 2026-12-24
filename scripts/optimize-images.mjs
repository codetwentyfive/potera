// Builds the web-ready images in public/ from the originals in assets/photos and the logo.
// Run with `npm run images` after replacing a photo.
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const photos = ['cleaning-team', 'about-us', 'contact'];

await mkdir('public/images', { recursive: true });

for (const name of photos) {
  await sharp(`assets/photos/${name}.jpg`)
    .resize({ width: 1200, withoutEnlargement: true })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(`public/images/${name}.jpg`);
}

// Social preview: 1200x630 crop of the hero photo.
await sharp('assets/photos/cleaning-team.jpg')
  .resize({ width: 1200, height: 630, fit: 'cover', position: 'attention' })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile('public/images/og-image.jpg');

// Favicons from the logo; Next picks these up from app/ by file name.
const logo = sharp('public/images/logo.svg', { density: 300 });
await logo.clone().resize(96, 96).png().toFile('app/icon.png');
await logo.clone().resize(180, 180).flatten({ background: '#ffffff' }).png().toFile('app/apple-icon.png');

console.log('Images written.');
