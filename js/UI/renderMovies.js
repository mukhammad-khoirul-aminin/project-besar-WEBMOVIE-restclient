import { getPosterUrl } from './uiHelpers.js';
import { watchlistStore } from '../state/watchlistStore.js';

export function renderMovies(movies, containerEl, onToggleCallback) {
  if (!movies || movies.length === 0) {
    containerEl.innerHTML = `<p class="empty-state">Tidak ada film yang ditemukan.</p>`;
    return;
  }

  containerEl.innerHTML = movies.map(movie => {
    const isSaved = watchlistStore.isSaved(movie.imdbID);
    return `
      <article class="movie-card" data-id="${movie.imdbID}">
        <div class="poster-wrapper" style="cursor: pointer;">
          <img src="${getPosterUrl(movie.Poster)}" alt="${movie.Title}" loading="lazy" />
          <span class="badge">${movie.Type}</span>
        </div>
        <div class="card-body">
          <h3 style="cursor: pointer;" class="movie-title">${movie.Title}</h3>
          <p class="year">${movie.Year}</p>
          <button class="btn-watchlist ${isSaved ? 'saved' : ''}" data-id="${movie.imdbID}">
            ${isSaved ? '✓ Di Watchlist' : '+ Watchlist'}
          </button>
        </div>
      </article>
    `;
  }).join('');

  // Event Listener untuk klik poster/judul (ke detail) dan tombol watchlist
  containerEl.querySelectorAll('.movie-card').forEach(card => {
    const imdbID = card.dataset.id;
    
    card.querySelector('.poster-wrapper').addEventListener('click', () => {
      window.location.href = `detail.html?id=${imdbID}`;
    });
    card.querySelector('.movie-title').addEventListener('click', () => {
      window.location.href = `detail.html?id=${imdbID}`;
    });

    card.querySelector('.btn-watchlist').addEventListener('click', (e) => {
      e.stopPropagation();
      const movieData = movies.find(m => m.imdbID === imdbID);
      const nowSaved = watchlistStore.toggle(movieData);
      
      const btn = e.currentTarget;
      btn.textContent = nowSaved ? '✓ Di Watchlist' : '+ Watchlist';
      btn.classList.toggle('saved', nowSaved);

      if (onToggleCallback) onToggleCallback();
    });
  });
}