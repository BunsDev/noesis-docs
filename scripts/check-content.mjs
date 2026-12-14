// Content contract for content/docs: every page has a title and description,
// no page opens with an H1 (the layout renders the title), every section in the
// site manifest exists, every meta.json entry has a file, and every internal
// link and heading fragment resolves.
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const docsRoot = path.join(root, 'content/docs');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'docs/site-manifest.json'), 'utf8'));
const errors = [];

function walk(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p, acc);
    else acc.push(p);
  }
  return acc;
}

// GitHub-style heading slug, as Fumadocs generates it.
function slug(text) {
  return text
    .toLowerCase()
    .replace(/`/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .trim()
    .replace(/\s/g, '-');
}

function urlOf(file) {
  const rel = path.relative(docsRoot, file).replace(/\.mdx$/, '');
  const parts = rel.split(path.sep).filter((part) => part !== 'index');
  return ['/docs', ...parts].join('/');
}

const files = walk(docsRoot);
const pages = new Map();

for (const file of files.filter((f) => f.endsWith('.mdx'))) {
  const rel = path.relative(root, file);
  const text = fs.readFileSync(file, 'utf8');
  const match = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) {
    errors.push(`${rel}: missing frontmatter`);
    continue;
  }
  const [, frontmatter, body] = match;
  for (const key of ['title', 'description']) {
    if (!new RegExp(`^${key}:\\s*\\S`, 'm').test(frontmatter)) errors.push(`${rel}: missing ${key}`);
  }
  const prose = body.replace(/```[\s\S]*?```/g, '');
  const first = prose
    .split('\n')
    .map((line) => line.trim())
    .find((line) => line && !line.startsWith('import ') && !line.startsWith('export '));
  if (first && /^#\s+\S/.test(first)) errors.push(`${rel}: body starts with an H1`);

  const anchors = new Set();
  for (const heading of prose.matchAll(/^#{2,6}\s+(.+?)\s*$/gm)) anchors.add(slug(heading[1]));
  for (const id of prose.matchAll(/\bid="([^"]+)"/g)) anchors.add(id[1]);
  pages.set(urlOf(file), { rel, prose, anchors });
}

for (const [url, page] of pages) {
  for (const link of page.prose.matchAll(/(?:\]\(|href=")(\/docs[^)"\s]*)/g)) {
    const [target, fragment] = link[1].split('#');
    const dest = pages.get(target.replace(/\/$/, ''));
    if (!dest) errors.push(`${page.rel}: broken link ${link[1]}`);
    else if (fragment && !dest.anchors.has(fragment))
      errors.push(`${page.rel}: missing heading #${fragment} on ${target}`);
  }
  for (const link of page.prose.matchAll(/\]\(#([^)\s]+)\)/g)) {
    if (!page.anchors.has(link[1])) errors.push(`${page.rel}: missing heading #${link[1]} on ${url}`);
  }
}

for (const section of manifest.sections) {
  if (!pages.has(`/docs/${section.slug}`)) errors.push(`manifest: no index page for ${section.slug}`);
}

for (const file of files.filter((f) => path.basename(f) === 'meta.json')) {
  const dir = path.dirname(file);
  const meta = JSON.parse(fs.readFileSync(file, 'utf8'));
  for (const entry of meta.pages ?? []) {
    if (entry.startsWith('---')) continue;
    const exists =
      fs.existsSync(path.join(dir, `${entry}.mdx`)) || fs.existsSync(path.join(dir, entry));
    if (!exists) errors.push(`${path.relative(root, file)}: no page for "${entry}"`);
  }
  const listed = new Set(meta.pages ?? []);
  for (const name of fs.readdirSync(dir)) {
    if (!name.endsWith('.mdx') || name === 'index.mdx') continue;
    if (dir !== docsRoot && !listed.has(name.replace(/\.mdx$/, '')))
      errors.push(`${path.relative(root, file)}: ${name} is not listed in pages`);
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  console.error(`\n${errors.length} content problem(s).`);
  process.exit(1);
}
console.log(`Checked ${pages.size} pages: frontmatter, headings, navigation, links, and fragments.`);
