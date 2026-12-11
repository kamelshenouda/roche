// Builds the downloadable company profile from the site's own data and photos.
//   PW=<path to playwright-core> node tools/profile.mjs  -> site/roche-cff-profile.pdf
// Real facts only. Edit the text below, then run again.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const SITE = 'roche.kamelnabil.com';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', 'site');
const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(root, 'data.js'), 'utf8'), ctx);
const P = ctx.window.ROCHE_PROJECTS, byId = Object.fromEntries(P.map(p => [p.id, p]));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Photos go into the PDF as JPEGs so the file stays small enough to email.
import { execFileSync } from 'node:child_process';
import os from 'node:os';
const cache = fs.mkdtempSync(path.join(os.tmpdir(), 'roche-profile-'));
const f = (name, small) => {
  const out = path.join(cache, `${name}${small ? '-s' : ''}.jpg`);
  if (!fs.existsSync(out)) execFileSync('python3', ['-c', 'import sys;from PIL import Image;im=Image.open(sys.argv[1]).convert("RGB");w=int(sys.argv[3]);im.thumbnail((w,w));im.save(sys.argv[2],"JPEG",quality=int(sys.argv[4]),optimize=True,progressive=True)', path.join(root, 'img', `${name}.webp`), out, small ? '1000' : '1800', small ? '74' : '78']);
  return 'file://' + out;
};
const fx = p => 'file://' + path.join(root, p);

const FEATURED = [
  ['ancient-sands', ['ancient-sands-4', 'ancient-sands-8', 'ancient-sands-10']],
  ['el-rehab', ['el-rehab-7', 'el-rehab-4', 'el-rehab-10']],
  ['dina-saad', ['dina-saad-11', 'dina-saad-4', 'dina-saad-6']],
  ['merbey', ['merbey-4', 'merbey-8', 'merbey-6']],
  ['big-olivo', ['big-olivo-7', 'big-olivo-4', 'big-olivo-5']],
  ['elevate', ['elevate-7', 'elevate-3', 'elevate-9']],
  ['music-hub', ['music-hub-4', 'music-hub-12', 'music-hub-7']],
  ['palm-hills', ['palm-hills-6', 'palm-hills-site-2', 'palm-hills-8']],
  ['sodic-june', ['sodic-june-5', 'sodic-june-8', 'sodic-june-10']],
];
const STEPS = [
  ['Visit and brief', 'We walk the space with you, measure it, and listen to how you will live or work in it.'],
  ['Drawings and pricing', 'We go through the design with you and price it item by item, so you can see exactly what you are paying for.'],
  ['Shell and services', 'Our site team sets out walls, runs the MEP and builds the shell, checked against the drawings as we go.'],
  ['Fit-out', 'Partitions, ceilings and joinery go in, fixed and wired to the drawing.'],
  ['Finishing', 'Stone, timber, paint and light. The details that make the space feel finished.'],
  ['Handover', 'A deep clean, a final walk-through together, and the keys back in your hand.'],
];
const SERVICES = [
  ['Construction', 'The bones, done properly.', 'Structure, services and envelope built right the first time, so nothing above it ever needs undoing.', ['Structure and masonry', 'MEP design and installation', 'Facades', 'Detached basements', 'Landscape, pools and fountains']],
  ['Fit-out', 'Built exactly to the drawing.', 'Partitions, ceilings, joinery and fixed furniture, installed and coordinated by our own teams across every trade.', ['Interior and exterior fit-out', 'Partitions and ceilings', 'Fixed furniture and joinery', 'Sound proofing', 'Retail and F&B shopfronts']],
  ['Finishing', 'Where the quality shows.', 'Stone, plaster, timber, metal and light, finished with care and handed over complete.', ['Stone, tile and mosaic', 'Plaster and paint', 'Timber and metalwork', 'Lighting', 'Renovation and handover']],
];

const pageNo = (() => { let n = 1; return () => `<span class="pn">${String(++n).padStart(2, '0')}</span>`; })();
const foot = () => `<footer><span>Roche CFF · Construction, fit-out and finishing</span>${pageNo()}</footer>`;

