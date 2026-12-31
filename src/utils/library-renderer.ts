import { LEGACY_ICON_ART, type LegacyIconName } from '../generated/legacy-icons';
import {
  HOME_LIBRARIES,
  OLD_BOOK_GOLD,
  OLD_BOOK_TONES,
  bookOfTheDay,
  bookshelfItems,
  colorFor,
  computeLibraryCounts,
  computeShelfData,
  filterShelfBooks,
  formatDecorDate,
  hashCode,
  itemsPerShelfForWidth,
  libShelfMatch,
  mergeLibraryBooks,
  parseLeadingInt,
  sortShelfBooks,
  type DecorItem,
  type EvolvingBook,
  type EvolvingLibraryProps,
  type LibraryOverrides,
  type ShelfBook,
  type ShelfSort,
  type ShelfStatus,
  type ShelfView,
} from './library-model';

export interface LibraryUiState {
  tabIndex: number;
  page: number;
  filter: string;
  sort: ShelfSort;
  view: ShelfView;
  selectedBookId?: string;
  catalogQuery: string;
}

export interface RenderedLibrary {
  html: string;
  currentPage: number;
  maxPage: number;
}

export function escapeHtml(value: unknown): string {
  return String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]!);
}

export function bookHref(book: EvolvingBook | ShelfBook): string {
  return book.local ? '/prive#ajout' : `/livres/${encodeURIComponent(book.slug)}`;
}

export function legacyIconSvg(name: LegacyIconName, size = 30): string {
  const art = LEGACY_ICON_ART[name];
  if (!art) return '';
  const dimension = Number.isFinite(size) ? Math.max(1, Math.min(256, Math.round(size))) : 30;
  return `<svg viewBox="0 0 48 48" width="${dimension}" height="${dimension}" style="overflow:visible;" aria-hidden="true" focusable="false"><ellipse cx="24" cy="26" rx="18" ry="16" fill="${art.wash}" opacity="0.55" filter="url(#wcBlur)"/>${art.fg}</svg>`;
}

export function decorTooltip(decor: DecorItem): string {
  let text = decor.label;
  const date = decor.date !== undefined ? formatDecorDate(decor.date) : '';
  if (date) {
    const label = decor.dateKind === 'added'
      ? 'Ajouté à la bibliothèque le'
      : decor.dateKind === 'review' ? 'Chronique enregistrée le' : 'Débloqué le';
    text += `\n${label} ${date}`;
  }
  if (decor.book) text += `\n${decor.context || 'Livre'} : ${decor.book}`;
  return text;
}

export function fakeOldBooksHtml(seed: number): string {
  const count = 2 + (seed % 2);
  let pieces = '';
  let totalWidth = 0;
  for (let index = 0; index < count; index += 1) {
    const current = seed + index * 97;
    const width = 50 + (current % 18);
    const rotation = (current % 2 === 0 ? 1 : -1) * (2 + current % 4);
    const tone = OLD_BOOK_TONES[current % OLD_BOOK_TONES.length];
    const gold = OLD_BOOK_GOLD[current % OLD_BOOK_GOLD.length];
    pieces += `<div style="position:absolute; bottom:${6 + index * 14}px; left:0; width:${width}px; height:16px; border-radius:2px 5px 5px 2px; background:${tone}; box-shadow:0 3px 5px rgba(0,0,0,.35), inset 0 6px 0 rgba(255,255,255,.04), inset 0 -6px 0 rgba(0,0,0,.25); border-left:3px solid ${gold}; transform:rotate(${rotation}deg); pointer-events:none;"></div>`;
    totalWidth = Math.max(totalWidth, width);
  }
  return `<div style="position:relative; flex-shrink:0; width:${totalWidth + 6}px; height:70px; margin:0 2px; opacity:0.92;" title="De vieux ouvrages, posés là pour le décor">${pieces}</div>`;
}

