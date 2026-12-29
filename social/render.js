/* Rendert social/reel.html als Einzelbilder (1080 × 1920, 30 Bilder/s) nach social/frames/.
   Aufruf: node social/render.js            alle Bilder
           node social/render.js 1.5,4      nur die Bilder bei diesen Sekunden
   Braucht Playwright (global installiert). */
const path = require('path'), fs = require('fs');
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim() + '/playwright');
(async () => {
  const out = path.join(__dirname, 'frames'); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto(require('url').pathToFileURL(path.join(__dirname, 'reel.html')).href); await p.evaluate(() => window.ready);
  const dur = await p.evaluate(() => window.DURATION), fps = 30, n = Math.round(dur * fps); console.log('dur', dur, 'frames', n);
  const only = process.argv[2] ? process.argv[2].split(',').map(Number) : null;
  for (let i = 0; i < n; i++) {
    const t = i / fps; if (only && !only.some(s => Math.abs(s - t) < 1 / 60)) continue;
    await p.evaluate(t => window.render(t), t);
    await p.screenshot({ path: path.join(out, 'f' + String(i).padStart(4, '0') + '.jpg'), type: 'jpeg', quality: 93 });
  }
  await b.close();
})();
