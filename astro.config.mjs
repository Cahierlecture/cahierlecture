import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { createMarkdownSecurityPlugin } from './src/utils/markdown-security';
import { siteConfig } from './src/site';

const site = process.env.PUBLIC_SITE_URL || 'https://cahierlecture.netlify.app';

// Aucun sitemap n’est exposé pendant la prévisualisation. En production, ce
// filtre devra être revu avec les validations et les métadonnées noindex.
const integrations = siteConfig.demoMode ? [] : [
  sitemap({
    filter: (page) => {
      const pathname = new URL(page).pathname.replace(/\/+$/, '') || '/';
      const excluded = new Set(['/recherche', '/contact', '/merci', '/404', '/avis', '/listes', '/auto-editions', '/prive', '/statistiques', '/defis', '/mapmonde']);
      const filteredLibrary = /^\/bibliotheque\/(avis|maisons|sagas|coups-de-coeur|polar|ambiance-sombre)(\/|$)/.test(pathname);
      return !excluded.has(pathname)
        && !filteredLibrary
        && !pathname.startsWith('/social/')
        && !/^\/avis\/page\/\d+$/.test(pathname)
        && !/\/page\/1$/.test(pathname);
    },
  }),
];

export default defineConfig({
  site,
  integrations,
  markdown: {
    processor: satteri({
      features: { rawHtml: false },
      hastPlugins: [createMarkdownSecurityPlugin()],
    }),
  },
  build: {
    format: 'directory',
  },
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
});