export function librarySpineHtml(book: ShelfBook, isBookOfDay: boolean, now: Date): string {
  const entry = book.entry;
  const isRead = entry.status === 'read';
  const readBadge = isRead ? '<div class="ink-stamp" style="position:absolute; top:-8px; right:-8px; width:26px; height:26px; font-size:9px;">LU</div>' : '';
  const dayBadge = isBookOfDay ? '<div class="shimmer-badge" style="position:absolute; top:-10px; left:50%; transform:translateX(-50%); font-size:14px;" title="Le livre du jour">✨</div>' : '';
  const seed = Math.abs(hashCode(book.title));
  const height = 130 + (seed % 55);
  const pages = parseLeadingInt(book.pages ?? book.meta.pages);
  const width = pages ? Math.max(34, Math.min(96, 30 + Math.round(pages / 8))) : 48 + (seed % 3) * 7;
  const tilt = (seed % 10) < 4 ? (seed % 2 === 0 ? 1 : -1) * (2 + seed % 3) : 0;
  const tiltStyle = tilt ? `transform:rotate(${tilt}deg); transform-origin:bottom center;` : '';
  const shortTitle = book.title.length > 26 ? `${book.title.slice(0, 24)}…` : book.title;
  const sheen = 'linear-gradient(100deg, rgba(255,255,255,.16) 0%, rgba(255,255,255,0) 14%, rgba(0,0,0,0) 78%, rgba(0,0,0,.3) 100%)';
  const tone = OLD_BOOK_TONES[seed % OLD_BOOK_TONES.length];
  const wear = 0.86 + (seed % 15) / 100;
  const bindingVariant = seed % 3;
  const bindingHtml = bindingVariant === 0
    ? '<div style="position:absolute; top:10px; left:3px; right:3px; height:2px; background:rgba(216,184,118,.55);"></div>'
    : bindingVariant === 1
      ? '<div style="position:absolute; top:8px; left:3px; right:3px; height:1.5px; background:rgba(216,184,118,.5);"></div><div style="position:absolute; top:13px; left:3px; right:3px; height:1.5px; background:rgba(216,184,118,.5);"></div>'
      : '<div style="position:absolute; top:10px; left:50%; transform:translateX(-50%); width:9px; height:9px; border:1.5px solid rgba(216,184,118,.55); border-radius:50%;"></div>';
  const rating = entry.myRating || 0;
  const ratingGlow = rating >= 4
    ? `box-shadow:0 2px 6px rgba(0,0,0,.25), 0 0 0 2px rgba(216,184,118,${0.25 + rating * 0.1});`
    : 'box-shadow:0 2px 6px rgba(0,0,0,.25);';
  const dayGlow = isBookOfDay ? 'box-shadow:0 0 14px 3px rgba(216,184,118,.55), 0 2px 6px rgba(0,0,0,.25);' : '';
  const progressRibbon = entry.status === 'reading' && entry.progress
    ? `<div style="position:absolute; top:-18px; left:50%; transform:translateX(-50%); width:16px; height:26px; background:linear-gradient(180deg,#a3402f,#7a2e21); clip-path:polygon(0 0,100% 0,100% 100%,50% 78%,0 100%); box-shadow:0 2px 4px rgba(0,0,0,.3); display:flex; align-items:flex-start; justify-content:center; padding-top:3px; font-size:7px; color:#f2ead8; font-weight:700;" title="${entry.progress}% lu">${entry.progress}%</div>`
    : '';
  const sagaTag = book.saga?.name
    ? `<div style="position:absolute; bottom:2px; left:2px; right:2px; height:4px; border-radius:2px; background:${colorFor(book.saga.name)};" title="Saga : ${escapeHtml(book.saga.name)} — tome ${escapeHtml(book.saga.tome || '?')}"></div>`
    : '';
  const addedAt = entry.addedAt;
  const daysSinceAdded = addedAt ? (now.getTime() - addedAt) / 86400000 : 0;
  const cobweb = entry.status === 'pal' && daysSinceAdded > 182
    ? '<div style="position:absolute; top:-2px; right:-2px; font-size:15px; opacity:0.75; transform:rotate(10deg);" title="Ça fait un moment que ce livre attend dans la PAL… 🕸️">🕸️</div>'
    : '';
  const freshBadge = addedAt && daysSinceAdded < 2 && !cobweb
    ? '<div class="shimmer-badge" style="position:absolute; top:-9px; right:-9px; font-size:12px;" title="Ajouté tout récemment">🆕</div>'
    : '';
  const title = `${book.title}${isRead ? ' — Lu' : ''}${rating ? ` — ${rating}★` : ''}${isBookOfDay ? ' — ✨ Livre du jour' : ''}`;
  return `<div style="position:relative; flex-shrink:0; ${tiltStyle}"><a class="spine" href="${bookHref(book)}" data-id="${escapeHtml(book.id)}" data-action="edit-book" style="width:${width}px; opacity:${wear}; background:${sheen}, ${tone}; height:${height}px; font-size:14px; font-weight:700; overflow:hidden; ${dayGlow || ratingGlow} ${isRead ? 'outline:2px solid var(--gold);' : ''}" title="${escapeHtml(title)}" aria-label="${escapeHtml(`${title}. Modifier le suivi local`)}">${bindingHtml}${escapeHtml(shortTitle)}${sagaTag}</a>${readBadge}${dayBadge}${progressRibbon}${cobweb}${freshBadge}</div>`;
}

