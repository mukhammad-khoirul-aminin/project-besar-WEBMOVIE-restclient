import { movieApi } from '../Api/movieApi.js';
import { renderDetail } from '../UI/renderDetail.js';
import { showLoader, showError } from '../UI/uiHelpers.js';

export async function initDetailPage() {
  const container = document.getElementById('detail-container');
  if (!container) return;

  const urlParams = new URLSearchParams(window.location.search);
  const movieId = urlParams.get('id')?.trim();

  if (!movieId) {
    if (typeof showError === 'function') {
      showError(container, 'ID film tidak valid atau tidak ditemukan pada URL.');
    } else {
      container.innerHTML = '<p class="detail-error">Film tidak valid.</p>';
    }
    return;
  }

  if (typeof showLoader === 'function') {
    showLoader(container, 'Memuat detail film...');
  }

  try {
    const movie = await movieApi.getMovieDetail(movieId);

    if (!movie || movie.Response === 'False') {
      const errorMessage = movie?.Error || 'Detail film tidak ditemukan.';
      if (typeof showError === 'function') {
        showError(container, errorMessage);
      } else {
        container.innerHTML = `<p class="detail-error">${errorMessage}</p>`;
      }
      return;
    }

    renderDetail(movie, container);
  } catch (err) {
    const message = err?.message || 'Terjadi kesalahan saat memuat detail film.';
    if (typeof showError === 'function') {
      showError(container, message);
    } else {
      container.innerHTML = `<p class="detail-error">${message}</p>`;
    }
  }
}