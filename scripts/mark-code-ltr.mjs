#!/usr/bin/env node
/**
 * Ensure Markdown code stays LTR in the static HTML, including Persian RTL pages.
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const distDir = path.resolve('dist');

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else if (entry.name.endsWith('.html')) files.push(full);
  }
  return files;
}

function markCode(html) {
  return html
    .replace(/<pre(?![^>]*\bdir=)/g, '<pre dir="ltr"')
    .replace(/<code(?![^>]*\bdir=)/g, '<code dir="ltr"');
}

const files = await walk(distDir);
for (const file of files) {
  const html = await readFile(file, 'utf8');
  const next = markCode(html);
  if (next !== html) await writeFile(file, next);
}

console.log(`Marked code as dir="ltr" in ${files.length} HTML files.`);