function renderStats(books: ShelfBook[], tabIndex: number): string {
  const counts = computeLibraryCounts(books);
  const tabs = ['En cours', 'PAL', 'Wishlist', 'Lus', 'Abandonnés', '🔁 À redécouvrir'];
  const stats = [
    ['Livres lus', counts.read],
    ['En cours', counts.reading],
    ['PAL', counts.pal],
    ['Wishlist', counts.wishlist],
    ['Abandonnés', counts.abandoned],
    ['À redécouvrir', counts.rediscover],
  ] as const;
  return `<nav class="shelf-tabs evolving-status-tabs" aria-label="Les étagères de ma bibliothèque">${tabs.map((label, index) => `<button type="button" class="pill ${index === tabIndex ? 'active' : ''}" data-dot="${index}" aria-pressed="${index === tabIndex}">${label}</button>`).join('')}</nav><div class="statgrid evolving-stats" aria-label="Ma bibliothèque en un coup d’œil">${stats.map(([label, value]) => `<div class="stat"><b>${value}</b><span>${label}</span></div>`).join('')}</div>`;
}

function renderGrid(books: ShelfBook[], filter: string): string {
  if (!books.length) {
    return `<div class="empty" style="padding:16px 0;">${legacyIconSvg('bookstack', 40)}<div style="margin-top:6px;">${filter.trim() ? 'Aucun livre ne correspond à cette recherche.' : 'Rien ici pour l’instant.'}</div></div>`;
  }
  return `<div class="evolving-grid">${books.map((book) => `<article class="evolving-grid-card">
    <a href="${bookHref(book)}" class="evolving-grid-cover" style="background:${colorFor(book.title)}">${book.cover ? `<img src="${escapeHtml(book.cover)}" alt="Couverture de ${escapeHtml(book.title)}" loading="lazy">` : `<span>${escapeHtml(book.title)}</span>`}</a>
    <div class="evolving-grid-copy"><a href="${bookHref(book)}">${escapeHtml(book.title)}</a><span>${escapeHtml(book.author)}</span></div>
    <button type="button" class="btn btn-ghost btn-sm" data-action="edit-book" data-id="${escapeHtml(book.id)}">Modifier le suivi</button>
  </article>`).join('')}</div>`;
}

