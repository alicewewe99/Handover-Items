import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

async function generate() {
  const srcPath = path.resolve('src/assets/images/hedgehog_chalk_icon_1796998635473.jpg');
  const srcBuffer = fs.readFileSync(srcPath);
  const meta = await sharp(srcBuffer).metadata();
  const width = meta.width || 1024;
  const height = meta.height || 1024;

  // Trim 6% outer cream margin so the rounded woodland icon fills standard icon frames nicely
  const trim = Math.round(Math.min(width, height) * 0.06);
  const croppedBuffer = await sharp(srcBuffer)
    .extract({
      left: trim,
      top: trim,
      width: width - trim * 2,
      height: height - trim * 2,
    })
    .toBuffer();

  // 1. Generate 192x192 standard icon
  await sharp(croppedBuffer)
    .resize(192, 192, { fit: 'cover' })
    .png()
    .toFile('public/pwa-192x192.png');
  console.log('Created public/pwa-192x192.png');

  // 2. Generate 512x512 standard icon
  await sharp(croppedBuffer)
    .resize(512, 512, { fit: 'cover' })
    .png()
    .toFile('public/pwa-512x512.png');
  console.log('Created public/pwa-512x512.png');

  // 3. Generate Apple Touch Icon 180x180 (full bleed cream paper edge so iOS rounds cleanly)
  await sharp(srcBuffer)
    .resize(180, 180, { fit: 'cover' })
    .png()
    .toFile('public/apple-touch-icon.png');
  console.log('Created public/apple-touch-icon.png');

  // 4. Generate Maskable Icon 512x512 (with ~14% safe margin on warm watercolour paper #f6efe2)
  const innerSize = Math.round(512 * 0.78);
  const resizedInner = await sharp(croppedBuffer)
    .resize(innerSize, innerSize, { fit: 'cover' })
    .toBuffer();

  const margin = Math.round((512 - innerSize) / 2);

  await sharp({
    create: {
      width: 512,
      height: 512,
      channels: 4,
      background: { r: 246, g: 239, b: 226, alpha: 1 },
    },
  })
    .composite([
      {
        input: resizedInner,
        top: margin,
        left: margin,
      },
    ])
    .png()
    .toFile('public/pwa-maskable-512x512.png');
  console.log('Created public/pwa-maskable-512x512.png');

  // 5. Also generate 64x64 favicon.png
  await sharp(croppedBuffer)
    .resize(64, 64, { fit: 'cover' })
    .png()
    .toFile('public/favicon.png');
  console.log('Created public/favicon.png');
}

generate().catch((err) => {
  console.error('Error generating icons:', err);
  process.exit(1);
});
