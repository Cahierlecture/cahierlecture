// Netlify Function — sauvegarde du contenu depuis l'interface d'administration
// Format API v2 (Request/Response Web standards)
// Reçoit les données du formulaire, met à jour le fichier, commit sur GitHub.
//
// Variables d'environnement requises :
//   GITHUB_TOKEN    — token personnel GitHub avec droit d'écriture sur le repo
//   GITHUB_REPO     — ex. "marine/cahierlecture"
//   GITHUB_BRANCH   — ex. "main" (défaut: main)
//   ADMIN_PASSWORD  — mot de passe pour accéder à l'administration

const GITHUB_API = 'https://api.github.com';

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

// Vérifier que le mot de passe admin est correct
function isAuthorized(req) {
  const adminPassword = process.env.ADMIN_PASSWORD || '';
  if (!adminPassword) return false;
  const providedPassword = req.headers.get('x-admin-password') || '';
  return providedPassword === adminPassword;
}

// Échapper une valeur pour le frontmatter YAML
function yamlStr(value) {
  if (value === null || value === undefined || value === '') return null;
  const s = String(value);
  if (/^[a-z0-9-]+$/.test(s)) return s;
  return '"' + s.replace(/"/g, '\\"') + '"';
}

function yamlList(items, indent = '  ') {
  if (!items || !items.length) return null;
  return items.map((i) => indent + '- ' + yamlStr(i)).join('\n');
}

// Construire le bloc YAML "reading:" à partir des données du formulaire
function buildReadingYaml(reading, indent = '  ') {
  if (!reading) return '';
  const lines = [];
  const pad = indent;

  if (reading.inOwnerLibrary !== undefined) lines.push(`${pad}inOwnerLibrary: ${reading.inOwnerLibrary}`);
  if (reading.progress !== undefined && reading.progress !== '') lines.push(`${pad}progress: ${reading.progress}`);
  if (reading.currentPage !== undefined && reading.currentPage !== '') lines.push(`${pad}currentPage: ${reading.currentPage}`);
  if (reading.myRating !== undefined && reading.myRating !== '') lines.push(`${pad}myRating: ${reading.myRating}`);
  if (reading.dateDebut) lines.push(`${pad}dateDebut: '${reading.dateDebut}'`);
  if (reading.dateLecture) lines.push(`${pad}dateLecture: '${reading.dateLecture}'`);
  if (reading.rediscover) lines.push(`${pad}rediscover: ${reading.rediscover}`);
  if (reading.emotions?.length) { lines.push(`${pad}emotions:`); lines.push(yamlList(reading.emotions, pad + '  ')); }
  if (reading.rythme) lines.push(`${pad}rythme: ${yamlStr(reading.rythme)}`);
  if (reading.ambianceLecture) lines.push(`${pad}ambianceLecture: ${yamlStr(reading.ambianceLecture)}`);
  if (reading.boisson) lines.push(`${pad}boisson: ${yamlStr(reading.boisson)}`);
  if (reading.triggers?.length) { lines.push(`${pad}triggers:`); lines.push(yamlList(reading.triggers, pad + '  ')); }
  if (reading.univers?.length) { lines.push(`${pad}univers:`); lines.push(yamlList(reading.univers, pad + '  ')); }
  if (reading.structure?.length) { lines.push(`${pad}structure:`); lines.push(yamlList(reading.structure, pad + '  ')); }
  if (reading.personnages?.length) { lines.push(`${pad}personnages:`); lines.push(yamlList(reading.personnages, pad + '  ')); }
  if (reading.themes) lines.push(`${pad}themes: ${yamlStr(reading.themes)}`);
  if (reading.lieuLecture) lines.push(`${pad}lieuLecture: ${yamlStr(reading.lieuLecture)}`);
  if (reading.musiqueLecture) lines.push(`${pad}musiqueLecture: ${yamlStr(reading.musiqueLecture)}`);
  if (reading.citation) lines.push(`${pad}citation: ${yamlStr(reading.citation)}`);
  if (reading.anecdote) {
    lines.push(`${pad}anecdote: |-`);
    reading.anecdote.split('\n').forEach((l) => lines.push(`${pad}  ${l}`));
  }
  if (reading.luEnUnJour) lines.push(`${pad}luEnUnJour: true`);
  if (reading.nuitBlanche) lines.push(`${pad}nuitBlanche: true`);
  if (reading.enLC) lines.push(`${pad}enLC: true`);
  if (reading.servicePresse) lines.push(`${pad}servicePresse: true`);
  if (reading.relecture) lines.push(`${pad}relecture: true`);
  if (reading.ambianceRoman) lines.push(`${pad}ambianceRoman: ${yamlStr(reading.ambianceRoman)}`);
  if (reading.pays) lines.push(`${pad}pays: ${yamlStr(reading.pays)}`);
  if (reading.periode) lines.push(`${pad}periode: ${yamlStr(reading.periode)}`);
  if (reading.lieux) lines.push(`${pad}lieux: ${yamlStr(reading.lieux)}`);
  if (reading.prix) lines.push(`${pad}prix: ${yamlStr(reading.prix)}`);
  if (reading.nationalite) lines.push(`${pad}nationalite: ${yamlStr(reading.nationalite)}`);
  if (reading.difficulte) lines.push(`${pad}difficulte: ${reading.difficulte}`);
  if (reading.violence) lines.push(`${pad}violence: ${reading.violence}`);
  if (reading.romance) lines.push(`${pad}romance: ${reading.romance}`);
  if (reading.rythmeRoman) lines.push(`${pad}rythmeRoman: ${yamlStr(reading.rythmeRoman)}`);
  if (reading.subRatings && Object.keys(reading.subRatings).length > 0) {
    lines.push(`${pad}subRatings:`);
    for (const [key, val] of Object.entries(reading.subRatings)) {
      if (val) lines.push(`${pad}  ${key}: ${val}`);
    }
  }

  return lines.length ? lines.join('\n') : '';
}

// Construire le frontmatter + corps Markdown pour un NOUVEAU livre
function buildBookMarkdown(data) {
  const lines = ['---'];
  lines.push(`id: ${yamlStr(data.id || 'cms' + Date.now().toString(36))}`);
  if (data.legacyId) lines.push(`legacyId: ${yamlStr(data.legacyId)}`);
  lines.push(`title: ${yamlStr(data.title)}`);
  lines.push(`slug: ${yamlStr(data.slug)}`);
  lines.push('aliases: []');
  lines.push('mergedIds: []');
  lines.push(`authorId: ${yamlStr(data.authorId)}`);
  if (data.year) lines.push(`year: ${data.year}`);
  if (data.genres?.length) {
    lines.push('genres:');
    lines.push(yamlList(data.genres));
  }
  if (data.cover) lines.push(`cover: ${yamlStr(data.cover)}`);
  if (data.summary) {
    lines.push('summary: |-');
    data.summary.split('\n').forEach((l) => lines.push('  ' + l));
  }
  if (data.publisher) lines.push(`publisher: ${yamlStr(data.publisher)}`);
  lines.push(`status: ${yamlStr(data.status || 'to-discover')}`);

  const readingYaml = buildReadingYaml(data.reading);
  if (readingYaml) {
    lines.push('reading:');
    lines.push(readingYaml);
  }

  if (data.saga?.name) {
    lines.push('saga:');
    lines.push(`  name: ${yamlStr(data.saga.name)}`);
    if (data.saga.tome) lines.push(`  tome: ${yamlStr(data.saga.tome)}`);
    if (data.saga.total) lines.push(`  total: ${yamlStr(data.saga.total)}`);
    if (data.saga.status) lines.push(`  status: ${yamlStr(data.saga.status)}`);
  }

  lines.push(`autoEdited: ${data.autoEdited || false}`);
  lines.push(`featured: ${data.featured || false}`);
  lines.push(`adaptation: ${data.adaptation || false}`);
  if (data.ambience) lines.push(`ambience: ${yamlStr(data.ambience)}`);
  lines.push('demo: false');
  lines.push('---');
  lines.push('');

  return lines.join('\n');
}

// Mettre à jour le bloc "reading:" et les champs scalaires (status, autoEdited) dans un fichier existant
function mergeReadingIntoExisting(existingContent, reading, newStatus, autoEdited) {
  const readingYaml = buildReadingYaml(reading);

  const match = existingContent.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return existingContent;

  const [, frontmatter, body] = match;
  const fmLines = frontmatter.split('\n');

  // --- Mettre à jour le status si fourni ---
  if (newStatus) {
    const statusIdx = fmLines.findIndex((l) => /^status:/.test(l));
    if (statusIdx !== -1) {
      fmLines[statusIdx] = `status: ${yamlStr(newStatus)}`;
    } else {
      fmLines.push(`status: ${yamlStr(newStatus)}`);
    }
  }

  // --- Mettre à jour autoEdited si fourni ---
  if (autoEdited !== undefined) {
    const autoEditedIdx = fmLines.findIndex((l) => /^autoEdited:/.test(l));
    if (autoEditedIdx !== -1) {
      fmLines[autoEditedIdx] = `autoEdited: ${autoEdited}`;
    } else {
      // Insérer avant demo:
      const demoIdx = fmLines.findIndex((l) => /^demo:/.test(l));
      const insertAt = demoIdx !== -1 ? demoIdx : fmLines.length;
      fmLines.splice(insertAt, 0, `autoEdited: ${autoEdited}`);
    }
  }

  if (!readingYaml) {
    return '---\n' + fmLines.join('\n') + '\n---\n' + body;
  }

  const readingStart = fmLines.findIndex((l) => /^reading:/.test(l));
  let readingEnd = -1;
  if (readingStart !== -1) {
    for (let i = readingStart + 1; i < fmLines.length; i++) {
      if (/^[a-zA-Z]/.test(fmLines[i])) { readingEnd = i; break; }
    }
    if (readingEnd === -1) readingEnd = fmLines.length;
  }

  const newReadingLines = ['reading:', ...readingYaml.split('\n')];

  let newFmLines;
  if (readingStart !== -1) {
    newFmLines = [
      ...fmLines.slice(0, readingStart),
      ...newReadingLines,
      ...fmLines.slice(readingEnd),
    ];
  } else {
    const demoIdx = fmLines.findIndex((l) => /^demo:/.test(l));
    const insertAt = demoIdx !== -1 ? demoIdx : fmLines.length;
    newFmLines = [
      ...fmLines.slice(0, insertAt),
      ...newReadingLines,
      ...fmLines.slice(insertAt),
    ];
  }

  return '---\n' + newFmLines.join('\n') + '\n---\n' + body;
}

// Construire le Markdown pour un avis
function buildReviewMarkdown(data) {
  const lines = ['---'];
  lines.push(`id: ${yamlStr(data.id || 'avis' + Date.now().toString(36))}`);
  lines.push(`bookId: ${yamlStr(data.bookId)}`);
  lines.push(`slug: ${yamlStr(data.slug)}`);
  lines.push('aliases: []');
  if (data.title) lines.push(`title: ${yamlStr(data.title)}`);
  if (data.rating) lines.push(`rating: ${data.rating}`);
  if (data.readAt) lines.push(`readAt: '${data.readAt}'`);
  if (data.publishedAt) lines.push(`publishedAt: '${data.publishedAt}'`);
  lines.push(`format: ${yamlStr(data.format || 'inconnu')}`);
  lines.push(`draft: ${data.draft || false}`);
  lines.push(`featured: ${data.featured || false}`);
  lines.push('demo: false');
  lines.push('---');
  lines.push('');
  lines.push(data.body || '');
  return lines.join('\n');
}

// --- Helpers GitHub API ---

function githubRequest(path, options = {}) {
  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPO;
  if (!token || !repo) throw new Error('GITHUB_TOKEN ou GITHUB_REPO manquant');

  return fetch(`${GITHUB_API}${path}`, {
    ...options,
    headers: {
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/vnd.github+json',
      'Content-Type': 'application/json',
      'X-GitHub-Api-Version': '2022-11-28',
      ...options.headers,
    },
  });
}

async function getFile(filePath) {
  const branch = process.env.GITHUB_BRANCH || 'main';
  const res = await githubRequest(`/repos/${process.env.GITHUB_REPO}/contents/${filePath}?ref=${branch}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`GitHub API error ${res.status}`);
  const data = await res.json();
  return {
    sha: data.sha,
    content: Buffer.from(data.content, 'base64').toString('utf-8'),
  };
}

async function commitFile(filePath, content, message, sha) {
  const branch = process.env.GITHUB_BRANCH || 'main';
  const encoded = Buffer.from(content, 'utf-8').toString('base64');

  const body = { message, content: encoded, branch };
  if (sha) body.sha = sha;

  const res = await githubRequest(`/repos/${process.env.GITHUB_REPO}/contents/${filePath}`, {
    method: 'PUT',
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`GitHub API error ${res.status}: ${err}`);
  }
  return res.json();
}

// --- Point d'entrée (format API v2 : Request → Response) ---

export default async (req) => {
  // CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response('', {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type, X-Admin-Password',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
      },
    });
  }

  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Méthode non autorisée' }, 405);
  }

  if (!isAuthorized(req)) {
    return jsonResponse({ error: 'Mot de passe incorrect.' }, 401);
  }

  let data;
  try {
    data = await req.json();
  } catch {
    return jsonResponse({ error: 'Corps de requête invalide' }, 400);
  }

  const { type } = data;

  try {
    if (type === 'book') {
      const slug = data.slug || data.title?.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80);
      if (!slug) return jsonResponse({ error: 'Slug requis' }, 400);
      const filePath = `src/content/books/${slug}.md`;
      const existing = await getFile(filePath);

      let markdown;
      let action;
      if (existing && data.reading && !data.authorId) {
        markdown = mergeReadingIntoExisting(existing.content, data.reading, data.status, data.autoEdited);
        action = 'mis à jour';
      } else if (existing) {
        markdown = buildBookMarkdown({ ...data, slug });
        action = 'mis à jour';
      } else {
        markdown = buildBookMarkdown({ ...data, slug });
        action = 'ajouté';
      }

      await commitFile(filePath, markdown, `📚 ${action === 'ajouté' ? 'Ajout' : 'Mise à jour'} : ${data.title || slug}`, existing?.sha);
      return jsonResponse({ ok: true, slug, message: `Livre "${data.title || slug}" ${action} ! Le site se reconstruit…` });
    }

    if (type === 'review') {
      const slug = data.slug || `avis-${Date.now().toString(36)}`;
      const filePath = `src/content/reviews/${slug}.md`;
      const existing = await getFile(filePath);
      const markdown = buildReviewMarkdown({ ...data, slug });
      await commitFile(filePath, markdown, `📝 Avis : ${data.title || slug}`, existing?.sha);
      return jsonResponse({ ok: true, slug, message: 'Avis publié ! Le site se reconstruit…' });
    }

    if (type === 'lists') {
      const filePath = 'src/data/admin-lists.json';
      const existing = await getFile(filePath);
      const content = JSON.stringify({ lists: data.lists || [] }, null, 2) + '\n';
      await commitFile(filePath, content, '📋 Mise à jour des listes personnelles', existing?.sha);
      return jsonResponse({ ok: true, message: 'Listes sauvegardées !' });
    }

    if (type === 'selection') {
      const { action, slug } = data;
      const filePath = `src/content/selections/${slug}.md`;
      const existing = await getFile(filePath);

      if (action === 'delete') {
        // Suppression : on commit un fichier vide avec un message de suppression
        // (l'API GitHub contents ne supporte pas DELETE directement via PUT)
        return jsonResponse({ error: 'Suppression non supportée — supprime le fichier manuellement sur GitHub' }, 400);
      }

      // Construire le Markdown de la sélection
      const lines = ['---'];
      lines.push(`title: ${yamlStr(data.title)}`);
      lines.push(`slug: ${yamlStr(slug)}`);
      lines.push(`description: ${yamlStr(data.description)}`);
      if (data.intro) {
        lines.push('intro: |-');
        data.intro.split('\n').forEach((l) => lines.push('  ' + l));
      }
      if (data.criteria) {
        lines.push('criteria: |-');
        data.criteria.split('\n').forEach((l) => lines.push('  ' + l));
      }
      if (data.books?.length) {
        lines.push('books:');
        for (const b of data.books) {
          lines.push(`  - bookId: ${yamlStr(b.bookId)}`);
          if (b.note) {
            lines.push('    note: |-');
            b.note.split('\n').forEach((l) => lines.push('      ' + l));
          }
        }
      } else {
        lines.push('books: []');
      }
      lines.push(`order: ${data.order || 0}`);
      lines.push(`featured: ${data.featured || false}`);
      lines.push(`draft: ${data.draft || false}`);
      lines.push('demo: false');
      lines.push('---');
      lines.push('');

      const markdown = lines.join('\n');
      await commitFile(filePath, markdown, `📑 Sélection : ${data.title}`, existing?.sha);
      return jsonResponse({ ok: true, slug, message: `Sélection "${data.title}" enregistrée !` });
    }

    if (type === 'author') {
      const { slug } = data;
      const filePath = `src/content/authors/${slug}.md`;
      const existing = await getFile(filePath);
      if (!existing) return jsonResponse({ error: 'Auteur introuvable' }, 404);

      // Préserver les champs existants non modifiés en parsant le frontmatter actuel
      const match = existing.content.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
      if (!match) return jsonResponse({ error: 'Frontmatter invalide' }, 400);
      const [, frontmatter, body] = match;
      const fmLines = frontmatter.split('\n');

      // Helper pour mettre à jour ou ajouter une clé
      function upsert(key, value) {
        const idx = fmLines.findIndex((l) => l.startsWith(`${key}:`));
        if (value === undefined || value === null || value === '') {
          if (idx !== -1) fmLines.splice(idx, 1);
        } else if (idx !== -1) {
          fmLines[idx] = `${key}: ${value}`;
        } else {
          fmLines.push(`${key}: ${value}`);
        }
      }

      upsert('bio', data.bio ? `|-\n${data.bio.split('\n').map((l) => '  ' + l).join('\n')}` : '');
      upsert('nationality', data.nationality ? yamlStr(data.nationality) : '');
      upsert('literaryUniverse', data.literaryUniverse ? `|-\n${data.literaryUniverse.split('\n').map((l) => '  ' + l).join('\n')}` : '');
      upsert('favoriteBookId', data.favoriteBookId ? yamlStr(data.favoriteBookId) : '');

      // wantToDiscover : liste YAML
      const wdIdx = fmLines.findIndex((l) => l.startsWith('wantToDiscover:'));
      if (wdIdx !== -1) {
        // Supprimer l'ancien bloc
        let end = wdIdx + 1;
        while (end < fmLines.length && /^\s/.test(fmLines[end])) end++;
        fmLines.splice(wdIdx, end - wdIdx);
      }
      if (data.wantToDiscover?.length) {
        const insertAt = fmLines.findIndex((l) => l.startsWith('links:'));
        const block = ['wantToDiscover:', ...data.wantToDiscover.map((t) => `  - ${yamlStr(t)}`)];
        fmLines.splice(insertAt !== -1 ? insertAt : fmLines.length, 0, ...block);
      }

      // links
      const linksIdx = fmLines.findIndex((l) => l.startsWith('links:'));
      if (linksIdx !== -1) {
        let end = linksIdx + 1;
        while (end < fmLines.length && /^\s/.test(fmLines[end])) end++;
        fmLines.splice(linksIdx, end - linksIdx);
      }
      const links = data.links || {};
      if (links.website || links.babelio || links.instagram) {
        const block = ['links:'];
        if (links.website) block.push(`  website: ${yamlStr(links.website)}`);
        if (links.babelio) block.push(`  babelio: ${yamlStr(links.babelio)}`);
        if (links.instagram) block.push(`  instagram: ${yamlStr(links.instagram)}`);
        fmLines.push(...block);
      }

      const markdown = '---\n' + fmLines.join('\n') + '\n---\n' + body;
      await commitFile(filePath, markdown, `✍️ Fiche auteur : ${data.name}`, existing.sha);
      return jsonResponse({ ok: true, slug, message: `Fiche de ${data.name} enregistrée !` });
    }

    return jsonResponse({ error: `Type inconnu : ${type}` }, 400);
  } catch (err) {
    console.error('Save error:', err);
    return jsonResponse({ error: err.message || 'Erreur de sauvegarde' }, 500);
  }
};
