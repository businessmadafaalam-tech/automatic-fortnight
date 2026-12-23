// Render company profile: PDF A4 + pratinjau PNG per halaman.  Pakai: node scripts/render.js
const {chromium} = require('playwright');
const path = require('path'), fs = require('fs');
const dir = path.resolve(__dirname, '..'), url = 'file://' + dir + '/company-profile.html';
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({viewport: {width: 794, height: 1123}, deviceScaleFactor: 2});
  await p.goto(url, {waitUntil: 'networkidle'}); await p.evaluate(() => window.siap);
  await p.pdf({path: dir + '/cetak/Pemasaran - Company Profile 2026-12.pdf', preferCSSPageSize: true, printBackground: true});
  fs.mkdirSync(dir + '/pratinjau', {recursive: true});
  await p.emulateMedia({media: 'print'});
  const pages = await p.$$('.page');
  for (let i = 0; i < pages.length; i++)
    await pages[i].screenshot({path: `${dir}/pratinjau/hal-${String(i + 1).padStart(2, '0')}.png`});
  await b.close();
})();
// Metadata PDF atas nama PT (aturan Daftar Revisi Company Profile):
//   python3 scripts/metadata.py
