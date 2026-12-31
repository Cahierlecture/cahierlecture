import {
  mergeLibraryBooks,
  parseLeadingInt,
  type EvolvingBook,
  type ShelfBook,
} from '../utils/library-model';
import { escapeHtml } from '../utils/library-renderer';
import { parseLibraryProps } from '../utils/library-props';
import { legacyCoverColor } from '../utils/legacy-cover';
import {
  EVOLVING_LIBRARY_CHANNEL,
  EVOLVING_LIBRARY_STORAGE_KEY,
  readStoredLibraryOverrides,
  sanitizeLibraryOverrides,
} from '../utils/library-storage';
import {
  LOCAL_DATA_CHANNEL,
  STORAGE_KEYS,
  loadLocalBooks,
  mergeLocalBooks,
  updateStoredReadingEntry,
} from '../utils/local-store';
import { pauseDays, selectNextPal, selectResumeReading } from '../utils/reading-selectors';

export const CONTINUE_PAUSE_THRESHOLD_DAYS = 30;
export const SHARE_IMAGE_WIDTH = 1080;
export const SHARE_IMAGE_HEIGHT = 1920;
export const SHARE_IMAGE_WATERMARK = 'cahierlecture.netlify.app';
export const SHARE_IMAGE_FILENAME = 'en-ce-moment-je-lis.png';
export const SHARE_IMAGE_HEADER = 'E N   C E   M O M E N T   J E   L I S';
export const SHARE_IMAGE_FOOTER = '🌿 Mon cahier lecture';
export const SHARE_IMAGE_CTA = 'Enregistre cette image ou partage-la sur Instagram en identifiant @cahierlecture';

export interface ContinueReadingView {
  readingBooks: ShelfBook[];
  selected: ShelfBook | undefined;
  nextPal: ShelfBook | undefined;
  pauseDays: number;
  showPauseAlert: boolean;
}

/**
 * Vue « Reprendre ma lecture » : livres au statut reading, livre sélectionné,
 * prochain PAL (palRank ?? 9999 puis addedAt) et pause calculée sur
 * lastProgressUpdate || addedAt — jamais sur une date de lecture.
 */
export function computeContinueReadingView(
  books: ShelfBook[],
  selectedId?: string,
  now = Date.now(),
): ContinueReadingView {
  const readingBooks = selectResumeReading(books);
  const selected = readingBooks.find((book) => book.id === selectedId) ?? readingBooks[0];
  const days = selected ? pauseDays(selected, now) : 0;
  return {
    readingBooks,
    selected,
    nextPal: selectNextPal(books),
    pauseDays: days,
    showPauseAlert: Boolean(selected) && days >= CONTINUE_PAUSE_THRESHOLD_DAYS,
  };
}

/** Lien d'édition : fiche catalogue avec ancre #modifier, espace privé pour un livre local. */
export function bookEditHref(book: EvolvingBook | ShelfBook): string {
  return book.local ? '/prive#ajout' : `/livres/${encodeURIComponent(book.slug)}#modifier`;
}

export function continueProgressValue(book: ShelfBook): number {
  return Math.max(0, Math.min(100, Math.round(book.entry.progress || 0)));
}

export function continueProgressLabel(book: ShelfBook): string {
  const progress = continueProgressValue(book);
  const pages = parseLeadingInt(book.pages ?? book.meta.pages);
  const currentPage = book.entry.currentPage;
  return currentPage !== undefined && currentPage !== null && pages > 0
    ? `${progress} % · page ${currentPage}/${pages}`
    : `${progress} %`;
}

export function continuePauseLabel(days: number): string {
  return `⏸️ En pause depuis ${days} jours`;
}

