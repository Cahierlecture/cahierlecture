/**
 * Carnet de lecture — couche navigateur.
 *
 * - Active la pagination des 12 pages (précédent / suivant / points / sommaire) et
 *   du journal (25 entrées par page). Correctif du bug legacy : dans index.html,
 *   `nextBtn.disabled = n===8` bloquait le bouton « suivant » à la page 8 ; ici il
 *   reste actif jusqu'à la page 12 (voir carnetNavState dans utils/carnet-model).
 * - Recalcule localement les régions dépendant des livres quand les données locales
 *   changent (autre onglet, canal bibliothèque, ajouts locaux). Le journal (avis +
 *   publications) est un contenu source fixe : il n'est jamais recalculé côté client.
 * - Aucun réseau, aucune synchronisation Firebase/Netlify.
 *
 * Sans JavaScript, le CSS affiche les 12 pages et tout le journal à la suite :
 * ce script ne fait qu'ajouter le mode paginé (data-carnet-js="on").
 */
import {
  READING_ABANDONED_WISHES,
  READING_OWNER_PROFILE,
  READING_POSTS,
  READING_SOURCE,
} from '../generated/reading-meta';
import {
  CARNET_PAGE_COUNT,
  carnetNavState,
  computeCarnetModel,
  renderCarnetRegionHtml,
  type CarnetModel,
  type CarnetRegionKey,
  type CarnetReviewInput,
} from '../utils/carnet-model';
import { mergeLibraryBooks } from '../utils/library-model';
import { parseLibraryProps } from '../utils/library-props';
import {
  EVOLVING_LIBRARY_CHANNEL,
  EVOLVING_LIBRARY_STORAGE_KEY,
  loadStoredLibraryOverrides,
} from '../utils/library-storage';
import {
  LOCAL_DATA_CHANNEL,
  STORAGE_KEYS,
  loadLocalBooks,
  mergeLocalBooks,
} from '../utils/local-store';

interface BuiltModel {
  model: CarnetModel;
  additions: number;
  overrideCount: number;
}