function renderCatalogPicker(props: EvolvingLibraryProps, overrides: LibraryOverrides, query: string): string {
  const available = props.books.filter((book) => !book.meta.inOwnerLibrary && !overrides[book.id]);
  if (!available.length) return '';
  const normalized = query.trim().toLowerCase();
  const matches = available.filter((book) => !normalized || book.title.toLowerCase().includes(normalized) || book.author.toLowerCase().includes(normalized));
  return `<details class="evolving-catalog-picker" ${query ? 'open' : ''}>
    <summary>Ajouter un livre du catalogue à ma bibliothèque locale (${available.length} hors bibliothèque)</summary>
    <p>Ces livres sont dans le catalogue, mais pas dans votre bibliothèque personnelle de la sauvegarde. Ils n’apparaîtront sur une étagère qu’après un ajout explicite.</p>
    <label class="sr-only" for="${escapeHtml(props.instanceId)}-catalog-search">Chercher un livre à ajouter</label>
    <input id="${escapeHtml(props.instanceId)}-catalog-search" data-library-catalog-search type="search" value="${escapeHtml(query)}" placeholder="Titre ou autrice/auteur…">
    <div class="evolving-catalog-results">${matches.slice(0, 8).map((book) => `<div><span><strong>${escapeHtml(book.title)}</strong> — ${escapeHtml(book.author)}</span><button type="button" class="btn btn-ghost btn-sm" data-action="add-book" data-id="${escapeHtml(book.id)}">Ajouter à la PAL</button></div>`).join('') || '<p>Aucun livre disponible ne correspond à cette recherche.</p>'}</div>
  </details>`;
}

const STATUS_LABELS: Record<ShelfStatus, string> = {
  reading: '📖 En cours de lecture',
  pal: '📚 À lire (PAL)',
  wishlist: '🔖 Wishlist',
  read: '✅ Lu',
  abandoned: '⏸️ Abandonné',
};

function renderEntryDialog(book: ShelfBook, instanceId: string): string {
  const entry = book.entry;
  const titleId = `${instanceId}-dialog-title`;
  return `<dialog class="evolving-dialog" data-library-dialog aria-labelledby="${escapeHtml(titleId)}">
    <form data-library-entry-form data-book-id="${escapeHtml(book.id)}">
      <div class="evolving-dialog-heading"><div><p class="eyebrow">Suivi local de lecture</p><h2 id="${escapeHtml(titleId)}">${escapeHtml(book.title)}</h2><p>${escapeHtml(book.author)}</p></div><button type="button" class="evolving-dialog-close" data-action="close-dialog" aria-label="Fermer">×</button></div>
      <p class="evolving-local-warning"><strong>Modification locale uniquement.</strong> Elle restera dans ce navigateur et ne sera pas envoyée à Firebase ou à Netlify.</p>
      <div class="evolving-form-grid">
        <label>Statut<select name="status">${(Object.keys(STATUS_LABELS) as ShelfStatus[]).map((status) => `<option value="${status}" ${entry.status === status ? 'selected' : ''}>${STATUS_LABELS[status]}</option>`).join('')}</select></label>
        <label>Progression (%)<input name="progress" type="number" min="0" max="100" step="1" value="${entry.progress}"></label>
        <label>Page actuelle<input name="currentPage" type="number" min="0" max="${parseLeadingInt(book.pages ?? book.meta.pages) || 100000}" step="1" value="${entry.currentPage ?? ''}"></label>
        <label>Ma note (0 à 5, par demi-point)<input name="myRating" type="number" min="0" max="5" step="0.5" value="${entry.myRating ?? ''}"></label>
        <label>Date de lecture<input name="dateLecture" type="date" value="${escapeHtml(entry.dateLecture ?? '')}"><small>Facultative : aucune date n’est inventée.</small></label>
        <label>Priorité dans la PAL<input name="palRank" type="number" min="0" step="1" value="${entry.palRank ?? ''}"></label>
      </div>
      <label class="evolving-checkbox"><input name="rediscover" type="checkbox" ${entry.rediscover ? 'checked' : ''}> À redécouvrir</label>
      <p class="evolving-form-error" data-library-dialog-stale role="status" hidden></p>
      <p class="evolving-form-error" data-library-form-error role="alert"></p>
      <div class="evolving-dialog-actions">
        <button type="submit" class="btn btn-primary">Enregistrer sur cet appareil</button>
        <button type="button" class="btn btn-ghost" data-action="quick-read" data-id="${escapeHtml(book.id)}">Marquer comme lu aujourd’hui</button>
        <button type="button" class="btn btn-ghost" data-action="close-dialog">Annuler</button>
        <a class="text-link" href="${bookHref(book)}">${book.local ? 'Ouvrir l’espace privé local →' : 'Ouvrir la fiche complète →'}</a>
      </div>
    </form>
  </dialog>`;
}

