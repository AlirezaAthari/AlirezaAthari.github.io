#!/usr/bin/env node
/**
 * Wrap Latin tech terms in Persian page text so punctuation does not jump in RTL.
 * Only touches text nodes on pages whose <html> tag is lang="fa".
 * Leaves tags, attributes, code, scripts, and styles unchanged.
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const distDir = path.resolve('dist');
const latinPhrase =
  /(?<!\u2066)@?[A-Za-z][A-Za-z0-9+.#/_@:-]*(?:[ \t]+@?[A-Za-z][A-Za-z0-9+.#/_@:-]*)*/g;
const skipTags = new Set(['pre', 'code', 'script', 'style']);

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

function isolateText(text) {
  if (text.includes('\u2066')) return text;
  return text.replace(latinPhrase, (match) => `\u2066${match}\u2069`);
}

function isolateHtml(html) {
  let out = '';
  let i = 0;
  let skipDepth = 0;

  while (i < html.length) {
    if (html[i] === '<') {
      const end = html.indexOf('>', i);
      if (end === -1) {
        out += html.slice(i);
        break;
      }
      const tag = html.slice(i, end + 1);
      out += tag;

      const nameMatch = tag.match(/^<\/?\s*([a-zA-Z0-9]+)/);
      const name = nameMatch?.[1]?.toLowerCase();
      const closing = /^<\//.test(tag);
      const selfClosing = /\/>$/.test(tag);
      if (name && skipTags.has(name)) {
        if (closing) skipDepth = Math.max(0, skipDepth - 1);
        else if (!selfClosing) skipDepth += 1;
      }

      i = end + 1;
      continue;
    }

    const next = html.indexOf('<', i);
    const text = html.slice(i, next === -1 ? html.length : next);
    out += skipDepth > 0 ? text : isolateText(text);
    i = next === -1 ? html.length : next;
  }

  return out;
}

const files = await walk(distDir);
let updated = 0;

for (const file of files) {
  const html = await readFile(file, 'utf8');
  if (!/<html\b[^>]*\blang="fa"/.test(html)) continue;
  const next = isolateHtml(html);
  if (next !== html) {
    await writeFile(file, next);
    updated += 1;
  }
}

console.log(`Isolated Latin terms in ${updated} Persian HTML files.`);
