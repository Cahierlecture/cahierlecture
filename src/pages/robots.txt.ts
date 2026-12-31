import type { APIRoute } from 'astro';
import { siteConfig } from '../site';

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://cahierlecture.netlify.app');
  const rules = siteConfig.demoMode
    ? 'User-agent: *\nDisallow: /'
    : 'User-agent: *\nDisallow: /prive\nDisallow: /statistiques\nDisallow: /defis\nDisallow: /mapmonde\nAllow: /';
  const sitemap = siteConfig.demoMode ? '' : `\nSitemap: ${new URL('/sitemap-index.xml', base).href}\n`;
  return new Response(`${rules}\n${sitemap}`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
