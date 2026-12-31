import type { Recommendation } from './recommendations';
import { bookHref, escapeHtml } from './library-renderer';

export function recommendationCardsHtml(recommendations: Recommendation[]): string {
  if (!recommendations.length) {
    return '<div class="empty"><p>Aucun livre hors bibliothèque ne correspond à ces genres avec les métadonnées disponibles.</p><p>Essaie un autre genre ou retire le filtre de longueur. Les fiches sans informations ne sont pas inventées.</p></div>';
  }
  return `<div class="book-grid recommendation-grid">${recommendations.map(({ book, score, reasons }) => `<article class="card review-card recommendation-card">
    <a href="${bookHref(book)}" class="recommendation-cover" style="background:${escapeHtml(book.cover ? 'transparent' : '#3a4d3c')}">${book.cover ? `<img src="${escapeHtml(book.cover)}" alt="Couverture de ${escapeHtml(book.title)}" loading="lazy">` : `<span>${escapeHtml(book.title)}</span>`}</a>
    <div class="recommendation-copy">
      <p class="eyebrow">Indice de correspondance : ${score}/100</p>
      <h3><a href="${bookHref(book)}">${escapeHtml(book.title)}</a></h3>
      <p>${escapeHtml(book.author)}${book.pages ? ` · ${book.pages} pages` : ' · longueur non renseignée'}</p>
      <ul class="recommendation-reasons">${reasons.map((reason) => `<li>${escapeHtml(reason)}</li>`).join('')}</ul>
      <div class="hero-actions">
        <button type="button" class="btn btn-ghost btn-sm" data-recommendation-action="pal" data-id="${escapeHtml(book.id)}">Ajouter à la PAL</button>
        <button type="button" class="btn btn-ghost btn-sm" data-recommendation-action="wishlist" data-id="${escapeHtml(book.id)}">Wishlist</button>
        <button type="button" class="btn btn-ghost btn-sm" data-recommendation-action="read" data-id="${escapeHtml(book.id)}">Marquer lu aujourd’hui</button>
      </div>
    </div>
  </article>`).join('')}</div>`;
}