export function shelfHoverCardHtml(book: ShelfBook): string {
  const rating = book.entry.myRating;
  const summary = book.summary.length > 140 ? `${book.summary.slice(0, 140)}…` : book.summary;
  return `<div style="display:flex; gap:10px;"><div class="cover" style="width:52px; height:76px; flex-shrink:0; background:${colorFor(book.title)}; ${book.cover ? 'padding:0; overflow:hidden; display:flex;' : ''}">${book.cover ? `<img src="${escapeHtml(book.cover)}" alt="" style="width:100%;height:100%;object-fit:cover;">` : escapeHtml(book.title)}</div><div style="min-width:0;"><div style="font-weight:700; font-size:13px; line-height:1.25; margin-bottom:2px;">${escapeHtml(book.title)}</div><div style="font-size:11.5px; color:var(--ink-soft); margin-bottom:4px;">${escapeHtml(book.author)}</div>${rating ? `<div aria-label="Note : ${rating} sur 5">${'★'.repeat(Math.round(rating))}${'☆'.repeat(Math.max(0, 5 - Math.round(rating)))}</div>` : ''}</div></div>${summary ? `<p style="font-size:11.5px; margin:8px 0 0; color:var(--ink); line-height:1.4;">${escapeHtml(summary)}</p>` : ''}<p class="evolving-hover-hint">Cliquer pour modifier le suivi local</p>`;
}

