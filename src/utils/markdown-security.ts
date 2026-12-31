import { defineHastPlugin, type HastRaw, type HastVisitorContext } from 'satteri';
import type { Element } from 'hast';

/**
 * URL autorisées dans le Markdown éditorial. Les chemins relatifs sont
 * conservés pour les images locales ; les schémas actifs et les URL
 * protocol-relatives sont refusés.
 */
export function safeMarkdownUrl(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const url = value.trim();
  if (!url || url.length > 2000 || /[\u0000-\u001f\u007f\\]/.test(url)) return null;
  if (url.startsWith('//')) return null;

  try {
    const parsed = new URL(url, 'https://cahierlecture.invalid');
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    // Exiger // pour une URL absolue évite les formes ambiguës comme
    // `https:javascript:...`. Les chemins relatifs restent acceptés.
    if (/^[a-z][a-z0-9+.-]*:/i.test(url) && !/^https?:\/\//i.test(url)) return null;
    return url;
  } catch {
    return null;
  }
}

/**
 * Plugin HAST Sätteri appliqué avant le rendu Astro. Le HTML brut est converti
 * en texte, les éléments actifs sont supprimés et les URL sont filtrées.
 * La validation de contenu reste une seconde barrière, pas l'unique défense.
 */
export function createMarkdownSecurityPlugin() {
  const dangerousTags = [
    'script', 'style', 'iframe', 'object', 'embed', 'form', 'input', 'button',
    'textarea', 'select', 'option', 'link', 'meta', 'base', 'svg', 'math',
  ];

  const cleanProperties = (node: Element, ctx: HastVisitorContext) => {
    const properties = node.properties ?? {};
    for (const key of Object.keys(properties)) {
      const normalized = key.toLowerCase();
      if (normalized.startsWith('on') || ['srcdoc', 'style', 'http-equiv'].includes(normalized)) {
        ctx.setProperty(node, key, null);
      }
    }

    if (node.tagName === 'a') {
      const href = safeMarkdownUrl(properties.href);
      ctx.setProperty(node, 'href', href);
      if (href && /^https?:\/\//i.test(href)) {
        ctx.setProperty(node, 'target', '_blank');
        ctx.setProperty(node, 'rel', 'noopener noreferrer nofollow');
      } else {
        ctx.setProperty(node, 'target', null);
        ctx.setProperty(node, 'rel', null);
      }
    }

    if (node.tagName === 'img') {
      const src = safeMarkdownUrl(properties.src);
      ctx.setProperty(node, 'src', src);
      ctx.setProperty(node, 'srcset', null);
      ctx.setProperty(node, 'loading', 'lazy');
      ctx.setProperty(node, 'decoding', 'async');
      if (!src) ctx.removeNode(node);
    }
  };

  return defineHastPlugin({
    name: 'cahierlecture-markdown-security',
    raw(node: HastRaw, ctx: HastVisitorContext) {
      // Ne pas suppresser silencieusement : le texte échappé reste visible
      // pour que l’auteur puisse le réécrire en Markdown sûr.
      ctx.replaceNode(node, { type: 'text', value: node.value });
    },
    element: [
      {
        filter: dangerousTags,
        visit(node: Element, ctx: HastVisitorContext) {
          ctx.removeNode(node);
        },
      },
      {
        filter: ['a', 'img'],
        visit(node: Element, ctx: HastVisitorContext) {
          cleanProperties(node, ctx);
        },
      },
    ],
  });
}
