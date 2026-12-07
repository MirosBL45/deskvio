// Unpacks Claude Design exports (originals/*.html) into readable screen markup (screens/*.html).
// Usage: node context/design-reference/tools/unpack-design.mjs [--index]
//   --index  also prints the screen index as a Markdown table (used in NOTES.md)

import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ORIGINALS_DIR = path.join(ROOT, 'originals');
const SCREENS_DIR = path.join(ROOT, 'screens');
const DESKTOP_MIN_WIDTH = 1000;

function readBlock(html, type) {
  const match = html.match(new RegExp(`<script type="__bundler/${type}"[^>]*>([\\s\\S]*?)</script>`));
  if (!match) throw new Error(`Missing __bundler/${type} block`);
  return JSON.parse(match[1]);
}

function decodeAsset(asset) {
  const bytes = Buffer.from(asset.data, 'base64');
  return (asset.compressed ? zlib.gunzipSync(bytes) : bytes).toString('utf8');
}

function decodeEntities(text) {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function readArtboards(outerTemplate) {
  const iframes = outerTemplate.matchAll(
    /<iframe src="about:blank#([^"]+)" title="([^"]*)" width="(\d+)" height="(\d+)"/g,
  );
  return [...iframes].map(([, pageId, title, width, height]) => ({
    pageId,
    title: decodeEntities(title),
    width: Number(width),
    height: Number(height),
  }));
}

function isRoute(part) {
  return part.startsWith('/') || part === 'any unknown route';
}

// Title format: "{id} {name} — {device[ variant]} — [{state} — ]{route}"
function parseTitle(title, width) {
  const [head, ...rest] = title.split(' — ');
  const [, id, name] = head.match(/^(\d{2}[a-z]?) (.+)$/);
  const routePart = rest.find(isRoute) ?? null;
  const details = rest.filter((part) => part !== routePart && part !== 'same routes');
  const label = [name, ...details.map((d) => d.replace(/^(desktop|mobile) ?/, '')).filter(Boolean)].join(' — ');
  return {
    id,
    label,
    device: width >= DESKTOP_MIN_WIDTH ? 'desktop' : 'mobilni',
    route: routePart,
    slug: slugify([name, ...details].join(' ')),
  };
}

function cleanScreen(template, runtimeIds) {
  let html = template;
  for (const id of runtimeIds) html = html.replace(new RegExp(`<script src="${id}"></script>\\n?`, 'g'), '');
  html = html.replace(/(\/\* [a-z-]+ \*\/\n)?@font-face \{[^}]*\}\n?/g, '');
  html = html.replace(/<style><\/style>\n?/g, '<!-- Geist @font-face rules removed: the app loads Geist separately -->\n');
  return html;
}

function unpackPage(outerManifest, pageId) {
  const page = decodeAsset(outerManifest[pageId]);
  const innerManifest = readBlock(page, 'manifest');
  const runtimeIds = Object.keys(innerManifest).filter((id) => innerManifest[id].mime === 'text/javascript');
  return cleanScreen(readBlock(page, 'template'), runtimeIds);
}

function unpackOriginal(fileName) {
  const html = fs.readFileSync(path.join(ORIGINALS_DIR, fileName), 'utf8');
  const manifest = readBlock(html, 'manifest');
  const pageOrder = readBlock(html, 'page_order');
  const artboards = readArtboards(readBlock(html, 'template'));
  if (artboards.map((a) => a.pageId).join() !== pageOrder.join()) {
    throw new Error(`${fileName}: artboards do not match page_order`);
  }
  return artboards.map((artboard) => {
    const meta = parseTitle(artboard.title, artboard.width);
    const screenFile = `${meta.id}-${meta.slug}.html`;
    fs.writeFileSync(path.join(SCREENS_DIR, screenFile), unpackPage(manifest, artboard.pageId));
    return { ...artboard, ...meta, original: fileName, screenFile };
  });
}

// Mobile artboards often omit the route; take it from the desktop twin with the same name.
function inheritRoutes(screens) {
  for (let i = 1; i < screens.length; i++) {
    const prev = screens[i - 1];
    if (!screens[i].route && prev.route && prev.label.split(' — ')[0] === screens[i].label.split(' — ')[0]) {
      screens[i].route = prev.route;
    }
  }
}

function printIndex(screens) {
  console.log('| ID | Naziv | Uređaj | Š × V | Ruta | Fajl |');
  console.log('| --- | --- | --- | --- | --- | --- |');
  for (const s of screens) {
    const route = s.route ? `\`${s.route}\`` : '—';
    console.log(`| ${s.id} | ${s.label} | ${s.device} | ${s.width} × ${s.height} | ${route} | \`${s.screenFile}\` |`);
  }
}

fs.mkdirSync(SCREENS_DIR, { recursive: true });
for (const stale of fs.readdirSync(SCREENS_DIR).filter((f) => f.endsWith('.html'))) {
  fs.rmSync(path.join(SCREENS_DIR, stale));
}

const originals = fs.readdirSync(ORIGINALS_DIR).filter((f) => f.endsWith('.html')).sort();
const screens = originals.flatMap(unpackOriginal);
inheritRoutes(screens);

const files = new Set(screens.map((s) => s.screenFile));
if (files.size !== screens.length) throw new Error('Duplicate screen file names');

if (process.argv.includes('--index')) printIndex(screens);
else console.log(`Unpacked ${screens.length} screens from ${originals.length} originals into ${SCREENS_DIR}`);