const css = `
@font-face{font-family:Anton;src:url(${fx('fonts/anton-latin.woff2')})}
@font-face{font-family:Manrope;font-weight:200 800;src:url(${fx('fonts/manrope-latin.woff2')})}
@page{size:297mm 210mm;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:Manrope;color:#1E2E33;background:#FBF6E6}
.pg{width:297mm;height:210mm;position:relative;overflow:hidden;page-break-after:always;background:#FBF6E6}
.pg:last-child{page-break-after:auto}
.dark{background:#1D3238;color:#FBF6E6}
.teal{background:#2A464E;color:#FBF6E6}
h1,h2,h3{font-family:Anton;font-weight:400;text-transform:uppercase;line-height:.92;letter-spacing:.004em}
.k{font:700 8.5pt Manrope;letter-spacing:.18em;text-transform:uppercase;color:#6F8B90}
.dark .k,.teal .k{color:#B9CBCB}
.o{color:#8FA7AB}
.dark .o,.teal .o{color:#8FA7AB}
p{font-size:10.5pt;line-height:1.6}
footer{position:absolute;left:16mm;right:16mm;bottom:9mm;display:flex;justify-content:space-between;font:600 7.5pt Manrope;letter-spacing:.14em;text-transform:uppercase;color:#6F8B90}
.dark footer,.teal footer{color:#B9CBCB}
img{display:block;object-fit:cover}
.about footer,.where footer{right:calc(148.5mm + 16mm)}
.lead footer{left:calc(148.5mm + 16mm)}
.prj footer{left:calc(297mm * 1.62 / 2.62 + 10mm);right:14mm}
.prj footer span:first-child{display:none}
/* cover */
.cover img.bg{position:absolute;inset:0;width:100%;height:100%}
.cover .sh{position:absolute;inset:0;background:linear-gradient(90deg,rgba(29,50,56,.86) 0,rgba(29,50,56,.55) 45%,rgba(29,50,56,0) 75%)}
.cover .logo{position:absolute;left:16mm;top:16mm;height:20mm}
.cover .t{position:absolute;left:16mm;bottom:22mm;color:#FBF6E6}
.cover h1{font-size:68pt;margin:4mm 0 5mm}
.cover p{font:700 9pt Manrope;letter-spacing:.18em;text-transform:uppercase;color:#E9E1C9}
/* about */
.two{display:grid;grid-template-columns:1fr 1fr;height:210mm}
.two>*{min-width:0;min-height:0}
.pad{padding:18mm 16mm}
.about h2{font-size:40pt;margin:5mm 0 8mm}
.about p{max-width:120mm;margin-bottom:4mm}
.facts{display:grid;grid-template-columns:1fr 1fr;gap:7mm 8mm;margin-top:10mm}
.facts b{display:block;font:400 38pt/1 Anton;color:#2A464E}
.facts span{font:600 8.5pt Manrope;color:#536569;text-transform:uppercase;letter-spacing:.1em}
.ph{width:100%;height:210mm}
/* services */
.svc{padding:18mm 16mm}
.svc h2{font-size:40pt;margin:5mm 0 9mm}
.svc .cols{display:grid;grid-template-columns:repeat(3,1fr);gap:9mm}
.svc h3{font-size:24pt;margin-bottom:2mm}
.svc .tag{font:700 9pt Manrope;color:#B9CBCB;margin-bottom:4mm}
.svc ul{list-style:none;margin-top:5mm;border-top:1px solid rgba(251,246,230,.2)}
.svc li{font-size:9.5pt;padding:2.3mm 0;border-bottom:1px solid rgba(251,246,230,.2)}
.svc .strip{display:grid;grid-template-columns:repeat(3,1fr);gap:9mm;margin-top:8mm}
.svc .strip img{width:100%;height:38mm}
/* process */
.proc{padding:18mm 16mm}
.proc h2{font-size:40pt;margin:5mm 0 9mm}
.proc .row{display:grid;grid-template-columns:repeat(6,1fr);gap:5mm}
.proc .row img{width:100%;height:78mm;margin-bottom:5mm}
.proc .row p{font-size:9.4pt}
.proc .row h3{font-size:15pt;color:#2A464E;margin-bottom:2mm}
.proc .row p{font-size:8.8pt;line-height:1.5;color:#536569}
.proc .line{height:2px;background:#2A464E;margin:0 0 5mm}
/* project */
.prj{display:grid;grid-template-columns:1.62fr 1fr;height:210mm}
.prj .big{height:210mm;width:100%;min-width:0}
.prj .side{display:grid;grid-template-rows:auto minmax(0,1fr) minmax(0,1fr);gap:4mm;padding:16mm 14mm 20mm 10mm;height:210mm;min-width:0}
.prj h2{font-size:30pt;margin:3mm 0 4mm;color:#2A464E}
.prj dl{display:grid;grid-template-columns:24mm 1fr;gap:1.6mm 3mm;font-size:8.8pt}
.prj dt{font-weight:700;color:#6F8B90;text-transform:uppercase;letter-spacing:.1em;font-size:7.5pt;padding-top:.5mm}
.prj .sm{width:100%;height:100%;min-height:0;min-width:0}
/* list */
.list{padding:18mm 16mm}
.list h2{font-size:34pt;margin:5mm 0 7mm}
table{width:100%;border-collapse:collapse;font-size:8.6pt}
th{text-align:left;font:700 7.2pt Manrope;letter-spacing:.14em;text-transform:uppercase;color:#6F8B90;padding:0 3mm 2mm 0;border-bottom:1.5px solid #2A464E}
td{padding:2.05mm 3mm 2.05mm 0;border-bottom:1px solid #E4DCC2;vertical-align:top}
td:first-child{font-weight:700;color:#2A464E}
/* where + lead */
.where h2,.lead h2{font-size:40pt;margin:5mm 0 8mm}
.areas{list-style:none;columns:2;column-gap:10mm}
.areas li{break-inside:avoid;padding:3mm 0;border-bottom:1px solid rgba(251,246,230,.2)}
.areas b{font:400 16pt Anton;text-transform:uppercase;display:block}
.areas span{font-size:8.6pt;color:#B9CBCB}
.devs{display:flex;gap:10mm;margin-top:10mm;font:400 22pt Anton;text-transform:uppercase}
.lead blockquote{font:400 17pt/1.25 Anton;text-transform:uppercase;color:#2A464E;margin:0 0 7mm;max-width:130mm}
.lead p{max-width:125mm;margin-bottom:4mm}
.vals{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm 6mm;margin-top:8mm}
.vals b{display:block;font:400 13pt Anton;text-transform:uppercase;color:#2A464E}
.vals span{font-size:8.5pt;color:#536569}
/* end */
.end{display:grid;place-items:center;text-align:center}
.end img.logo{height:26mm;margin:0 auto 12mm}
.end h2{font-size:54pt;margin-bottom:8mm}
.end p{font:700 10pt Manrope;letter-spacing:.16em;text-transform:uppercase;color:#E9E1C9}
`;

