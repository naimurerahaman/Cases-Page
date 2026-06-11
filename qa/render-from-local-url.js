const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const projectRoot = path.resolve(__dirname, '..');
const publicDir = path.join(projectRoot, 'public');

function fileToDataUri(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const type = ext === '.webp' ? 'image/webp' : ext === '.png' ? 'image/png' : ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' : ext === '.svg' ? 'image/svg+xml' : 'application/octet-stream';
  const payload = fs.readFileSync(filePath).toString('base64');
  return `data:${type};base64,${payload}`;
}

function readLocalCss(href) {
  const rel = href.split('/_next/static/')[1];
  const candidates = [
    path.join(projectRoot, '.next', 'static', rel),
    path.join(projectRoot, '.next', 'dev', 'static', rel),
  ];
  const cssPath = candidates.find((candidate) => fs.existsSync(candidate));
  return cssPath ? fs.readFileSync(cssPath, 'utf8') : '';
}

function makeRenderable(html) {
  let output = html;

  output = output.replace(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"[^>]*>/g, (match, href) => {
    if (!href.startsWith('/_next/static/')) return match;
    const css = readLocalCss(href);
    return css ? `<style>${css}</style>` : '';
  });

  output = output.replace(/<script[\s\S]*?<\/script>/g, '');
  output = output.replace(/<link[^>]+rel="(?:preload|modulepreload|icon)"[^>]*>/g, '');

  output = output.replace(/<img([^>]+)>/g, (match, attrs) => {
    const srcMatch = attrs.match(/src="([^"]+)"/);
    if (!srcMatch) return match;

    let filename = '';
    const rawSrc = srcMatch[1].replace(/&amp;/g, '&');

    if (rawSrc.includes('/_next/image')) {
      const url = new URL(rawSrc, 'http://local.test');
      filename = decodeURIComponent(url.searchParams.get('url') || '').replace(/^\//, '');
    } else if (rawSrc.startsWith('/')) {
      filename = rawSrc.replace(/^\//, '').split('?')[0];
    }

    const assetPath = path.join(publicDir, filename);
    if (!filename || !fs.existsSync(assetPath)) return match;

    const cleanedAttrs = attrs
      .replace(/\s(?:srcSet|srcset|sizes)="[^"]*"/g, '')
      .replace(/src="[^"]*"/, `src="${fileToDataUri(assetPath)}"`);
    return `<img${cleanedAttrs}>`;
  });

  return output;
}

(async () => {
  const url = process.argv[2] || 'http://127.0.0.1:3000';
  const out = process.argv[3] || 'qa/screenshot.png';
  const width = Number(process.argv[4] || 1440);
  const height = Number(process.argv[5] || 1200);

  const response = await fetch(url);
  const serverHtml = await response.text();
  const html = makeRenderable(serverHtml);

  const browser = await chromium.launch({
    executablePath: '/usr/bin/chromium',
    headless: true,
    chromiumSandbox: false,
    args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage'],
  });
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: 'load' });
  await page.waitForTimeout(1000);
  await page.evaluate(async () => {
    const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const total = document.documentElement.scrollHeight;
    for (let y = 0; y < total; y += Math.floor(window.innerHeight * 0.75)) {
      window.scrollTo(0, y);
      await delay(120);
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: out, fullPage: true });
  await browser.close();
})();
