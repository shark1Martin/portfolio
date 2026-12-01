// Checks every internal link and asset in the built site (dist/).
// Fails when a link points to a page, file or #section that doesn't exist,
// or to a page without its trailing slash (GitHub Pages would redirect it).
// Usage: npm run build && npm run check:links
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const DIST = 'dist';

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return htmlFiles(path);
    return name.endsWith('.html') ? [path] : [];
  });
}

const pages = htmlFiles(DIST);
const idsCache = new Map();
function idsOf(file) {
  if (!idsCache.has(file)) {
    const html = readFileSync(file, 'utf8');
    idsCache.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return idsCache.get(file);
}

// URL path of a built file: dist/projects/x/index.html → /projects/x/
function urlOf(file) {
  const rel = relative(DIST, file).split(sep).join('/');
  return '/' + rel.replace(/(^|\/)index\.html$/, '$1');
}

const problems = [];
for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  for (const [, attr, raw] of html.matchAll(/\s(href|src)="([^"]*)"/g)) {
    // Internal links only; skip template strings inside inline scripts
    if (!raw || raw.includes('${') || raw.includes('{')) continue;
    if (/^([a-z]+:|\/\/)/i.test(raw)) continue;

    const [beforeHash, hash] = raw.split('#');
    const path = beforeHash.split('?')[0];

    // Same-page anchor: "#section"
    if (path === '') {
      if (hash && !idsOf(file).has(hash)) problems.push(`${urlOf(file)}: ${attr}="${raw}" has no matching id`);
      continue;
    }
    if (!path.startsWith('/')) continue; // relative links aren't used on this site

    let target = null;
    if (path.endsWith('/')) {
      if (existsSync(join(DIST, path, 'index.html'))) target = join(DIST, path, 'index.html');
    } else if (existsSync(join(DIST, path)) && statSync(join(DIST, path)).isFile()) {
      target = join(DIST, path);
    } else if (existsSync(join(DIST, path, 'index.html'))) {
      problems.push(`${urlOf(file)}: ${attr}="${raw}" needs a trailing slash`);
      continue;
    }

    if (!target) {
      problems.push(`${urlOf(file)}: ${attr}="${raw}" doesn't exist`);
    } else if (hash && target.endsWith('.html') && !idsOf(target).has(hash)) {
      problems.push(`${urlOf(file)}: ${attr}="${raw}" has no matching id`);
    }
  }
}

if (problems.length) {
  console.error(`Broken internal links (${problems.length}):\n  ` + problems.join('\n  '));
  process.exit(1);
}
console.log(`Internal links OK across ${pages.length} pages.`);
