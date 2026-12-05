// Turns a site path like "/about" or "/images/partners/cit.png" into the real URL,
// adding the base path the site is served under (astro.config.mjs → "base").
//
//   GitHub Pages (now):  url('/about') → '/fbd-conference-website-2027/about'
//   Custom domain:       url('/about') → '/about'
//
// Data files (src/data/*.json, src/content/editions/*.json) always use plain paths starting
// with "/", so nothing in them has to change when the site moves.
// External links, e-mail/phone links and in-page anchors ("#tracks") are returned unchanged.
const base = import.meta.env.BASE_URL.replace(/\/+$/, ''); // '' or '/fbd-conference-website-2027'

export function url(path: string): string {
  if (!path || /^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(path)) return path;
  return `${base}/${path.replace(/^\/+/, '')}`;
}

/** True when `href` (a site path such as "/gallery") is the current page or a page inside it. */
export function isCurrent(currentPath: string, href: string): boolean {
  const target = url(href).replace(/\/+$/, '');
  const current = currentPath.replace(/\/+$/, '');
  return target !== '' && target !== base ? current === target || current.startsWith(`${target}/`) : current === target;
}
