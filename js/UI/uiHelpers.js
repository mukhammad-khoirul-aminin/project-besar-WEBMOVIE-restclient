const FALLBACK_POSTER =
  'data:image/svg+xml;charset=UTF-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450" viewBox="0 0 300 450">' +
      '<rect width="300" height="450" fill="#1e293b"/>' +
      '<text x="50%" y="50%" fill="#94a3b8" font-family="sans-serif" font-size="20" text-anchor="middle" dominant-baseline="middle">No Poster</text>' +
    '</svg>'
  );

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getPosterUrl(poster) {
  const clean = String(poster ?? '').trim();
  if (!clean || clean === 'N/A') {
    return FALLBACK_POSTER;
  }

  try {
    const parsed = new URL(clean);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    // Jika bukan URL absolut valid, kembalikan fallback
  }

  return FALLBACK_POSTER;
}

export function showLoader(container, text = 'Memuat...') {
  if (!container) return;
  const safeText = escapeHtml(text || 'Memuat...');
  container.innerHTML = `<div class="loader" role="status" aria-live="polite"><p>${safeText}</p></div>`;
}

export function showError(container, message) {
  if (!container) return;
  const safeMessage = escapeHtml(message || 'Terjadi kesalahan.');
  container.innerHTML = `<div class="error-banner" role="alert"><strong>Error:</strong> ${safeMessage}</div>`;
}