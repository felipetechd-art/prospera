import fs from 'fs';
import path from 'path';

const distDir = './dist';
const indexPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexPath)) {
  console.error('dist/index.html not found!');
  process.exit(1);
}

let html = fs.readFileSync(indexPath, 'utf-8');

// We no longer inline CSS because it bloats HTML and increases TBT (Total Blocking Time).
// We keep CSS as external links which can be cached by the browser.

// Find the compiled adriana.jpg file in dist/assets and add preload link
const assetsDir = path.join(distDir, 'assets');
if (fs.existsSync(assetsDir)) {
  const files = fs.readdirSync(assetsDir);
  const adrianaFile = files.find(f => f.startsWith('adriana-') && f.endsWith('.jpg'));
  if (adrianaFile) {
    const preloadLink = `\n    <link rel="preload" href="/assets/${adrianaFile}" as="image" fetchpriority="high" />`;
    html = html.replace('</head>', `${preloadLink}\n  </head>`);
    console.log(`Added preload link for LCP image: /assets/${adrianaFile}`);
  }
}

fs.writeFileSync(indexPath, html, 'utf-8');
console.log('LCP image preloaded into dist/index.html!');