export function renderEvolvingLibrary(
  props: EvolvingLibraryProps,
  overrides: LibraryOverrides,
  ui: LibraryUiState,
  now: Date,
  width: number,
): RenderedLibrary {
  const allBooks = mergeLibraryBooks(props.books, overrides);
  const tabIndex = ((ui.tabIndex % HOME_LIBRARIES.length) + HOME_LIBRARIES.length) % HOME_LIBRARIES.length;
  const library = HOME_LIBRARIES[tabIndex];
  const shelfData = computeShelfData(allBooks, props.reviews);
  let books = allBooks.filter((book) => libShelfMatch(book, library));
  let unlockDecor = library.key === 'read' ? shelfData.decor : [];
  const totalBooksCount = books.length;
  books = filterShelfBooks(books, ui.filter);
  if (ui.filter.trim()) unlockDecor = [];
  books = sortShelfBooks(books, ui.sort);
  if (ui.sort !== 'default') unlockDecor = [];

  const navHtml = `<div class="bookcase-nav">
    <button type="button" class="bookcase-arrow" data-action="previous-library" title="Bibliothèque précédente" aria-label="Bibliothèque précédente">◀</button>
    <div><div class="bookcase-nav-label">${library.label}</div><div class="bookcase-nav-sub">${totalBooksCount} livre${totalBooksCount > 1 ? 's' : ''}${unlockDecor.length ? ` · ${unlockDecor.length} souvenir${unlockDecor.length > 1 ? 's' : ''}` : ''}</div></div>
    <button type="button" class="bookcase-arrow" data-action="next-library" title="Bibliothèque suivante" aria-label="Bibliothèque suivante">▶</button>
  </div>
  <div class="evolving-shelf-tools">
    <label class="sr-only" for="${escapeHtml(props.instanceId)}-search">Chercher un livre sur cette étagère</label>
    <input id="${escapeHtml(props.instanceId)}-search" data-library-search type="search" placeholder="🔍 Chercher un livre sur cette étagère…" value="${escapeHtml(ui.filter)}">
    <label class="sr-only" for="${escapeHtml(props.instanceId)}-sort">Trier les livres</label>
    <select id="${escapeHtml(props.instanceId)}-sort" data-library-sort>
      <option value="default" ${ui.sort === 'default' ? 'selected' : ''}>Ordre d’ajout à la bibliothèque</option>
      <option value="alpha" ${ui.sort === 'alpha' ? 'selected' : ''}>Alphabétique</option>
      <option value="added" ${ui.sort === 'added' ? 'selected' : ''}>Date d'ajout</option>
      <option value="rating" ${ui.sort === 'rating' ? 'selected' : ''}>Note</option>
    </select>
    <button type="button" data-action="toggle-view" title="${ui.view === 'grid' ? 'Voir en étagère' : 'Voir en grille'}" aria-label="${ui.view === 'grid' ? 'Voir en étagère' : 'Voir en grille'}">${ui.view === 'grid' ? '🗄️' : '▦'}</button>
  </div>`;

  let shelvesHtml = '';
  let pageNavHtml = '';
  let currentPage = Math.max(0, ui.page);
  let maxPage = 0;
  if (ui.view === 'grid') {
    shelvesHtml = renderGrid(books, ui.filter);
  } else if (!books.length && !unlockDecor.length) {
    shelvesHtml = `<div class="empty" style="padding:16px 0;">${legacyIconSvg('bookstack', 40)}<div style="margin-top:6px;">${ui.filter.trim() ? 'Aucun livre ne correspond à cette recherche.' : 'Rien ici pour l’instant.'}</div></div>`;
  } else {
    const bookOfDayId = bookOfTheDay(books, library.key, now);
    const allItems = bookshelfItems(books, unlockDecor, now, Boolean(ui.filter.trim()));
    const perShelf = itemsPerShelfForWidth(width);
    const numberOfShelves = Math.max(1, Math.ceil(allItems.length / perShelf));
    maxPage = Math.max(0, Math.ceil(numberOfShelves / 5) - 1);
    currentPage = Math.min(currentPage, maxPage);
    const shelvesFrom = currentPage * 5;
    const shelvesTo = Math.min(numberOfShelves, shelvesFrom + 5);
    for (let shelf = shelvesFrom; shelf < shelvesTo; shelf += 1) {
      const shelfItems = allItems.slice(shelf * perShelf, shelf * perShelf + perShelf);
      const shelfSeed = Math.abs(hashCode(`${library.key}-${shelf}`));
      const showFakeBooks = shelfSeed % 10 < 6;
      const fakeAt = showFakeBooks ? shelfSeed % (shelfItems.length + 1) : -1;
      let piecesHtml = '';
      for (let index = 0; index < shelfItems.length; index += 1) {
        if (index === fakeAt) piecesHtml += fakeOldBooksHtml(shelfSeed);
        const item = shelfItems[index];
        piecesHtml += item.type === 'book'
          ? librarySpineHtml(item.book, item.book.id === bookOfDayId, now)
          : `<div class="decor" title="${escapeHtml(decorTooltip(item.decor))}">${legacyIconSvg(item.decor.key, 68)}</div>`;
      }
      if (fakeAt === shelfItems.length) piecesHtml += fakeOldBooksHtml(shelfSeed);
      if (shelfSeed % 8 === 3) piecesHtml += '<div style="flex-shrink:0; align-self:flex-end; font-size:26px; filter:sepia(0.5) saturate(0.7) brightness(0.9); opacity:0.9; transform:rotate(-4deg);" title="Un chat qui fait la sieste 🐾">😴🐈</div>';
      shelvesHtml += `<div class="shelf-plank" style="background:linear-gradient(180deg, transparent, ${library.wash});">${piecesHtml}<div class="plank" style="background:linear-gradient(180deg,${library.wood});"></div></div>`;
    }
    if (numberOfShelves > 5) {
      pageNavHtml = `<div class="evolving-page-nav"><button type="button" class="btn btn-ghost btn-sm" data-action="previous-page" ${currentPage <= 0 ? 'disabled' : ''}>◀ Étagères précédentes</button><span>Page ${currentPage + 1} / ${maxPage + 1}</span><button type="button" class="btn btn-ghost btn-sm" data-action="next-page" ${currentPage >= maxPage ? 'disabled' : ''}>Étagères suivantes ▶</button></div>`;
    }
  }

  const dotsHtml = `<div class="bookcase-dots" aria-label="Choisir une étagère">${HOME_LIBRARIES.map((item, index) => `<button type="button" class="${index === tabIndex ? 'on' : ''}" data-dot="${index}" title="${item.label}" aria-label="${item.label}" aria-pressed="${index === tabIndex}"></button>`).join('')}</div>`;
  const hour = now.getUTCHours();
  const lightTint = hour >= 6 && hour < 10
    ? 'rgba(255,183,107,.22)'
    : hour >= 10 && hour < 17
      ? 'rgba(216,184,118,.14)'
      : hour >= 17 && hour < 21
        ? 'rgba(255,150,90,.24)'
        : 'rgba(122,150,216,.13)';
  const woodGrain = "url(data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='60'%3E%3Cpath d='M0 10 Q60 4 120 10 T240 10' stroke='rgba(0,0,0,.10)' stroke-width='1.4' fill='none'/%3E%3Cpath d='M0 28 Q60 34 120 28 T240 28' stroke='rgba(255,255,255,.12)' stroke-width='1.2' fill='none'/%3E%3Cpath d='M0 46 Q60 40 120 46 T240 46' stroke='rgba(0,0,0,.08)' stroke-width='1.2' fill='none'/%3E%3C/svg%3E)";
  const overrideCount = Object.keys(overrides).length;
  const selected = ui.selectedBookId ? allBooks.find((book) => book.id === ui.selectedBookId) : undefined;
  const localTools = `<div class="evolving-local-tools">
    <p class="evolving-local-warning" data-library-local-notice><strong>Prévisualisation locale :</strong> les modifications sont enregistrées uniquement dans ce navigateur. Elles ne sont <strong>pas synchronisées avec Firebase</strong> ni avec le site Netlify. <span data-library-override-count>${overrideCount} modification${overrideCount > 1 ? 's' : ''} locale${overrideCount > 1 ? 's' : ''}.</span></p>
    <div class="evolving-local-actions"><button type="button" class="btn btn-ghost btn-sm" data-action="export-local" ${overrideCount ? '' : 'disabled'}>Exporter mes modifications locales</button><button type="button" class="btn btn-ghost btn-sm" data-action="reset-local" ${overrideCount ? '' : 'disabled'}>Réinitialiser et retrouver la sauvegarde</button></div>
    <details class="evolving-source-note"><summary>Pourquoi certains souvenirs sont-ils absents ?</summary><p>La sauvegarde contient ${props.source.commonReads} lecture(s) commune(s), ${props.source.clubs} club(s) et ${props.source.following} auteur(s) suivi·e(s). Les mugs de lectures communes, plantes de club et cadres d’auteurs restent donc à zéro : aucun déblocage n’est inventé. La plante et la pause thé décoratives, elles, sont bien présentes.</p></details>
    ${renderCatalogPicker(props, overrides, ui.catalogQuery)}
    <p class="evolving-status-message" data-library-status role="status" aria-live="polite"></p>
  </div>`;
  const html = `${renderStats(allBooks, tabIndex)}<div class="bookcase evolving-bookcase" data-library-bookcase style="background-image:${woodGrain}, radial-gradient(ellipse at 40% 0%, ${lightTint}, transparent 60%), linear-gradient(180deg,#c99a5f,#a3703f); background-repeat:repeat, no-repeat, no-repeat; background-size:240px 60px, 220% 220%, auto; background-position:0 0, center, center;">${navHtml}${shelvesHtml}</div>${pageNavHtml}${dotsHtml}${localTools}${selected ? renderEntryDialog(selected, props.instanceId) : ''}`;
  return { html, currentPage, maxPage };
}

export function defaultLibraryUi(defaultTabIndex: number): LibraryUiState {
  return { tabIndex: defaultTabIndex, page: 0, filter: '', sort: 'default', view: 'shelf', catalogQuery: '' };
}

export function serializeLibraryProps(props: EvolvingLibraryProps): string {
  return JSON.stringify(props).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
}
