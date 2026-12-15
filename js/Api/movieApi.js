import { CONFIG } from '../config.js';

function assertConfig() {
  if (!CONFIG?.BASE_URL || !String(CONFIG.BASE_URL).trim()) {
    throw new Error('BASE_URL di CONFIG belum diatur.');
  }
  if (!CONFIG?.API_KEY || !String(CONFIG.API_KEY).trim()) {
    throw new Error('API_KEY di CONFIG tidak boleh kosong.');
  }
}

async function requestOmdb(params, defaultErrorMessage) {
  assertConfig();

  const url = new URL(CONFIG.BASE_URL);
  url.searchParams.set('apikey', String(CONFIG.API_KEY).trim());

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && String(value).trim() !== '') {
      url.searchParams.set(key, String(value).trim());
    }
  });

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(`Permintaan API gagal dengan status HTTP ${response.status}.`);
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error('Respons API bukan format JSON yang valid.');
  }

  if (!data || typeof data !== 'object') {
    throw new Error('Data respons API tidak valid.');
  }

  if (data.Response === 'False') {
    throw new Error(data.Error || defaultErrorMessage);
  }

  return data;
}

export const movieApi = {
  async searchMovies(query, page = 1, type = '') {
    const cleanQuery = String(query ?? '').trim();
    if (!cleanQuery) {
      throw new Error('Kata kunci pencarian film tidak boleh kosong.');
    }

    const safePage = Number.isInteger(page) && page > 0 ? page : 1;

    return requestOmdb(
      {
        s: cleanQuery,
        page: safePage,
        type: type || '',
      },
      'Film tidak ditemukan.'
    );
  },

  async getMovieDetail(imdbId) {
    const cleanId = String(imdbId ?? '').trim();
    if (!cleanId) {
      throw new Error('IMDb ID tidak boleh kosong.');
    }

    return requestOmdb(
      {
        i: cleanId,
        plot: 'full',
      },
      'Detail film gagal dimuat.'
    );
  },
};