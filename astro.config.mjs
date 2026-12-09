// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
//
// WHERE THE SITE LIVES
// Custom domain https://fblconferences.info, served by GitHub Pages
// (the domain is set in public/CNAME). The site sits at the root of the domain, so there is no "base".
// Every link goes through src/lib/url.ts, which reads the base from here: if the site ever moves
// back under a sub-path, add base: '/that-path' and nothing else has to change.
export default defineConfig({
  site: 'https://fblconferences.info',
});
