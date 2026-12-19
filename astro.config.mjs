import { defineConfig } from 'astro/config';

/**
 * GitHub Pages user site: https://alirezaathari.github.io
 * Served at the domain root, so `base` stays `/`.
 * SITE_URL / BASE_PATH can still override these defaults in CI.
 */
const site = process.env.SITE_URL || 'https://alirezaathari.github.io';
const rawBase = process.env.BASE_PATH || '/';
const normalizedBase = rawBase === '/' ? '/' : `/${rawBase.replace(/^\/|\/$/g, '')}/`;

export default defineConfig({
  site,
  base: normalizedBase,
  trailingSlash: 'always',
  output: 'static',
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      defaultColor: false,
      wrap: true,
    },
  },
});
