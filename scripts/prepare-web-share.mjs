import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { deflateSync } from 'node:zlib';

const distDir = path.resolve('dist-web');
const appName = 'Kids English Playground';
const themeColor = '#f7f1df';
const basePath = process.env.WEB_BASE_PATH || '/';

await mkdir(distDir, { recursive: true });

const iconSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="96" fill="${themeColor}"/>
  <rect x="56" y="78" width="400" height="356" rx="42" fill="#ffffff" stroke="#243047" stroke-width="18"/>
  <circle cx="151" cy="187" r="45" fill="#ffcf5c"/>
  <circle cx="256" cy="187" r="45" fill="#8bd3dd"/>
  <circle cx="361" cy="187" r="45" fill="#f7a1a1"/>
  <path d="M140 316h232" stroke="#243047" stroke-width="34" stroke-linecap="round"/>
  <path d="M170 370h172" stroke="#3a9d8f" stroke-width="28" stroke-linecap="round"/>
  <text x="256" y="278" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="80" font-weight="900" fill="#243047">ABC</text>
</svg>
`;

const manifest = {
  name: appName,
  short_name: 'English Kids',
  description: 'A visual English sentence practice app for kids.',
  start_url: webPath(''),
  scope: webPath(''),
  display: 'standalone',
  background_color: themeColor,
  theme_color: themeColor,
  orientation: 'portrait',
  icons: [
    {
      src: webPath('icon-192.png'),
      sizes: '192x192',
      type: 'image/png',
      purpose: 'any maskable'
    },
    {
      src: webPath('icon-512.png'),
      sizes: '512x512',
      type: 'image/png',
      purpose: 'any maskable'
    }
  ]
};

const serviceWorker = `const CACHE_NAME = 'kids-english-playground-v1';
const SHELL_ASSETS = ${JSON.stringify([
  webPath(''),
  webPath('index.html'),
  webPath('manifest.webmanifest'),
  webPath('icon.svg'),
  webPath('icon-192.png'),
  webPath('icon-512.png')
])};

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL_ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') {
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});
`;

const redirects = `/* /index.html 200
`;

await writeFile(path.join(distDir, 'icon.svg'), iconSvg);
await writeFile(path.join(distDir, 'icon-192.png'), makePngIcon(192));
await writeFile(path.join(distDir, 'icon-512.png'), makePngIcon(512));
await writeFile(path.join(distDir, 'manifest.webmanifest'), JSON.stringify(manifest, null, 2));
await writeFile(path.join(distDir, 'service-worker.js'), serviceWorker);
await writeFile(path.join(distDir, '_redirects'), redirects);
await writeFile(path.join(distDir, '.nojekyll'), '');

const indexPath = path.join(distDir, 'index.html');
let indexHtml = await readFile(indexPath, 'utf8');

indexHtml = indexHtml.replaceAll('src="/_expo/', `src="${webPath('_expo/')}`);

if (!indexHtml.includes('manifest.webmanifest')) {
  indexHtml = indexHtml.replace(
    '<title>Kids English Playground</title>',
    `<title>${appName}</title>
    <meta name="theme-color" content="${themeColor}" />
    <link rel="manifest" href="${webPath('manifest.webmanifest')}" />
    <link rel="icon" href="${webPath('icon.svg')}" />
    <link rel="apple-touch-icon" href="${webPath('icon-192.png')}" />`
  );
}

if (!indexHtml.includes('serviceWorker.register')) {
  indexHtml = indexHtml.replace(
    '</body>',
    `  <script>
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('${webPath('service-worker.js')}').catch(() => {});
      });
    }
  </script>
</body>`
  );
}

await writeFile(indexPath, indexHtml);
await writeFile(path.join(distDir, '404.html'), indexHtml);

console.log('Prepared dist-web for sharing as an installable web app.');

function webPath(file) {
  if (basePath === './' || basePath === '') {
    return file ? `./${file}` : './';
  }

  const normalizedBase = basePath.endsWith('/') ? basePath : `${basePath}/`;
  return `${normalizedBase}${file}`;
}

function makePngIcon(size) {
  const bytesPerPixel = 4;
  const data = Buffer.alloc((size * bytesPerPixel + 1) * size);

  for (let y = 0; y < size; y += 1) {
    const rowStart = y * (size * bytesPerPixel + 1);
    data[rowStart] = 0;

    for (let x = 0; x < size; x += 1) {
      const offset = rowStart + 1 + x * bytesPerPixel;
      let color = [247, 241, 223, 255];

      if (inRoundedRect(x, y, size * 0.11, size * 0.15, size * 0.78, size * 0.7, size * 0.08)) {
        color = [255, 255, 255, 255];
      }

      if (inCircle(x, y, size * 0.3, size * 0.38, size * 0.08)) {
        color = [255, 207, 92, 255];
      }

      if (inCircle(x, y, size * 0.5, size * 0.38, size * 0.08)) {
        color = [139, 211, 221, 255];
      }

      if (inCircle(x, y, size * 0.7, size * 0.38, size * 0.08)) {
        color = [247, 161, 161, 255];
      }

      if (inRoundedRect(x, y, size * 0.27, size * 0.6, size * 0.46, size * 0.07, size * 0.035)) {
        color = [36, 48, 71, 255];
      }

      if (inRoundedRect(x, y, size * 0.34, size * 0.72, size * 0.32, size * 0.055, size * 0.028)) {
        color = [58, 157, 143, 255];
      }

      data[offset] = color[0];
      data[offset + 1] = color[1];
      data[offset + 2] = color[2];
      data[offset + 3] = color[3];
    }
  }

  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk('IHDR', Buffer.concat([uint32(size), uint32(size), Buffer.from([8, 6, 0, 0, 0])])),
    pngChunk('IDAT', deflateSync(data)),
    pngChunk('IEND', Buffer.alloc(0))
  ]);
}

function inCircle(x, y, cx, cy, r) {
  return (x - cx) ** 2 + (y - cy) ** 2 <= r ** 2;
}

function inRoundedRect(x, y, rx, ry, width, height, radius) {
  const px = Math.max(rx, Math.min(x, rx + width));
  const py = Math.max(ry, Math.min(y, ry + height));
  const insideMain = x >= rx + radius && x <= rx + width - radius && y >= ry && y <= ry + height;
  const insideSide = x >= rx && x <= rx + width && y >= ry + radius && y <= ry + height - radius;
  return insideMain || insideSide || (x - px) ** 2 + (y - py) ** 2 <= radius ** 2;
}

function pngChunk(type, payload) {
  const typeBytes = Buffer.from(type);
  const crcPayload = Buffer.concat([typeBytes, payload]);
  return Buffer.concat([uint32(payload.length), typeBytes, payload, uint32(crc32(crcPayload))]);
}

function uint32(value) {
  const buffer = Buffer.alloc(4);
  buffer.writeUInt32BE(value >>> 0);
  return buffer;
}

function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) {
    crc ^= byte;
    for (let i = 0; i < 8; i += 1) {
      crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}
