// Import images at build time so static hosts do not need the Express API.
// Vite emits these assets with hashed URLs and includes them in dist/.
const imageFiles = import.meta.glob<string>(
  '../uploads/*/*.{png,jpg,jpeg,gif,webp,bmp,svg,PNG,JPG,JPEG,GIF,WEBP,BMP,SVG}',
  { eager: true, query: '?url', import: 'default' },
);

export const productImages: Record<string, string> = {};

// Match the folder name exactly (including AD085s), not the image filename.
// If a folder contains several images, use the first in filename order.
for (const filePath of Object.keys(imageFiles).sort()) {
  const productId = filePath.split('/')[2];
  productImages[productId] ??= imageFiles[filePath];
}