const typeLine = p => [p.sector === 'F&B' ? 'Restaurant' : p.sector, p.status === 'In progress' ? 'On site now' : 'Completed'].join(' · ');
const areaOf = p => p.loc || 'Egypt';

const projectPage = ([id, ims]) => { const p = byId[id]; return `<section class="pg prj">
  <img class="big" src="${f(ims[0])}">
  <div class="side">
    <div><p class="k">${esc(typeLine(p))}</p><h2>${esc(p.name)}</h2>
    <dl><dt>Location</dt><dd>${esc(areaOf(p))}</dd>${p.scope.length ? `<dt>Scope</dt><dd>${esc(p.scope.join(', '))}</dd>` : ''}${p.dev ? `<dt>${p.dev.startsWith('Developer') ? 'Developer' : 'Community'}</dt><dd>${esc(p.dev.replace(/^Developer: /, ''))}</dd>` : ''}</dl>
    ${p.status === 'In progress' ? '<p style="font-size:8pt;color:#536569;margin-top:3mm">Work in progress. Images show the approved design and our site.</p>' : ''}</div>
    <img class="sm" src="${f(ims[1], true)}"><img class="sm" src="${f(ims[2], true)}">
  </div>${foot()}</section>`; };

const AREAS = [['New Cairo', 'Mivida, SODIC Villette, Palm Hills, Al Rehab, Madinaty, U Venues, Square One'], ['North Coast', 'SODIC June'], ['El Gouna, Red Sea', 'Ancient Sands'], ['Zamalek and Dokki', 'Cairo and Giza'], ['On the Nile', 'Mandjet Dahabiya']];

const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
<section class="pg cover"><img class="bg" src="${f(fs.existsSync(path.join(root, 'img/ancient-sands-4.webp')) ? 'ancient-sands-4' : 'palm-hills-6')}"><div class="sh"></div><img class="logo" src="${fx('img/logo-cream.png')}" style="object-fit:contain">
  <div class="t"><p>Company profile · ${new Date().getFullYear()}</p><h1>Shell to<br><span class="o">finish.</span></h1><p>Construction · Fit-out · Finishing · Cairo, Egypt</p></div></section>

<section class="pg about"><div class="two"><div class="pad"><p class="k">About Roche</p><h2>Premium construction &amp; fit-out, <span class="o">delivered end to end.</span></h2>
  <p>Founded in Cairo in 2023, Roche builds and finishes high-end spaces across the commercial, retail, F&amp;B and residential sectors. We pair technical precision with one goal: closing the quality gap in the Egyptian market.</p>
  <p>One contractor from bare shell to handover. Every trade under one roof, one programme and one point of responsibility.</p>
  <div class="facts"><div><b>20+</b><span>Projects delivered and on site</span></div><div><b>15</b><span>People in our in-house team</span></div><div><b>18</b><span>Years of leadership experience</span></div><div><b>2023</b><span>Founded in Cairo, Egypt</span></div></div>
  </div><img class="ph" src="${f('progress-5')}"></div>${foot()}</section>