export function initCarnetPanels(): void {
  document.querySelectorAll<HTMLElement>('[data-carnet-panel]').forEach((panel) => {
    if (panel.dataset.carnetInitialized === 'true') return;
    panel.dataset.carnetInitialized = 'true';
    const status = panel.querySelector<HTMLElement>('[data-carnet-status]');
    // Props lues sur le composant OU sur un conteneur ancêtre commun (shareData),
    // avec le data-instance-id local appliqué — comme les autres panneaux.
    const props = parseLibraryProps(panel);

    let currentPage = 1;
    let journalPage = 1;

    const pageEls = () => [...panel.querySelectorAll<HTMLElement>('[data-carnet-page]')];
    const journalBlocks = () => [...panel.querySelectorAll<HTMLElement>('[data-carnet-journal-page]')];

    const applyPage = (requested: number) => {
      const nav = carnetNavState(requested);
      currentPage = nav.page;
      for (const page of pageEls()) {
        page.classList.toggle('is-active', Number(page.dataset.carnetPage) === currentPage);
      }
      const label = panel.querySelector<HTMLButtonElement>('[data-carnet-label]');
      if (label) label.textContent = nav.label;
      const prev = panel.querySelector<HTMLButtonElement>('[data-carnet-prev]');
      if (prev) prev.disabled = nav.prevDisabled;
      const next = panel.querySelector<HTMLButtonElement>('[data-carnet-next]');
      // Correctif bug legacy : le bouton suivant reste actif jusqu'à la page 12.
      if (next) next.disabled = nav.nextDisabled;
      for (const dot of panel.querySelectorAll<HTMLButtonElement>('[data-carnet-dot]')) {
        const on = Number(dot.dataset.carnetDot) === currentPage;
        dot.classList.toggle('is-on', on);
        if (on) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      }
      for (const item of panel.querySelectorAll<HTMLButtonElement>('[data-carnet-toc-page]')) {
        item.classList.toggle('is-on', Number(item.dataset.carnetTocPage) === currentPage);
      }
    };

    const applyJournalPage = (requested: number) => {
      const total = Math.max(1, journalBlocks().length);
      journalPage = Math.min(total, Math.max(1, Math.trunc(requested) || 1));
      for (const block of journalBlocks()) {
        block.classList.toggle('is-active', Number(block.dataset.carnetJournalPage) === journalPage);
      }
      const label = panel.querySelector<HTMLElement>('[data-carnet-journal-label]');
      if (label) label.textContent = `Page ${journalPage} / ${total}`;
      const prev = panel.querySelector<HTMLButtonElement>('[data-carnet-journal-prev]');
      if (prev) prev.disabled = journalPage <= 1;
      const next = panel.querySelector<HTMLButtonElement>('[data-carnet-journal-next]');
      if (next) next.disabled = journalPage >= total;
    };

    const closeToc = () => {
      const toc = panel.querySelector<HTMLElement>('[data-carnet-toc]');
      const label = panel.querySelector<HTMLButtonElement>('[data-carnet-label]');
      if (toc) toc.hidden = true;
      if (label) label.setAttribute('aria-expanded', 'false');
    };

    // Active le mode paginé (CSS) puis applique l'état initial.
    panel.dataset.carnetJs = 'on';
    applyPage(1);
    applyJournalPage(1);

    panel.addEventListener('click', (event) => {
      if (!(event.target instanceof Element)) return;
      if (event.target.closest('[data-carnet-prev]')) {
        applyPage(currentPage - 1);
        return;
      }
      if (event.target.closest('[data-carnet-next]')) {
        applyPage(currentPage + 1);
        return;
      }
      const dot = event.target.closest<HTMLElement>('[data-carnet-dot]');
      if (dot?.dataset.carnetDot) {
        applyPage(Number(dot.dataset.carnetDot));
        return;
      }
      const tocPage = event.target.closest<HTMLElement>('[data-carnet-toc-page]');
      if (tocPage?.dataset.carnetTocPage) {
        applyPage(Number(tocPage.dataset.carnetTocPage));
        closeToc();
        return;
      }
      const labelButton = event.target.closest('[data-carnet-label]');
      if (labelButton) {
        const toc = panel.querySelector<HTMLElement>('[data-carnet-toc]');
        if (toc) {
          toc.hidden = !toc.hidden;
          labelButton.setAttribute('aria-expanded', String(!toc.hidden));
        }
        // Empêche le gestionnaire document de refermer immédiatement le sommaire.
        event.stopPropagation();
        return;
      }
      if (event.target.closest('[data-carnet-journal-prev]')) {
        applyJournalPage(journalPage - 1);
        return;
      }
      if (event.target.closest('[data-carnet-journal-next]')) {
        applyJournalPage(journalPage + 1);
      }
    });

    document.addEventListener('click', (event) => {
      if (!(event.target instanceof Element)) return;
      if (event.target.closest('[data-carnet-label]') || event.target.closest('[data-carnet-toc]')) return;
      closeToc();
    });

    /* ---- Recalcul local ---- */

    const buildModel = (): BuiltModel | null => {
      if (!props) return null;
      const booksWithLocal = mergeLocalBooks(props.books.slice(), loadLocalBooks());
      const validBookIds = new Set(booksWithLocal.map((book) => book.id));
      const overrides = loadStoredLibraryOverrides(validBookIds);
      const merged = mergeLibraryBooks(booksWithLocal, overrides);
      // Les corps Markdown des avis ne sont pas sérialisés côté client : le journal
      // n'est de toute façon pas recalculé (contenu source fixe).
      const reviews: CarnetReviewInput[] = props.reviews.map((review) => ({
        id: review.id,
        bookId: review.bookId,
        ...(typeof review.rating === 'number' ? { rating: review.rating } : {}),
        ...(typeof review.createdAt === 'number' ? { createdAt: review.createdAt } : {}),
      }));
      const model = computeCarnetModel({
        books: merged,
        catalog: booksWithLocal,
        reviews,
        posts: READING_POSTS,
        ownerProfile: READING_OWNER_PROFILE,
        abandonedWishes: READING_ABANDONED_WISHES,
        emptySources: {
          chapters: READING_SOURCE.chapters,
          dedications: READING_SOURCE.dedications,
          readingLogs: READING_SOURCE.readingLogs,
          clubs: READING_SOURCE.clubs,
          commonReads: READING_SOURCE.commonReads,
          following: READING_SOURCE.following,
        },
        now: new Date(),
      });
      const additions = merged.filter(
        (book) => book.local || (!book.meta.inOwnerLibrary && Boolean(overrides[book.id])),
      ).length;
      return { model, additions, overrideCount: Object.keys(overrides).length };
    };

    const recalc = (message: string) => {
      const built = buildModel();
      if (!built) {
        if (status) {
          status.textContent = 'Recalcul local indisponible (données sérialisées illisibles) : le contenu source rendu côté serveur reste lisible.';
        }
        return;
      }
      for (const regionEl of panel.querySelectorAll<HTMLElement>('[data-carnet-region]')) {
        const key = regionEl.dataset.carnetRegion as CarnetRegionKey | undefined;
        // Le journal (avis + publications) est un contenu source fixe : pas de recalcul client.
        if (!key || key === 'journal') continue;
        regionEl.innerHTML = renderCarnetRegionHtml(built.model, key);
      }
      if (status) {
        status.textContent = `${message} ${built.additions} ajout(s) local(aux) et ${built.overrideCount} surcharge(s) inclus dans les régions recalculées de ce navigateur. Les avis, publications et le journal restent ceux de la sauvegarde. Aucun réseau, aucune synchronisation Firebase/Netlify.`;
      }
    };

    if (props) {
      const validBookIds = new Set(props.books.map((book) => book.id));
      const hasLocalData = loadLocalBooks().length > 0
        || Object.keys(loadStoredLibraryOverrides(validBookIds)).length > 0;
      if (hasLocalData) {
        recalc('Recalcul local effectué au chargement.');
      } else if (status) {
        status.textContent = `Pagination active : ${CARNET_PAGE_COUNT} pages, journal paginé par 25 entrées. Sans JavaScript, toutes les pages restent lisibles à la suite.`;
      }
    } else if (status) {
      status.textContent = 'Pagination active sur le contenu source ; le recalcul local est indisponible (données sérialisées illisibles).';
    }

    window.addEventListener('storage', (event) => {
      if (event.key !== EVOLVING_LIBRARY_STORAGE_KEY && event.key !== STORAGE_KEYS.ownerBooks && event.key !== null) return;
      recalc('Les données locales ont été rechargées depuis un autre onglet.');
    });
    window.addEventListener(EVOLVING_LIBRARY_CHANNEL, () => {
      recalc('Les suivis locaux ont été recalculés dans ce navigateur.');
    });
    window.addEventListener(LOCAL_DATA_CHANNEL, (event) => {
      const detail = (event as CustomEvent<{ key?: string }>).detail;
      if (detail?.key && detail.key !== STORAGE_KEYS.ownerBooks) return;
      recalc('Les ajouts locaux ont été recalculés dans ce navigateur.');
    });
  });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCarnetPanels, { once: true });
  } else {
    initCarnetPanels();
  }
}
