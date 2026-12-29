// Vẽ biểu tượng PNG từ favicon.svg của gói website.
const { chromium } = require('playwright');
const fs = require('fs');
const OUT = require('path').join(__dirname, '..', 'dist', 'web-site');
(async () => {
  const b = await chromium.launch(), svg = fs.readFileSync(`${OUT}/favicon.svg`, 'utf8');
  for (const size of [180, 192, 512]) {
    const p = await b.newPage({ viewport: { width: size, height: size } });
    await p.setContent(`<body style="margin:0;width:${size}px;height:${size}px;display:grid;place-items:center;background:#fff">${svg.replace('<svg ', `<svg width="${Math.round(size * 0.9)}" height="${Math.round(size * 0.9)}" `)}</body>`);
    await p.screenshot({ path: `${OUT}/icon-${size}.png` });
    await p.close();
  }
  await b.close(); console.log('đã vẽ biểu tượng');
})();