function continueCoverHtml(book: ShelfBook): string {
  const color = legacyCoverColor(book.title);
  if (book.cover) {
    return `<span class="cover continue-cover" style="background:${color}; padding:0; overflow:hidden; display:flex;"><img src="${escapeHtml(book.cover)}" alt="" loading="lazy" decoding="async" style="width:100%;height:100%;object-fit:cover;"></span>`;
  }
  return `<span class="cover continue-cover" style="background:${color};" role="img" aria-label="Couverture indisponible pour ${escapeHtml(book.title)}">${escapeHtml(book.title)}</span>`;
}

export interface ContinueRenderOptions {
  /** Préfixe d'ID unique (instanceId) pour éviter les IDs dupliqués. */
  idPrefix?: string;
  /** Mode vitrine : masque tous les boutons d'action (mise à jour, abandon, partage). */
  readOnly?: boolean;
}

/** Rendu pur de la carte ; chaîne vide quand aucune lecture n'est en cours. */
export function renderContinueReadingHtml(view: ContinueReadingView, options: ContinueRenderOptions = {}): string {
  const book = view.selected;
  if (!book) return '';
  const idPrefix = options.idPrefix ?? 'continue';
  const progress = continueProgressValue(book);
  const picker = view.readingBooks.length > 1
    ? `<div class="continue-picker">
        <label class="continue-picker-label" for="${escapeHtml(idPrefix)}-book-select">${view.readingBooks.length} lectures en cours — laquelle afficher ?</label>
        <select id="${escapeHtml(idPrefix)}-book-select" data-continue-select>
          ${view.readingBooks.map((candidate) => `<option value="${escapeHtml(candidate.id)}"${candidate.id === book.id ? ' selected' : ''}>${escapeHtml(candidate.title)}</option>`).join('')}
        </select>
      </div>`
    : '';
  const pauseAlert = view.showPauseAlert
    ? `<p class="continue-pause-alert">${escapeHtml(continuePauseLabel(view.pauseDays))}</p>`
    : '';
  // En mode vitrine (readOnly), aucun bouton d'action n'est affiché aux visiteurs.
  const actionsHtml = options.readOnly
    ? ''
    : `<div class="continue-actions">
        <a class="btn btn-primary btn-sm" href="${escapeHtml(bookEditHref(book))}">Mettre à jour</a>
        <button type="button" class="btn btn-ghost btn-sm" data-continue-action="share">📸 Image à partager</button>
        <button type="button" class="btn btn-ghost btn-sm" data-continue-action="next-pal">📚 Suivant dans ma PAL</button>
        <button type="button" class="btn btn-ghost btn-sm continue-abandon" data-continue-action="abandon">Abandonner</button>
      </div>`;
  return `${picker}
    <div class="continue-body">
      <div class="continue-book">
        ${continueCoverHtml(book)}
        <div class="continue-infos">
          <p class="continue-eyebrow">Reprendre ma lecture</p>
          <h3 class="continue-title">${escapeHtml(book.title)}</h3>
          ${pauseAlert}
          <p class="continue-author">${escapeHtml(book.author)}</p>
          <div class="continue-progress">
            <div class="progressbar" role="img" aria-label="Progression : ${progress} %"><div style="width:${progress}%"></div></div>
            <span class="continue-progress-label">${escapeHtml(continueProgressLabel(book))}</span>
          </div>
        </div>
      </div>
      ${actionsHtml}
    </div>`;
}

export interface ContinueShareContent {
  header: string;
  title: string;
  author: string;
  progressLabel: string;
  footer: string;
  watermark: string;
}

/** Textes de l'image de partage, séparés du canvas pour rester testables. */
export function continueShareContent(book: ShelfBook): ContinueShareContent {
  return {
    header: SHARE_IMAGE_HEADER,
    title: book.title,
    author: book.author,
    progressLabel: continueProgressLabel(book),
    footer: SHARE_IMAGE_FOOTER,
    watermark: SHARE_IMAGE_WATERMARK,
  };
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
): void {
  let line = '';
  let currentY = y;
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const candidate = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(candidate).width > maxWidth) {
      ctx.fillText(line, x, currentY);
      line = word;
      currentY += lineHeight;
    } else {
      line = candidate;
    }
  }
  if (line) ctx.fillText(line, x, currentY);
}

