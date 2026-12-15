import { watchlistStore } from '../state/watchlistStore.js';
import { renderMovies } from '../UI/renderMovies.js';

export function initWatchlistPage() {
  const container = document.getElementById('watchlist-grid');
  const titleEl = document.getElementById('watchlist-title');

  if (!container) return;

  function loadWatchlist() {
    const rawList = typeof watchlistStore?.getWatchlist === 'function'
      ? watchlistStore.getWatchlist()
      : [];
    const watchlist = Array.isArray(rawList) ? rawList : [];

    if (titleEl) {
      titleEl.textContent = `Watchlist Saya (${watchlist.length})`;
    }

    renderMovies(watchlist, container, () => {
      // Refresh ulang daftar dan jumlah item saat status watchlist berubah
      loadWatchlist();
    });
  }

  loadWatchlist();
}