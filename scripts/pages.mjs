import { mkdirSync, readFileSync, writeFileSync, appendFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

function productionOrigin() {
  const { SITE_ORIGIN, CF_PAGES_BRANCH, CF_PAGES } = process.env;
  // Configure SITE_ORIGIN only in the production environment.
  if (!SITE_ORIGIN || ((CF_PAGES || CF_PAGES_BRANCH) && CF_PAGES_BRANCH !== 'main')) return '';
  const url = new URL(SITE_ORIGIN);
  if (url.protocol !== 'https:' || url.origin !== SITE_ORIGIN || url.port ||
      !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.pages\.dev$/.test(url.hostname)) {
    throw new Error('SITE_ORIGIN must be the assigned HTTPS Pages origin without a trailing slash');
  }
  return url.origin;
}

const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

export function writePages(dir, projects) {
  const origin = productionOrigin();
  const template = readFileSync(join(dir, 'index.html'), 'utf8');
  const routes = [
    ['/', 'Think Weird! Build Real.', 'Engineering, research, and experimental ideas.'],
    ['/about', 'About', 'Adityaraj Gupta on engineering, research and testing ideas.'],
    ['/archive', 'Archive', 'Browse the portfolio by project and discipline.'],
    ['/lab', 'Research lab', 'Explore the visual effect of adding two sine waves.'],
    ['/contact', 'Get in touch', 'Find Adityaraj Gupta on GitHub and ask questions about a project.'],
    ...projects.map(p => ['/archive/' + p.title.toLowerCase(), p.title, p.description]),
    ['/clubhouse', 'Clubhouse', 'Explore the arcade, stickers and Rad Dog’s den.', false],
    ['/404', 'Page not found', 'Return to the homepage or project archive.', false],
  ];
  const urls = [];
  for (const [path, label, description, indexable = true] of routes) {
    const title = escape(label + ' — Adityaraj Gupta');
    const summary = escape(description);
    const url = origin && path !== '/404' ? origin + path : '';
    const allow = origin && indexable;
    if (allow) urls.push(url);
    const tags = [
      `<title>${title}</title>`,
      `<meta name="description" content="${summary}">`,
      `<meta name="robots" content="${allow ? 'index,follow' : 'noindex,follow'}">`,
      '<meta property="og:type" content="website">',
      `<meta property="og:title" content="${title}">`,
      `<meta property="og:description" content="${summary}">`,
      '<meta name="twitter:card" content="summary">',
      `<meta name="twitter:title" content="${title}">`,
      `<meta name="twitter:description" content="${summary}">`,
    ];
    if (url) tags.push(`<link rel="canonical" href="${url}">`, `<meta property="og:url" content="${url}">`);
    const html = template.replace(/<meta\s+name="description"[^>]*>/, '')
      .replace(/<title>[^<]*<\/title>/, () => tags.join('\n    '));
    const file = join(dir, path === '/' ? 'index.html' : path.slice(1) + '.html');
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, html);
  }

  // Keep preview URLs crawlable so clients can see noindex. Access is configured at the host.
  const rules = origin ? ['/clubhouse', '/404'] : ['/*'];
  for (const rule of rules) {
    appendFileSync(join(dir, '_headers'), `\n${rule}\n  X-Robots-Tag: noindex, follow\n`);
  }
  writeFileSync(join(dir, 'robots.txt'), 'User-agent: *\nAllow: /\n' +
    (origin ? `Sitemap: ${origin}/sitemap.xml\n` : ''));
  if (origin) {
    const entries = urls.map(url => `  <url><loc>${url}</loc></url>`).join('\n');
    writeFileSync(join(dir, 'sitemap.xml'),
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`);
  }
}
