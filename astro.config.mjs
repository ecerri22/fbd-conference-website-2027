// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
//
// WHERE THE SITE LIVES
// Now: GitHub Pages project site → https://ecerri22.github.io/fbd-conference-website-2027/
//
// To move to the custom domain fblconferences.info:
//   1. site: 'https://fblconferences.info'
//   2. delete the "base" line
//   3. add the file public/CNAME containing one line: fblconferences.info
// Nothing else in the code has to change: every link goes through src/lib/url.ts,
// which reads the base from here.
export default defineConfig({
  site: 'https://ecerri22.github.io',
  base: '/fbd-conference-website-2027',
});
