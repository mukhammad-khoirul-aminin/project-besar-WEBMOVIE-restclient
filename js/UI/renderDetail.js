import { getPosterUrl } from './uiHelpers.js';
import { watchlistStore } from '../state/watchlistStore.js';

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function formatField(value, fallback = 'N/A') {
  if (!value || String(value).trim() === '' || String(value).trim() === 'N/A') {
    return fallback;
  }
  return String(value).trim();
}

export function renderDetail(movie, containerEl) {
  if (!containerEl) return;

  if (!movie || !movie.Title) {
    containerEl.innerHTML = `
      <p class="detail-error">Data detail film tidak tersedia.</p>
    `;
    return;
  }

  const isSaved = movie.imdbID ? watchlistStore.isSaved(movie.imdbID) : false;
  const title = escapeHtml(formatField(movie.Title, 'Judul Tidak Diketahui'));
  const year = escapeHtml(formatField(movie.Year));
  const posterUrl = escapeHtml(getPosterUrl(movie.Poster));
  const ratingText =
    movie.imdbRating && movie.imdbRating !== 'N/A'
      ? `⭐ ${escapeHtml(movie.imdbRating)}/10`
      : '';
  const runtime = formatField(movie.Runtime, '');
  const rated = formatField(movie.Rated, '');
  const genre = formatField(movie.Genre, '');
  const plot = escapeHtml(formatField(movie.Plot, 'Sinopsis tidak tersedia.'));
  const director = escapeHtml(formatField(movie.Director));
  const actors = escapeHtml(formatField(movie.Actors));
  const language = formatField(movie.Language);
  const awards = escapeHtml(formatField(movie.Awards));

  const metaItems = [
    ratingText ? `<span>${ratingText}</span>` : '',
    runtime ? `<span>${escapeHtml(runtime)}</span>` : '',
    rated ? `<span>${escapeHtml(rated)}</span>` : '',
    genre ? `<span>${escapeHtml(genre)}</span>` : '',
  ]
    .filter(Boolean)
    .join('\n          ');

  containerEl.innerHTML = `
    <div class="detail-layout">
      <img src="${posterUrl}" alt="Poster ${title}" class="detail-poster" />
      <div class="detail-info">
        <h1>${title} <span>(${year})</span></h1>
        ${metaItems ? `<div class="meta-tags">\n          ${metaItems}\n        </div>` : ''}
        <p class="plot">${plot}</p>
        <ul class="credits">
          <li><strong>Sutradara:</strong> ${director}</li>
          <li><strong>Pemeran:</strong> ${actors}</li>
          <li><strong>Bahasa:</strong> ${language}</li>
          <li><strong>Penghargaan:</strong> ${awards}</li>
        </ul>
        <button
          type="button"
          id="detail-watchlist-btn"
          class="btn-watchlist large ${isSaved ? 'saved' : ''}"
          aria-pressed="${isSaved ? 'true' : 'false'}"
        >
          ${isSaved ? '✓ Tersimpan di Watchlist' : '+ Tambah ke Watchlist'}
        </button>
      </div>
    </div>
  `;

  const btn = containerEl.querySelector('#detail-watchlist-btn');
  if (!btn || !movie.imdbID) return;

  btn.addEventListener('click', () => {
    const nowSaved = watchlistStore.toggle(movie);
    btn.textContent = nowSaved ? '✓ Tersimpan di Watchlist' : '+ Tambah ke Watchlist';
    btn.classList.toggle('saved', nowSaved);
    btn.setAttribute('aria-pressed', String(nowSaved));
  });
}