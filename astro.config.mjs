// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages serves a project repo at https://<user>.github.io/<repo>/
// and a user repo (<user>.github.io) at the root. The deploy workflow sets
// SITE and BASE_PATH automatically, so this works for either without edits.
export default defineConfig({
  site: process.env.SITE || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
});
