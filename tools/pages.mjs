// Builds the shareable, search-friendly pages for the public site.
//   node tools/pages.mjs            -> site/work/<id>.html, site/sitemap.xml, site/robots.txt
//   node tools/pages.mjs --og       -> also renders site/img/og/*.jpg (needs playwright-core + Chrome)
// Change SITE when the site moves to its own domain, then run again.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const SITE = 'https://roche.kamelnabil.com';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', 'site');
const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(root, 'data.js'), 'utf8'), ctx);
const P = ctx.window.ROCHE_PROJECTS;
const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1);
const coverOf = p => p.imgs.find(m => m[1] >= m[2] * 1.2 && m[1] >= 1000) || p.imgs.find(m => m[1] >= m[2]) || p.imgs[0];

function describe(p) {
  const scope = p.scope.length ? list(p.scope.map((s, i) => i ? s.toLowerCase() : s)) : 'Construction and fit-out';
  const where = p.loc ? ` in ${p.loc}` : '';
  const state = p.status === 'In progress' ? ' Work in progress.' : '';
  return `${p.name}${where}. ${scope} by Roche CFF.${state} ${p.imgs.length} photos.`;
}

function page(p) {
  const url = `${SITE}/work/${p.id}`, title = `${p.name} | Roche CFF`, desc = describe(p), og = `${SITE}/img/og/${p.id}.jpg`;
  let h = index;
  // Load the full site with this project open. The script runs before anything else in <head>,
  // so every relative path on the page resolves from the site root.
  h = h.replace('<meta charset="utf-8">', `<meta charset="utf-8">\n<script>history.replaceState(null, '', '/#p-${p.id}');</script>`);
  // Absolute paths, so the browser's early fetches don't look inside /work/.
  h = h.replace(/(["\s,])(img\/|fonts\/|video\/)/g, '$1/$2').replace(/"(styles\.css|app\.js|data\.js|roche-cff-profile\.pdf)"/g, '"/$1"').replace(/href="index\.html"/g, 'href="/"').replace(/href="v1\.html"/g, 'href="/v1"');
  h = h.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  h = h.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(desc)}">`);
  h = h.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`);
  h = h.replace(/<meta property="og:type" content="[^"]*">/, '<meta property="og:type" content="article">');
  h = h.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(p.name)} | Roche CFF">`);
  h = h.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(desc)}">`);
  h = h.replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`);
  h = h.replace(/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${og}">`);
  h = h.replace(/<meta name="claude:search"[^>]*>\n?/, '');
  const ld = { '@context': 'https://schema.org', '@type': 'CreativeWork', name: p.name, url, description: desc, image: p.imgs.slice(0, 6).map(m => `${SITE}/img/${m[0]}.webp`), creator: { '@type': 'GeneralContractor', name: 'Roche CFF', url: SITE + '/' }, ...(p.loc ? { locationCreated: { '@type': 'Place', name: p.loc } } : {}) };
  h = h.replace('</head>', `<script type="application/ld+json">${JSON.stringify(ld)}</script>\n</head>`);
  const ns = `<noscript><article class="wrap" style="padding:120px 0"><h1>${esc(p.name)}</h1><p>${esc(desc)}</p>${p.imgs.map(m => `<img src="/img/${m[0]}.webp" alt="${esc(p.name)}" width="${m[1]}" height="${m[2]}" loading="lazy" style="max-width:100%;height:auto">`).join('')}</article></noscript>`;
  h = h.replace('<main id="main">', `<main id="main">\n${ns}`);
  return h;
}

fs.mkdirSync(path.join(root, 'work'), { recursive: true });
for (const f of fs.readdirSync(path.join(root, 'work'))) fs.unlinkSync(path.join(root, 'work', f));
for (const p of P) fs.writeFileSync(path.join(root, 'work', `${p.id}.html`), page(p));

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url><loc>${SITE}/</loc><lastmod>${today}</lastmod></url>
${P.map(p => `  <url><loc>${SITE}/work/${p.id}</loc><lastmod>${today}</lastmod>${p.imgs.slice(0, 8).map(m => `<image:image><image:loc>${SITE}/img/${m[0]}.webp</image:loc></image:image>`).join('')}</url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(root, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /v1\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`wrote ${P.length} project pages, sitemap.xml, robots.txt`);

if (process.argv.includes('--og')) {
  const { chromium } = await import(process.env.PW || 'playwright-core');
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome' });
  const pg = await b.newPage({ viewport: { width: 1200, height: 630 } });
  fs.mkdirSync(path.join(root, 'img', 'og'), { recursive: true });
  const file = f => 'file://' + path.join(root, f);
  const card = (photo, big, small, line) => `<!DOCTYPE html><html><head><style>
    @font-face{font-family:Anton;src:url(${file('fonts/anton-latin.woff2')})}
    @font-face{font-family:Manrope;font-weight:200 800;src:url(${file('fonts/manrope-latin.woff2')})}
    *{margin:0;box-sizing:border-box}body{width:1200px;height:630px;position:relative;overflow:hidden;background:#2A464E;font-family:Manrope}
    .ph{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
    .sh{position:absolute;inset:0;background:linear-gradient(180deg,rgba(29,50,56,.55) 0,rgba(29,50,56,0) 30%,rgba(29,50,56,0) 45%,rgba(29,50,56,.6) 100%)}
    .logo{position:absolute;left:56px;top:44px;height:62px}
    .blk{position:absolute;left:0;bottom:0;background:#2A464E;padding:34px 56px 38px;max-width:900px}
    h1{font:400 ${big.length > 20 ? 64 : 82}px/.95 Anton;text-transform:uppercase;color:#FBF6E6;letter-spacing:.005em}
    p{margin-top:14px;font:700 17px Manrope;letter-spacing:.16em;text-transform:uppercase;color:#B9CBCB}
    .ln{position:absolute;right:56px;bottom:44px;font:700 15px Manrope;letter-spacing:.16em;text-transform:uppercase;color:#FBF6E6}
  </style></head><body><img class="ph" src="${file('img/' + photo + '.webp')}"><div class="sh"></div><img class="logo" src="${file('img/logo-cream.png')}"><div class="blk"><h1>${esc(big)}</h1><p>${esc(small)}</p></div>${line ? `<span class="ln">${esc(line)}</span>` : ''}</body></html>`;
  const tmp = path.join(root, '.og-card.html');
  const shoot = async (html, out) => { fs.writeFileSync(tmp, html); await pg.goto('file://' + tmp, { waitUntil: 'load' }); await pg.evaluate(() => document.fonts.ready); await pg.screenshot({ path: out, type: 'jpeg', quality: 82 }); };
  const big = id => fs.existsSync(path.join(root, 'img', id + '-hd.webp')) ? id + '-hd' : id;
  await shoot(card(big('palm-hills-6'), 'Shell to finish.', 'Construction · Fit-out · Finishing', 'Cairo, Egypt'), path.join(root, 'img/og/home.jpg'));
  for (const p of P) await shoot(card(big(coverOf(p)[0]), p.name, [p.sector === 'F&B' ? 'Restaurant' : p.sector, p.loc].filter(Boolean).join(' · '), p.status === 'In progress' ? 'In progress' : ''), path.join(root, `img/og/${p.id}.jpg`));
  await b.close(); fs.unlinkSync(tmp);
  console.log(`rendered ${P.length + 1} share images`);
}
