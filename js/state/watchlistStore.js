const STORAGE_KEY = 'vanilla_movie_watchlist';

function normalizeId(imdbId) {
  return String(imdbId ?? '').trim();
}

export const watchlistStore = {
  getWatchlist() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];

      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  saveWatchlist(watchlist) {
    try {
      const safeList = Array.isArray(watchlist) ? watchlist : [];
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(safeList));
      return true;
    } catch {
      return false;
    }
  },

  isSaved(imdbId) {
    const targetId = normalizeId(imdbId);
    if (!targetId) return false;

    const watchlist = this.getWatchlist();
    return watchlist.some((item) => normalizeId(item?.imdbID) === targetId);
  },

  add(movie) {
    const id = normalizeId(movie?.imdbID);
    if (!id) {
      throw new Error('Data film tidak memiliki imdbID yang valid.');
    }

    const watchlist = this.getWatchlist();
    if (watchlist.some((item) => normalizeId(item?.imdbID) === id)) {
      return false;
    }

    const updated = [...watchlist, { ...movie, imdbID: id }];
    return this.saveWatchlist(updated);
  },

  remove(imdbId) {
    const targetId = normalizeId(imdbId);
    if (!targetId) return false;

    const watchlist = this.getWatchlist();
    const filtered = watchlist.filter((item) => normalizeId(item?.imdbID) !== targetId);
    if (filtered.length === watchlist.length) {
      return false;
    }

    return this.saveWatchlist(filtered);
  },

  toggle(movie) {
    const id = normalizeId(movie?.imdbID);
    if (!id) {
      throw new Error('Data film tidak memiliki imdbID yang valid.');
    }

    const watchlist = this.getWatchlist();
    const exists = watchlist.some((item) => normalizeId(item?.imdbID) === id);

    const updated = exists
      ? watchlist.filter((item) => normalizeId(item?.imdbID) !== id)
      : [...watchlist, { ...movie, imdbID: id }];

    this.saveWatchlist(updated);
    return !exists; // true jika tersimpan, false jika dihapus
  },

  clear() {
    return this.saveWatchlist([]);
  },
};