function fitCanvasFont(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, baseSize: number, weight = ''): void {
  let size = baseSize;
  while (size > 18) {
    ctx.font = `${weight}${size}px Georgia, serif`;
    if (ctx.measureText(text).width <= maxWidth) return;
    size -= 2;
  }
  ctx.font = `${weight}${size}px Georgia, serif`;
}

/**
 * Image de partage 1080×1920 dessinée localement : aucun réseau, aucune image
 * distante — uniquement un dos de livre coloré, des textes et le filigrane.
 */
export function drawContinueShareImage(canvas: HTMLCanvasElement, book: ShelfBook): boolean {
  const ctx = canvas.getContext('2d');
  if (!ctx) return false;
  const content = continueShareContent(book);
  const width = SHARE_IMAGE_WIDTH;
  const height = SHARE_IMAGE_HEIGHT;
  canvas.width = width;
  canvas.height = height;

  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, '#26362b');
  gradient.addColorStop(1, '#1b2620');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#d8b876';
  ctx.font = '600 30px Georgia, serif';
  ctx.fillText(content.header, width / 2, 220);

  // Dos de livre coloré façon legacy, sans aucune image distante.
  const bookWidth = 460;
  const bookHeight = 660;
  const bookX = width / 2 - bookWidth / 2;
  const bookY = 420;
  ctx.fillStyle = legacyCoverColor(book.title);
  ctx.fillRect(bookX, bookY, bookWidth, bookHeight);
  ctx.strokeStyle = 'rgba(255,255,255,.25)';
  ctx.lineWidth = 3;
  ctx.strokeRect(bookX, bookY, bookWidth, bookHeight);
  ctx.fillStyle = 'rgba(0,0,0,.28)';
  ctx.fillRect(bookX, bookY, bookWidth, bookHeight);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 40px Georgia, serif';
  wrapCanvasText(ctx, content.title, width / 2, bookY + bookHeight / 2 - 10, bookWidth - 60, 48);

  ctx.fillStyle = '#f2ead8';
  fitCanvasFont(ctx, content.author, width - 120, 32);
  ctx.fillText(content.author, width / 2, bookY + bookHeight + 70);

  const progress = continueProgressValue(book);
  const barY = bookY + bookHeight + 140;
  const barWidth = 640;
  const barX = width / 2 - barWidth / 2;
  ctx.fillStyle = 'rgba(255,255,255,.18)';
  ctx.fillRect(barX, barY, barWidth, 14);
  ctx.fillStyle = '#d8b876';
  ctx.fillRect(barX, barY, barWidth * (progress / 100), 14);
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillStyle = '#ffffff';
  ctx.fillText(`${progress} %`, width / 2, barY + 70);
  ctx.font = '28px Georgia, serif';
  ctx.fillStyle = '#f2ead8';
  ctx.fillText(content.progressLabel, width / 2, barY + 122);

  ctx.font = '22px Georgia, serif';
  ctx.fillStyle = '#f2ead8';
  wrapCanvasText(ctx, SHARE_IMAGE_CTA, width / 2, height - 250, 940, 30);

  ctx.font = 'italic 26px Georgia, serif';
  ctx.fillStyle = '#a9a190';
  ctx.fillText(content.footer, width / 2, height - 140);

  // Filigrane discret, lui aussi dessiné localement.
  ctx.save();
  ctx.globalAlpha = 0.55;
  ctx.font = '24px Georgia, serif';
  ctx.fillStyle = '#d8b876';
  ctx.fillText(content.watermark, width / 2, height - 90);
  ctx.restore();
  return true;
}

export function shareContinueImage(book: ShelfBook, onDone: (ok: boolean) => void): void {
  const canvas = document.createElement('canvas');
  if (!drawContinueShareImage(canvas, book)) {
    onDone(false);
    return;
  }
  canvas.toBlob((blob) => {
    if (!blob) {
      onDone(false);
      return;
    }
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = SHARE_IMAGE_FILENAME;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
    onDone(true);
  }, 'image/png');
}

