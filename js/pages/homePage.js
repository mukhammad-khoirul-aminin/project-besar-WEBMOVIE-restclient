import { movieApi } from '../Api/movieApi.js';
import { renderMovies } from '../UI/renderMovies.js';
import { showLoader, showError } from '../UI/uiHelpers.js';

export async function initHomePage() {
  const searchInput = document.getElementById('search-input');
  const typeSelect = document.getElementById('type-select');
  const searchForm = document.getElementById('search-form');
  const gridContainer = document.getElementById('movie-grid');
  const resultInfo = document.getElementById('result-info');

  if (!gridContainer) {
    return;
  }

  // Sinkronkan filter tipe jika dibuka lewat link seperti index.html?type=movie
  const params = new URLSearchParams(window.location.search);
  const initialType = params.get('type');
  if (typeSelect && initialType) {
    typeSelect.value = initialType;
  }

  async function loadMovies(query, type = '', page = 1) {
    const cleanQuery = String(query ?? '').trim();
    if (!cleanQuery) {
      if (resultInfo) {
        resultInfo.textContent = '';
      }
      gridContainer.innerHTML = '';
      showError(gridContainer, 'Masukkan kata kunci judul film terlebih dahulu.');
      return;
    }

    showLoader(gridContainer, 'Mencari film...');
    if (resultInfo) {
      resultInfo.textContent = '';
    }

    try {
      const data = await movieApi.searchMovies(cleanQuery, page, type);
      const movies = Array.isArray(data?.Search) ? data.Search : [];

      if (movies.length === 0) {
        gridContainer.innerHTML = '';
        showError(gridContainer, `Tidak ada hasil untuk "${cleanQuery}".`);
        return;
      }

      if (resultInfo) {
        const totalText = data?.totalResults ? ` (${data.totalResults} hasil)` : '';
        resultInfo.textContent = `Menampilkan hasil untuk "${cleanQuery}"${totalText}`;
      }

      renderMovies(movies, gridContainer);
    } catch (err) {
      gridContainer.innerHTML = '';
      showError(gridContainer, err?.message || 'Gagal memuat daftar film.');
      if (resultInfo) {
        resultInfo.textContent = '';
      }
    }
  }

  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const query = searchInput ? searchInput.value.trim() : '';
      const type = typeSelect ? typeSelect.value : '';
      loadMovies(query, type, 1);
    });
  }

  // Muat hasil awal secara otomatis jika input sudah terisi
  const defaultQuery = searchInput ? searchInput.value.trim() : '';
  const defaultType = typeSelect ? typeSelect.value : '';
  if (defaultQuery) {
    await loadMovies(defaultQuery, defaultType, 1);
  }
}