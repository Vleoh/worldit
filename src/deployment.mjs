export const siteOrigin = 'https://worldit.ar';

export function canonicalFor(path, environment = process.env.VERCEL_ENV) {
  return path && environment === 'production' ? `${siteOrigin}${path}` : null;
}

export function crawlerFiles(paths, environment = process.env.VERCEL_ENV) {
  if (environment !== 'production') return { 'robots.txt': 'User-agent: *\nDisallow: /\n' };

  return {
    'robots.txt': `User-agent: *\nAllow: /\nSitemap: ${siteOrigin}/sitemap.xml\n`,
    'sitemap.xml': `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((path) => `  <url><loc>${canonicalFor(path, environment)}</loc></url>`).join('\n')}\n</urlset>\n`,
  };
}
