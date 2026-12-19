#!/usr/bin/env node
/**
 * Crawl the static `dist/` output and fail if an internal href/src is missing.
 */
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const distDir = path.resolve('dist');
const basePath = normalizeBase(process.env.BASE_PATH || '/');

function normalizeBase(value) {
  if (!value || value === '/') return '/';
  return `/${value.replace(/^\/|\/$/g, '')}/`;
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else {
      files.push(full);
    }
  }
  return files;
}

function extractRefs(html) {
  const refs = [];
  const pattern = /\s(?:href|src)=["']([^"']+)["']/gi;
  let match;
  while ((match = pattern.exec(html))) {
    refs.push(match[1]);
  }
  return refs;
}

function isExternal(ref) {
  return (
    ref.startsWith('http://') ||
    ref.startsWith('https://') ||
    ref.startsWith('mailto:') ||
    ref.startsWith('tel:') ||
    ref.startsWith('data:') ||
    ref.startsWith('javascript:')
  );
}

function stripBase(urlPath) {
  if (basePath === '/') return urlPath;
  if (urlPath === basePath.slice(0, -1) || urlPath === basePath) return '/';
  if (urlPath.startsWith(basePath)) {
    return `/${urlPath.slice(basePath.length)}`;
  }
  return urlPath;
}

async function exists(filePath) {
  try {
    const info = await stat(filePath);
    return info.isFile() || info.isDirectory();
  } catch {
    return false;
  }
}

async function resolveInternal(fromFile, ref) {
  const cleaned = ref.split('#')[0].split('?')[0];
  if (!cleaned) return true;

  let urlPath;
  if (cleaned.startsWith('/')) {
    urlPath = stripBase(cleaned);
  } else {
    const fromDir = path.dirname(fromFile);
    const resolved = path.normalize(path.join(fromDir, cleaned));
    urlPath = `/${path.relative(distDir, resolved).replaceAll('\\', '/')}`;
  }

  const candidates = [];
  const relative = urlPath.replace(/^\//, '');
  if (urlPath.endsWith('/')) {
    candidates.push(path.join(distDir, relative, 'index.html'));
  } else if (path.extname(urlPath)) {
    candidates.push(path.join(distDir, relative));
  } else {
    candidates.push(path.join(distDir, relative));
    candidates.push(path.join(distDir, relative, 'index.html'));
    candidates.push(path.join(distDir, `${relative}.html`));
  }

  for (const candidate of candidates) {
    if (await exists(candidate)) return true;
  }
  return false;
}

const files = (await walk(distDir)).filter((file) => file.endsWith('.html'));
const broken = [];

for (const file of files) {
  const html = await readFile(file, 'utf8');
  for (const ref of extractRefs(html)) {
    if (isExternal(ref) || ref.startsWith('#')) continue;
    const ok = await resolveInternal(file, ref);
    if (!ok) {
      broken.push(`${path.relative(distDir, file)} -> ${ref}`);
    }
  }
}

if (broken.length > 0) {
  console.error(`Broken internal links (${broken.length}):`);
  for (const item of broken) console.error(`  ${item}`);
  process.exit(1);
}

console.log(`Checked ${files.length} HTML files. No broken internal links.`);