export function initContinueReading(): void {
  document.querySelectorAll<HTMLElement>('[data-continue-reading]').forEach((outer) => {
    if (outer.dataset.continueInitialized === 'true') return;
    outer.dataset.continueInitialized = 'true';
    const root = outer.querySelector<HTMLElement>('[data-continue-root]');
    const status = outer.querySelector<HTMLElement>('[data-continue-status]');
    const props = parseLibraryProps(outer);
    if (!root || !props) return;

    const staticBooks = props.books.slice();
    const idPrefix = props.instanceId || 'continue';
    let selectedId: string | undefined;

    const currentBooks = (): ShelfBook[] => {
      const books = mergeLocalBooks(staticBooks, loadLocalBooks());
      const validIds = new Set(books.map((book) => book.id));
      const overrides = sanitizeLibraryOverrides(readStoredLibraryOverrides().overrides, validIds);
      return mergeLibraryBooks(books, overrides);
    };

    const render = (message = '') => {
      const view = computeContinueReadingView(currentBooks(), selectedId);
      selectedId = view.selected?.id;
      root.innerHTML = renderContinueReadingHtml(view, { idPrefix });
      // N'afficher la carte que si une lecture est en cours, y compris après
      // synchronisation des livres locaux et des surcharges.
      outer.hidden = !view.selected;
      if (status) status.textContent = message;
    };

    outer.addEventListener('change', (event) => {
      if (!(event.target instanceof HTMLSelectElement) || !event.target.matches('[data-continue-select]')) return;
      selectedId = event.target.value;
      render();
      root.querySelector<HTMLSelectElement>('[data-continue-select]')?.focus({ preventScroll: true });
    });

    outer.addEventListener('click', async (event) => {
      if (!(event.target instanceof Element)) return;
      const trigger = event.target.closest<HTMLElement>('[data-continue-action]');
      if (!trigger || !outer.contains(trigger)) return;
      const view = computeContinueReadingView(currentBooks(), selectedId);
      const book = view.selected;
      if (!book) return;
      const action = trigger.dataset.continueAction;
      if (action === 'next-pal') {
        if (!view.nextPal) {
          if (status) status.textContent = 'Aucun livre dans votre PAL pour l’instant.';
          return;
        }
        window.location.assign(bookEditHref(view.nextPal));
      } else if (action === 'abandon') {
        if (!window.confirm(`Abandonner la lecture de « ${book.title} » ?`)) return;
        const result = await updateStoredReadingEntry(book, { status: 'abandoned', progress: 0 });
        render(result.ok
          ? 'Lecture marquée comme abandonnée sur cet appareil.'
          : 'Le navigateur a refusé l’enregistrement local. La modification n’a pas été enregistrée.');
      } else if (action === 'share') {
        shareContinueImage(book, (ok) => {
          if (status) {
            status.textContent = ok
              ? `Image téléchargée ✓ ${SHARE_IMAGE_CTA}`
              : 'La génération de l’image a échoué dans ce navigateur.';
          }
        });
      }
    });

    window.addEventListener('storage', (event) => {
      if (event.key !== EVOLVING_LIBRARY_STORAGE_KEY && event.key !== STORAGE_KEYS.ownerBooks && event.key !== null) return;
      render('Les données locales ont été rechargées depuis un autre onglet.');
    });
    window.addEventListener(EVOLVING_LIBRARY_CHANNEL, () => {
      render();
    });
    window.addEventListener(LOCAL_DATA_CHANNEL, (event) => {
      const detail = (event as CustomEvent<{ key?: string }>).detail;
      if (detail?.key && detail.key !== STORAGE_KEYS.ownerBooks) return;
      render();
    });

    render();
  });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initContinueReading, { once: true });
  else initContinueReading();
}