<section class="pg dark svc"><p class="k">What we do</p><h2>Every trade, <span class="o">one contractor.</span></h2>
  <div class="cols">${SERVICES.map(s => `<div><h3>${s[0]}</h3><p class="tag">${s[1]}</p><p style="font-size:9.5pt">${esc(s[2])}</p><ul>${s[3].map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div>
  ${foot()}</section>

<section class="pg proc"><p class="k">How we work</p><h2>One team, <span class="o">start to handover.</span></h2><div class="line"></div>
  <div class="row">${STEPS.map((s, i) => `<div><img src="${f(['palm-hills-site-2', 'palm-hills-6', 'progress-5', 'progress-3', 'progress-2', 'progress-1'][i], true)}"><h3>${s[0]}</h3><p>${esc(s[1])}</p></div>`).join('')}</div>${foot()}</section>

${FEATURED.map(projectPage).join('\n')}

<section class="pg list"><p class="k">Project list</p><h2>${P.length} projects, <span class="o">completed and on site.</span></h2>
  <table><thead><tr><th>Project</th><th>Sector</th><th>Location</th><th>Scope</th><th>Status</th></tr></thead><tbody>
  ${P.map(p => `<tr><td>${esc(p.name)}</td><td>${esc(p.sector)}</td><td>${esc(p.loc || '')}</td><td>${esc(p.scope.join(', '))}</td><td>${p.status === 'In progress' ? 'On site now' : 'Completed'}</td></tr>`).join('')}
  </tbody></table>${foot()}</section>

<section class="pg teal where"><div class="two"><div class="pad"><p class="k">Where we build</p><h2>From the coast <span class="o">to the capital.</span></h2>
  <ul class="areas">${AREAS.map(a => `<li><b>${esc(a[0])}</b><span>${esc(a[1])}</span></li>`).join('')}</ul>
  <p class="k" style="margin-top:12mm">Built inside Egypt's leading communities</p><div class="devs"><span>SODIC</span><span>Palm Hills</span><span>Mivida</span></div>
  </div><img class="ph" src="${f('sodic-june-5')}"></div>${foot()}</section>

<section class="pg lead"><div class="two"><img class="ph" src="${f('progress-2')}"><div class="pad"><p class="k">Leadership</p><h2>Karim Rizk</h2>
  <p class="k" style="margin:-5mm 0 7mm">Chief Executive Officer</p>
  <blockquote>“Successful projects are built on more than technical expertise. Client relationships, collaboration, craftsmanship and attention to detail matter just as much.”</blockquote>
  <p>Karim is a construction and contracting executive with more than 18 years of leadership across infrastructure, construction, fit-out and finishing. At Roche he leads strategy, business development and operations.</p>
  <div class="vals">${[['Quality', 'Excellence in every detail.'], ['Integrity', 'Transparent, honest, ethical.'], ['Safety', 'Strict standards on every site.'], ['Client first', 'Your vision leads, start to handover.'], ['Innovation', 'Better methods, better results.'], ['Sustainability', 'Less waste, more efficiency.']].map(v => `<div><b>${v[0]}</b><span>${v[1]}</span></div>`).join('')}</div>
  </div></div>${foot()}</section>

<section class="pg dark end"><div><img class="logo" src="${fx('img/logo-cream.png')}" style="object-fit:contain"><h2>Let's <span class="o">build.</span></h2><p>${SITE} · Cairo, Egypt</p></div></section>
</body></html>`;

const tmp = path.join(root, '.profile.html'); fs.writeFileSync(tmp, html);
const { chromium } = await import(process.env.PW || 'playwright-core');
const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome' });
const pg = await b.newPage();
await pg.goto('file://' + tmp, { waitUntil: 'load' }); await pg.evaluate(() => document.fonts.ready);
await pg.pdf({ path: path.join(root, 'roche-cff-profile.pdf'), width: '297mm', height: '210mm', printBackground: true, preferCSSPageSize: true });
await b.close(); fs.unlinkSync(tmp); fs.rmSync(cache, { recursive: true, force: true });
console.log('wrote site/roche-cff-profile.pdf', Math.round(fs.statSync(path.join(root, 'roche-cff-profile.pdf')).size / 1024), 'KB');
